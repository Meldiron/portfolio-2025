import "dotenv/config";
import { existsSync, readFileSync, writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUTPUT_PATH = join(__dirname, "..", "src", "data", "github.json");

const TOKEN = process.env.PRIVATE_GITHUB_TOKEN;
const USERNAME = "Meldiron";
const START_DATE = "2021-08-01";

// Include everything up to and including today
const now = new Date();
const CUTOFF_DATE = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

if (!TOKEN) {
  console.error("PRIVATE_GITHUB_TOKEN is not set");
  process.exit(1);
}

async function getContributions(year) {
  const fromDate = `${year}-01-01T00:00:00Z`;
  const toDate = `${year}-12-31T23:59:59Z`;

  const body = {
    query: `query {
      user(login: "${USERNAME}") {
        contributionsCollection(from: "${fromDate}", to: "${toDate}") {
          contributionCalendar {
            weeks {
              contributionDays {
                color
                contributionCount
                date
                weekday
              }
              firstDay
            }
          }
        }
      }
    }`,
  };

  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    body: JSON.stringify(body),
    headers: { Authorization: `bearer ${TOKEN}` },
  });
  const data = await response.json();

  if (data.errors) {
    console.error(`Error fetching ${year}:`, data.errors);
    return [];
  }

  return data.data.user.contributionsCollection.contributionCalendar.weeks;
}

// The calendar can include private work (anonymous counts). The site shows open source only,
// so ask for the private share of every day and return it as { date: count }.
async function getPrivateCounts(dates) {
  const days = dates.map((date, i) =>
    `d${i}: contributionsCollection(from: "${date}T00:00:00Z", to: "${date}T23:59:59Z") { restrictedContributionsCount }`
  );
  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    body: JSON.stringify({ query: `query { user(login: "${USERNAME}") { ${days.join("\n")} } }` }),
    headers: { Authorization: `bearer ${TOKEN}` },
  });
  const data = await response.json();
  if (data.errors || !data.data?.user) {
    throw new Error(`Private counts failed: ${JSON.stringify(data.errors ?? data)}`);
  }
  return Object.fromEntries(
    dates.map((date, i) => [date, data.data.user[`d${i}`].restrictedContributionsCount])
  );
}

// GitHub search API caps at 1000 results per query, so we fetch year by year
async function fetchPRsForRange(from, to) {
  const prs = [];
  let cursor = null;
  let hasNext = true;

  while (hasNext) {
    const afterClause = cursor ? `, after: "${cursor}"` : "";
    const body = {
      query: `query {
        search(query: "author:${USERNAME} type:pr is:public sort:created-desc created:${from}..${to}", type: ISSUE, first: 100${afterClause}) {
          pageInfo { hasNextPage endCursor }
          nodes {
            ... on PullRequest {
              title
              url
              createdAt
              repository { nameWithOwner }
            }
          }
        }
      }`,
    };

    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      body: JSON.stringify(body),
      headers: { Authorization: `bearer ${TOKEN}` },
    });
    const data = await response.json();

    if (data.errors) {
      console.warn("  Warning (continuing):", data.errors[0]?.message);
    }

    const search = data.data?.search;
    if (!search) {
      console.error("  No search data returned, stopping pagination");
      break;
    }

    for (const node of search.nodes) {
      if (node && node.title && node.repository) {
        prs.push({
          title: node.title,
          url: node.url,
          createdAt: node.createdAt,
          repo: node.repository.nameWithOwner,
        });
      }
    }

    hasNext = search.pageInfo.hasNextPage;
    cursor = search.pageInfo.endCursor;
  }

  return prs;
}

async function getAllPRs() {
  const allPRs = [];
  const startYear = parseInt(START_DATE.split("-")[0], 10);
  const cutoffYear = parseInt(CUTOFF_DATE.split("-")[0], 10);

  for (let year = startYear; year <= cutoffYear; year++) {
    const from = year === startYear ? START_DATE : `${year}-01-01`;
    const to = year === cutoffYear
      ? CUTOFF_DATE
      : year < cutoffYear
        ? `${year}-12-31`
        : null;

    if (to === null) break; // year is past the cutoff

    console.log(`  ${from} .. ${to} ...`);
    const prs = await fetchPRsForRange(from, to);
    allPRs.push(...prs);
    console.log(`    ${prs.length} PRs (total: ${allPRs.length})`);
  }

  return allPRs;
}

async function main() {
  // Fetch contributions (up to CUTOFF_DATE, ignoring current month)
  console.log(`Fetching contributions (cutoff: ${CUTOFF_DATE})...`);
  const allWeeks = [];
  const seenFirstDays = new Set();
  const cutoffYear = parseInt(CUTOFF_DATE.split("-")[0], 10);

  for (let year = 2021; year <= cutoffYear; year++) {
    console.log(`  Year ${year}...`);
    const weeks = await getContributions(year);
    for (const week of weeks) {
      if (!seenFirstDays.has(week.firstDay)) {
        seenFirstDays.add(week.firstDay);
        // Filter out contribution days past the cutoff
        const filtered = {
          ...week,
          contributionDays: week.contributionDays.filter(
            (day) => day.date <= CUTOFF_DATE
          ),
        };
        if (filtered.contributionDays.length > 0) {
          allWeeks.push(filtered);
        }
      }
    }
  }
  console.log(`  Total: ${allWeeks.length} unique weeks`);

  // Keep public contributions only. Days older than a month before the last sync keep their stored count,
  // because asking for every day since 2021 runs into the rate limit of GitHub.
  console.log("Removing private contributions...");
  const stored = {};
  if (existsSync(OUTPUT_PATH)) {
    const previous = JSON.parse(readFileSync(OUTPUT_PATH, "utf8"));
    const settled = new Date(new Date(previous.fetchedAt).getTime() - 30 * 86_400_000)
      .toISOString()
      .split("T")[0];
    for (const day of previous.weeks.flatMap((week) => week.contributionDays)) {
      if (day.date < settled) stored[day.date] = day.contributionCount;
    }
  }
  const toCheck = [];
  for (const day of allWeeks.flatMap((week) => week.contributionDays)) {
    if (day.date in stored) day.contributionCount = stored[day.date];
    else if (day.contributionCount > 0) toCheck.push(day);
  }
  for (let i = 0; i < toCheck.length; i += 30) {
    const days = toCheck.slice(i, i + 30);
    const hidden = await getPrivateCounts(days.map((day) => day.date));
    for (const day of days) {
      day.contributionCount = Math.max(0, day.contributionCount - hidden[day.date]);
    }
  }

  // Fetch PRs
  console.log("Fetching pull requests...");
  const prs = await getAllPRs();
  console.log(`  Total: ${prs.length} PRs`);

  // Write JSON
  const data = {
    fetchedAt: new Date().toISOString(),
    weeks: allWeeks,
    prs,
  };

  writeFileSync(OUTPUT_PATH, JSON.stringify(data, null, 2));
  console.log(`Written to ${OUTPUT_PATH}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

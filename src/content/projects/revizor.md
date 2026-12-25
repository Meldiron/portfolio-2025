---
title: "Revizor"
pubDate: 2026-12-18 #Y-M-D
description: "Independent AI reviewer for Czech legal documents. One agent drafts a contract, Revizor reviews it in rounds, and a lawyer reads it once it is approved."
demo: "revizor.almostapps.eu"
image: { url: "/projects/revizor.png", alt: "Revizor" }
cover: { url: "/projects/illustrations/revizor.webp", alt: "A dark round seal with a glowing coral paragraph sign in the middle" }
agentic: true
---

## Vision

I review code with agents every day. One agent writes it, another one reviews it, and I only look at what the reviewer accepted. Revizor does the same for Czech legal documents.

How it works:

- A lawyer asks their agent in [Claude](https://claude.ai/) to prepare a contract.
- The agent sends the draft to Revizor and asks for a review.
- Revizor checks the rules of the firm, the mechanics of the document, the citations and the original brief.
- Comments land directly in the text, and the document gets a grade from S to D.
- The agent fixes a finding or argues against it with evidence. Only Revizor can close it.
- The lawyer gets the document once it is approved, with a list of what a human still has to verify.

The itch came from home. My girlfriend is a law student, and I saw how work on a document usually goes. At first you ask colleagues and your boss, and over time an agent took over that part. But she kept finding mistakes after AI signed a document off as good to go. The agent was missing the context of Czech law, so better tooling was a huge missing part.

The first message is from 26 November 2026 at 17:08. Seven research reports on Czech law were done about an hour later, the first commit is from 18:18, and the last one of that evening from 23:17. It has 32 commits, all co-authored by Claude Opus 5.5.

Four weeks later the same idea became [Ayeye](/projects/ayeye), which is Revizor for any text and any rules, not only for law.

## Technologies

- [TanStack Start](https://tanstack.com/start) and [React](https://react.dev/) 19
- [Tailwind CSS](https://tailwindcss.com/) 4 and [Radix UI](https://www.radix-ui.com/)
- [Claude Agent SDK](https://docs.claude.com/en/api/agent-sdk/overview) for the reviewer, with two independent passes in every round
- [Model Context Protocol](https://modelcontextprotocol.io/), so an agent can ask for a review on its own
- [Appwrite](https://appwrite.io/) Sites, Functions, Databases and Auth, with its OAuth2 server for the connection to Claude
- [e-Sbírka](https://e-sbirka.gov.cz/), the official collection of Czech laws, to verify citations
- [Mammoth](https://github.com/mwilliamson/mammoth.js) and [JSZip](https://stuk.github.io/jszip/) for Word files
- [Claude Code](https://claude.com/claude-code) with subagents

I did not write the code myself. I decided how the review should work, tried it, and argued with the results.

## Screens

The landing page, the recording, the connection and the citations come from the live site. The other screens show the real interface with invented contracts between two companies that do not exist, because real documents are private.

The landing page is in Czech, for Czech lawyers.

![The landing page](/projects/revizor/1-landing.png)

One agreement in three rounds. It starts at D, gets to B, and is approved with an A.

![Three rounds of a review](/projects/revizor/2-rounds.webm)

The list of documents shows the current grade of each one, and whether it was approved or sent back.

![Documents](/projects/revizor/3-documents.png)

The first round. The limit on liability is missing an exception that the law requires, so the finding blocks the approval. It quotes the sentence, suggests a new one and links the verified law.

![The first round](/projects/revizor/4-first-round.png)

Every finding is anchored in the text of the document.

![Findings in the text](/projects/revizor/5-document-text.png)

The second round is better, and the history shows it. "Vyžaduje vás" means "needs you". It is a task for the lawyer, with the exact place to look, because Revizor is not allowed to read paid commentaries.

![The second round](/projects/revizor/6-second-round.png)

The agent can disagree. Here it proved that the client asked for this penalty, so Revizor accepted the objection and closed the thread.

![A resolved discussion](/projects/revizor/7-discussion.png)

Approved. Only now is there a clean copy to download.

![An approved document](/projects/revizor/8-approved.png)

Contracts from the other side can be reviewed too. This one wants 90 days to pay an invoice.

![Reviewing an existing contract](/projects/revizor/9-existing-contract.png)

The memory holds the rules, templates and style of a firm. The agent reads it before writing, and Revizor enforces the rules in every review.

![The memory](/projects/revizor/10-memory.png)

Usually the agent sends the document, but you can upload one by hand.

![A new review](/projects/revizor/11-new-review.png)

There is nothing to install. Revizor is a connector that you add to Claude once.

![Connecting Claude](/projects/revizor/12-connect.png)

Before Claude can use it, you see what it will be able to do.

![The consent screen](/projects/revizor/13-consent.png)

This is why citations matter so much. In December 2025 the Czech Constitutional Court fined an attorney 25 000 CZK for citing decisions that did not exist.

![Why every citation is verified](/projects/revizor/14-citations.png)

A review on a phone.

![A review on a phone](/projects/revizor/15-phone.png)

## Retrospective

I expected to take everything I know from GitHub and apply it to contracts. Very little translated well. Git and continuous integration are complex by design, and a typical review can be much simpler. I kept the rounds, the threads and the history, and added a grade that anyone understands. I ran into the same thing again with [Ayeye](/projects/ayeye), where even the grade is gone and a check only passes or fails.

The reviewer also had to learn to be less strict. In the first full loops it never approved anything, because it got stuck on things like a missing date that is filled in by hand at the signing. Now those become one task for the human, and they do not block the approval. After that, the same test agreement went from C to A in two rounds. What matters also depends on the company, since each one has different policies and values.

The hardest part for me was the cost of every round. The agent did multiple iterations on each document, trying to get an A, and my girlfriend was hitting rate limits. Three passes per round became two, and the second one reuses what the first one already paid for.

The legal side worked thanks to her. She explained how the process works, what lawyers check, and which sources and tools they use. With an agent that can do the same, the comments pointed at real gaps: references to wrong sections, outdated citations, missing sources. It has not given wrong advice yet, but sometimes it goes into niche detail that people usually skip.

I learned how valuable it is to have an expert in the process. I also gained confidence that I do not have to be that expert to build something useful for people in a different field.

## Future plans

One use surprised me. My girlfriend started to prepare quizzes for her exams, and her agent used Revizor to make sure they are correct according to Czech law. It is not a contract, but it is a valid use case.

It also showed that the loop is useful outside of legal documents, which is the whole point of [Ayeye](/projects/ayeye). Ayeye is simpler and easier to start with, and you write the rules yourself. Revizor stays the specialist: it knows where to verify a law, and it decides what matters.

Revizor remains private for now, and every account needs my approval. If your company would like to use it, write to me, I am open to making it open source.

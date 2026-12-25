---
project: "revizor"
title: "Revizor"
answeredAt: 2026-12-25
---

These are the questions an agent asked me before writing this case study, and my answers exactly as I typed them, typos included. I answered them in a form, and the agent turned them into the article.

## What the agent found

Before asking anything, the agent read the code, the commit history and the live app. This is the summary it showed me.

Revizor is an independent AI reviewer for Czech legal documents, live at revizor.almostapps.eu. The idea is code review for contracts. Tools like CodeRabbit let one agent write code and another review it, so a developer only sees work that the reviewer accepted. Revizor gives a lawyer the same thing: the agent in Claude Code or claude.ai drafts a document, asks Revizor for a review, reacts to the findings, and the lawyer reads it only once it is approved.

You shaped the form. Dropping files into a folder and sending emails were both rejected, because the agent should ask for the review itself and nobody should have to install anything. Comments sit directly in the document, a grade from S to D sits at the top, and its history shows every round getting better or worse, like a build on a continuous integration server. Resolved threads keep their discussion, like on GitHub.

Each round checks the rules of the firm, the mechanics of the document, the citations and the brief, in two independent passes. Fixed rules compute the grade, not the model. Laws are verified in e-Sbírka, the official collection. What Revizor is not allowed to read, such as paid commentaries, becomes a task for the lawyer with an exact reference. Only Revizor can close a finding.

It was made on one evening, 26 November 2026. The first message is from 17:08, seven research reports on Czech law were finished an hour later, the first commit is from 18:18 and the last one of that night from 23:17. In the first full loops the reviewer never approved anything. After you argued that blanks and other work for a human should not sink the grade, the same test agreement went from C to A in two rounds, at an estimated 1.85 dollars.

The website and connector are built with TanStack Start on Appwrite Sites, sign-in and the connection to Claude use the Appwrite OAuth2 server, and the reviewer runs on the Claude Agent SDK in an Appwrite Function. I ran the tests: 116 passed, and one was skipped because it needs LibreOffice. The repository is private, and access needs approval. I looked at the public pages and the code, not at anybody else's documents.

### My corrections

Make sure to refer to Ayeye multiple times in the article, since Ayeye is future product that was built to make Revizor more generic, applicable to any problem, not just law-related.

## Origin

### You already review code this way every day. When did you see that the same loop could work for contracts?

_The agent noted: You named two review tools you use, Hansi and CodeRabbit, and said they save you from getting involved in changes of bad quality._

_The page is public, so please decide here how you want to describe the person you built it for. I will not add anything you leave out._

I saw my girlfriend's typical processes at work which included asking colleagues and boss at first, but overtime became replaced by asking agent.. But she kept finding mistakes after AI signed it as good to go. This was because agent was missing context of Czech laws applicable at the court, so a tooling was huge missing part of agentic work to actually spot all the missing details.

## The review

### How much of a GitHub pull request can a lawyer actually use? What translated well, and what did not?

_The agent noted: Threads, rounds, a status comment and resolved discussions came over from GitHub. The grade from S to D did not. That was your idea, and so was the history of it._

_Something that is obvious to a developer and needed explaining, or the other way round._

Very little translated well. I saw this in Revizor app, but also in Ayeye. As engineer I expected entire CI/CD as is, to apply to anything, but it was nowhere near truth. Engineering flows such as CI/CD and git are complex by design, and typical review process can be much simpler.

### You said the reviewer got stuck on silly stuff, like a missing date that is filled in by hand at the signing. How do you teach a reviewer what matters?

_The agent noted: Early loops ended at D and D, or C and C, and nothing was approved. Now blanks become one task before signing, and work for a human can lower the grade to A or B at most. The limit of three rounds was removed the same evening._

_Examples of silly findings, and whether you would change the rules for code review the same way._

A bit of training afterwards was necessary - not to learn what's right, but ti make the reviewer less strict. This applies because each different account (each different company) might have different policies, and might be using the tool for different values.

### You are not a lawyer. What was hardest to judge or to get right?

_The agent noted: Seven research reports, about 850 kilobytes, came before the code. Three passes per round became two after you asked whether it was too expensive. The design brief was law first, luxury second, AI third._

_Pick what applies, and say how you checked it._

**The cost of every round**

Thankfully my girlfriend is law student and she explained to me how the process works, and what lawyers need to check, what are their sources and many tools she uses at work. By preparing agent calable to do the same, the review comments were real gaps. So the only problem for me was to optimize cost, because my girlfriend was hitting rate limits when agent started doing multiple iterations for each document, trying to get A grade.

## In use

### What is the best thing Revizor has caught, and what is the worst advice it gave?

_The agent noted: In the test agreement it found a penalty that did not say it applies regardless of fault, and missing rules for delivering notices. You have used it from your own Claude too._

_Keep it general, with no names, clients or details of a real case._

It easily found references to wrong sections, using outdated citations, or missing source. It hasn't given wrong advice yet, but it sometimes gave too niche detail that doesnt matter too much, and humans usually skip it.

### Three weeks later somebody hit the limit of 30 reviews in one day, and you raised it to 100. What does a day with Revizor look like?

_The agent noted: That change, on 18 December, is the only one since the first evening._

_What it is used for, what the feedback was, and whether the work has changed. Only what you are both happy to have public._

My girlfriend tried to use it for school work, to prepare quizzes for her exams, and her agent used Revizor to make sure it's correct according to Czech law. This was unexpected, but valid use-case.

## Looking back

### What did you learn from building a tool for a profession that is not yours?

_The agent noted: The research found that a paid database of commentaries forbids access by AI, so you did not connect it, although you wanted to._

_About agents reviewing agents, about law, or about saying no to a feature._

I understood value of an expert in the profession being included in the process of building it, but I also gained confidence to know I dont need to be that expert, to give people in a field value from a product.

### Does it stay a private tool, or could other law firms use it one day?

_The agent noted: The website is written for any Czech lawyer, but every account needs your approval. According to the research, nobody sells this loop of independent review and approval for Czech law yet._

_What would have to happen first: price, responsibility, trust, time._

At the moment it remains private, but I am available to open source it of any company requests access.

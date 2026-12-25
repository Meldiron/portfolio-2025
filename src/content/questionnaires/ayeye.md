---
project: "ayeye"
title: "Ayeye"
answeredAt: 2026-12-25
---

These are the questions an agent asked me before writing this case study, and my answers exactly as I typed them, typos included. I answered them in a form, and the agent turned them into the article.

## What the agent found

Before asking anything, the agent read the code, the commit history and the live app. This is the summary it showed me.

Ayeye checks a text before you send it. You create an inbox, write guardrails in plain words, such as "Never blames the customer" or "Every number has a source", and add a text, a picture, a PDF or a Word file. Every guardrail passes or fails with a reason, the exact quote and often a suggested fix. The words and the look come from continuous integration: a green tick, a red cross, and one ring that turns green when everything has passed.

The idea is from 23 December 2026 at 11:12. You had seen the gates of Entire for code and wanted something similar for your student friends. A clickable demo was ready within minutes, and less than an hour after the idea the audience had grown to work as well and the app had its name. The first commit is from 12:20 that day, and the last one from 25 December at 1:58 at night. There are 166 commits, 126 co-authored by Claude Fable 5.2 and 37 by Claude Opus 5.6.

Around the check there is a whole product: ten languages, a marketplace with 56 packs and 472 guardrails in English, usage charts, an audit of who did what, prepaid credit, and texts coming in by email, API, webhook or an AI assistant that signs in and fixes its own writing. The last night added five features you picked: a public link where anyone can check a text without an account, trying a guardrail on past reports, a guardrail made from a missed mistake, suggested guardrails, and a proof with a QR code that a text has passed.

It is built with Next.js on Appwrite Sites, with the Vercel AI SDK and models from Appwrite AI. People choose Cheaper, Balanced or Smarter and never see the name of a model. On the test set of the project the balanced level judged every case correctly in its last recorded run, including texts that try to trick the reviewer. The first 100 checks each month are free, then a check costs 1, 2 or 5 cents.

The app is live at ayeye.appwrite.network and the repository is private. I used the live homepage, where three fixes took a launch post from two passed checks to five, looked at screenshots of the newest screens, and read the last changes to the public link in the code. I did not create an account. All 105 automated tests pass. Card payments are not connected, so credit is added with codes.

### My corrections

None.

## Origin

### You saw gates for code and thought of your student friends. What were they struggling with that a list of pass and fail could solve?

_The agent noted: The first message described an inbox like a repository, with guardrails as simple text rules. 45 minutes later you said it should not focus on students, because it will be for work too._

_A real essay, thesis or email you had in mind, and what changed your view of who it is for._

Original intention was to build any AI product, so I can utilize Appwrite AI, and test it out. I wanted to build something for students as original idea, but realized Google's Notebook is far too good. So I looked into productivity / simplification / automation, and I liked idea that agent proposed - Scan / Report / Fix, as a loop. That inspired idea of building platform like we engineers use, CI/CD, but for everyday work. A GitHub action, but for any text, image, video or audio.

### How did Ayeye win?

_The agent noted: You suggested something between "eye" and "AI", then said you did not like eye anymore, and two minutes later chose Ayeye. Fajfka, Good Draft, Meets the Bar, Ayecheck and Guardrun were turned down._

_What it means to you and how you say it out loud._

It reads as "Ajeje" in Cezch which is "Ajéje", something like "Opsie". Feels fitting for a product that helps you spot your mistakes.
It also splits into "AI" and "eye", and thats exactly what it is - AI eye watching you to not let you break your own rules.

## Making it

### You kept removing things: tokens, model names, optional guardrails, reviewer instructions, the title of a report. What is your rule for what a normal person should see?

_The agent noted: A choice of models became cheaper, balanced or smarter. Signing in with a link was replaced by a code within an hour, because you did not like one extra screen. The public link was finished at midnight and simplified two hours later. The step for sending, the expiry date, the switch for paid credit and the questions about email all went away, because everything is simply a report._

_The removal you are happiest about, and one you hesitated over._

I imagined a persona who doesn't understand "lgtm", "http", "brb".. We use this tiny rule at our company - to avoid using shorthands when talking to our community, because they might understand it . Spending few seconds to type it out is always better. Applying the same, I wanted to make the app clear to everyone. Not everyone knows what the price difference or quality comparasion is between Opus and Fable. Not everyone understand what LLM context, thinking effort, or max token limit. Terminology decisions were made with this in mind.

### You called the texts AI slop more than once. How do you get an agent to write like a person, in ten languages?

_The agent noted: Rejected words, such as "Recenzent" and "Odevzdání", are now on a list that stops a release. Czech and Slovak are written from what a screen does, not translated from English. The picture for sharing took about ten rounds, until the mistake in it was one people really make: money back soon._

_What gives slop away for you, and what finally worked._

I point to examples where agent made mistake, and give samples of better terminology, or products that do it better. From that, agent is capable to understand where the frustration is coming from, and provide a better solution.

### What took the most effort to get right?

_The agent noted: You asked for the result box to be flawless, because it is what people like the most. You called the first marketplace too simplistic and not useful._

_Pick what applies and say when you knew it was good enough._

**The result box with the ring**, **The marketplace, which was rebuilt from zero**, **A homepage you can play with**

Interestingly, everything was quick&easy, and hard at the same time. Each iteration was easy to achieve, but each time I found more details I wanted improved. Overall, project didnt take too long, but each iteration (human QA) found some major changes I wanted, making many parts of the product very bad in initial versions.

### Revizor reviews contracts, Ayeye reviews anything. What did you carry over, and what did you do differently on purpose?

_The agent noted: Revizor was built four weeks earlier. It has a grade and rounds, and it decides what matters. In Ayeye the person writes the rules, and a check only passes or fails._

_Which approach you trust more, and for what._

I generalized Revizor, and removed customizable tooling. This was done to simplify the product and introduce users to it more easily. It comes with limitations, which still keeps Revizor better, but it's great stepping-stone product for people trying to learn to use AI in their everyday life or work.

## In use

### What do you check with it yourself, and what have the first people said?

_The agent noted: On the first day you connected it to an assistant and had an email written and checked. You also asked for examples to show to colleagues, and for hobbies that would give you a reason to use it._

_The first guardrail that caught something real, and a reaction you remember. No names needed._

It got positive feedback from multiple friends, giving examples how such tool can be useful to them. We found use-cases in school life, work life, as well as personal life. I then used these examples on homepage.

### You made it a paid product within two days, over Christmas. What would make it a success for you, and what would you do differently?

_The agent noted: Prices are real, but there is no card payment yet. Ideas not decided yet include shared inboxes, a browser extension and a Slack bot._

_Users, money, or that your friends use it. And what you learned from building this fast._

I wanted to keep usage low, so I dont spike Appwrite's bill. Pricing was purely a limiting factor for abusers. I will give a cupon code to anyone who actually wants to use it; the intention was never to make money.

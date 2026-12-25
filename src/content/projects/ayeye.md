---
title: "Ayeye"
pubDate: 2026-12-25 #Y-M-D
description: "Checks a text before you send it. Write your own rules in plain words, and AI tells you which ones pass, which ones fail and how to fix them."
demo: "ayeye.appwrite.network"
image: { url: "/projects/ayeye.png", alt: "Ayeye" }
cover: { url: "/projects/illustrations/ayeye.webp", alt: "A dark eye with a glowing green ring as its iris and a green tick in the middle" }
agentic: true
---

## Vision

Engineers have a nice habit. Before a change is merged, a machine checks it against a list of rules, and everyone sees a green tick or a red cross. Ayeye brings that to everyday writing. Think of a [GitHub Action](https://github.com/features/actions), but for an email, an invoice or an essay.

How it works:

- You create an inbox for one kind of text, for example replies to customers.
- You write guardrails in plain words: "Never blames the customer", "Every number has a source", "No more than 120 words".
- You add a text, a picture, a PDF or a Word file.
- Every guardrail passes or fails, with a reason and the exact quote. Many failures come with a suggested change that you can apply with one click.
- You fix, check again, and send it once the ring is green.

It started from the other end. I wanted to build any AI product, so I could use Appwrite AI and test it out. My first idea was something for students, until I realized that [NotebookLM](https://notebooklm.google/) from Google is far too good at that. So I looked into productivity, simplification and automation, and I liked a loop that my agent proposed: scan, report, fix. The gates that [Entire](https://entire.com/) has for code gave it a shape I already knew from work, and 45 minutes later it was for work as much as for school.

The name reads as "ajéje" in Czech, something like "oopsie", which fits a product that helps you spot your mistakes. It also splits into "AI" and "eye", and that is exactly what it is: an AI eye that watches you, so you do not break your own rules. Fajfka, Good Draft, Meets the Bar and Guardrun did not make it.

The first message is from 23 December 2026 at 11:12, and the first commit came an hour later. The last one is from 25 December at 1:58 at night. In between there are 166 commits: 65 on the first day, 90 on Christmas Eve and 11 after midnight. 126 of them are co-authored by Claude Fable 5.2 and 37 by Claude Opus 5.6.

## Technologies

- [Next.js](https://nextjs.org/) and [React](https://react.dev/) 19
- [Tailwind CSS](https://tailwindcss.com/) 4 and [shadcn/ui](https://ui.shadcn.com/), with [Recharts](https://recharts.org/) for the usage charts
- [next-intl](https://next-intl.dev/) for ten languages
- [Funnel Display and Funnel Sans](https://github.com/Dicotype/Funnel) as the typefaces
- [Vercel AI SDK](https://ai-sdk.dev/) with models from Appwrite AI
- [Appwrite](https://appwrite.io/) Sites, Auth, Databases, Storage and Functions
- [Model Context Protocol](https://modelcontextprotocol.io/), with Appwrite as the OAuth2 server, so an AI assistant can connect
- [Cap](https://capjs.js.org/) against bots on the public link
- [Claude Code](https://claude.com/claude-code) with subagents and a headless browser

I did not write the code myself. I decided what the product is, tested every round by hand and sent it back until it felt right.

## Screens

The landing page, the recording and the pricing come from the live site. The screens behind the sign-in show the real interface with an invented lamp shop, because real reports are private.

The landing page is the product. There is a text with mistakes, and next to it the checks that found them.

![The landing page](/projects/ayeye/1-landing.png)

Three fixes turn a launch post full of hype into one that is ready to send. The ring closes and turns green with the last one.

![Fixing a launch post](/projects/ayeye/2-fix.webm)

Inside, every kind of text has its own inbox. A card shows how many reports came in and how often the checks pass.

![Inboxes](/projects/ayeye/3-inboxes.png)

A reply to a customer that should not go out. It blames Marta for the broken lamp, has a typo, and promises the money "soon".

![A report with failed checks](/projects/ayeye/4-failed.png)

"Fix all" shows every change before it happens, the old sentence next to the new one. Applying them creates a new version, and the old one stays.

![Reviewing the fixes](/projects/ayeye/5-fixes.png)

The second version passes everything.

![All checks passed](/projects/ayeye/6-passed.png)

Guardrails are only sentences. Under them, Ayeye suggests new ones from mistakes that keep coming back in your own reports, and you can try a guardrail on past reports before you add it.

![Guardrails and suggestions](/projects/ayeye/7-guardrails.png)

Nobody likes to start from an empty page, so there is a marketplace with 56 packs and 472 guardrails in English. Each pack opens with an example that contains real mistakes. In this invoice, two times 150 is 350.

![The marketplace](/projects/ayeye/8-marketplace.png)

Every guardrail of a pack says why it exists and shows a sentence that fails it. Each one was tested on a text that should pass and a text that should fail.

![A pack for refund replies](/projects/ayeye/9-pack.png)

"Make my own" turns a description or a style guide into guardrails, and each one says which sentence it came from.

![Making my own pack](/projects/ayeye/10-make-my-own.png)

An AI assistant can use an inbox too. It writes a text, sends it for a check, reads what failed and fixes it on its own.

![Connecting an assistant](/projects/ayeye/11-assistants.png)

You choose which inboxes the assistant can see and what it can do there.

![The consent screen](/projects/ayeye/12-consent.png)

The audit says who did what, and assistants have to give a reason for every step. Claude was refused once here, because it tried an inbox it has no access to.

![The audit](/projects/ayeye/13-audit.png)

A public link lets anyone check a text without an account. The note on top comes from the owner of the inbox.

![The public link](/projects/ayeye/14-public-link.png)

Usage shows the checks of each day, the pass rate, and how many reports needed another version.

![Usage](/projects/ayeye/15-usage.png)

The settings of the reviewer have no names of models and no tokens. There is cheaper, balanced and smarter, each with its price.

![The settings of the reviewer](/projects/ayeye/16-settings.png)

Pricing is a calculator. One guardrail checked on one text is one check, and the first 100 each month are free.

![Pricing](/projects/ayeye/17-pricing.png)

A text that passed can get a public proof, with a badge and a QR code. Whoever receives the text can paste it there and see whether it is still the same one.

![Proof of a pass](/projects/ayeye/18-proof.png)

The marketplace in Czech, where an invoice is checked against Czech rules.

![The marketplace in Czech](/projects/ayeye/19-czech.png)

The inboxes in the dark theme.

![The dark theme](/projects/ayeye/20-dark.png)

On a phone, the result comes first and the text is under it.

![A report on a phone](/projects/ayeye/21-phone.png)

## Retrospective

Everything was quick and easy, and hard at the same time. Each iteration was easy to achieve, but every time I tested it by hand I found more details I wanted improved, and some of them were major. Many parts of the first versions were very bad.

Three parts took the most rounds:

- **The result box with the ring.** It is the part people like the most, so I wanted it flawless. It went through three design directions and several visual reviews.
- **The marketplace.** The first one was too simplistic to be useful, so it was rebuilt from zero.
- **The homepage.** It became something you can play with, instead of a page that describes the product.

While deciding what to show, I imagined a person who does not understand "lgtm", "http" or "brb". We have a tiny rule like that at work: do not use shorthands when talking to the community, because not everyone will understand them, and typing the full words takes only a few seconds. The same goes for AI. Not everyone knows how two models compare in price and quality, or what context, thinking effort and a token limit are. So the names of the models are gone, and so is most of the vocabulary. The public link is a good example. It was finished at midnight and simplified two hours later, when the sending step, the expiry date and the questions about email all disappeared.

I called the texts AI slop more than once. What works for me is to point at the exact place where the agent made a mistake, and give it samples of better wording or products that do it better. From that it understands where the frustration comes from and finds a better solution. The words I rejected ended up on a list that stops a release, in all ten languages.

Trusting the verdicts needed its own work. The project has a set of test texts, including some that try to talk the reviewer into a pass. In the last recorded run the balanced level judged all 55 of its cases correctly. The cheaper level is weaker, so the code around it throws away a pass that claims an approval nobody gave.

Ayeye is a generalized [Revizor](https://revizor.almostapps.eu), my reviewer for Czech legal documents, without the customizable tooling. That makes it simpler and easier to introduce to people. It comes with limitations, and Revizor is still the better reviewer in its field, but Ayeye is a great stepping stone for people who are learning to use AI in their everyday life or work.

## Future plans

Multiple friends liked it and told me how it could be useful to them. We found uses at school, at work and in personal life, and those examples are now on the homepage.

The prices are there to keep the usage low and to stop abuse. I never meant to make money with it, and there is no card payment, only codes that add credit. If you want to use Ayeye for real, write to me and I will give you one. The app is live at [ayeye.appwrite.network](https://ayeye.appwrite.network), with 100 free checks every month.

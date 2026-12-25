---
project: "snowsill"
title: "Snowsill"
answeredAt: 2026-12-25
---

These are the questions an agent asked me before writing this case study, and my answers exactly as I typed them, typos included. I answered them in a form, and the agent turned them into the article.

## What the agent found

Before asking anything, the agent read the code, the commit history and the live app. This is the summary it showed me.

Snowsill is a menu bar app for macOS 13 and later. Snow falls over the desktop and settles on the top edges of windows, on the Dock and on the bottom of the screen. It rides along when a window is dragged, flies off when the window is shaken, and tumbles onto whatever is below when the window closes. Holding the Option key turns the pointer into a red mitten that rolls snowballs, stacks snowmen and throws both. A fast swipe sprays snow away, a slow one only dents it.

It started on 7 November 2026 at 23:42 with a trend on X: apps that make it snow on a laptop. You asked for research into all of them, and for one document describing the best possible app, with the mistakes of the others fixed. Ten reports covered about 70 apps and tools. An hour after the first message you asked for the app itself, with a name that has "Snow" in it and a glassy logo.

The first build was not good enough: ugly snow at the bottom of the screen, snow that disappeared, snowballs that were hard to make and throw. You sent the agent to test the app on your own Mac, like a person would, until it was happy. The next day went into making snow behave like snow: no spikes behind the pointer, no sand-like cones, a snowman that can be thrown in one piece, snowballs without a size limit. On 9 November the snow on the pointer was redesigned to fit each kind of pointer.

It asks for no permissions, does not use the network, hushes itself during calls and saves the scene between restarts. It is about 7,500 lines of Swift and Metal with no third-party libraries. I ran its 37 physics checks and all passed. The README measures it at about 5 percent of one core in the heaviest snowfall.

There is no public download, website, price or notarized build, and nothing has changed since 9 November. The page will present it as a private app for now.

### My corrections

None.

## Origin

### You told the agent that this is cozy, realistic snow for people who cannot experience it outside, but used to know the feeling of playing with snow. Where does that come from for you?

_The agent noted: That sentence came at 1:22 at night, together with the first list of bugs. Until then it had been a trend to research. After it, every request was about how snow feels._

_A memory, winters now compared to before, or simply the season._

Story online. I saw many posts about apps like these on X, but each had some flaw. So I wanted an app that combines best of all of them.

### Snowfall, Snowhush and Snowpile already existed. What did you want from yours that none of them gave you?

_The agent noted: The specification credits Snowfall with the charm, Snowhush with the physics and Snowpile with the play. It also lists their mistakes, such as stealing clicks from other apps._

_Did you try any of them? Did building it from ten reports feel like cheating, or like doing the homework?_

To combine everything great about them. I also wanted to burn tokens, to learn what AI is capable when given overnight access to laptop for doing QA and iterating.

## Making snow feel real

### Which part took the most convincing before it felt like snow?

_The agent noted: You came back to the spikes three times between 9:24 and 11:13. You called the fast swipe amazing and asked to keep it exactly as it was._

_Say how you knew it was right. What did you compare it to?_

**No spikes behind the pointer**

Thankfully, agent was able to QA all problems on it's own and build proper solutions for the weird physics behaviour. Spikes of snows was the only one it struggled with and required multiple iterations.

### You let the agent use your Mac to test the app like a human, overnight and on its own. How did that go?

_The agent noted: It played real mouse gestures, recorded the screen and read the frames. You asked it to stop only when it was fully happy with every situation._

_What it caught by itself, what it missed, and what you noticed in the first minute in the morning._

It went great, the version in morning was MUCH better than in evening. I even told it about access to cswap, which allowed him to switch between two accounts to make sure it spends all the tokens available to agent.

### The launch video went from 60 seconds to 31 to 20, because you found it slow and boring. Is a cozy app right for an action film?

_The agent noted: You asked for it to start, go up, stay up, then go down. The second and third cuts are timed to the beat of the music._

_Which cut you would show today, and what you now tell the agent first when you want a video._

I made it shorter and quicker to better match product showcases on X. This way it had higher chance to catch an eye and become a trending post.

## Looking back

### Do you still have it running, and who else has seen it?

_The agent noted: Your settings were Blizzard and Deep, the heaviest snow there is. It is still installed on your Mac._

_A reaction from someone, or the moment you turned it off._

Not using it anymore, it was just a fun project for a week; havent used it since.

### What would you do differently next time you build something that is mostly about feeling?

_The agent noted: All feedback happened within about 36 hours of the first message._

_Research first, screenshots of what is wrong, comparing with real snow, or something else._

I like the outcome for myself, but I understand I need more QA testers if I want to make a public app to be used by many users. Their feedback is the core of building great product where experience is the key.

### Will other people be able to install it, this winter or the next?

_The agent noted: It would need signing and notarization by Apple to open without a warning. Snowfall costs money, Snowhush is free._

_Free, paid, open source, or yours only. All are fine for the page._

App is free and open source, now and next winter. I dont intend to make money out of it.

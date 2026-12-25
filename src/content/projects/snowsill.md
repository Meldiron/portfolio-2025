---
title: "Snowsill"
pubDate: 2026-11-09 #Y-M-D
description: "It snows on your Mac. The snow settles on your windows, falls off when you shake them, and you can roll it into snowballs and snowmen."
demoNote: "Not released yet"
image: { url: "/projects/snowsill.png", alt: "Snowsill" }
cover: { url: "/projects/illustrations/snowsill.webp", alt: "A dark Mac window with four warm lit panes and a thick cap of snow on top" }
agentic: true
---

## Vision

In November, X was full of apps that make it snow on a laptop. I saw many of them, but each had some flaw. So I wanted one app that combines the best of them.

What it does:

- Snow falls over the desktop and settles on the windows, the Dock and the bottom of the screen.
- It rides along when you drag a window, and flies off when you shake it.
- Hold the Option key and your pointer becomes a red mitten. You can roll snowballs, stack a snowman, and throw both.
- Swipe fast and the snow sprays away. Move slowly and you only leave a dent.
- It stays out of the way. It does not steal clicks, needs no permissions, does not use the network, and hides during calls.

Three apps inspired it the most. [Snowfall](https://snowfallmac.com/) has the charm, [Snowhush](https://github.com/mbezruchko/Snowhush) has the physics, and [Snowpile](https://github.com/SergeiNikolenko/Snowpile) has the play.

There was a second reason too. I wanted to burn tokens and learn what AI is capable of when it gets my laptop for a night, to test its own work and keep improving it.

It started on 7 November 2026 at 23:42 with research. Ten reports covered about 70 apps and tools, and one document described the best possible app, with the mistakes of the others fixed. An hour after the first message I asked for the app itself. The last change is from 9 November.

## Technologies

- [Swift](https://www.swift.org/) and [AppKit](https://developer.apple.com/documentation/appkit), with [SwiftUI](https://developer.apple.com/swiftui/) for the settings
- [Metal](https://developer.apple.com/metal/) to draw the snow
- Custom snow physics, with 37 automated checks
- [Remotion](https://www.remotion.dev/) for the launch video
- [Claude Code](https://claude.com/claude-code) with subagents, real mouse gestures and screen recordings

It is about 7,500 lines of code without any third-party libraries. In the heaviest snowfall it uses about 5% of one processor core on my laptop.

I did not write the code myself. I described how snow should feel, and sent it back until it did.

## Screens

The desktop in these pictures is staged for the launch video, with made-up windows. The snow is recorded from the real app.

A calm evening. Every window has its own snow, and a window in front hides the snow behind it.

![Snow on the desktop](/projects/snowsill/1-desktop.png)

The launch video, 20 seconds long. This one has sound.

![The launch video](/projects/snowsill/2-launch-video.webm)

The snow starts as a thin layer and grows while you work.

![The first snow](/projects/snowsill/3-first-snow.png)

Roll a ball, put another one on top, and a snowman wakes up.

![Building a snowman](/projects/snowsill/4-build-a-snowman.webm)

He gets a face, a carrot and two twigs.

![A snowman](/projects/snowsill/5-snowman.png)

Click him and his head falls off. Sorry.

![A snowman losing his head](/projects/snowsill/6-knock.png)

A snowball picks up the snow it rolls over and leaves a trench behind. There is no limit on its size.

![A big snowball](/projects/snowsill/7-big-snowball.png)

Flick and let go to throw it.

![Throwing a big snowball](/projects/snowsill/8-throw.webm)

A fast swipe sends the snow the way your hand goes. I found this one amazing in the first version, and asked to keep it exactly as it was.

![A fast swipe](/projects/snowsill/9-swipe.png)

Drag a window slowly and the snow stays on it. Shake it, and it does not.

![Shaking a window](/projects/snowsill/10-shake.webm)

The moment when the snow lets go.

![Snow flying off a window](/projects/snowsill/11-shaken-snow.png)

Close a window, and its snow falls on whatever is below.

![The snow of a closed window](/projects/snowsill/12-closed-window.png)

The same happens when a window goes to the Dock.

![Minimizing a window](/projects/snowsill/13-minimize.png)

Leave the mouse alone, and even the pointer gets a little hat.

![Snow on the pointer](/projects/snowsill/14-pointer.png)

The settings, with the snow at its heaviest.

![Settings](/projects/snowsill/15-settings.png)

Three ideas for the icon. The window in the middle won.

![Icon concepts](/projects/snowsill/16-icons.png)

## Retrospective

The night went great. The agent played with the snow like a person would, recorded the screen, looked at the frames and fixed what was wrong. The version in the morning was much better than the one in the evening.

It found and solved most of the weird physics on its own. The only thing it struggled with were spikes of snow behind the pointer. They came back several times, and it took multiple iterations until the snow stayed soft.

The launch video went through a similar process. The first version was 60 seconds long, then 31, then 20. A cozy app does not need an action film, but short and quick is what product videos on X look like, and it has a higher chance to catch an eye there.

I like the outcome for myself. But if I wanted to make an app for many people, I would need more people to test it. When the experience is the whole product, their feedback is the core of making it great.

## Future plans

Honestly, I do not use it anymore. It was a fun project for a week, and that is fine.

Snowsill will be free and open source, this winter and the next one. I do not intend to make money with it. There is no public download yet.

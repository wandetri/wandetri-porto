---
title: "GeoWise Feedback Garden: Every Piece of Feedback Grows a Tree"
slug: geowise-feedback-garden
date: 2026-12-08
updated: 2026-12-08
description: "How I turned a feedback form into a live 3D garden for GeoWise: visitors scan a QR code, leave a note, and watch it grow into a tree on the big screen in real time."
cover: /blog/images/geowise-feedback-garden-cover.jpg
header: /blog/images/geowise-feedback-garden-header.webp
headerAlt: "Animated GeoWise Feedback Garden with a glowing tree and its feedback message"
coverAlt: "The GeoWise Feedback Garden: a newly grown palm glowing next to the message it came from, with 101 voices planted"
tags: [Three.js, Supabase, Interactive Web]
author: "Wande Tricada"
featured: false
---

Nobody enjoys filling in a feedback form. You answer a few questions, press submit, and your words disappear into a spreadsheet you will never see again.

For **GeoWise**, our project for mapping future mining sites, I wanted feedback to feel like the opposite: something you can watch happen. So I built the **Feedback Garden**. Every note a visitor leaves is planted as a seed in a live 3D garden on the big screen, and grows into a tree in front of them.

## A garden that is always alive

![The Feedback Garden at rest: a landscape of white 3D trees on contour lines, the camera drifting to one tree and showing its feedback](/blog/images/geowise-garden-idle.webp "The garden at rest")

On the big screen, the garden is a landscape of white, line-drawn trees on dark ground. The ground is drawn with **contour lines**, the same language as GeoWise's own maps, so the garden feels like part of the product rather than a separate toy.

Even when nobody is giving feedback, the screen never stands still. The camera drifts slowly across the landscape and stops at one tree at a time, showing the note that planted it: the words, the name (or _Anonymous_), the kind of tree and the date. In the corner, a counter shows how many **voices have been planted**, next to a QR code and one line: **Scan to plant yours**.

## Leaving feedback takes a phone and a minute

![A visitor submits feedback on their phone, then looks up at the big screen as their new tree grows in the garden](/blog/images/geowise-feedback-phone.webp "From the phone to the big screen")

Visitors scan the QR code from the screen and the form opens on their phone. No app, no account. A few seconds after they submit, they can look up and see their own tree growing on the big screen.

![The GeoWise feedback form: a 1 to 5 rating, a feedback box, a name field with an option to stay anonymous, a Plant it button and a preview of a growing tree](/blog/images/geowise-feedback-form.webp "The feedback form")

The form asks for very little:

- **How was GeoWise?** A rating from 1 to 5.
- **Your feedback.** Up to 280 characters: what stood out, what we should improve.
- **Your name**, shown on the screen, or a switch to stay **Anonymous**.

Beside the form, a tree is already growing to show what is about to happen. The button does not say _Submit_. It says **Plant it**.

## When feedback arrives, a tree grows

![A new note arrives: a seed lands, a palm tree grows out of the ground in a green glow, and the note appears beside it](/blog/images/geowise-tree-grow.webp "A new tree for a new note")

The moment someone presses **Plant it**, the big screen reacts. The camera flies to an open spot, a seed drops into the ground, and a new tree grows out of it in a soft green glow, with the visitor's words appearing next to it. The note in this recording says it best: _"I love the animation when simulating the tree grows."_

That moment is the point of the whole project. The person who gave the feedback sees, within seconds, that their words landed somewhere, and everyone around the screen sees it too.

## How it works

The garden runs in the browser as a **three.js** scene: the contour landscape, the trees, the falling seed and the camera moves.

Each tree is generated, not drawn by hand. Its kind (a palm, an agave and others) and its shape vary, and the variation is **seeded from the feedback itself**, so every note grows its own tree, and the same note always grows the same tree.

New feedback reaches the screen through **Supabase realtime**. When a visitor submits the form, the new row streams straight to the display, which plants it at once. There is no server of my own to look after, which matters for something that has to keep running on a screen without anyone watching it.

## What happened

The garden filled up. It passed **100 voices planted**, each one a tree on the screen, from short thank-yous to real product ideas such as _"Perluas coverage use case penggunaan appsnya"_ (expand the app's use cases).

## What I took from it

- **Make the result visible.** People give better feedback when they can see where it goes.
- **Borrow the product's language.** The contour ground tied a playful idea back to GeoWise's maps.
- **Design the idle state.** A screen that keeps moving and showing other people's words invites the next person to scan.

Feedback is usually the last screen of a project. Here it became part of the experience itself.

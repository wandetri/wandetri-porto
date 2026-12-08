---
title: "SiviCare: A Chrome Extension That Made Vaccination Centers 4x Faster"
slug: sivicare-chrome-extension-vaccination-centers
date: 2026-12-08
updated: 2026-12-08
description: "How a small JavaScript extension removed double data entry between two COVID-19 vaccination systems in Central Java and cut waiting lines at vaccination centers."
cover: /blog/images/sivicare-chrome-extension-cover.jpg
coverAlt: "SiviCare's extension popup open over the SIVICO-19 vaccination dashboard, next to its settings screen and app icon"
tags: [Chrome Extension, JavaScript, Public Service]
author: "Wande Tricada"
featured: false
---

In 2021 I was working as IT staff for the Central Java Government. That year, much of the province's work revolved around one thing: getting people vaccinated against COVID-19 as quickly as possible.

At the vaccination centers, the bottleneck was not the vaccine, the nurses, or the venue. It was a keyboard.

## The same patient, typed twice

Every vaccination had to be recorded in two places: a national system and a provincial one. The two systems did not talk to each other, so administrators typed the same patient data into both, one field at a time.

On a quiet day that is only tedious. On a busy vaccination day it becomes the queue. Each extra minute at the registration desk is multiplied by every person still waiting outside, and every re-typed field is another chance for a typo to end up in an official record.

The proper fix would have been an official integration between the two systems. That kind of integration takes agreements, approvals and time, and the queues were happening that week.

## A tool that lives where the work happens

The administrators already did their work in Google Chrome, with both systems open in tabs. So instead of building a new system, I built a small layer on top of the ones they already used: a Chrome extension called **SiviCare**, written in JavaScript.

Its core feature was a **one-click smart data transfer**. Once a patient's data was in one system, the extension could carry it across to the other, so the administrator no longer had to read it from one screen and type it into the next.

![The SiviCare popup open over the SIVICO-19 vaccination dashboard, showing the active account and the active participant's fields](/blog/images/sivicare-popup.webp "SiviCare inside the browser")

The popup shows the **active account** and the **active participant**, with the fields that needed to move between systems, such as date of birth, gender, ticket number, phone number, address, temperature and blood pressure.

![The SiviCare settings screen with the second-dose date, vaccine brand, batch code and observation notes](/blog/images/sivicare-settings.webp "SiviCare settings")

A settings screen stores the values that repeat across a whole session, such as the date of the second dose, the vaccine brand, the batch code and the standard observation notes, so they are entered once instead of for every patient.

Because SiviCare worked inside the browser, it needed **no official integration** and no changes to either system.

## More than 4x faster

With SiviCare, the vaccination center's **service speed improved by more than 4x**. The repetitive typing disappeared, fewer errors made it into the records, and the long waiting lines cleared.

## Outside my job description

SiviCare was not part of my formal duties. I initiated it myself because I saw an urgent need: the queues and the double typing were a problem I could solve with code.

That is the part of the project I remember most. The technology was ordinary: JavaScript, a browser extension, a settings page. What made it useful was choosing to work inside the tools people already had, instead of waiting for a better system to arrive.

## What I took from it

SiviCare taught me how a simple, well-designed tool can create real-world impact. A few lessons I still apply:

- **Find the real bottleneck.** Here it was data entry, not the medical work.
- **Meet people where they already work.** Administrators did not have to learn anything new; they got one more button in a browser they already used.
- **Ship the practical fix now.** An official integration would have been the "correct" solution, but a working extension helped people during the weeks that mattered most.

It was a small project, but it showed me how directly a bit of code can turn a long line of people into a short one.

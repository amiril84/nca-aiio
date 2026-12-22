# NCA-AIIO Master Study Hub

**Live site → [nca-aiio.masaril.dev](https://nca-aiio.masaril.dev)**

An interactive, self-paced study website for the **NVIDIA-Certified Associate: AI Infrastructure and Operations (NCA-AIIO)** exam. Each lesson of the NCA-AIIO Coursera course becomes one illustrated web page, so you can learn by reading and looking at diagrams instead of rewatching videos. Every page is mapped to the official exam objectives, and the site includes full-length practice exams.

> **Unofficial study material.** This site is a personal study project. It is not affiliated with, sponsored by or endorsed by NVIDIA or Coursera. NVIDIA product names are trademarks of NVIDIA Corporation. Facts and product names are checked against NVIDIA's own websites, but always confirm details with the official exam page before you sit the exam.

---

## Contents

- [Who it's for](#who-its-for)
- [The exam at a glance](#the-exam-at-a-glance)
- [What's inside](#whats-inside)
- [Features](#features)
- [How to use it](#how-to-use-it)
- [Install it as an app (iPhone, iPad)](#install-it-as-an-app-iphone-ipad)
- [Suggested study plan](#suggested-study-plan)
- [Privacy and your data](#privacy-and-your-data)
- [How the site is built and updated](#how-the-site-is-built-and-updated)
- [Repository layout](#repository-layout)
- [Running it locally](#running-it-locally)
- [Feedback and corrections](#feedback-and-corrections)

---

## Who it's for

- People preparing for NCA-AIIO who **learn better by reading with visuals** than by watching video.
- Beginners in data centers and AI infrastructure. Basic IT literacy is assumed, and every AI, data center and NVIDIA term is explained in plain English the first time it appears.
- Anyone who has finished a Coursera lesson and wants a quick, testable recap of it without rewatching.

## The exam at a glance

| | |
|---|---|
| Format | 50 questions · 60 minutes · online, remotely proctored |
| Level | Associate (entry level) |
| Domains | **Essential AI Knowledge 38%** · **AI Infrastructure 40%** · **AI Operations 22%** |
| Objectives | 22 objectives (1.1–1.8, 2.1–2.10, 3.1–3.4) |

At associate level the exam tests concepts, what each component does, and choosing the right product or approach for a scenario. It does not test command-line syntax or spec-sheet memorization, and the pages are written with that in mind.

## What's inside

**28 lesson pages across all 14 course units, plus a final review**, grouped into the course's three sections:

| Section | Lessons |
|---|---|
| **1 · Introduction to AI** (Units 1–5) | L01.1 AI Transformation Across Industries · L02.1 Introduction to Artificial Intelligence · L03.1 Generative AI Overview · L04.1 Accelerating AI with GPUs · L05.1 AI Software Ecosystem |
| **2 · AI Infrastructure** (Units 6–12) | L06.1 Data Center and Cloud · L07.1 Compute Platform for AI · L07.2 GPUs and CPUs for AI · L07.3 Multi-GPU Systems · L07.4 Introduction to DPUs · L08.1 Networking for AI · L08.2 InfiniBand and Ethernet · L08.3 NVIDIA Networking Portfolio · L09.1 Storage for AI · L10.1 Energy Efficient Computing · L11.1 Reference Architectures · L12.1 AI in the Cloud Unit Overview · L12.2 Introduction to AI in the Cloud · L12.3 AI Use Cases in the Cloud · L12.4 AI in the Cloud Considerations · L12.5 Supported CSPs and Consumption Models · L12.6 NVIDIA Solutions in the Cloud |
| **3 · AI Operations** (Units 13–14) | L13.1 AI Data Center Management and Monitoring · L13.2 GPU Monitoring Metrics and Criteria · L14.1 Orchestration, MLOps, and Job Scheduling |
| **Final review** (Lessons 15–17, no video) | L15.1 Exam Cheat Sheet · L16.1 Master Case Study: Bank Kenari AI Factory (capstone: one fictional bank's AI factory, phase by phase) · L17.1 Common Failure Scenarios and Troubleshooting (14 failures: symptom, investigation, root cause, fix) |

**Practice exams**

| Exam | Questions | Status |
|---|---|---|
| Official Mock: NVIDIA course quiz | 25 (NVIDIA's own Coursera Module 4 questions, answers and explanations added) | Available |
| Mock exam 1 | 50 (all domains, 19 / 20 / 11) | Available |
| Mock exam 2 | 50 (all domains, new questions) | Available |
| Mock exam 3 | 50 (all domains, new concepts) | Available |
| Mock exam 4 (ChatGPT set) | 50 (outside set generated with ChatGPT; two case studies, choose-two/three) | Available |
| Mock exam 5 (Gemini set) | 50 (outside set generated with Gemini; two case studies, choose-two/three) | Available |
| Drill: Essential AI Knowledge | 64 (8 per objective) | Available |
| Drill: AI Infrastructure | 80 (8 per objective) | Available |
| Drill: AI Operations | 32 (8 per objective) | Available |

New lessons and exams appear on the hub as they are added.

---

## Features

### 1. The Master Study Hub (home page)

- **Exam overview:** the three domains with their weights, plus when the hub was last updated.
- **Lesson list in course order**, grouped by section and unit. Each card shows the lesson number, title, exam-domain chips, a one-line summary and the estimated reading time.
- **Search and filter** lessons by title or by exam domain.
- **Coverage map:** a grid of all 22 exam objectives against every lesson.
  - A filled dot means the lesson teaches the objective in depth; a ring means it only touches it.
  - A "Thin and gaps only" toggle shows the objectives that need extra reading.
  - A study note names the weakest objectives (for example, objectives taught in depth by only one lesson).
- **Practice exams section:** one card per exam with its question count, domains, your last score and date, and a **Resume** button when you have a paused attempt.
- **Direct links:** jump straight to a lesson or section from a bookmark or a chat message (see [Direct links](#direct-links)).

### 2. Lesson pages

Every lesson follows the same structure, so you always know where to look:

| Part | What you get |
|---|---|
| **Header** | Lesson number, unit, reading time, exam-domain chips with weights, objectives covered, and the date product names were last verified |
| **Lesson at a glance** | A short summary, three "after this page you can answer…" questions, and one big-picture diagram of the whole lesson |
| **Topic sections** | Plain-language explanations with an everyday analogy, at least one diagram per section (comparison tables, numbered flows, layered stacks, trees, bar charts, cycles), a concrete example and key-concept callouts. Slides are redrawn as clean diagrams. |
| **Source tags** | Every block is labelled **From the video** or **Added context**. Added context always links to an NVIDIA source. |
| **Interactivity** | Tabs, toggles, click-to-reveal and expandable **Go deeper** panels for optional detail |
| **Naming Watch** | Where the video uses an old, renamed or superseded product name, a table shows the current name, what changed, and which name(s) to recognize on the exam |
| **Key takeaways** | 5–10 standalone, testable statements |
| **Exam Angle** | How the lesson turns into exam points: an objective map (depth and priority), what the exam is really testing, "if the question mentions… → think…" cues, likely question patterns, a memorize-vs-understand list and links to related objectives |
| **Exam Traps** | Cards for wrong answers that look right: look-alike names (e.g. NVLink vs NVSwitch, MIG vs vGPU), wrong layer, training vs inference mix-ups, "possible" vs "best" answers, unit traps (Gb vs GB). Each card ends with a click-to-reveal quick check. |
| **Quiz** | 5–10 exam-style questions with instant feedback, an explanation for every option, a link back to the section, score, retry and shuffle |
| **Glossary** | Every term on the page, A–Z, with a search box, a plain definition, a category tag and a link to where it appears |
| **Sources** | Every NVIDIA page used for added context |

Each lesson has a **← Back to hub** link at the top.

### 3. Practice exams (study mode)

- **Built to the blueprint:** full mocks follow the exam's domain weights (19 / 20 / 11 questions) and cover every objective at least twice.
- **No timer:** study mode is for learning, not racing the clock.
- **Shuffled every attempt:** both the questions and the answer options.
- **Mixed question styles:** scenario, compare-and-contrast, trade-off, exam-trap and select-all questions. Select-all is a practice format and may not appear on the real exam.
- **Show answer:** see why the right answer is right *and* why each wrong option is wrong, with a link to the lesson section that teaches it. If you open the answer before choosing, that question isn't counted as correct.
- **Flag for review** and a **question navigator** to jump to any question.
- **Pause and resume:** your place is saved in your browser. **Cancel** discards the attempt.
- **Review before submitting:** see flagged and unanswered questions first.
- **Results:** score by domain and by objective, your weakest objectives, and every question with your answer, the correct one, and links to re-read the lesson section.
- **Focused retries:** retry all, wrong only, or flagged only.
- **Keyboard shortcuts:** `1`–`5` pick an option, `←` / `→` move between questions.

---

## How to use it

### Getting started

1. Open **[nca-aiio.masaril.dev](https://nca-aiio.masaril.dev)**. It works in any modern browser on desktop, tablet or phone, and there's nothing to install or sign up for.
2. Glance at the **exam overview** and the **coverage map** to see what the exam asks for.
3. Pick a lesson from the list, or use **search / domain filter** to find a topic.

### Reading a lesson

1. Start with **Lesson at a glance** and its big-picture diagram.
2. Read the topic sections. Open **Go deeper** panels only if you want extra detail; the core of each section is enough for the exam.
3. Check **Naming Watch** so old product names don't trip you up.
4. Read **Key takeaways**, then **Exam Angle** to see what the exam will actually ask.
5. Work through the **Exam Traps** cards and their quick checks.
6. Take the **Quiz**. If you miss a question, follow its link back to the section, then press retry.
7. Use the **Glossary** search whenever a term is unclear.

### Taking a practice exam

1. On the hub, scroll to **Practice exams** (or open `/#practice`) and press **Start**.
2. Answer each question, then press **Show answer** to read the explanation.
3. Flag anything you want to revisit. Press **Pause** to stop and come back later on the same browser.
4. Press **Review and finish**, check flagged and unanswered questions, then **Submit and see results**.
5. Study the **weakest objectives** list, re-read the linked lesson sections, and use **Retry wrong only**.

### Direct links

You can bookmark or share these:

| Link | Opens |
|---|---|
| `https://nca-aiio.masaril.dev/#l07-2` | Lesson 7.2 |
| `https://nca-aiio.masaril.dev/#card-l07-2` | The hub, with the Lesson 7.2 card highlighted |
| `https://nca-aiio.masaril.dev/#obj-2-9` | The coverage map, with objective 2.9 highlighted |
| `https://nca-aiio.masaril.dev/#practice` | The practice exams section |
| `https://nca-aiio.masaril.dev/quizzes/quiz#mock-1` | Mock exam 1 |
| `https://nca-aiio.masaril.dev/quizzes/quiz#mock-1-resume` | Resume your paused Mock exam 1 |

---

## Install it as an app (iPhone, iPad)

The hub is a Progressive Web App (PWA): you can put it on your Home Screen and it opens full screen, like an app, and works offline.

1. Open **[nca-aiio.masaril.dev](https://nca-aiio.masaril.dev)** in **Safari** (on iOS 16.4 or later, other browsers' Share menus can do this too).
2. Tap **Share**, then **Add to Home Screen**, then **Add**.
3. Open **NCA-AIIO** from your Home Screen.

The first time it opens while online, it saves every lesson, image and practice exam on the device, so you can study on a plane or without signal. When you're online it always loads the newest version of each page.

On Android or desktop Chrome/Edge, use **Install app** from the browser menu.

> **Note:** iOS keeps the Home Screen app's storage separate from Safari's. Quiz progress saved in Safari doesn't appear in the installed app, and the other way round.

## Suggested study plan

1. **One pass through the lessons in course order.** Do each lesson's quiz right after reading it.
2. **Fill the gaps.** Use the coverage map's "Thin and gaps only" view and read the lessons it points to.
3. **Take Mock exam 1** in study mode. Read every explanation, including the ones you got right.
4. **Fix weak objectives.** Re-read the lesson sections linked from your results, then retry wrong answers only.
5. **Take Mocks 2 and 3, then the outside sets (Mocks 4 and 5)** closer to exam day. Aim for a comfortable margin, not a bare pass.
6. **Final review:** skim Key takeaways, Exam Traps and Naming Watch across all lessons in the last day or two.

---

## Privacy and your data

- **No accounts, no sign-up, no server-side storage.**
- Quiz progress, paused attempts and scores are saved only in your browser's **localStorage**. They stay on that device and browser, and clearing your browser data removes them.
- Progress doesn't sync between devices or browsers. On iPhone and iPad, the Home Screen app and Safari also keep separate progress.
- A service worker saves the site's pages, scripts and images on your device so it works offline. Nothing about you is sent anywhere.
- The pages load web fonts from Google Fonts. Lesson links point to NVIDIA's public websites.

---

## How the site is built and updated

- **Plain static site:** HTML, CSS and vanilla JavaScript, with no framework and no build step. Diagrams are inline SVG/HTML/CSS and work on mobile and desktop.
- **Hosting:** [Cloudflare Workers static assets](https://developers.cloudflare.com/workers/static-assets/), served from the custom domain `nca-aiio.masaril.dev`.
- **How content is made:** each lesson page is built in a Claude Project from the lesson's video and transcript. Every NVIDIA product name and any added context is checked against NVIDIA's official websites, and each page follows one shared design system and the official exam objectives.
- **Release flow (two stages):**
  1. **Draft:** a new or updated page is first published as a private Claude artifact and reviewed there, as many rounds as needed.
  2. **Deploy:** once approved, the reviewed files are copied into the Master Study Hub, committed to this repository and pushed to `main`.
- **Installable and offline (PWA):** `public/manifest.webmanifest`, the icons in `public/icons/`, `public/pwa.js` (registers the service worker and shows the iPhone/iPad install hint on the hub) and `public/sw.js` (the service worker). **After adding or changing any page, question bank or image, run `python3 tools/pwa_sync.py`** before committing: it adds the PWA tags to every HTML page's `<head>` and refreshes the service worker's list of files to save offline and its version, so installed apps pick up the change.
- **Automatic deploys:** every push to `main` triggers a Cloudflare Workers Build, which runs `npx wrangler deploy` and publishes the `public/` folder. Changes are usually live within about a minute.

## Repository layout

```
.
├── public/                    # Everything the website serves
│   ├── index.html             # Master Study Hub (home page)
│   ├── manifest.webmanifest   # PWA manifest (name, icons, standalone display)
│   ├── sw.js                  # Service worker: offline cache (file list generated by tools/pwa_sync.py)
│   ├── pwa.js                 # Registers the service worker; iPhone/iPad install hint
│   ├── icons/                 # App icons (Home Screen, favicon)
│   ├── lessons/
│   │   ├── L01-1.html … L17-1.html   # One page per lesson part
│   │   └── img/               # Images used by lesson pages
│   └── quizzes/
│       ├── quiz.html          # Practice exam engine (study mode)
│       ├── bank/              # Question banks written for the site (mock-1.js … mock-3.js, drills)
│       ├── official/          # Official Mock: NVIDIA's course quiz (official.js)
│       └── extra/             # Outside mocks: mock-4.js (ChatGPT), mock-5.js (Gemini)
├── tools/
│   └── pwa_sync.py            # Run after content changes: PWA <head> tags + offline file list
├── wrangler.jsonc             # Cloudflare Workers config: static assets from ./public, custom domain
└── README.md
```

Lesson files follow the pattern `L{lesson}-{part}.html` with a two-digit lesson number (for example `L07-2.html` for Lesson 7.2). All links between pages are relative. The PWA files (manifest, icons, service worker) use root paths, so the site must be served from the root of its domain to install.

## Running it locally

There's no build step. Serve the `public/` folder with any static file server, for example:

```bash
git clone https://github.com/amiril84/nca-aiio.git
cd nca-aiio/public
python3 -m http.server 8080
# open http://localhost:8080
```

Or with Cloudflare's tooling, from the repository root:

```bash
npx wrangler dev
```

Using a local server rather than opening the files directly keeps the relative links and browser storage working the same way as on the live site.

## Feedback and corrections

Found a wrong fact, an outdated product name or a broken quiz question? Please [open an issue](https://github.com/amiril84/nca-aiio/issues) with the lesson number or question ID and a link to the NVIDIA source if you have one.

---

*Good luck with the exam!*

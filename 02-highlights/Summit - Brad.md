# Jacob Faarkrog Christensen & Brad Day — TLDR & Top Highlights

**Note:** Two talks recorded together (1:00 PM and 2:00 PM sessions).

---

## Jacob Faarkrog Christensen — Bang & Olufsen: From Noise to Intelligence

**Speaker:** Jacob Faarkrog Christensen, Customer Validation Lead, Bang & Olufsen

- **AI slashed feedback triage from 15-20 minutes to 1-3 minutes per submission** — an enormous efficiency gain for a 2,000-person company competing with giants.

- **Five-layer AI processing pipeline:** (1) auto-translation to English + grammar cleanup, (2) classification & priority scoring, (3) duplicate/similarity detection across the database, (4) automated device log collection, (5) environmental analytics (Wi-Fi setup, network config, connected devices). All within ~5 seconds of submission.

- **The customer should only need to say "I have feedback"** — everything else (product ID, software version, device logs, environment data) is collected automatically. Feedback should feel like stepping onto an escalator, not climbing a mountain.

- **AI categorization enables macro-level prioritization** — instead of guessing what to focus on, the team can see the top 3 issue categories across a release and focus resources accordingly.

- **Human review stays in the loop** — AI processes and summarizes, but a human does the final review. Jacob's taxi dispatcher anecdote drove this home: fully automated customer interactions still break in edge cases.

- **Transparency with testers** — AI-generated responses are labeled as such. Testers know when they're interacting with automation vs. a human.

---

## Brad Day — Implementing AI into the Centercode Platform

**Speaker:** Brad Day, Product Director, Centercode

- **Figma is dead (for them)** — zero design files created for the last 6 features. Brad downloads live platform pages, feeds them to Claude, and generates interactive prototypes in minutes instead of weeks.

- **"Is this what you meant?" disappeared** — the single biggest win. Engineers stopped asking clarifying questions because the prototype IS the specification. This previously plagued every handoff.

- **Non-technical product people can now prototype directly** — Brad has never written a line of code, but he's producing functional, inspectable prototypes that serve as the developer's source of truth.

- **AI-powered feedback splitting ships Monday** — testers submit raw "spaghetti" feedback (3 issues, 2 ideas, 1 praise in one blob), and AI automatically detects, categorizes, and creates separate submissions. Testers just write naturally.

- **Code-connected AI turned day-long investigations into minutes** — a support question about a file title character limit went from "ask a developer, wait a day, create a ticket" to "ask Claude, get the answer, create a detailed Jira ticket by 9:17 AM."

- **Customer-driven roadmap via AI** — Brad emailed customers asking for all their wishes, used AI to categorize responses, and the current roadmap is directly driven by actual customer requests for the first time.

- **AI's creative limitation:** it won't independently generate breakthrough designs from scratch. But give it direction (even a hand-drawn sketch) and it excels at executing on that vision.

- **A customer in the audience confirmed:** visible improvement in platform deliverables over the past 3-6 months — the internal AI transformation is showing up externally.

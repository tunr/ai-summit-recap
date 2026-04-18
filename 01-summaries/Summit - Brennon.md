# Brennan McEachran — The New (AI-Native) Software Factory

**Speaker:** Brennan McEachran, Technical Founder & Advisor (formerly Hypercontext)
**Talk:** Building, Testing, and Shipping at AI-Native Speed
**Time:** 3:00 PM

---

## Overview

Brennan delivered the most conceptually ambitious talk of the day — a first-principles argument for why the entire software development lifecycle needs to be rethought from the ground up, not just augmented with AI copilots. As a technical founder who has been studying the "new software factory" full-time for roughly 18 months, he brought a blend of engineering depth, startup experience, and provocative frameworks that challenged the room to think much bigger about what's coming.

## The Old Factory (The Current State)

Brennan started by acknowledging what most organizations recognize as their current process: plan, design, build, review, QA, release, learn, iterate. He argued this process exists not because it's optimal, but because it evolved from a single first principle: **human attention and human labor are scarce resources.**

We slice work into tickets to serialize tasks. We add ceremonies to coordinate people. We have checklists because people forget. We have code reviews because people make mistakes. Over time, we scale by adding more humans, which adds coordination costs, more process, and more tools.

The critical observation: **over time, organizations start confusing the artifacts for the work.** Jira stops being a means to ship software and becomes the work itself. Vendors arrive with best practices. A new vendor replaces the old one (he jokingly called Linear "the new Jira"). Eventually, "the factory produces more process exhaust than it does software."

## The Cargo Cult Warning

Brennan used the fascinating historical analogy of cargo cults — indigenous Pacific Islanders who, after World War II supply lines disappeared, built fake airstrips, wooden planes, and stick control towers, imitating the rituals they'd seen Americans perform, believing the rituals themselves caused the cargo to arrive.

His point: the software industry is at risk of the same thing. We've been performing our rituals (sprints, standups, code reviews, deployment ceremonies) for so long that we might confuse the rituals for the thing that actually produces value. AI copilots bolted onto existing processes are the modern equivalent of cargo cult behavior — the vendors showing up saying "don't worry, we'll just add AI to your existing workflow."

## The Co-Pilot Era Is a Red Herring

Brennan directly challenged the "AI copilot" approach as a transitionary phase, comparing it to skeuomorphic design in early iPhone apps (the yellow notepad icon for Notes, the CRT TV icon for YouTube). Those were helpful bridges to help people transition from physical to digital, but they weren't the destination.

Similarly, the current framing of "human in the loop with AI assistance" is useful today but is a distraction from where things are actually heading. His Canadian hockey analogy: **"Skate to where the puck is going, not where it is."**

## The New Physics of Software

Brennan identified three fundamental shifts that change the rules of the game:

### 1. Disposable Intelligence
Intelligence has historically been sacred, expensive, and hard-won. Now it's becoming cheap enough to treat as disposable. Instead of carefully crafting one solution, you generate 5, 10, 15 variations and throw most away. Exploration becomes aggressive because discarding is cheap. This is psychologically difficult — "historically, if I discarded someone's work, they would cry. Now you just throw things away all the time."

### 2. Scale with Electricity
The old factory scaled by adding people (with all the coordination costs, onboarding, and management overhead that entails). The new factory scales by turning up compute. You can scale instantly, run parallel workstreams, and then scale back to zero when done. No hiring, no firing, no onboarding. This is especially transformative for agencies and services businesses that historically had to hire/fire cyclically.

### 3. What's Left Is Taste
When generating "good enough" output becomes trivially easy, the scarce resource becomes knowing what "great" looks like. Taste — the ability to define what's good, what the customer needs, what the right direction is — becomes the most valuable skill. "The CEO will say they have taste, and they don't want to admit they don't."

## The SWE-Bench Chart: AI Capability Is on a Log-Linear Curve

Brennan presented a chart mapping the time an expert engineer takes to complete a task (Y-axis) against when AI models could complete that same task (X-axis). The data points tell a story:

- **GPT-3 era:** Could answer questions about code. Interesting but not useful.
- **GPT-4:** Started adding real value. Summarization became reliable.
- **O1 Preview / Reasoning models:** Major jump. "My wife hates the thinking feature. I'm like, no, you need the thinking."
- **Current era (Opus 4.6, Sonnet 4.6):** Can handle multi-hour engineering tasks.

The critical insight: **this is a log-linear curve.** The Y-axis spans from 12 seconds to 14+ hours on an exponential scale. The time horizon is doubling every 88.16 days. That's the pace.

His argument: **the frontier of AI capability is moving faster than any organization can redesign its workflows.** If it takes 120 days to change your software development lifecycle, by the time you're done, the AI has moved past where you optimized for. You're always optimizing for yesterday's AI.

## Company A vs. Company B

The competitive framing:
- **Company A** (most organizations today): Human-in-the-loop with AI assistance. 10x productivity. Great, genuinely better than yesterday.
- **Company B** (being founded right now): AI-first with humans interjecting when needed. Attaching themselves to the frontier curve. Potentially much more than 10x.

The difference: Company A is "enabling humans with AI." Company B is "enabling AI with humans." That's a fundamentally different architecture.

## The New Software Development Lifecycle

Brennan proposed a circular framework with the AI model at the center, connected to coding agents (Claude Code, Codex, Gemini Code), surrounded by what he calls "harness engineering" — the infrastructure that connects AI capability to real business value:

### 1. Aim
Define what you're building and why. This matters far more than before because you can't course-correct as easily when things move at AI speed. You need a clear bullseye — a precise definition of what "great" looks like, what constraints exist, and what proof of success means. "Probably the reason the icon for aiming is a target with a bullseye — it's the target that matters, not the archer."

### 2. Search (not "Build")
The paradigm shift: solutions already exist within the model's capability. You're not building — you're searching for the right solution. Like an Amber Alert search party: everyone spreads out, most paths find nothing, one person finds the kid. The "wasted" effort isn't wasted — it was necessary to find the solution. Throw multiple attempts at the problem. Most won't work. That's fine. Speed is the denominator in every metric that matters.

### 3. Prove
Verify that what you found is actually correct and good. Some things are easy to prove (tests pass, checks work). But how do you prove design quality? UX quality? The challenge: "The anxiety you feel when I say 'just ship it automatically if all checks pass' — that anxiety means you don't yet know how to prove your work is good. The better you get at proving, the faster you can go."

### 4. Ship
Largely solved by the SaaS era (CI/CD, feature flags, etc.). Not the bottleneck.

### 5. Sense
Give AI "eyes and ears" on production. If it can see logs, monitor errors, and detect issues, it can close the loop: sense a problem, aim at the fix, search for a solution, prove it works, and ship it — potentially before a customer even notices. "The first time a customer experiences a bug, it should already be fixed."

## Real-World Examples

### Auto-fixing production bugs (Brennan's own company)
- **Sentry** detects production errors, maps them to source code
- Auto-creates a **Linear** ticket with AI-described context
- **Code agent** picks up the ticket and attempts a fix before any human sees it
- The agent replicates the bug in a browser, verifies the fix, creates a PR
- PR gets automated review (tests pass, type checks pass, code quality checks pass, bot review)
- If everything passes, it merges automatically

On April 14th, his system used 7.1 million tokens. At market rate, that would be $17,000 — but the cost of the actual tokens was far less, and one fix resolved what would have been a 6-day engineering problem.

### Automated product analytics and experimentation
A daily report auto-analyzes Google Analytics against production data, compares the last 30 days against the prior 30, generates hypotheses, creates experiment tasks, and even produces video walkthroughs of proposed UX changes — all without human initiation. A human reviews the video and says "yeah, that's fine" or "no, try something else."

## On the Question of Taste

When asked "who is the keeper of taste in an organization?" Brennan pointed to the value of being **closest to the customer.** At his previous company, they had a "debt counter" in Slack — every time a competitor was mentioned, the debt went up, and the only way to pay it off was to talk to a customer. Engineers, product, marketing — everyone except sales and support had to go face-to-face with customers. His answer: taste comes from turning enough customer anecdotes into intuitive data — knowing in your gut what customers will love, based on deep exposure, not theoretical analysis. "If anecdotes and data disagree, it's a data problem."

## Key Quote

"If you're optimizing today's processes for today's AI, you're already behind. The frontier is moving faster than you can redesign your workflows."

# Rob Bridgman — Turning AI Disruption Into a Product

**Speaker:** Rob Bridgman, Product Director, Centercode
**Talk:** How Centercode Labs Turned AI Disruption Into a Product
**Time:** 11:00 AM

---

## Overview

Rob shared the story of how Centercode's marketing team faced an existential crisis when AI-powered search destroyed their content-driven lead generation strategy — and how they responded by using AI to build an entirely new category of interactive tools called "Labs." His talk was equal parts war story, practical playbook, and honest reflection on what worked, what didn't, and what he learned about the evolving relationship between product and engineering.

## About the Speaker

Rob is a Product Director at Centercode, but notably not an engineer — he's a psychology major from a school in Florida. His career started in emergency medicine (flight paramedic), which gave him a product mindset: assess the environment, combine it with the patient's presentation, make rapid decisions under constraints, and solve the problem. He joined Centercode about 2.5 years ago and has been deeply immersed in AI and ML throughout his career, including time in the defense sector.

## The Problem: AI Killed Content Marketing

For 20 years, Centercode's lead generation engine relied on content marketing: hundreds of blog posts, spreadsheets, templates, and educational resources about beta testing and customer validation. The play was simple — when someone Googled a question in their space, they'd find Centercode's content, read it, realize the topic was more nuanced than expected, read more, and eventually have a conversation with the team. Google provided massive, valuable organic traffic.

Then several things happened in rapid succession:

1. **ChatGPT launched (2022)** — Knowledge became a commodity. Anyone could generate content about anything.
2. **Content farms exploded** — Blogs got mass-produced by AI, cluttering search results.
3. **The New York Times effect** — Major publications started writing about niche topics (like beta testing) with no real expertise, but their domain authority pushed Centercode off page one.
4. **Google AI Overviews (2024)** — Google started answering questions directly at the top of search results. The answers weren't wrong, but they lacked nuance and context. Users got surface-level answers and never visited Centercode's site.

**The result:** 90% reduction in organic traffic in a very short period. The number one lead generation mechanism for 20 years simply stopped working.

Rob showed a real traffic chart for a single high-performing blog post: strong, consistent traffic for years, then a cliff when AI search rolled out. Multiply that across hundreds of posts, and the impact was devastating.

## The Spark: Build Interactive Tools, Not Static Content

During an on-site planning session in summer 2025, the team realized they needed to fundamentally rethink their approach:

- **Content consumed in different contexts loses its original value** — AI can repackage and serve it without attribution
- **They needed to deliver value differently** — not just inform, but let users interact with their knowledge
- **They needed to establish relationships** — create reasons for people to engage directly, not just read and leave

The idea: build interactive, AI-powered tools and "toys" that embed Centercode's 25 years of expertise into experiences that users can engage with directly. The irony of using AI to solve an AI-created problem wasn't lost on them.

## The Execution: From Concept to 30+ Apps in Two Weeks

### Day One: Just Build It
The original plan was to pitch the idea at a company kickoff meeting. But 15 minutes before the meeting, Rob convinced Luke and Chris to skip the pitch and just build something to show instead. Three of them huddled in a corner for 3-4 hours, building prototypes and "having a lot of fun." This spawned an internal competition that drove quality and speed.

### The First App: Bad Day Bot
Rob's first creation was an emotional, fun proof of concept: a tool where you could share that you'd had a bad day with a product, and it would respond with empathetic, relatable stories and suggestions. The goal wasn't utility — it was to make people feel connected. Built with V0 (Vercel's rapid prototyping platform), it demonstrated that the approach worked.

### Building the System to Build Systems
Recognizing they'd need many apps, they first built an orchestration layer — "a system to run the systems." This handled launching apps, generating SEO content, managing the app ecosystem, and providing a consistent design language. They invested significant time in this foundation before building individual apps.

### The Labs & Marks Initiative
To spread AI knowledge across the organization, they created paired teams (1 PM + 1 engineer) who built apps together. The initiative went through several rounds:
- Rob + CTO built an app together first, refining best practices
- Then spread to other pairs across the organization
- By the end: 50+ apps built, spreading AI muscle memory through the entire company
- Everyone learned key technologies: Vercel, Supabase, Neon Postgres, and various AI APIs

### The Results and Hard Lessons

**What worked:**
- Code quality from AI was surprisingly reliable — they expected to fix everything, but the generated code was largely solid
- The front-end design system (using shared components and templates) kept things consistent
- Fun competitions between builders drove quality and speed

**What didn't work:**
- **Product quality was the blind spot.** They assumed engineers would struggle and product people would easily adapt. The opposite happened. Engineers picked up AI coding quickly, but product people forgot the fundamentals: Are we solving a real user problem? Is this the right solution? Is this actually useful?
- ~50% of the apps got killed or significantly refactored. Some were just bad ideas. Some were people having fun without product discipline.
- This turned out to be incredibly valuable training — compressing years of product decision-making experience into weeks.

**Maintenance nightmares:**
- Early apps were built on individual Vercel deployments with iframes pulling them into the main site — "it worked, but it was probably too clever for its own good"
- Small things broke constantly: analytics tracking, design inconsistencies, vulnerability patches
- The infamous "academic moment" vulnerability hit them, and fixing it across all apps was painful
- They rebuilt the entire Labs platform from the ground up using a monorepo approach: shared components, no hacks, no bespoke UI elements, strict design system rules

### The Design System Philosophy

Rob articulated a key insight: **AI output is probabilistic; design systems are deterministic.** You can "sandwich" probabilistic AI results between deterministic guardrails (component libraries, design rules, shared packages) to keep things on track. This is essentially what Claude Code's planning mode does — plan deterministically, execute probabilistically, then verify.

Every UI element on the new Labs site uses predefined compositions. Build rules prevent using raw primitives. This keeps the AI-generated output consistent and maintainable.

### The Rebuilt Labs Platform

Launched about a month prior to the summit:
- 31% increase in visitors over 3 months
- But visitors alone wasn't the right metric — they switched to tracking Google-referred traffic specifically
- Google referral traffic showed a strong upward trend: exactly the metric that matters for lead generation
- Event promotion (like the AI Summit) is now a 2-minute task, not a multi-day project

## The Evolving PM-Engineering Relationship

Rob shared several observations about how the PM role is changing:

- **1.5 people run the entire Labs product** — Rob as PM and a partial engineering resource. The design system and AI tools provide the rest.
- **Product managers now merge to main** — Rob personally approves and merges code changes. He described the discomfort of this initially, but now sees it as having "real skin in the game." If he merges a bug, it's his responsibility.
- **You don't need to be an engineer, but you need engineering muscle memory** — understanding the tools, knowing how to ask the right questions, being comfortable with code concepts
- **AI conversations replace dashboards** — Instead of building analytics dashboards, Rob has conversations with AI agents that have access to Vercel logs and analytics. He asks goal-oriented questions ("How is this app performing? What should we focus on?") rather than "build me a dashboard."
- **Don't assume someone will check your work** — they weren't before AI, and they definitely won't now. Take ownership.

## Key Quotes

- "Version 1 is fast. Version 1 is what not to do. Don't skip version 1."
- "AI is a probabilistic outcome. Design systems are deterministic guardrails. Sandwich probabilistic results with deterministic ones and you'll stay on the rails."
- "I have the vision of what we want to build. Engineering is a resource that I can direct toward it."

## Q&A Highlights

- **On PM/engineering role blending:** Rob believes PMs won't replace engineers, but they'll start looking more like engineering managers — using patterns and tools to verify work rather than writing code directly. "Once you have a certain level of seniority, you stop doing the job and start managing the job."
- **On code review as a non-engineer:** They use automated security scanning, AI-powered PR reviews (Claude), and a set of specific review instructions. Plus QA testing on staged environments before merge.
- **On product quality gaps:** The main lesson was that building apps fast without product discipline leads to waste. They slowed down the launch cadence to ensure proper product thinking before building.

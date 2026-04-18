# Luke Freiler — The Next Generation of Product Validation: User Volley

**Speaker:** Luke Freiler, Co-Founder & CEO, Centercode
**Talk:** Don't Miss This — The Next Generation of Product Validation
**Time:** 4:00 PM (Closing Session)

---

## Overview

Luke closed the summit with the big reveal: **User Volley**, Centercode's entirely new, AI-first product validation platform. Built from the ground up over the course of roughly a year, this represents the most significant product launch in Centercode's 25-year history. The talk covered the strategic reasoning behind building it, the core design principles, a walkthrough of key features, and a live demo. This was the first public reveal — only one customer (Jacob from Bang & Olufsen) had seen it prior, the night before.

## The Strategic Context

Luke continued the story from his morning keynote. After the three brain-breaking conversations that shifted his thinking, he faced an internal dilemma: Centercode had recently committed 75% of its engineering resources to a multi-year codebase refactoring effort. The legacy code was making it harder to develop, but wasn't directly impacting customers. It was a necessary but painful investment.

After his epiphany day, Luke went to his CTO planning to "go to war" over abandoning the refactoring project. His argument: if code refactoring is hard now and will take 2 years, in 12-18 months AI will be able to handle it significantly better. Now is not the time to do a massive manual refactoring effort. Things are about to change.

To his surprise, the CTO was immediately on board — he'd already been diving into Cursor and AI-assisted development. They agreed to pivot and build something entirely new instead.

## The Market Challenges User Volley Addresses

Luke identified four converging pressures facing product teams:

1. **Team Compression** — Companies are reducing headcount, expecting remaining team members to do more with AI assistance. Budgets shrink, scopes stay the same.

2. **Role Collapse** — Specialist roles are being eliminated, their responsibilities absorbed by generalists (especially product managers). PMs are expected to pick up design, analytics, QA, and other skills that used to have dedicated owners.

3. **AI-Driven Engineering Risk** — Building products with AI is exciting but immature and unproven. Speed is up, but wisdom and proven processes haven't caught up. This creates risk.

4. **Novel AI-Powered User Experiences** — Products are now incorporating AI features that create entirely new interaction patterns. Customers are engaging with AI, not the carefully crafted interfaces teams spent years perfecting. No playbook exists for this.

**The net effect:** Smaller teams, more responsibilities, unproven processes, and novel experiences that no one has tested before. The reasonable response is anxiety — accountability for things outside your control.

## User Volley: Design Principles

### 1. Built on the Best Ideas of Centercode
Not a port of every feature from the old platform — only the best ideas, the things customers valued most, plus dramatic new capabilities. The goal was to be modern, fast, and delightful (inspired by Linear's approach to software design).

### 2. Opinionated but Flexible
More guided than the old platform for common use cases, but still adaptable for the mid-to-large enterprise customers with complex, sophisticated needs. If you want a simple, on-rails experience, it's there. If you need deep customization, room to run.

### 3. AI-First but Trust-Earned
Every AI feature is optional. Users can choose three levels of autonomy: (1) No AI, (2) AI suggests, human approves, (3) Full autonomy. This can be configured granularly — e.g., full autonomy for internal operations but human approval required for participant-facing communications. Luke believes this graduated trust model is essential for where the market is today, even if full autonomy is the eventual destination.

### 4. "Anything a Human Can Do, the Agent Can Do Too"
The system is designed so that every action a human can perform has an agent equivalent. Users pick and choose where they want AI involvement versus hands-on control.

### 5. Expanded Aperture
Same mission (connect companies to customers to build better products) but a much wider scope of methods: beta testing, dogfooding, usability studies, surveys, community engagement, developer programs, and more — all as selectable "blueprints."

## Key New Capabilities

### Full Agentic Platform
An AI agent can plan, configure, and run entire projects autonomously — or any subset of that. Granular autonomy controls let you decide: no AI, AI suggests and you approve, or full autopilot. This applies at every level: project-wide, per-phase, per-resource, per-communication channel.

### Synthetic + Human Participants
The headline feature: **User Volley combines real human testers with AI-generated synthetic participants.** You can create synthetic customer personas that match your target markets and have them complete surveys, test products, browse websites, and provide feedback alongside real users. The synthetics can be configured down to individual personas matching prior test participants.

Key details:
- Synthetics can test on mobile, web, and (soon) desktop
- Full chain-of-thought visibility into what synthetic testers are doing and thinking
- Human testers are transparent about the synthetic participation — it's positioned as expanding their impact
- Synthetic profiles can match specific target market demographics

### Universal Feedback Sources
Feedback can come from anywhere: surveys, direct participant input, website widgets, Slack channel imports, Reddit scraping, API integrations, and more. All sources feed through a unified "insight engine" that classifies, deduplicates, cleans, and routes feedback into appropriate insight types.

### True Global Testing
Full multilingual support: create surveys in any language, testers participate in their language, collaboration happens in each person's native language. Translation is automatic and transparent throughout.

### Blueprints (Project Templates)
Dozens of pre-built project types (beta test, dogfooding program, developer community, usability study, etc.) that come loaded with best practices and agent skills. The agent uses the blueprint to scaffold an entire project — phases, surveys, assignments, communications — based on minimal input from the user.

### Public/Private Flexibility
Every element can be public or private: anonymous surveys, open community discussions, or locked-down NDA-protected programs. This enables everything from closed beta tests to open customer engagement.

### Enhanced Privacy Controls
If an organization doesn't want project managers to see any AI activity, it can all be hidden. Critical for certain industries and compliance requirements.

### Device Cloud
A database of millions of products. Testers select what they own, rate quality/satisfaction, and the system automatically knows the technical specs. When recruiting, you can filter by capabilities (e.g., "Wi-Fi 7 devices") without testers having to specify technical details.

### Gamification
Badges, achievements, and engagement mechanics — optional but available for projects where tester motivation is important.

### Built-in Fulfillment
Physical shipment tracking, gift card distribution, incentive management — all handled within the platform without external systems.

### In-Platform Messaging
Full messaging system between project teams and participants, enabling more social/community-oriented engagement.

### Video Intelligence
Video scanning and querying: "Show me every moment where someone showed frustration while opening the box" — and the system generates a compilation video. Videos can be embedded in surveys, and video responses can be automatically extracted into insights.

### Redesigned Form Engine
Unified survey builder shared across recruiting, surveys, and feedback forms. AI-assisted creation ("I want a survey that asks about X with a 5-star rating") with real-time generation. Page breaks, video collection, conditional logic, task lists, and many previously-requested features now included.

### Massive API
Comprehensive API for integration with any external tool or workflow.

## Live Demo Highlights

Luke did a live demo showing:
- **Project creation from a single sentence:** "I want to run a beta test starting next week, 6 weeks, of a new razor headset" — the system selected the appropriate blueprint, identified insight types, loaded agent skills, and began scaffolding the full project with phases, resources, and assignments
- **Contextual intelligence:** Selecting "Europe" as a test region automatically loaded GDPR awareness and regional considerations into the agent's knowledge
- **48 resources auto-generated** in the background while the user could continue other work
- **Form builder:** Creating a complete survey by typing "I want a survey that asks about favorite things about Canada with a 5-star rating" — instantly generated with working elements
- **Participant experience:** Testers can submit feedback through structured forms or just naturally describe their experience (voice, text, video) and the system extracts and categorizes insights automatically
- **Confidence thresholds:** AI-classified feedback below a configurable confidence threshold goes to a human triage queue
- **Cross-project insights:** Insight types live at the program level and are inherited into projects, enabling cross-project analytics and deduplication (similar to Jira's screens concept)
- **Scoring system:** Project success, audience engagement, and impact scores with effort weighting for ROI analysis

## Timeline & Availability

- **Today:** First public reveal and demo
- **Immediate:** Private demos available (through Luke or Brad)
- **Coming weeks:** Customer beta testing program opens
- **Q3 2026 (Beginning of T4):** General availability
- **Existing platform:** Not going anywhere. Remains under active development with a strong team. Customers can migrate when ready, with grandfathering and no additional cost for the transition.
- **New customers:** Beta access available now, significant launch discounts planned
- **Managed services:** Available as a stopgap while customers evaluate the new platform

## Additional Context

Luke noted that the Chris Mitchell conversation (also recorded at the summit) influenced many of the features in User Volley — particularly around expanding beyond beta testing into broader customer engagement, community, and research use cases.

## Key Moment

When asked about insight types and cross-project analysis, Luke explained the architectural shift: in the old platform, each project had its own feedback types, making cross-project analysis very difficult. In User Volley, insight types are defined at the program level and inherited into projects, enabling the cross-project analytics and deduplication that customers have wanted for years.

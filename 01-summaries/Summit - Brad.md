# Jacob Faarkrog Christensen — Managing Product Feedback with AI at Bang & Olufsen
# Brad Day — Implementing AI into the Centercode Platform

**Note:** This transcript contains two consecutive talks recorded together.

---

## TALK 1: Jacob Faarkrog Christensen
**Title:** Managing Product Feedback with AI
**Speaker:** Jacob Faarkrog Christensen, Customer Validation Lead, Bang & Olufsen
**Time:** 1:00 PM

### About the Speaker & Company

Jacob works in the quality department at Bang & Olufsen, handling customer mobilization (their beta/feedback program). He has a background in psychology engineering — measuring user perception and using data-driven approaches to nudge customers toward intended product usage. B&O, founded in 1925 (celebrated their 100th anniversary in November 2024), is a luxury consumer electronics brand built around the philosophy of "luxurious, timeless technology" — products designed to last generations, not expire after 3 years.

### The B&O Product Philosophy

B&O's strategy centers on creating "magical moments designed for life." A compelling example: they reintroduced the Beogram 4000 (a 1975 LP player) by buying units back from customers, renovating them with modern technology, and reissuing them. Their products appreciate in value over time, like fine wine. The portfolio spans three categories: Stage (fixed installations), Flexible Living (portable Bluetooth products), and On-the-Go (headphones, earbuds).

### The Problem: From Noise to Intelligence

When Jacob started in 2021, the customer feedback program was entirely manual. Every new product introduction or software test generated overwhelming volumes of feedback that the team couldn't navigate efficiently. The core problems:

1. **Volume** — Too many testers, too much feedback to process. They couldn't navigate or prioritize what came in.
2. **Duplicate/Related Issues** — Feedback that was actually about the same issue would come in separately, and the team had no way to connect the dots. Engineers would waste hours investigating something already identified.
3. **Language Barriers** — B&O is Danish but operates globally. Feedback arrived in Chinese, Danish, and many other languages. Translation and context verification consumed significant time.
4. **Inconsistent Structure** — Everyone approaches feedback differently. Some write one line, others write essays. There was no standardization.
5. **Manual Triage** — Every ticket had to be triaged manually, often missing context, logs, or technical information. The back-and-forth between QA and development was a bottleneck.

**Before AI:** 15-20 minutes per piece of feedback just for triage.

### The AI-Powered Solution

B&O built a fully automated feedback processing pipeline using AI and internal scripts:

1. **Translation & Spelling/Grammar Correction** — The lowest-hanging fruit. Every submission is automatically standardized to English, with spelling and grammar corrected using B&O's documented best practices. Any language is translated automatically.

2. **Classification & Prioritization** — AI assesses incoming feedback using examples from a training database to assign an impact score and business priority (A, B, C, D). Upon submission, the team immediately knows whether something is urgent or can wait in the backlog.

3. **Similarity Detection** — AI generates keywords from each piece of feedback and queries the existing database (they use Jira) to find related or duplicate issues. There's a scoring algorithm underneath to avoid overwhelming the AI with too many matches while still catching genuine duplicates.

4. **Automated Log Collection** — When a tester reports an issue on a specific product, the system automatically collects device logs, software versions, and diagnostic data without the tester having to provide it manually.

5. **Environmental Analytics** — An advanced system report captures the tester's entire home setup: how products are connected, Wi-Fi bandwidth, network configuration, frequency interference, and more. This environmental context helps diagnose issues related to specific setups (e.g., their Multiroom technology performing poorly on certain network configurations).

6. **AI Summary & Status Update** — All components are synthesized into an automated comment/status update for the tester within ~5 seconds of submission. The system tells the tester what it detected and whether relevant logs were collected.

**After AI:** 1-3 minutes per piece of feedback (down from 15-20). The team now only does final review instead of full manual processing.

### The Human-AI Map

Beyond individual ticket processing, AI now categorizes and aggregates feedback at a macro level. Instead of the team guessing what to focus on, AI tells them the top 3 categories of issues across a release, enabling focused, data-driven prioritization rather than spray-and-pray approaches.

### The Customer Experience Philosophy

Jacob emphasized that the feedback experience should feel like stepping onto an escalator, not climbing a mountain. The tester's only job should be to say "I have feedback, please help me." Everything else — product identification, software version, device logs, environmental data — should be collected automatically. This aligns with B&O's brand philosophy of delivering a luxury, frictionless experience even in the feedback process.

### Key Results

- Feedback processing time reduced from 15-20 minutes to 1-3 minutes per submission
- Automated duplicate detection eliminates wasted engineering investigation time
- Subjective user feedback is now combined with quantitative device data for more actionable, packaged insights
- The team delivers more confident, structured feedback to development instead of "throwing balls everywhere"
- Full transparency with testers: AI-generated responses are labeled as such, and human review remains in the final step

### Q&A Highlights

- **On data volume vs. depth:** B&O follows the majority voice rather than the loudest individual. More data with appearance tracking helps them make better prioritization decisions. They focus resources carefully as a 2,000-person company competing against much larger players.
- **On transparency about AI:** Testers see that AI processed their feedback (labeled as a system prompt). The final human review step remains because "in this world of AI, we need to ensure we have a human touch."
- **On the taxi story:** Jacob shared a humorous anecdote about an AI taxi dispatcher that couldn't handle a non-standard address — reinforcing why the human element can't be fully removed.

---

## TALK 2: Brad Day
**Title:** Implementing AI into a Software Platform
**Speaker:** Brad Day, Product Director, Centercode
**Time:** 2:00 PM

### About the Speaker

Brad has been at Centercode for about 13 years. He started on the marketing side managing the Betamark community (~300,000 people worldwide) for nearly 6 years before transitioning to the product side around January 2021. He describes himself as someone without a technical background who has never written a line of code — but AI has given him "superpowers" that have fundamentally changed his role.

### Design Before AI: The Old World

Brad walked through the painful reality of pre-AI product design at Centercode:

- **Documentation-heavy process** — Every feature started with extensive documentation: problem statements, user stories, explanations of what's changing and why.
- **Figma files were massive and complex** — A combination of screenshots, wireframes, and annotations. Every designer built them slightly differently. They used color-coded conventions (purple = copy going into the platform, gray = a variable name, etc.) that were obscure even internally.
- **Annotations everywhere** — Pages covered in technical specs: validation messages, button behaviors, link destinations, font sizes, spacing rules. Brad called it "spaghetti."
- **Handoff friction** — After internal alignment (which itself took significant time), the design file went to engineering. This triggered a dreaded period called "definition and estimation" where developers had to: (1) make sense of the file, (2) understand the area of the codebase they might not have touched in ages, and (3) estimate effort — all tracked poorly in spreadsheets.
- **Progress demos were the bright spot** — Several weeks into development, seeing a working version for the first time was exciting but also surfaced tons of edge cases and gaps that flat Figma designs couldn't reveal.

### The AI-Powered Transformation

Brad discovered he could download actual pages from the Centercode platform (HTML + all associated files), feed them to Claude, and create functional prototypes that looked and behaved like the real product.

**The breakthrough process:**
1. Download a live page from the platform using the browser's "Save As" feature (gets HTML + CSS + assets)
2. Feed the files to Claude with instructions about what to change
3. Claude generates a working local prototype that mirrors the actual platform

**First test — Feature Store page redesign:**
- Started with the existing boring checkbox-based page
- Fed it to Claude and described what he wanted: cards layout, icons, better organization, product descriptions
- Within 5 minutes, had a functional prototype running locally in his browser
- Checkboxes worked, navigation worked, dropdowns worked — it was the actual site running locally
- The moment he felt "magic" was when Claude took his rough direction and redesigned the page in a way that was functionally identical but dramatically better looking

**Key benefits of the new approach:**
- **Speed** — Ideas go from concept to interactive prototype in minutes, not weeks
- **No more Figma** — Zero design files created for their last 6 features. Everything is prototyped directly.
- **Developer source of truth** — Developers can inspect the prototype to see exact font colors, sizes, spacing — all the details they previously needed from annotated Figma files
- **"Is this what you meant?" disappeared** — Engineers stopped asking clarifying questions because the prototype IS the expectation. This was the single biggest quality-of-life improvement.
- **Engaging other teams** — Instead of sending a massive Figma file to support, services, or other teams, Brad can share a link to an interactive prototype or record a quick walkthrough

**Design system for prototypes:**
After creating 5-6 individual page redesigns, Brad realized he needed a tracking system. He asked Claude to build a homepage that tracks all redesigns: title, status, link to prototype. This became his new design tool — Claude-built, managing Claude-built prototypes.

### AI-Powered Feedback Collection Innovation

Brad described a new feature (launching the following Monday) that reimagines feedback submission:

- **The problem:** Testers often submit "spaghetti feedback" — one submission containing 3 issues, 2 ideas, 1 praise, and 2 more issues all jumbled together.
- **The solution:** Let testers just submit raw, unstructured feedback. AI detects distinct pieces of feedback within it, categorizes each one (issue, idea, praise), presents them back to the tester for confirmation, and then creates separate, properly formatted submissions.
- **Shoutout to developer Dustin**, who created a clever testing approach with preset buttons for different feedback types (clean single issue, spaghetti multi-feedback, etc.) to rapidly test the AI extraction — showing how developers are now thinking more like product people.

### Connecting Tools with AI

Brad described how connecting AI to everyday tools (Jira, Slack, codebase) has been transformative:

- **Quick answers** — Instead of tracking down information across systems, just ask the AI: "What's happening with this ticket? When is this release coming?"
- **Acting on behalf** — AI can comment on Jira tickets, send Slack messages, create tasks
- **Read-only code access** — As a non-engineer, Brad can now ask "Why does this behave this way?" and get explanations from the codebase without pulling a developer off their work
- **The support ticket story** — A support person asked about a file title character limit. Previously: ask a developer, wait a day+, get an answer, maybe create a ticket. With AI: Brad asked Claude (connected to codebase), got the answer in minutes, identified the fix, and created a fully detailed Jira ticket by 9:17 AM. What would have been a day+ became minutes.

### Customer-Driven Roadmap

Brad sent an email to all Centercode customers asking for everything they wished was different — big or small. He used AI to categorize all responses, and this directly drove the current product roadmap. For the first time, he can confidently say the roadmap is directly driven by actual customer requests, processed and prioritized with AI assistance.

### Key Takeaways

- Features are being delivered far closer to product expectations than ever before
- Connecting AI to everyday tools turned day-long investigations into 10-minute tasks
- The team is moving significantly faster with higher quality output
- The "is this what you meant?" question has disappeared from engineering interactions

### Q&A Highlights

- **On AI's limitations in design:** AI isn't great at generating creative designs from scratch ("try something else" doesn't work well). But if you give it direction — even a hand-drawn sketch — it can produce excellent results. Direction + AI = great output.
- **On the new design process model:** Brad acknowledged the traditional design process (waterfall, double diamond, etc.) may need a new framework. He doesn't know what to call it yet, but the old models don't fully apply anymore.
- **Customer perspective from the audience:** A customer noted they've seen a "huge improvement" in the platform's deliverables over the past 3-6 months — confirming that the internal changes are translating to visible external quality.

// The projects, written once and rendered into the home page (featured cards) and the
// projects page (cards plus full case studies) at build time. Facts come from the owner;
// client products stay generic by the owner's decision. Nothing here is client data.

export interface Project {
  id: string;
  /** shown on the card: "01 / Client delivery" */
  kind: string;
  /** small badge at the top right */
  status: string;
  statusTone: "live" | "done" | "plan";
  title: string;
  summary: string;
  role: string;
  phase: string;
  tags: string[];
  featured: boolean;
  /** the illustration in the card preview (HTML, decorative) */
  preview: string;
  /** the case study on the projects page (HTML) */
  study: string;
}

const kanban = `<div class="pv">
  <div class="pv__side"><b>Events</b><i class="on"></i><i></i><i></i><i></i></div>
  <div class="pv__main">
    <p class="pv__title">Release board</p>
    <div class="pv__cols">
      <div><span>To do</span><em>Ticket types</em><em>Attendee export</em></div>
      <div><span>In UAT</span><em class="is-moving">Checkout flow</em><em>Reminders</em></div>
      <div><span>Done</span><em class="is-done">Event page</em><em class="is-done">Registration</em></div>
    </div>
    <div class="pv__meter"><span>Release readiness</span><i><b style="width:92%"></b></i><strong>Go</strong></div>
  </div>
</div>`;

const tickets = `<div class="pv">
  <div class="pv__side"><b>Tickets</b><i></i><i></i><i class="on"></i><i></i></div>
  <div class="pv__main">
    <p class="pv__title">Allocations</p>
    <table class="pv__table"><thead><tr><th>Seller</th><th>Issued</th><th>Sold</th><th>Remitted</th></tr></thead>
    <tbody><tr><td>Batch A</td><td>120</td><td>118</td><td><mark>Settled</mark></td></tr>
    <tr><td>Batch B</td><td>80</td><td>64</td><td><mark class="pending">Pending</mark></td></tr>
    <tr><td>Batch C</td><td>60</td><td>60</td><td><mark>Settled</mark></td></tr></tbody></table>
  </div>
</div>`;

const opsAi = `<div class="pv">
  <div class="pv__side"><b>Operations AI</b><i class="on"></i><i></i><i></i><i></i></div>
  <div class="pv__main">
    <p class="pv__title">Delivery overview</p>
    <div class="pv__stats pv__stats--3"><div><span>Tickets</span><strong>12</strong></div><div><span>Blocked</span><strong>3</strong></div><div><span>Review</span><strong class="rose">Pending</strong></div></div>
    <div class="pv__split">
      <div><span>Generated report</span><i></i><i></i><i></i><i class="short"></i></div>
      <div><span>Human review</span><em class="pv__btn">Approve</em></div>
    </div>
  </div>
</div>`;

const onboarding = `<div class="pv">
  <div class="pv__side"><b>Cards</b><i class="on"></i><i></i><i></i><i></i></div>
  <div class="pv__main">
    <p class="pv__title">New user setup</p>
    <div class="pv__flow">
      <span><b>Sign up</b>Step 1</span><span><b>Create card</b>Step 2</span><span><b>Add details</b>Step 3</span><span><b>Share</b>Step 4</span>
    </div>
    <div class="pv__meter"><span>Setup progress</span><i><b style="width:75%"></b></i><strong>3 of 4</strong></div>
  </div>
</div>`;

const serviceFlow = `<div class="pv pv--empty">
  <div class="pv__side"><b>ServiceFlow</b><i></i><i></i><i></i><i></i></div>
  <div class="pv__main"><p class="pv__title">Proposal in progress</p><p class="pv__note">Details to be published</p></div>
</div>`;

const journey = `<div class="pv">
  <div class="pv__side"><b>Members</b><i></i><i class="on"></i><i></i><i></i></div>
  <div class="pv__main">
    <p class="pv__title">Product journey</p>
    <div class="pv__flow pv__flow--steps">
      <span class="done"><b>Foundation</b>Specs</span><span class="done"><b>Transition</b>MVP</span><span class="done"><b>Reassess</b>Gaps</span><span class="now"><b>Stabilise</b>Now</span><span><b>Improve</b>Ongoing</span>
    </div>
    <div class="pv__stats"><div><span>Improved</span><strong>Routing · status logic</strong></div><div><span>Verified</span><strong class="rose">Live</strong></div></div>
  </div>
</div>`;

const campaign = `<div class="pv">
  <div class="pv__side"><b>Campaigns</b><i></i><i></i><i class="on"></i><i></i></div>
  <div class="pv__main">
    <p class="pv__title">Send pipeline</p>
    <div class="pv__flow">
      <span><b>Audience</b>List</span><span><b>Content</b>Template</span><span><b>Schedule</b>Queue</span><span><b>Deliver</b>SendGrid</span>
    </div>
    <div class="pv__stats"><div><span>SendGrid integration</span><strong class="rose">Investigating</strong></div><div><span>Stage</span><strong>Ongoing</strong></div></div>
  </div>
</div>`;

const lifeos = `<div class="pv">
  <div class="pv__side"><b>LifeOS</b><i class="on"></i><i></i><i></i><i></i></div>
  <div class="pv__main">
    <p class="pv__title">Today</p>
    <div class="pv__stats pv__stats--3"><div><span>Tasks</span><strong>4</strong></div><div><span>Habits</span><strong>3 of 5</strong></div><div><span>Up next</span><strong class="rose">Ep. 8</strong></div></div>
    <div class="pv__meter"><span>Saved in your browser</span><i><b style="width:100%"></b></i><strong>Private</strong></div>
  </div>
</div>`;

const LIFEOS_URL = "https://lorelairaras.github.io/LifeOS-Dashboard/";
const LIFEOS_REPO = "https://github.com/lorelairaras/LifeOS-Dashboard";

export const PROJECTS: Project[] = [
  {
    id: "membership-system",
    kind: "Client delivery · flagship",
    status: "Live",
    statusTone: "live",
    title: "Membership management system",
    summary:
      "I wrote its original foundation, then came back after a development transition to reassess and stabilise the MVP. That work is ongoing.",
    role: "Business Systems Analyst",
    phase: "Live; stabilisation ongoing",
    tags: ["Brownfield development", "Technical debt", "Frontend", "QA"],
    featured: true,
    preview: journey,
    study: `
<h3>Overview</h3>
<p>A membership platform for applications, approvals, payments and member accounts. I worked on it twice: first to lay its foundation, then to take the MVP another team had built and make it hold up in real use.</p>
<h3>The journey</h3>
<ol class="journey">
  <li><b>Foundation.</b> Requirements, documentation, workflows and the product structure.</li>
  <li><b>Transition.</b> Another team continued the build and delivered an MVP.</li>
  <li><b>Reassessment.</b> I returned, investigated how the system really behaved, and listed the functional, technical and documentation gaps.</li>
  <li><b>Transformation.</b> Clearer requirements, better UI and navigation, corrected routing, hardcoded behaviour replaced, and hands-on frontend work.</li>
  <li><b>Operational readiness.</b> Integration issues, manual QA, defect fixes and release verification.</li>
  <li><b>Continuous improvement.</b> Client feedback, iteration and stabilisation, still ongoing.</li>
</ol>
<h3>Challenges I inherited</h3>
<ul>
  <li>Documentation had fallen behind the built system.</li>
  <li>Hardcoded behaviour that should have come from data or business rules.</li>
  <li>Incomplete routes and unfinished workflows.</li>
  <li>Changing requirements, and limited time, so analysis, documentation, build and testing ran in parallel.</li>
</ul>
<h3>Technical work</h3>
<p>Database-backed features on Neon, payment verification with HitPay, and accounting reconciliation questions with NetSuite. I investigated and worked on these integration issues with the team; I didn't own each integration alone.</p>
<h3>Verified live</h3>
<ul>
  <li>A duplicate membership-type dropdown fixed and checked on the live system.</li>
</ul>
<h3>Improved, stabilisation ongoing</h3>
<ul>
  <li>Hardcoded status behaviour, routing, and access and workflow logic.</li>
</ul>
<h3>Reflection</h3>
<p>Finishing features isn't the same as having a reliable product. I now plan for maintainability, consistency and technical debt alongside new work. Broader stabilisation is still in progress.</p>`,
  },
  {
    id: "events-platform",
    kind: "Client delivery",
    status: "Live",
    statusTone: "live",
    title: "Events platform",
    summary:
      "Helped establish an event management platform from its first foundation to live use at real events, then improved it from what we saw there.",
    role: "Business Systems Analyst",
    phase: "Live; iterating on feedback",
    tags: ["Product foundation", "Stakeholders", "Operational validation", "Iteration"],
    featured: true,
    preview: kanban,
    study: `
<h3>Overview</h3>
<p>An event management platform for organising and running events. I helped set up its foundation and took it through testing into live use.</p>
<h3>What I did</h3>
<ul>
  <li>Analysed the event management process and turned it into workflows, system behaviour and functional requirements.</li>
  <li>Wrote the product and development documentation.</li>
  <li>Designed user workflows and worked on the interface and frontend implementation.</li>
  <li>Tested functionality, logged issues and supported validation.</li>
  <li>Joined stakeholder meetings, demos, onboarding and requirement discussions.</li>
</ul>
<h3>Watching it run</h3>
<p>I observed the platform during real events. Seeing people use it under pressure showed usability issues and workflow limits that never appeared in a test environment, and those findings fed the next round of improvements.</p>
<h3>Reflection</h3>
<p>Planning and building only count when they meet real users. Live operations are part of discovery, not the end of it.</p>`,
  },
  {
    id: "digital-business-card",
    kind: "End-to-end product",
    status: "Live",
    statusTone: "live",
    title: "Digital business card platform",
    summary:
      "A platform for creating and sharing professional details digitally. I was the main contributor from planning and documentation to frontend build and launch.",
    role: "Business Systems Analyst, primary contributor",
    phase: "Live, 2026",
    tags: ["End-to-end delivery", "Requirements", "UI/UX", "Frontend"],
    featured: true,
    preview: onboarding,
    study: `
<h3>Overview</h3>
<p>A digital business card platform: people create a card, add their details and share it. This is my clearest example of leading a product from concept to a working release as its primary contributor.</p>
<h3>What I did</h3>
<ul>
  <li><b>Planning:</b> set the product direction and organised the requirements.</li>
  <li><b>Analysis:</b> defined the features, user interactions and expected behaviour.</li>
  <li><b>Documentation:</b> wrote the functional specification and implementation guidance.</li>
  <li><b>UI/UX:</b> designed the workflows and the interface with usability in mind.</li>
  <li><b>Development:</b> built frontend features and functionality myself.</li>
  <li><b>Testing and delivery:</b> validated the features, fixed issues and took it to deployment.</li>
</ul>
<h3>Reflection</h3>
<p>Working every stage myself showed me how requirements, design, code and QA shape each other, and taught me to own a deliverable from start to finish.</p>`,
  },
  {
    id: "campaign-system",
    kind: "Client delivery",
    status: "Ongoing",
    statusTone: "plan",
    title: "Campaign management system",
    summary:
      "An email campaign platform I've recently joined: learning its workflows, finding usability improvements and investigating email delivery dependencies.",
    role: "Business Systems Analyst",
    phase: "Ongoing development",
    tags: ["Systems analysis", "Integrations", "SendGrid", "UI/UX"],
    featured: true,
    preview: campaign,
    study: `
<h3>Overview</h3>
<p>A platform for email campaigns and communication management, part of a wider family of connected products.</p>
<h3>What I'm doing</h3>
<ul>
  <li>Learning the campaign domain and how its workflows connect to the rest of the system.</li>
  <li>Finding usability and interface consistency improvements.</li>
  <li>Investigating issues with the SendGrid email integration and the dependencies behind reliable sending.</li>
  <li>Working with the relevant teams on fixes and ongoing development.</li>
</ul>
<p class="muted">This work is in progress. The integration issues are not yet resolved, and I don't claim campaign performance results.</p>`,
  },
  {
    id: "ticket-monitoring",
    kind: "Capstone",
    status: "Grade 93%",
    statusTone: "done",
    title: "Ticket monitoring system",
    summary:
      "A system for a university arts centre to track ticket allocation, sales and remittance. I coordinated it and led the documentation.",
    role: "Project coordinator, documentation lead",
    phase: "Completed, 2025",
    tags: ["Project coordination", "Workflows", "Documentation"],
    featured: false,
    preview: tickets,
    study: `
<h3>Context</h3>
<p>Our capstone project for the BSIT degree at Saint Louis University: a ticket monitoring system for a university arts centre. It was graded 93%.</p>
<h3>What I did</h3>
<ul>
  <li>Coordinated the project from planning to completion: scope, timeline and deliverables.</li>
  <li>Studied ticket allocation, sales tracking and remittance, then drew the workflows.</li>
  <li>Led the documentation: requirements, functional specifications and user guidance.</li>
</ul>
<h3>Outcome</h3>
<p>Graded 93%.</p>`,
  },
  {
    id: "lifeos",
    kind: "Personal project",
    status: "Live",
    statusTone: "live",
    title: "LifeOS",
    summary:
      "My own workspace in the browser: notes, tasks, job search, budget, habits, food, music, a watch-and-read tracker and a link library, with no account and no server.",
    role: "Product Owner / Builder",
    phase: "Live; adding features",
    tags: ["Product management", "Frontend", "QA", "Accessibility"],
    featured: true,
    preview: lifeos,
    study: `
<h3>Overview</h3>
<p>LifeOS is the workspace I use to run my week. It brings nested pages, a task board, a job pipeline, budget, habits and personal trackers into one place. Everything is saved in the browser, so there is no account to make and nothing leaves the device.</p>
<p><a href="${LIFEOS_URL}" target="_blank" rel="noopener">Open LifeOS</a> · <a href="${LIFEOS_REPO}" target="_blank" rel="noopener">Source code on GitHub</a></p>
<h3>How I ran it</h3>
<ul>
  <li><strong>Specs first:</strong> every feature has a written specification with requirement IDs, and every requirement maps to tests.</li>
  <li><strong>Independent review:</strong> each phase is reviewed by a reviewer who did not build it; findings and fixes go in a bug log.</li>
  <li><strong>Quality gates:</strong> type checks, linting, unit tests and browser tests on desktop and mobile run before anything ships.</li>
  <li><strong>Accessible by default:</strong> every colour theme is tested for WCAG 2.1 AA contrast; keyboard use and screen-reader labels are checked.</li>
</ul>
<h3>Built with</h3>
<p>React, TypeScript (strict), Tailwind CSS, Vite, Vitest and Playwright, hosted free on GitHub Pages.</p>
<h3>Reflection</h3>
<p>Keeping it browser-only made privacy simple and kept running costs at zero. The trade-off is that data lives on one device, so LifeOS makes backups easy to download and restore.</p>`,
  },
  {
    id: "ai-operations-assistant",
    kind: "Personal project",
    status: "Proposed",
    statusTone: "plan",
    title: "AI Operations Assistant",
    summary:
      "An AI-assisted internal operations platform designed to consolidate project updates, identify blockers and generate human-reviewed delivery reports.",
    role: "Product Owner / Project Lead",
    phase: "Discovery and planning",
    tags: ["AI implementation", "Automation", "Product management", "Analytics"],
    featured: true,
    preview: opsAi,
    study: `
<h3>The problem</h3>
<p>Delivery teams spend hours each week collecting updates from tickets, chats and meetings to write a status report. Blockers surface late because nobody has the full picture until the report is written.</p>
<h3>The idea</h3>
<p>An assistant that reads a team's tickets, drafts the weekly delivery report, lists likely blockers and shows the source of every line. Nothing is sent until a person reviews and approves it.</p>
<h3>Principles</h3>
<ul>
  <li><strong>Human in the loop:</strong> the AI drafts, a person approves. No report leaves without review.</li>
  <li><strong>Traceable:</strong> every statement links to the ticket or update it came from.</li>
  <li><strong>Safe data:</strong> the prototype uses sample data only, never real client data.</li>
  <li><strong>Measured:</strong> drafts are checked against a written evaluation checklist before anyone relies on them.</li>
</ul>
<h3>Next steps</h3>
<ul>
  <li>Write the requirements and the evaluation checklist.</li>
  <li>Build a small prototype on sample data.</li>
  <li>Test the drafts with two delivery leads and record where they disagree with the AI.</li>
</ul>
<p class="muted">Status: proposal, in discovery and planning. Guided by the NIST AI Risk Management Framework and ISO/IEC 42001 for responsible AI use.</p>`,
  },
  {
    id: "serviceflow",
    kind: "Personal project",
    status: "Proposal",
    statusTone: "plan",
    title: "ServiceFlow",
    summary:
      "A second proposal in progress. The problem, users and scope will be published here once they are written up.",
    role: "Product Owner",
    phase: "Writing the proposal",
    tags: ["Product management", "Workflow design"],
    featured: false,
    preview: serviceFlow,
    study: `<p>The full proposal is being written. Check back soon, or <a href="mailto:lorelairaras@gmail.com?subject=ServiceFlow">ask me about it</a>.</p>`,
  },
];

const toneLabel: Record<Project["statusTone"], string> = { live: "is-live", done: "is-done", plan: "is-plan" };

/** One card, as in the project card design: kind and status, preview, title, summary, role and phase, tags, link. */
export function projectCard(p: Project, i: number, href: string): string {
  return `<article class="pcard" aria-labelledby="pc-${p.id}">
  <p class="pcard__top"><span class="mono">${String(i + 1).padStart(2, "0")} / ${p.kind}</span><span class="pcard__status ${toneLabel[p.statusTone]}">${p.status}</span></p>
  <div class="pcard__preview" aria-hidden="true">${p.preview}</div>
  <h3 id="pc-${p.id}">${p.title}</h3>
  <p class="pcard__summary">${p.summary}</p>
  <dl class="pcard__facts"><div><dt>My role</dt><dd>${p.role}</dd></div><div><dt>Current phase</dt><dd>${p.phase}</dd></div></dl>
  <ul class="pcard__tags">${p.tags.map((t) => `<li>${t}</li>`).join("")}</ul>
  <a class="pcard__link" href="${href}#${p.id}">View project documentation <span aria-hidden="true">↗</span><span class="sr-only">: ${p.title}</span></a>
</article>`;
}

/** The full case study block on the projects page. */
export function projectStudy(p: Project, i: number): string {
  return `<article class="study" id="${p.id}" aria-labelledby="st-${p.id}">
  <header class="study__head">
    <p class="pcard__top"><span class="mono">${String(i + 1).padStart(2, "0")} / ${p.kind}</span><span class="pcard__status ${toneLabel[p.statusTone]}">${p.status}</span></p>
    <h2 id="st-${p.id}">${p.title}</h2>
    <p class="pcard__summary">${p.summary}</p>
    <dl class="pcard__facts"><div><dt>My role</dt><dd>${p.role}</dd></div><div><dt>Current phase</dt><dd>${p.phase}</dd></div></dl>
    <ul class="pcard__tags">${p.tags.map((t) => `<li>${t}</li>`).join("")}</ul>
  </header>
  <div class="study__preview pcard__preview" aria-hidden="true">${p.preview}</div>
  <div class="study__body">${p.study}</div>
</article>`;
}

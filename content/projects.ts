// The projects, written once and rendered into the home page (featured cards) and the
// projects page (cards plus full case studies) at build time. Facts come from the resume;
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

const flow = `<div class="pv">
  <div class="pv__side"><b>Members</b><i></i><i class="on"></i><i></i><i></i></div>
  <div class="pv__main">
    <p class="pv__title">Application flow</p>
    <div class="pv__flow">
      <span><b>Apply</b>Member</span><span><b>Review</b>Admin</span><span><b>Approve</b>Admin</span><span><b>Pay</b>Member</span><span><b>Access</b>Account</span>
    </div>
    <div class="pv__stats"><div><span>Roles mapped</span><strong>Member · Admin</strong></div><div><span>Output</span><strong>Spec + wireframes</strong></div></div>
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

export const PROJECTS: Project[] = [
  {
    id: "events-platform",
    kind: "Client delivery",
    status: "Shipped",
    statusTone: "live",
    title: "Events platform launch",
    summary:
      "Took a client's standalone events platform from backlog to launch day, through UAT, live fixes and handover.",
    role: "Business Systems Analyst, delivery lead",
    phase: "Launched, 2026",
    tags: ["Delivery", "UAT", "Release coordination", "Jira"],
    featured: true,
    preview: kanban,
    study: `
<h3>Context</h3>
<p>A client needed its standalone events platform (event pages, registration, ticket types, checkout and reminders) ready for launch. Client work stays private, so this case study describes the work, not the product.</p>
<h3>What I did</h3>
<ul>
  <li>Kept the Jira backlog and feature priorities in order across stakeholder reviews.</li>
  <li>Wrote UAT scenarios from the agreed requirements and guided the client through testing.</li>
  <li>Chased live issues with developers and QA, then checked each fix against its requirement.</li>
  <li>Handed over with demos, walkthroughs and user guides.</li>
</ul>
<h3>How I worked</h3>
<p>My aim was that every requirement had acceptance criteria before build, every UAT scenario traced back to a requirement, and every fix was retested against its scenario. The method is shown, on a fictional project, in the <a href="../samples/#uat">UAT test plan</a> and the <a href="../samples/#release">release checklist</a>.</p>
<h3>Outcome</h3>
<p>The platform launched in 2026 and was handed over with guides the client's team could use on their own.</p>`,
  },
  {
    id: "membership-system",
    kind: "Client delivery",
    status: "Live",
    statusTone: "live",
    title: "Membership management system",
    summary:
      "From stakeholder interviews to a live system: workflows, a Confluence specification, Figma wireframes, then sprints, UAT and launch.",
    role: "Business Systems Analyst",
    phase: "Live, 2026",
    tags: ["Discovery", "Process mapping", "Specification", "UAT"],
    featured: true,
    preview: flow,
    study: `
<h3>Context</h3>
<p>A membership organisation needed one system for applications, approvals, payments and member accounts. I worked on it from discovery and planning through development, testing and launch.</p>
<h3>What I did</h3>
<ul>
  <li>Interviewed stakeholders and mapped the workflows, user roles and data flows.</li>
  <li>Documented the specification in Confluence.</li>
  <li>Turned the requirements into Figma wireframes for applications, approvals, payments and account access.</li>
  <li>Helped with sprint planning, Jira tracking and UAT through to launch.</li>
</ul>
<h3>How I worked</h3>
<p>I mapped the process first, then wrote one requirement per behaviour with Given/When/Then scenarios, so design and development started from the same picture. See the method in the <a href="../samples/#process">process map</a> and <a href="../samples/#spec">functional specification</a> samples.</p>
<h3>Outcome</h3>
<p>The system is live, built from that specification and those wireframes.</p>`,
  },
  {
    id: "digital-business-card",
    kind: "Internship project",
    status: "Internship",
    statusTone: "done",
    title: "Digital business card onboarding",
    summary:
      "Helped improve onboarding for a digital business card product, covering the path from sign-up to a first shared card.",
    role: "Business Systems Analyst",
    phase: "Onboarding improvements, 2026",
    tags: ["Onboarding", "User flow", "UX", "Requirements"],
    featured: true,
    preview: onboarding,
    study: `
<h3>Context</h3>
<p>A digital business card product lets people create a card, add their details and share it. New users needed a clearer path from sign-up to their first shared card. This was my internship project; the product stays unnamed, as with all client work here.</p>
<h3>What I did</h3>
<ul>
  <li>Helped improve the onboarding flow for new users, from sign-up to a first shared card.</li>
</ul>
<h3>How I worked</h3>
<p>I look at a flow step by step before suggesting screens, the same way I map a process. See the method in the <a href="../samples/#process">process map</a> sample.</p>`,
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
    featured: true,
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

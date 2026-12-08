export type Service = {
  slug: string
  cardTitle: string
  cardBody: string
  title: string
  description: string
  eyebrow: string
  intro: string[]
  fit: string[]
  includes: string[]
  delivery: string[]
}

export type Concept = {
  slug: string
  title: string
  tag: string
  image: string
  imageWidth: number
  imageHeight: number
  alt: string
  summary: string
  description: string
  problem: string
  approach: string[]
  wouldInclude: string[]
}

export type Project = {
  slug: string
  title: string
  tag: string
  image: string
  imageWidth: number
  imageHeight: number
  alt: string
  summary: string
  description: string
  imageCaption: string
  overview: string
  does: string[]
  stack: string[]
  liveUrl: string
}

export const services: Service[] = [
  {
    slug: 'mvp-to-saas',
    cardTitle: 'SaaS Product Development',
    cardBody: 'Multi-tenant SaaS platforms with auth, billing, dashboards and analytics, built to scale from day one.',
    title: 'MVP to SaaS for startups',
    eyebrow: 'SaaS product development',
    description:
      'Muazzam Future Tech takes a startup from a focused MVP to a multi-tenant SaaS product, with accounts, billing and a production path.',
    intro: [
      'A first version should prove the product, not imitate a company that already has a thousand customers. We help founders ship a narrow SaaS MVP, then grow it into a multi-tenant product with accounts, permissions, billing and an admin view that the team can actually operate.',
      'The work covers the product decisions as well as the code: who the first users are, what they pay for, and which parts can wait. We would rather launch a smaller product that is honest about its scope than a demo that looks finished and is not.',
    ],
    fit: [
      'Founders turning a service or spreadsheet into software people can log into',
      'Teams that need tenant isolation, roles and a billing model before they scale',
      'Products that have outgrown a no-code prototype and need a maintainable codebase',
    ],
    includes: [
      'Product framing, user flows and a written scope for the first release',
      'Authentication, organisations, roles and a basic admin area',
      'Subscription or usage billing wired to a provider such as Stripe',
      'The core workflow, dashboards and the empty, error and loading states around them',
      'A deployment path, error monitoring and a handover the team can run',
    ],
    delivery: [
      'A staging URL you can click through before anything is called finished',
      'Source code in a repository your organisation owns',
      'Weekly demos against the agreed scope, with changes written down',
      'A short handover covering how to deploy, where data lives and what is still out of scope',
    ],
  },
  {
    slug: 'agentic-ai',
    cardTitle: 'Agentic AI as a Service',
    cardBody: 'Autonomous AI agents that research, decide and act across your tools, deployed and managed by us.',
    title: 'Agentic AI for support and operations',
    eyebrow: 'Agentic as a service',
    description:
      'Agentic AI for support and operations. Muazzam Future Tech designs agents that draft, look up and act in your tools, with human handoff.',
    intro: [
      'An agent is useful when it takes a real slice of work off a team: reading a support ticket, gathering the account context, drafting a reply, and stopping when a person should decide. We design that boundary first, then connect the models and tools around it.',
      'This is a service, not a chatbot pasted onto a website. We agree the jobs the agent may do, the systems it may touch, how a human takes over, and how you can see what it did. We do not publish automation percentages we cannot show.',
    ],
    fit: [
      'Support teams that want drafts, sorting and suggested replies before a full handover',
      'Operations teams with repeatable work across a CRM, inbox or internal database',
      'Leaders who want an agent in production with monitoring, not a one-off prototype',
    ],
    includes: [
      'A written map of triggers, allowed actions and cases that must go to a person',
      'Agents for support, research, reporting or back-office documents',
      'Connections to the tools you already use, with the least access that still works',
      'Logs, evaluation notes and a way to review what the agent sent or changed',
      'A monthly operating rhythm for prompts, tools and failure cases',
    ],
    delivery: [
      'A pilot on a narrow queue or workflow, measured against the cases you choose',
      'A record of actions the agent took, so a lead can audit them',
      'Documented handoff rules and the accounts the agent is allowed to use',
      'A review after the pilot that says what to keep, change or turn off',
    ],
  },
  {
    slug: 'ai-automation',
    cardTitle: 'AI Automation & Integrations',
    cardBody: 'Connect LLMs to your CRM, support desk and internal data to eliminate repetitive work.',
    title: 'AI automation and integrations',
    eyebrow: 'Automation',
    description:
      'Muazzam Future Tech connects language models to your CRM, support desk and internal data so repetitive steps do not need a new tab.',
    intro: [
      'Not every workflow needs an autonomous agent. Often the useful version is smaller: a model that classifies incoming mail, drafts a CRM note, or turns a document into structured fields a person approves.',
      'We connect those steps to the systems you already run and leave a clear point where a person confirms anything that would be costly to get wrong.',
    ],
    fit: [
      'Teams copying the same facts between a CRM, inbox, spreadsheet and helpdesk',
      'Operations that want a model in the loop without giving it open-ended control',
      'Companies that already have the data, but not the glue',
    ],
    includes: [
      'A short audit of the workflow, the systems and the steps a person must still own',
      'Integrations with CRMs, support desks, document stores and internal APIs',
      'Classification, extraction, drafting and routing, with an approval step where it matters',
      'Failure handling for timeouts, bad inputs and provider outages',
    ],
    delivery: [
      'The automation running on a real queue or folder, not only in a demo',
      'A diagram of the data flow and which vendor stores what',
      'Tests for the unhappy paths we agreed to cover',
    ],
  },
  {
    slug: 'web-and-mobile',
    cardTitle: 'Custom Web & Mobile Apps',
    cardBody: 'Fast, accessible web and mobile applications using React, Next.js and modern native stacks.',
    title: 'Custom web and mobile apps',
    eyebrow: 'Product engineering',
    description:
      'Custom web and mobile applications from Muazzam Future Tech, built with React and Next.js, with accessible interfaces and a clear release path.',
    intro: [
      'Some products are not SaaS platforms and do not need an agent. They need a fast, accessible application: a customer portal, an internal tool, or a mobile app with a small set of jobs done well.',
      'We build those with React and Next.js for the web, and a native or cross-platform stack when a store app is actually required. The interface is part of the engineering work, not a layer added at the end.',
    ],
    fit: [
      'Organisations replacing a fragile internal tool or a paper process',
      'Products that need a public web app, a signed-in portal, or both',
      'Teams that want one partner for the interface and the API behind it',
    ],
    includes: [
      'Interface design in the codebase, with keyboard and screen-reader basics covered',
      'Responsive web apps, and a mobile app when the product needs one',
      'APIs, data models and authentication matched to the people using them',
      'Performance work so the first screen is not waiting on a huge image or script',
    ],
    delivery: [
      'A reviewable build on a staging URL or device',
      'Source in your repository and a short note on how to run it',
      'A list of browsers and devices we checked',
    ],
  },
  {
    slug: 'cloud-devops',
    cardTitle: 'Cloud & DevOps',
    cardBody: 'Secure, observable infrastructure with CI/CD, serverless deployments and cost optimisation.',
    title: 'Cloud and DevOps',
    eyebrow: 'Infrastructure',
    description:
      'Cloud and DevOps from Muazzam Future Tech: CI, staging and production, logging, and infrastructure a team can explain and afford.',
    intro: [
      'A product is not finished when the feature works on a laptop. We set up the path from a pull request to a staging environment and then to production, with logs, backups and access that more than one person understands.',
      'The aim is a system the team can operate. We prefer a smaller, well-explained setup over a diagram full of services nobody wants to own.',
    ],
    fit: [
      'Teams about to take a product from a single server to a proper release process',
      'Products that need separate staging and production, with secrets kept out of the repo',
      'Groups whose cloud bill or deploy process has become guesswork',
    ],
    includes: [
      'CI pipelines, preview or staging deploys, and a production release step',
      'Hosting on a platform such as Vercel or AWS, chosen for the product rather than habit',
      'Logging, error reporting and a basic backup or restore note',
      'A pass over access, secrets and the obvious cost drivers',
    ],
    delivery: [
      'A pipeline you can watch, with the steps written down',
      'Staging and production separated, and who can deploy each one',
      'A short runbook for the failures we expect: a bad release, a full disk, an expired secret',
    ],
  },
  {
    slug: 'product-design',
    cardTitle: 'Product Design & UX',
    cardBody: 'Research-led UI/UX, design systems and prototypes that turn complex products into simple flows.',
    title: 'Product design and UX',
    eyebrow: 'Design',
    description:
      'Product design and UX from Muazzam Future Tech: flows, prototypes and interface systems for SaaS products and AI tools.',
    intro: [
      'We design the path through a product before, or alongside, the build. That means the jobs a person is trying to do, the screens those jobs need, and a prototype you can react to while changing it is still cheap.',
      'For AI products, the design work includes the uncertain moments: what the person sees while a model is working, how they correct it, and how the product behaves when it should not guess.',
    ],
    fit: [
      'Teams with a working product that has become hard to explain',
      'Founders who need a clickable prototype before committing to a full build',
      'Products where the AI output needs a careful place in the interface',
    ],
    includes: [
      'Flows for the main job, including empty, error and waiting states',
      'A clickable prototype or a design system started in the product, not only in a slide',
      'Interface writing that says what happens next',
      'A build-ready handoff when engineering is part of the same engagement',
    ],
    delivery: [
      'A prototype or screens you can share with a colleague or a first user',
      'Notes on what we heard and what we chose not to design yet',
      'Files or components your team can keep using after the engagement',
    ],
  },
]

export const projects: Project[] = [
  {
    slug: 'smart-student-performance',
    title: 'Smart Student Performance System',
    tag: 'Final year project · Education',
    image: '/images/work-smart-student.webp',
    imageWidth: 941,
    imageHeight: 625,
    alt: 'Administrator dashboard of the Smart Student Performance System, with student, risk, prediction and grade summaries, plus shortcuts to add a student, enter marks, record attendance and run predictions.',
    summary:
      'A web system for teachers and administrators to keep student records, attendance and marks in one place, with a running letter grade and an early risk flag.',
    description:
      'Smart Student Performance System keeps student records, attendance and marks together, calculates a letter grade from quizzes, assignments, midterm and final, and uses a Random Forest model to flag each student as low, medium or high risk before the final paper.',
    imageCaption:
      'Administrator dashboard from the project. The counts on screen are that environment’s own figures.',
    overview:
      'Teachers and administrators use one system for student records, attendance and marks. A running letter grade is calculated from quizzes (15%), assignments (15%), the midterm (30%) and the final (40%). A Random Forest model then estimates the final result from the work already done and flags each student as low, medium or high risk before the final paper.',
    does: [
      'Student records, daily attendance and marks for quizzes, assignments, the midterm and the final',
      'A letter grade that follows those four weights: 15%, 15%, 30% and 40%',
      'A Random Forest estimate of the final result from work already completed',
      'A low, medium or high risk flag for each student before the final paper',
      'Dashboard, grades, analytics and reports, with model training and cohort predictions',
    ],
    stack: [
      'Next.js for the web application',
      'NestJS for the API',
      'MySQL for the records',
      'Python Flask service for the Random Forest model',
    ],
    liveUrl: 'https://smart-std.netlify.app/',
  },
]

export const concepts: Concept[] = [
  {
    slug: 'analytics-workspace',
    title: 'Analytics workspace',
    tag: 'Concept · SaaS',
    image: '/images/work-saas.webp',
    imageWidth: 1200,
    imageHeight: 655,
    alt: 'Illustrative mockup of a laptop on a desk showing charts for revenue, users and conversion. This is a concept image, not a client product.',
    summary: 'A concept for a multi-tenant analytics product: shared dashboards, roles and subscription billing.',
    description:
      'A concept study for a multi-tenant analytics SaaS. Illustrative only. Muazzam Future Tech has not shipped this under a client name.',
    problem:
      'Growing B2B teams often outgrow a shared spreadsheet of metrics. They need each customer in their own space, with roles for who can view or export data, and a way to charge for the workspace. This study sketches that product. It is not a launched service, and it is not connected to any analytics company with a similar idea.',
    approach: [
      'One workspace per customer, with invites and roles instead of a single shared login',
      'A small set of dashboards for the first release, rather than a builder that tries to chart everything',
      'Billing attached to the workspace so a trial can become a subscription without a second tool',
    ],
    wouldInclude: [
      'Organisation accounts, roles and an audit-friendly activity view',
      'Dashboard pages backed by a warehouse or the product’s own database',
      'Stripe billing, a staging environment and a handover the client’s team owns',
    ],
  },
  {
    slug: 'support-operations-agents',
    title: 'Support operations agents',
    tag: 'Concept · Agentic AI',
    image: '/images/work-agent.webp',
    imageWidth: 1200,
    imageHeight: 655,
    alt: 'Illustrative diagram of a central AI node linked to workflow icons. This is a concept image, not a deployed client system.',
    summary: 'A concept for agents that sort support work, draft replies and hand the risky cases to a person.',
    description:
      'A concept study for support and operations agents. Illustrative only. No automation rate is claimed because this is not a live client system.',
    problem:
      'Support queues fill up with questions that follow a pattern, mixed with a few that need a person immediately. This study shows how we would split that work: the agent gathers context and drafts, and a teammate sends or takes over. The picture is a diagram, not a screenshot of a system running for a client.',
    approach: [
      'Start with one queue and a written list of intents the agent may handle',
      'Draft in the helpdesk. Do not send to a customer until a person approves, until the pilot says otherwise',
      'Log every action so a lead can see what the agent read and what it proposed',
    ],
    wouldInclude: [
      'A helpdesk integration with the minimum permissions required',
      'Handoff rules for billing, legal, safety and angry or unclear threads',
      'A review after the pilot using the team’s own tickets, not a made-up success rate',
    ],
  },
  {
    slug: 'personal-finance-app',
    title: 'Personal finance app',
    tag: 'Concept · Mobile',
    image: '/images/work-mobile.webp',
    imageWidth: 1200,
    imageHeight: 655,
    alt: 'Illustrative mockup of two phones showing a sample balance and a spending chart. The figures and dates are placeholder art, not customer data.',
    summary: 'A concept for a consumer finance app with balances, spending groups and transfers. The screens are sample art.',
    description:
      'A concept study for a personal finance app. The phone screens are generic mockups with sample figures, not a shipped client product.',
    problem:
      'Consumer finance apps have to earn trust before they add anything clever. This study looks at a small app for balances, spending groups and transfers, with room for insights once the basics are solid. The phones in the image show sample art, including a made-up balance. They are not a customer’s account and they are not a product called by any other company’s name.',
    approach: [
      'Design the everyday tasks first: see the balance, understand a category, move money',
      'Treat insights as an extra layer a person can open, not a number the app invents on the home screen',
      'Plan for security reviews, consent and a regulated partner before any real money moves',
    ],
    wouldInclude: [
      'An accessible mobile interface and a clear explanation of what data leaves the phone',
      'Authentication, device checks and a path for a person to export or delete their data',
      'A build that stops at the edge of regulated activity until a licensed partner is in place',
    ],
  },
]

export function getService(slug: string) {
  return services.find((service) => service.slug === slug)
}

export function getConcept(slug: string) {
  return concepts.find((concept) => concept.slug === slug)
}

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}

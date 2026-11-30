/**
 * Every word on the site lives in this file.
 *
 * Edit text here and the pages, meta tags, social image, favicon, and
 * sitemap all update. To rebrand under a company name later, change
 * `brand.name` (and `brand.initials`). Components never hard-code copy.
 */

export const brand = {
  /** The wordmark in the header and footer, and the name used in page titles. */
  name: "Gokul Muralidharan",
  /** Used for the favicon and the photo placeholder. */
  initials: "GM",
  /** The person behind the brand. Keep this as your own name even after a rebrand. */
  person: "Gokul Muralidharan",
  role: "AI consultant",
  location: "New York City",
};

export const links = {
  /**
   * Your Calendly or Cal.com link, for example "https://cal.com/yourname/intro".
   * While this is empty, every "Book a call" button goes to the /contact page.
   */
  bookingUrl: "",
  email: "gokulmuralidharan26@gmail.com",
  linkedin: "https://www.linkedin.com/in/gokul-muralidharan/",
};

export const seo = {
  title: "Gokul Muralidharan | AI Consultant in New York City",
  description:
    "AI consulting and implementation for small businesses. I'm an AI consultant in New York City who builds and runs AI agents and automations that take repetitive work off your team's plate. Book a free intro call.",
  /** What search engines are told you offer (structured data only, not shown on the page). */
  services: ["AI consulting", "AI implementation", "AI automation", "AI agents", "AI chatbots"],
  /** The line shown on the social sharing image. */
  ogHeadline: "Less busywork. More time for the work that grows your business.",
};

export const cta = {
  book: "Book a free intro call",
  bookShort: "Book a call",
};

export const nav = [
  { label: "Services", href: "/#services" },
  { label: "How it works", href: "/#process" },
  { label: "About", href: "/#about" },
  { label: "FAQ", href: "/#faq" },
];

export const hero = {
  eyebrow: "I build and run AI for founders and small businesses",
  /** Wrap a phrase in *asterisks* to set it in italics, in a softer tone. */
  headline: "Less busywork. More time for the work that *grows your business.*",
  sub: "I build AI agents and automations that take the repetitive admin off your team's plate. You get the hours back.",
  secondary: { label: "See how it works", href: "#process" },
  facts: [
    "Based in New York City",
    "You work with me directly",
    "The first call is free",
  ],
  /**
   * The animated illustration beside the headline. It types each request,
   * shows a result, then moves to the next sample. Every figure is made up
   * and the card is labeled as sample data. Keep that label if you change
   * the numbers. Add or remove samples freely; keep three stats in each.
   */
  demo: {
    sampleLabel: "Sample data",
    summaryLabel: "Summary",
    actionLabel: "Suggested next step",
    tabsLabel: "Choose a sample",
    pauseLabel: "Pause the animation",
    playLabel: "Play the animation",
    samples: [
      {
        tab: "Marketing",
        request: "Write my weekly marketing report",
        title: "Monday marketing report",
        meta: "Written by your marketing agent. Ready at 7:00 am.",
        stats: [
          { label: "Ad spend", value: "$4,120", note: "flat" },
          { label: "Leads", value: "86", note: "up 12" },
          { label: "Cost per lead", value: "$47.90", note: "down 14%" },
        ],
        summary:
          "Leads rose 16% while spend held flat. The search campaign drove most of the gain. One ad set spent $310 and brought in no leads.",
        action: "Pause the spring promo ad set",
        actionButton: "Approve",
      },
      {
        tab: "Sales",
        request: "Follow up with this week's new leads",
        title: "Lead follow-ups",
        meta: "Drafted by your sales agent. Waiting for your review.",
        stats: [
          { label: "New leads", value: "14", note: "this week" },
          { label: "Drafts ready", value: "14", note: "in your voice" },
          { label: "Asked for pricing", value: "3", note: "rate sheet added" },
        ],
        summary:
          "Every lead from the website form has a personal reply drafted. Three asked about pricing, so their replies include your rate sheet.",
        action: "Send 14 follow-up emails",
        actionButton: "Approve",
      },
      {
        tab: "Billing",
        request: "Chase my overdue invoices",
        title: "Overdue invoices",
        meta: "Checked by your billing agent every morning.",
        stats: [
          { label: "Overdue", value: "6", note: "invoices" },
          { label: "Amount owed", value: "$18,400", note: "in total" },
          { label: "Oldest", value: "47", note: "days late" },
        ],
        summary:
          "Six invoices are past due. A polite reminder is drafted for each one. Two of these clients have paid late three months in a row.",
        action: "Send 6 payment reminders",
        actionButton: "Approve",
      },
      {
        tab: "Support",
        request: "Sort today's customer messages",
        title: "Inbox summary",
        meta: "Sorted by your support agent at 5:00 pm.",
        stats: [
          { label: "Messages", value: "52", note: "today" },
          { label: "Answered", value: "41", note: "from your FAQ" },
          { label: "Need you", value: "3", note: "flagged" },
        ],
        summary:
          "41 routine questions were answered from your FAQ. Eight are waiting on a refund decision. Three need a reply from you personally.",
        action: "Review the 3 flagged messages",
        actionButton: "Open",
      },
    ],
  },
};

/**
 * The fellowship badge, shown with the Claude mark in the hero and the
 * About section. Set `show` to false to hide it everywhere.
 */
export const credential = {
  show: true,
  name: "Claude Corps",
  short: "Claude Corps fellow, inaugural cohort",
  detail:
    "Selected for the inaugural cohort of Claude Corps, a fellowship from Anthropic and CodePath for forward deployed AI engineers.",
};

export const problems = {
  label: "The problem",
  title: "You already know where the time goes.",
  intro:
    "Most owners I talk to don't need convincing that AI matters. They need someone to make it do real work inside their business.",
  items: [
    {
      title: "Your week disappears into admin.",
      body: "Reports, follow-ups, data entry, scheduling. None of it is why you started the business, and all of it still has to get done.",
    },
    {
      title: "Everything waits on you.",
      body: "Your team needs your answer, your approval, or your spreadsheet before anything moves. You have become the bottleneck.",
    },
    {
      title: "Good people are stuck on copy and paste.",
      body: "You pay skilled staff to move numbers between tools and rewrite the same emails. They could be doing work that brings in money.",
    },
    {
      title: "You tried AI and nothing changed.",
      body: "A chat window on its own doesn't save much time. The payoff comes when AI is wired into how your business already runs.",
    },
  ],
};

export const services = {
  label: "Services",
  title: "Three ways to work with me",
  items: [
    {
      name: "AI audit",
      body: "I sit down with you and map how your business actually runs. Then I show you where AI will save the most time and money, ranked by payoff. You leave with a clear plan, whether or not you build it with me.",
      points: [
        "A map of your current workflows",
        "A ranked list of what to automate first",
        "A fixed quote for anything you want built",
      ],
    },
    {
      name: "Custom agents and automations",
      body: "I build the tools and plug them into the software you already use. For example, a marketing agent that pulls your campaign numbers every Monday and writes the report for you. I test it on your real work before your team relies on it.",
      points: [
        "Built around the tools you already pay for",
        "Tested on real work before launch",
        "Training so your team knows how to use it",
      ],
    },
    {
      name: "Ongoing support",
      body: "A monthly retainer to keep everything running well. I fix what breaks, tune what could be better, and build the next thing when you're ready.",
      points: [
        "Maintenance and fixes",
        "Tuning as your business changes",
        "New builds when you need them",
      ],
    },
  ],
};

export const process = {
  label: "How it works",
  title: "Three steps. No long contracts to get started.",
  steps: [
    {
      name: "Intro call",
      body: "A free call. You tell me how your business runs and what eats your time. I tell you honestly whether AI can help. If it can't, I'll say so.",
    },
    {
      name: "Audit",
      body: "I look closely at your workflows and tools, then hand you a short plan. It lists what to automate, in what order, and what each piece is worth to you.",
    },
    {
      name: "Build and support",
      body: "I build the first automation, test it with your team, and put it to work. After launch I stay on to maintain it and build what comes next.",
    },
  ],
};

export const example = {
  label: "Example project",
  /** Shown as a small tag. Change to "Sample scenario" if you swap in a hypothetical. */
  tag: "Real project",
  title: "An assistant that answers member questions, so people don't have to.",
  client: "Florida Blue Key, a student leadership organization at the University of Florida",
  parts: [
    {
      heading: "The problem",
      body: "The organization serves more than 6,500 members. The same questions kept landing in the leadership team's inbox, and every one was answered by hand.",
    },
    {
      heading: "What I built",
      body: "An AI assistant on the organization's website. It answers member questions right away, using the organization's own documents and records as its source. I kept improving it based on what members actually asked.",
    },
    {
      heading: "The result",
      body: "Manual support requests dropped by 70%. Members get answers in seconds, and the leadership team got that time back.",
    },
  ],
  stats: [
    { value: "70%", label: "fewer manual support requests" },
    { value: "6,500+", label: "members served" },
  ],
};

export const about = {
  label: "About",
  title: "Hi, I'm Gokul.",
  /**
   * Put a photo in /public (for example /public/gokul.jpg) and set this to
   * "/gokul.jpg". While it is empty, the site shows a placeholder.
   */
  photo: "/gokul.jpg",
  photoAlt: "Portrait of Gokul Muralidharan",
  paragraphs: [
    "I'm an AI consultant based in New York City, and I don't stop at advice. I build the tools that take repetitive work off your plate, so you and your team can spend time on the work that matters.",
    "I have a computer science degree from the University of Florida and a background in product and engineering. At GE Vernova I worked on automated executive reporting. At Fidelity National Information Services I built dashboards and reports for banking teams. I'm also a Claude Corps fellow, a program from Anthropic and CodePath, where I help a nonprofit put AI to work in its daily operations.",
    "I work directly with every client. When you book a call, you talk to me. When something gets built, I build it.",
  ],
};

export const faq = {
  label: "FAQ",
  title: "Questions owners ask me",
  items: [
    {
      q: "How much does it cost?",
      a: "It depends on what you need, so I don't publish a price list. The intro call is free. After the audit you get a fixed quote for each build, so you know the full cost before you commit to anything. Ongoing support is a flat monthly fee.",
    },
    {
      q: "How long does it take?",
      a: "An audit usually takes one to two weeks. A first automation is often live a few weeks after that. Bigger projects take longer, and I'll give you a timeline along with the quote.",
    },
    {
      q: "What happens to my data?",
      a: "Your data stays yours. I only access what a project needs, and I'm glad to sign an NDA before we start. I build with business-grade AI services that do not use your data to train their models. Anything I build for you is yours to keep.",
    },
    {
      q: "Do I need technical staff?",
      a: "No. I handle the technical side from start to finish. All I need is someone who knows how the work gets done today, and that's usually you or a manager. I also train your team to use whatever I build.",
    },
    {
      q: "What if AI isn't a good fit for my business?",
      a: "Then I'll tell you on the intro call. Some problems are better solved with a simpler tool or a change in process. I'd rather say that up front than sell you something you don't need.",
    },
  ],
};

export const finalCta = {
  title: "Find out what AI can *take off your plate.*",
  body: "Book a free intro call. Tell me where your time goes, and I'll tell you what I'd automate first.",
  emailPrompt: "Prefer email?",
};

export const contact = {
  metaTitle: "Contact",
  metaDescription:
    "Book a free intro call or send a message. I reply to every message myself.",
  title: "Let's talk about your business.",
  intro:
    "The fastest way to start is a free intro call. If you'd rather write, use the form and I'll reply myself, usually within one business day.",
  bookHeading: "Book a call",
  bookBody: "Pick a time that works for you.",
  emailHeading: "Email",
  form: {
    name: "Your name",
    email: "Email",
    company: "Company",
    companyHint: "Optional",
    message: "What would you like help with?",
    messageHint:
      "A sentence or two is plenty. What takes up too much of your time?",
    submit: "Send message",
    sending: "Sending",
    success: "Thanks. Your message is on its way, and I'll reply soon.",
    error:
      "Something went wrong and your message did not send. Please email me directly at",
    subject: "New message from your website",
  },
};

export const footer = {
  line: "AI consultant in New York City. I build and run AI for small businesses.",
};

const details = {
  "rd-suite": {
    heroTitle: "Business, beautifully organised.",
    heroDescription: "Billing, clients, payments and performance brought into one calm workspace — so you can spend less time managing work and more time moving it forward.",
    primaryEyebrow: "Effortless billing",
    primaryTitle: "From quotation to paid, without the chase.",
    primaryText: "Create polished GST invoices, track every payment and follow up at the right moment. R&D Suite keeps the entire revenue journey visible in one place.",
    storyEyebrow: "A single source of truth",
    storyTitle: "Know your business at a glance.",
    storyText: "See today’s collections, upcoming follow-ups and pending payments without reconciling another spreadsheet. Every number connects back to a client and an invoice.",
    workflow: [
      ["Set up your business", "Add your company details, clients, services and tax preferences with guided onboarding."],
      ["Bill and follow up", "Send branded invoices, record payments and let timely reminders keep cash flow moving."],
      ["Make clearer decisions", "Use live revenue and client reports to understand what is working and where to focus next."],
    ],
  },
  "rd-agency-hub": {
    heroTitle: "Your agency, in perfect sync.",
    heroDescription: "Campaigns, content, approvals, people and reports in one shared workspace — built around the real rhythm of a growing marketing agency.",
    primaryEyebrow: "Approvals without the chase",
    primaryTitle: "Move every campaign forward, together.",
    primaryText: "Share the right creative with the right client, collect clear feedback and turn approvals into action without searching through scattered chats.",
    storyEyebrow: "Clarity for every client",
    storyTitle: "One view from brief to result.",
    storyText: "Give every campaign a home for its brief, assets, owners, deadlines and outcomes. Your team sees what needs attention, and clients see progress without asking for an update.",
    workflow: [
      ["Shape the campaign", "Bring briefs, channels, budgets and deliverables into a shared campaign plan."],
      ["Create and approve", "Assign work, track revisions and collect client approvals with a visible audit trail."],
      ["Report the impact", "Turn live campaign activity into polished updates and meaningful performance reports."],
    ],
  },
  "rd-communication-channel": {
    heroTitle: "Good work starts with clarity.",
    heroDescription: "A private digital workplace for conversations, tasks, announcements and attendance — helping your whole team stay informed, aligned and accountable.",
    primaryEyebrow: "Conversations with context",
    primaryTitle: "Less noise. More momentum.",
    primaryText: "Keep decisions inside the right channel, turn messages into owned tasks and make important updates easy to find long after the conversation ends.",
    storyEyebrow: "One connected team",
    storyTitle: "Everyone knows what’s next.",
    storyText: "From daily stand-ups to company announcements, your team gets one dependable place to communicate and coordinate — whether they sit together or work apart.",
    workflow: [
      ["Create your team space", "Organise channels by department, project or location and bring your people together."],
      ["Turn talk into action", "Assign tasks, share files and keep every decision connected to the work it belongs to."],
      ["Build a steady rhythm", "Use check-ins, announcements and shared documents to keep everyone aligned."],
    ],
  },
};

export function getProductDetail(product) {
  return details[product.slug] ?? {
    heroTitle: product.tagline,
    heroDescription: product.description,
    primaryEyebrow: "Designed for daily work",
    primaryTitle: "Everything your team needs, in one place.",
    primaryText: product.summary,
    storyEyebrow: "Clarity by design",
    storyTitle: "A simpler way to move work forward.",
    storyText: product.description,
    workflow: [
      ["Set up your workspace", "Configure the product around your team, workflow and goals."],
      ["Bring work together", "Give your people one clear place to collaborate and make progress."],
      ["Keep improving", "Use shared visibility and practical insights to refine the way you work."],
    ],
  };
}

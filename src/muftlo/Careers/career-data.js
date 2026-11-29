import { getSiteMedia } from "@/muftlo/site-media";

export const careerHeader = {
  eyebrow: "Careers at R&D Software Solutions",
  image: getSiteMedia("video-production-crew.jpg"),
  imageAlt: "Creative production at work",
  ctaLabel: "Find your role",
  secondaryLabel: "Life at R&D",
};

export const careerSections = [
  {
    page: "careers", section: "culture", title: "Life at R&D",
    content: {
      eyebrow: "The way we work", title: "Good people. Great possibilities.",
      description: "A space for curious minds, bold ideas and work you can be proud of. We bring different skills together to make something better.",
      image: getSiteMedia("business-corporate-portraits.webp"), imageAlt: "People and creativity at the heart of our work",
      items: [
        { title: "Create with purpose", description: "Bring your ideas to real projects. See the difference your work makes for the brands we partner with." },
        { title: "Learn from each other", description: "Work alongside designers, developers and storytellers. Share what you know and discover something new." },
        { title: "Make room for ideas", description: "Ask questions, experiment and take ownership. The next great idea can come from anyone." },
      ],
    },
  },
  {
    page: "careers", section: "opportunities", title: "Opportunities introduction",
    content: { eyebrow: "Your next chapter", title: "Find your place at R&D.", description: "Explore the roles below and tell us where you’d like to make an impact.", emptyText: "No roles are listed right now. You’re welcome to introduce yourself below.", applyLabel: "Apply for this role" },
  },
  {
    page: "careers", section: "application", title: "Application introduction",
    content: { eyebrow: "Let’s meet", title: "Bring your perspective.", description: "Tell us about your experience, your interests and the work you want to create next.", submitLabel: "Send application", note: "Please use an accessible link for your résumé and portfolio.", processTitle: "A conversation, not a complication.", steps: ["Introduce yourself and share your work.", "We review your experience and interests.", "If there’s a match, we’ll get in touch."], successTitle: "Application sent", successText: "Thank you for introducing yourself. If there’s a match, our team will be in touch." },
  },
];
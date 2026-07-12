export interface Project {
  id: string;
  name: string;
  type: string;
  year: string;
  sector: string;
  duration: string;
  ratio: string;
  brief: string;
  outcome: string;
  stat1: string;
  stat1Label: string;
  stat2: string;
  stat2Label: string;
}

export const projects: Project[] = [
  {
    id: "w1",
    name: "Meridian",
    type: "Brand & web",
    year: "2026",
    sector: "Consumer goods",
    duration: "10 weeks",
    ratio: "4/3",
    brief:
      "Placeholder brief. The client came to us with a strong product and a brand that undersold it. The job: a full identity and site that could carry a retail launch.",
    outcome:
      "Placeholder outcome. Launched on time; the new site became the primary sales channel within a quarter.",
    stat1: "+64%",
    stat1Label: "Direct sales",
    stat2: "3 wks",
    stat2Label: "To first stockist",
  },
  {
    id: "w2",
    name: "Ledger",
    type: "Product",
    year: "2025",
    sector: "Fintech",
    duration: "12 weeks",
    ratio: "4/5",
    brief:
      "Placeholder brief. Redesign of a complex dashboard used daily by operations teams — clarity over decoration.",
    outcome:
      "Placeholder outcome. Task completion time dropped sharply; support tickets about navigation fell by half.",
    stat1: "−41%",
    stat1Label: "Time on task",
    stat2: "−52%",
    stat2Label: "Nav support tickets",
  },
  {
    id: "w3",
    name: "Fern & Co.",
    type: "Identity",
    year: "2025",
    sector: "Hospitality",
    duration: "8 weeks",
    ratio: "4/3",
    brief:
      "Placeholder brief. A restaurant group needed one identity system flexible enough for five distinct venues.",
    outcome:
      "Placeholder outcome. One system, five expressions — rollout handled in-house using the toolkit we built.",
    stat1: "5",
    stat1Label: "Venues, one system",
    stat2: "0",
    stat2Label: "Agency dependency",
  },
  {
    id: "w4",
    name: "Halvorsen Arkitektur",
    type: "Web",
    year: "2025",
    sector: "Architecture",
    duration: "6 weeks",
    ratio: "4/5",
    brief:
      "Placeholder brief. A portfolio site for an architecture practice where the work had to do the talking.",
    outcome:
      "Placeholder outcome. Enquiries doubled; average project value of inbound leads went up, not down.",
    stat1: "2×",
    stat1Label: "Qualified enquiries",
    stat2: "98",
    stat2Label: "Lighthouse score",
  },
  {
    id: "w5",
    name: "Night Frequencies",
    type: "Motion",
    year: "2024",
    sector: "Music",
    duration: "4 weeks",
    ratio: "4/3",
    brief:
      "Placeholder brief. Title sequences and social motion language for an independent label.",
    outcome:
      "Placeholder outcome. The motion kit now leads every release; recognisable in the first second.",
    stat1: "12",
    stat1Label: "Releases covered",
    stat2: "1s",
    stat2Label: "To recognition",
  },
  {
    id: "w6",
    name: "Bridgepoint Trust",
    type: "Brand",
    year: "2024",
    sector: "Non-profit",
    duration: "9 weeks",
    ratio: "4/5",
    brief:
      "Placeholder brief. Rebrand of a 20-year-old charity without losing the donors who built it.",
    outcome:
      "Placeholder outcome. Donations held through the transition, then grew — the base came along.",
    stat1: "+18%",
    stat1Label: "YoY donations",
    stat2: "20yr",
    stat2Label: "Legacy kept",
  },
  {
    id: "w7",
    name: "Carebook",
    type: "Product & web",
    year: "2024",
    sector: "Health",
    duration: "11 weeks",
    ratio: "4/3",
    brief: "Placeholder brief. Patient-facing booking flow where every extra tap costs a no-show.",
    outcome: "Placeholder outcome. Booking completion up double digits; no-shows measurably down.",
    stat1: "+23%",
    stat1Label: "Completed bookings",
    stat2: "−9%",
    stat2Label: "No-shows",
  },
  {
    id: "w8",
    name: "Solstice Festival",
    type: "Identity & motion",
    year: "2023",
    sector: "Events",
    duration: "7 weeks",
    ratio: "4/5",
    brief:
      "Placeholder brief. A festival identity that had to work at poster scale and on a wristband.",
    outcome:
      "Placeholder outcome. Sold out; the identity got reused for two more editions unchanged.",
    stat1: "3",
    stat1Label: "Editions, one ID",
    stat2: "100%",
    stat2Label: "Tickets sold",
  },
];

export const projectImg = (id: string): string => `/img/${id}.webp`;

export const projectNo = (id: string): string =>
  String(projects.findIndex((p) => p.id === id) + 1).padStart(2, "0");

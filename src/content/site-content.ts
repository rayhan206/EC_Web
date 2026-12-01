export const navigationItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Initiatives", href: "/programs" },
  { label: "Events", href: "/events" },
  { label: "Speakers", href: "/speakers" },
  { label: "Gallery", href: "/gallery" },
  { label: "Team", href: "/team" },
] as const;

export const values = ["Curiosity", "Collaboration", "Creativity"] as const;

export const programs = [
  {
    number: "01",
    title: "Idea scouting",
    status: "Focus area",
    summary:
      "Creating a visible route for students to surface innovative ideas and begin examining their potential.",
    detail:
      "The cell was established to support a functional mechanism for discovering ideas at the institute level. Specific submission formats and review processes will be published only after they are formally approved.",
  },
  {
    number: "02",
    title: "Pre-incubation guidance",
    status: "Focus area",
    summary:
      "Helping student teams understand the early validation, mentoring and institutional pathways available to them.",
    detail:
      "This is a developing support area rather than a guaranteed incubation service. The public website will describe approved resources, eligibility and response expectations as they become operational.",
  },
  {
    number: "03",
    title: "Entrepreneurship exposure",
    status: "Focus area",
    summary:
      "Sharing entrepreneurial journeys and connecting students with founders, innovators and startup communities.",
    detail:
      "Flagship events, speaker sessions and networking opportunities form the public-facing part of this focus area, with confirmed details maintained in the Events archive.",
  },
] as const;

export const flagshipEvents = [
  {
    code: "01",
    name: "E-Summit IIIT Pune",
    format: "Annual flagship fest",
    summary:
      "IIIT Pune’s annual entrepreneurial fest, bringing students together through activities designed to promote the spirit of entrepreneurship.",
    proof: "4 editions · 15,000+ registrations",
  },
  {
    code: "02",
    name: "iConclave × E-Summit 2026",
    format: "Techno-cultural-entrepreneurial fest",
    summary:
      "A combined festival featuring IPL Auction, Startup Hunt and No Way Out, with participation from IIIT Pune and colleges across India.",
    proof: "1,200+ combined registrations",
  },
  {
    code: "03",
    name: "Startup Hunt",
    format: "National startup pitching competition",
    summary:
      "Student entrepreneurs present their ideas, business models and solutions directly to a panel of expert judges.",
    proof: "900+ participants in 2026",
  },
] as const;

export const eventArchive = [
  {
    title: "No Way Out",
    meta: "iConclave × E-Summit 2026 · 400+ participants",
    description:
      "A multi-round challenge testing problem-solving, teamwork and decision-making, culminating in an immersive crime-scene escape-room finale.",
  },
  {
    title: "IPL Auction / Stadium Showdown",
    meta: "iConclave × E-Summit 2026 · 200+ attendees",
    description:
      "A high-energy cricket strategy event built around bidding, team construction and competitive decision-making.",
  },
  {
    title: "Breaking Conventions",
    meta: "Legacy E-Summit speaker series",
    description:
      "An insightful speaker series featuring industry leaders, entrepreneurs and startup founders sharing their journeys and perspectives.",
  },
  {
    title: "E-Cell Networking Events",
    meta: "Pune and inter-college ecosystem",
    description:
      "Networking participation connects students with entrepreneurs and startup communities, including MAGNATE’26 at PICT and a Runner-Up finish at IGNITE.",
  },
] as const;

export const notableSpeakers = [
  { name: "Arjun Malhotra", role: "Co-Founder, HCL" },
  { name: "Aman Dhattarwal", role: "Founder, Apni Kaksha" },
] as const;

export const eventTimeline = [
  { year: "2021", events: ["Ideathon", "Hackathon", "Skill Route Quiz"] },
  { year: "2022", events: ["E-Summit"] },
  { year: "2023", events: ["E-Summit", "Online Treasure Hunt"] },
  { year: "2024", events: ["E-Summit", "Online Treasure Hunt"] },
  { year: "2026", events: ["E-Summit", "iConclave collaboration"] },
] as const;

export const teamFunctions = [
  "Leadership",
  "Programs and initiatives",
  "Events and operations",
  "Partnerships and outreach",
  "Design and media",
  "Startup support",
] as const;

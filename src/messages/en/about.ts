import type { Messages } from "..";

export const about: Messages["about"] = {
  description: "Meet LEESE, a trusted partner for the future of industry: our overview, vision, and history.",
  overview: {
    title: "A trusted partner for\nthe future of industry",
    message: [
      "LEESE began in 1998 as a distributor of industrial materials. Since then, we have expanded into energy, smart logistics, and engineering, building the foundations on which industry runs.",
      "Our mission is to understand our customers’ challenges up close and to offer practical solutions grounded in proven technology and experience.",
      "Looking ahead, LEESE will keep preparing for tomorrow alongside our customers, through sustainable management that grows with the environment, society, and all our stakeholders.",
    ],
    ceoTitle: "CEO, LEESE",
  },
  companyInfo: {
    title: "Company profile",
    labels: {
      name: "Company name",
      ceo: "CEO",
      foundedAt: "Founded",
      employees: "Employees",
      businessAreas: "Business areas",
      address: "Headquarters",
      tel: "Phone",
    },
  },
  numbers: {
    title: "LEESE in numbers",
    baseDate: "As of December 2026",
    stats: [
      { value: "1.2", unit: "T", label: "Annual revenue (KRW, trillion)" },
      { value: "1,250", unit: "", label: "Employees" },
      { value: "38", unit: "", label: "Countries with LEESE offices" },
      { value: "1,200", unit: "+", label: "Projects completed" },
    ],
  },
  vision: {
    title: "A global solutions partner\nfor sustainable industry",
    description:
      "LEESE continues its sustainable growth with the goal of generating 50% of revenue from eco-friendly businesses by 2030.",
    values: [
      { title: "Trust", description: "We build lasting trust with our customers by taking responsibility for our promises." },
      { title: "Innovation", description: "We offer better solutions through constant technological innovation." },
      { title: "Partnership", description: "We create value that grows together with our partners and local communities." },
    ],
  },
  history: {
    title: "Our journey",
    yearsLabel: "Select a year",
    entries: {
      "2026": {
        title: "38 countries worldwide,\nover 1,250 employees",
        description:
          "We opened new offices in North America and Europe to better serve customers abroad, and our team grew to more than 1,250 people.",
      },
      "2023": {
        title: "Integrated smart logistics platform launched",
        description:
          "We introduced an integrated platform that manages everything from receiving to delivery in real time, putting our smart logistics business into full operation.",
      },
      "2020": {
        title: "Engineering division established",
        description:
          "We created an engineering division covering design, construction, and maintenance, enabling us to take charge of projects from start to finish.",
      },
      "2015": {
        title: "Entry into renewable energy\nand KOSPI listing",
        description:
          "We expanded into energy by launching a solar power EPC business, and were listed on the KOSPI Market in the same year.",
      },
      "2008": {
        title: "Materials R&D center founded",
        description:
          "We opened an R&D center to develop high-performance industrial materials in-house, growing from a distributor into a solutions company.",
      },
      "1998": {
        title: "LEESE founded",
        description:
          "We started out as an industrial materials distributor, taking our first step as a partner that solves problems alongside its customers.",
      },
    },
  },
};

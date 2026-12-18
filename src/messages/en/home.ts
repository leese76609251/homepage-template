import type { Messages } from "..";

export const home: Messages["home"] = {
  hero: {
    title: "Connected by trust,\nled by technology",
    description: "With integrated solutions in materials, energy, and logistics,\nLEESE builds sustainable growth together with its customers.",
    about: "About us",
    contact: "Contact us",
  },
  business: {
    title: "Our businesses,\nthe foundation of industry",
    description: "From materials to energy, logistics, and engineering, we deliver integrated solutions that span every industry.",
    viewAll: "View all businesses",
    sliderLabel: "Our businesses",
    more: "Learn more",
    moreLabel: "Learn more about {title}",
    selectLabel: "Show the {title} card",
    items: {
      material: {
        title: "Material Solutions",
        description: "We develop and supply high-performance industrial materials that make our customers’ products more competitive.",
      },
      energy: {
        title: "Energy",
        description: "We accelerate the path to carbon neutrality with renewable power generation and energy efficiency solutions.",
      },
      logistics: {
        title: "Smart Logistics",
        description: "We make logistics fast and accurate with automated facilities and data-driven operations.",
      },
      engineering: {
        title: "Engineering",
        description: "We take responsibility for the entire industrial plant process, from design to construction and operation.",
      },
    },
  },
  about: {
    title: "25 years of trust,\ngrowing together",
    description:
      "Since its founding in 1998, LEESE has earned trust by solving problems side by side with customers across industrial materials, energy, and logistics.",
    link: "More about LEESE",
    stats: [
      { value: "25", unit: "+", label: "Years in business" },
      { value: "1,200", unit: "+", label: "Projects completed" },
      { value: "38", unit: "", label: "Countries with LEESE offices" },
      { value: "98", unit: "%", label: "Contract renewal rate" },
    ],
  },
  esg: {
    title: "ESG management\nfor a sustainable tomorrow",
    description:
      "We grow together with our stakeholders through responsible management across environmental, social, and governance areas.",
    link: "Explore our ESG",
    pillars: {
      E: {
        title: "Environment",
        description: "We minimize our environmental impact by cutting carbon emissions and recycling resources.",
      },
      S: { title: "Social", description: "We grow together through safe workplaces and shared progress with local communities." },
      G: { title: "Governance", description: "We protect trust through transparent and ethical decision-making." },
    },
  },
  news: {
    title: "LEESE News",
    description: "Read the latest announcements, press releases, and stories from LEESE.",
    more: "View more",
  },
};

import type { Messages } from "..";

export const esg: Messages["esg"] = {
  description: "We create sustainable value across environmental, social, and governance areas.",
  intro: {
    title: "LEESE’s commitment\nto sustainable growth",
    description:
      "Since launching our ESG Committee in 2020, we have set key priorities in each environmental, social, and governance area and disclosed our progress transparently.",
  },
  strategy: {
    label: "ESG strategy",
    items: {
      E: {
        title: "Environmental management",
        description:
          "We focus on climate action and resource circulation to reduce the environmental impact of our entire business.",
        features: [
          "2040 carbon neutrality roadmap in place",
          "Expanding renewable energy across our sites",
          "95% waste recycling rate achieved",
        ],
      },
      S: {
        title: "Social responsibility",
        description:
          "We create value that grows together through employee safety and development, shared growth with suppliers, and community engagement.",
        features: [
          "Health and safety management for zero serious accidents",
          "Shared growth programs for suppliers",
          "Educational and environmental volunteering in local communities",
        ],
      },
      G: {
        title: "Transparent governance",
        description: "We strengthen stakeholder trust with an independent board of directors and ethical management.",
        features: [
          "Independent board with a majority of outside directors",
          "ESG Committee and risk management system",
          "Ethics management and whistleblowing system",
        ],
      },
    },
  },
  goals: {
    title: "2030 ESG goals",
    description: "LEESE sets measurable targets and discloses its progress every year.",
    stats: [
      { value: "50", unit: "%", label: "Revenue from eco-friendly businesses" },
      { value: "40", unit: "%", label: "Carbon emissions reduction (vs. 2020)" },
      { value: "0", unit: "", label: "Serious accidents" },
      { value: "100", unit: "%", label: "Supplier participation in ESG assessments" },
    ],
  },
  report: {
    title: "Sustainability reports",
    description: "Read about LEESE’s ESG strategy and annual performance in our reports.",
    fileTitle: "{year} Sustainability Report",
  },
};

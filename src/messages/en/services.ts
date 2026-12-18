import type { Messages } from "..";

export const services: Messages["services"] = {
  description: "Discover LEESE’s integrated solutions, spanning every industry.",
  intro: {
    title: "Integrated solutions\nfor your challenges",
    description:
      "LEESE connects its expertise in four business areas (materials, energy, logistics, and engineering) to complete your project as a single partner, from planning to operation.",
  },
  fieldsLabel: "Business areas",
  fields: {
    material: {
      tab: "Materials",
      overview: {
        title: "Stronger industry with\nadvanced materials",
        description:
          "From engineering plastics to eco-friendly composites, LEESE researches and develops materials tailored to each industry, and makes our customers’ products more competitive through a stable supply chain.",
      },
      stats: {
        title: "Material Solutions,\nproven by the numbers",
        items: [
          { value: "1,200", unit: "+", label: "Materials in our lineup" },
          { value: "350", unit: "+", label: "Customers served" },
          { value: "98.7", unit: "%", label: "On-time delivery rate" },
        ],
      },
      strengths: {
        title: "Materials expertise,\npowered by technology",
        items: [
          {
            title: "Custom material development",
            description:
              "We analyze your product specifications and process conditions, and jointly develop custom materials with the optimal formulation and properties.",
          },
          {
            title: "Shift to eco-friendly and recycled materials",
            description:
              "We support the transition to bio-based and recycled materials, helping customers reach their carbon reduction targets.",
          },
          {
            title: "Technical consulting and after-sales support",
            description:
              "Dedicated engineers stay with you throughout, from material selection to mass production and quality issues.",
          },
        ],
      },
      capabilities: {
        title: "A stable supply chain,\nbuilt on specialized operations",
        items: [
          {
            title: "Reliable high-volume supply",
            description:
              "With production sites in Korea and abroad and a dedicated logistics network, we reliably supply 120,000 tons of materials a year.",
          },
          {
            title: "Supply chain risk response",
            description:
              "Multiple sourcing routes and real-time inventory monitoring let us respond quickly to changes in raw material supply.",
          },
          {
            title: "Quality and safety management",
            description:
              "We ensure consistent quality through full inspection and traceability in line with international quality standards.",
          },
        ],
      },
    },
    energy: {
      tab: "Energy",
      overview: {
        title: "Clean energy for\na carbon-neutral tomorrow",
        description:
          "LEESE takes charge of solar and wind power plants from development to operation, and reduces both energy costs and carbon emissions with energy storage and efficiency solutions.",
      },
      stats: {
        title: "Our energy business,\nproven by the numbers",
        items: [
          { value: "820", unit: "MW", label: "Cumulative installed capacity" },
          { value: "140", unit: "+", label: "Power plants in operation" },
          { value: "99.2", unit: "%", label: "Average plant availability" },
        ],
      },
      strengths: {
        title: "We handle energy\nfrom start to finish",
        items: [
          {
            title: "EPC for renewable power plants",
            description:
              "We handle the entire construction process in one place, from site review and permits to design, procurement, and construction.",
          },
          {
            title: "Energy storage systems (ESS)",
            description:
              "Our storage systems offset fluctuations in power generation, improving power quality and lowering peak charges.",
          },
          {
            title: "Integrated remote monitoring",
            description:
              "We monitor power plants nationwide in real time and detect anomalies early to reduce downtime.",
          },
        ],
      },
      capabilities: {
        title: "Higher efficiency through\nexperience and data",
        items: [
          {
            title: "Generation efficiency optimization",
            description:
              "We analyze weather data and equipment history to forecast output and optimize plant operation.",
          },
          {
            title: "Power trading expertise",
            description:
              "We design a range of trading structures, including RECs and PPAs, to support our customers’ transition to renewable energy.",
          },
          {
            title: "Safety and environmental management",
            description:
              "Through regular safety inspections and environmental impact management, we run power plants in harmony with local communities.",
          },
        ],
      },
    },
    logistics: {
      tab: "Logistics",
      overview: {
        title: "Fast, accurate logistics,\ndriven by data",
        description:
          "LEESE connects the entire process from receiving to delivery with automated logistics centers and data-driven operating systems, cutting logistics costs and shortening lead times.",
      },
      stats: {
        title: "Smart Logistics,\nproven by the numbers",
        items: [
          { value: "24", unit: "", label: "Logistics hubs in Korea and abroad" },
          { value: "450", unit: "K", label: "Average daily shipments" },
          { value: "99.8", unit: "%", label: "Shipping accuracy" },
        ],
      },
      strengths: {
        title: "Automation and data,\ntransforming logistics",
        items: [
          {
            title: "Automated fulfillment centers",
            description:
              "Robotic picking and automated sorting process even large volumes of orders quickly and accurately.",
          },
          {
            title: "Real-time transport management",
            description:
              "We share vehicle locations and delivery status in real time, so customers can see their logistics flow at a glance.",
          },
          {
            title: "Inventory planning based on demand forecasts",
            description:
              "We analyze sales data to keep inventory at the right level, reducing both stockouts and overstock.",
          },
        ],
      },
      capabilities: {
        title: "Connecting supply chains\nwith industry-specific operations",
        items: [
          {
            title: "Cold chain operations",
            description:
              "Dedicated warehouses and vehicles for temperature-sensitive cargo protect quality throughout transport.",
          },
          {
            title: "International logistics",
            description:
              "We link sea and air freight with customs clearance to provide seamless logistics to overseas locations.",
          },
          {
            title: "Logistics consulting",
            description:
              "We assess your current logistics structure and propose improvements to locations, workflows, and staffing.",
          },
        ],
      },
    },
    engineering: {
      tab: "Engineering",
      overview: {
        title: "Completing industrial sites,\nfrom design to operation",
        description:
          "LEESE carries out the entire process for industrial plants and production facilities, from basic design to construction, commissioning, and maintenance, building production sites our customers can rely on.",
      },
      stats: {
        title: "Engineering,\nproven by the numbers",
        items: [
          { value: "480", unit: "+", label: "Plant projects delivered" },
          { value: "320", unit: "", label: "Specialist engineers" },
          { value: "0", unit: "", label: "Serious accidents in the past 5 years" },
        ],
      },
      strengths: {
        title: "Solving complex projects\nwith proven technology",
        items: [
          {
            title: "Integrated EPC",
            description:
              "One organization handles design, procurement, and construction, reducing schedule and cost risks.",
          },
          {
            title: "Digital twin design",
            description:
              "3D models and simulations reveal clashes and process issues before construction begins.",
          },
          {
            title: "Facility maintenance services",
            description:
              "Preventive maintenance plans and an emergency response system keep facility uptime high.",
          },
        ],
      },
      capabilities: {
        title: "Safe, precise delivery\nwith on-site management",
        items: [
          {
            title: "Project management",
            description:
              "A dedicated project manager oversees schedule, cost, and quality to complete the work within the agreed period.",
          },
          {
            title: "Health and safety management",
            description:
              "We assess and manage site risks in advance in line with international occupational health and safety standards.",
          },
          {
            title: "Commissioning and optimization",
            description:
              "After completion, we commission the facility and verify its performance so that it runs on site as designed.",
          },
        ],
      },
    },
  },
  process: {
    title: "How we work",
    description: "From the first consultation to after-sales support, a dedicated manager is with you at every step.",
    steps: [
      { title: "Consultation", description: "We take your requirements through an online inquiry or by phone." },
      { title: "Site assessment", description: "Our engineers visit your site and analyze its current state." },
      { title: "Solution proposal", description: "We propose a tailored plan that balances technology and cost." },
      { title: "Contract & delivery", description: "We carry out the project with systematic schedule management." },
      { title: "After-sales care", description: "We sustain results through monitoring and regular inspections." },
    ],
  },
};

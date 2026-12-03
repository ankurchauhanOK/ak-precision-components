// Homepage content for the manufacturing-led redesign.
// Component and industry categories are drawn from AKPC's published
// manufacturing capabilities. Anything that still needs commercial
// confirmation is called out in the implementation notes, not on the page.

export const trustedPartners = {
  eyebrow: "Precision component manufacturing",
  heading: "Component families we machine.",
  intro:
    "Machined on AKPC's CNC turning and VMC centres for automotive and industrial applications.",
  items: [
    {
      number: "01",
      name: "Shafts & Pins",
      art: "shaft" as const,
      alt: "Technical drawing of a stepped CNC-turned shaft",
    },
    {
      number: "02",
      name: "Bushes & Sleeves",
      art: "bushing" as const,
      alt: "Technical drawing of a flanged bushing and sleeve",
    },
    {
      number: "03",
      name: "Hubs & Flanges",
      art: "hub" as const,
      alt: "Technical drawing of a machined wheel hub and flange",
    },
    {
      number: "04",
      name: "Brackets & Mounts",
      art: "bracket" as const,
      alt: "Technical drawing of a machined mounting bracket",
    },
    {
      number: "05",
      name: "Machined Housings",
      art: "housing" as const,
      alt: "Technical drawing of a machined gearbox housing",
    },
    {
      number: "06",
      name: "Custom Components",
      art: "assembly" as const,
      alt: "Technical drawing of an assembly of custom machined components",
    },
  ],
};

export const manufacturingHighlights = [
  {
    label: "CNC",
    description: "Precision turning & rotational components",
    detail: "Shafts, pins, bushes and spacers",
  },
  {
    label: "VMC",
    description: "Precision milling & complex geometries",
    detail: "Milling, drilling and tapping",
  },
  {
    label: "OEM",
    description: "Drawing-based component manufacturing",
    detail: "Customer drawings to finished parts",
  },
];

export const capabilitiesSection = {
  eyebrow: "01 · Capabilities",
  headingLines: ["Precision machining.", "Under one roof."],
  description:
    "From customer drawings to finished components, AKPC combines CNC turning, VMC machining and dimensional inspection to support industrial manufacturing requirements.",
  items: [
    {
      number: "01",
      title: "CNC Turning",
      description:
        "Machining of rotational components, including shafts, pins, bushes, spacers and drawing-based turned parts.",
      tags: ["CNC turning", "Shafts & pins", "Bushes & sleeves"],
      href: "/manufacturing/cnc-turning",
      art: "shaft" as const,
      size: "large" as const,
      alt: "CNC-turned shaft technical illustration",
    },
    {
      number: "02",
      title: "VMC Machining",
      description:
        "Precision milling, drilling, tapping and machining of component geometries according to customer requirements.",
      tags: ["Milling", "Drilling", "Tapping"],
      href: "/manufacturing/vmc",
      art: "housing" as const,
      size: "small" as const,
      alt: "VMC-machined housing technical illustration",
    },
    {
      number: "03",
      title: "Component Development",
      description:
        "Drawing review, machining feasibility, process planning and development of customer-specific components.",
      tags: ["Drawing review", "Process planning"],
      href: "/manufacturing",
      art: "assembly" as const,
      size: "half" as const,
      alt: "Assembly of custom machined components technical illustration",
    },
    {
      number: "04",
      title: "Custom Manufacturing",
      description:
        "Machining support for component development, batch requirements and repeat production.",
      tags: ["Batch requirements", "Repeat production"],
      href: "/contact",
      art: "bracket" as const,
      size: "half" as const,
      alt: "Custom machined bracket technical illustration",
    },
  ],
  cta: "Explore Manufacturing",
  ctaHref: "/manufacturing",
};

export const capacitySection = {
  eyebrow: "02 · Capacity that scales with you",
  headingLines: ["Built for your", "production requirements."],
  description:
    "From component development to recurring manufacturing requirements, AKPC brings CNC and VMC machining together to support customer-specific production needs.",
  image: "/images/manufacturing/jyoti-dx-200.png",
  imageAlt:
    "Jyoti DX 200 CNC turning centre on the AK Precision Components shop floor",
  specs: [
    { label: "CNC turning", value: "Rotational components" },
    { label: "VMC machining", value: "Milling & drilling" },
    { label: "Component development", value: "Drawing to finished part" },
    { label: "Repeat manufacturing", value: "Batch & repeat requirements" },
  ],
};

export const industriesSection = {
  eyebrow: "03 · Industries",
  headingLines: ["Precision across", "industrial applications."],
  description:
    "Machined components developed around the functional and dimensional requirements of automotive and industrial applications.",
  items: [
    {
      number: "01",
      name: "Automotive",
      description: "Precision machined components for vehicle systems and assemblies.",
      art: "automotive" as const,
      alt: "Automotive brake and hub components technical illustration",
    },
    {
      number: "02",
      name: "Industrial Equipment",
      description: "Drawing-based components for machinery and mechanical equipment.",
      art: "industrial" as const,
      alt: "Industrial gear pump technical illustration",
    },
    {
      number: "03",
      name: "Agricultural Equipment",
      description: "Machined parts for agricultural machinery and equipment applications.",
      art: "agricultural" as const,
      alt: "Agricultural drive shaft technical illustration",
    },
    {
      number: "04",
      name: "General Engineering",
      description: "Custom components for engineering and industrial requirements.",
      art: "general" as const,
      alt: "Pillow block bearing assembly technical illustration",
    },
    {
      number: "05",
      name: "Tooling & Fixtures",
      description: "Machined elements for manufacturing fixtures, tooling and production applications.",
      art: "tooling" as const,
      alt: "Machining fixture plate technical illustration",
    },
  ],
  href: "/manufacturing/industries",
};

export const processSection = {
  eyebrow: "04 · Process",
  headingLines: ["From drawing", "to finished component."],
  description:
    "A structured manufacturing process focused on understanding customer requirements, machining accuracy and consistent component quality.",
  steps: [
    {
      number: "Step 01",
      title: "Drawing & Requirement Review",
      description:
        "Review the component drawing, material, dimensions, tolerance requirements and required quantity.",
    },
    {
      number: "Step 02",
      title: "Process Planning",
      description:
        "Determine the machining sequence, tooling, fixtures and appropriate CNC or VMC operations.",
    },
    {
      number: "Step 03",
      title: "Manufacturing & Inspection",
      description:
        "Machine the component and perform applicable dimensional checks according to the drawing requirements.",
    },
    {
      number: "Step 04",
      title: "Final Verification & Dispatch",
      description:
        "Complete the required final checks and prepare the components for delivery.",
    },
  ],
};

export const qualitySection = {
  eyebrow: "05 · Quality & compliance",
  headingLines: ["Precision is", "in the details."],
  description:
    "Our approach to manufacturing is centered on dimensional accuracy, controlled machining processes and component verification against customer requirements.",
  cards: [
    {
      number: "01",
      title: "Dimensional Inspection",
      description:
        "Verification of critical dimensions using applicable measurement instruments and gauges.",
      art: "caliper" as const,
      rows: [
        { label: "Focus", value: "Critical dimensions" },
        { label: "Method", value: "Instruments & gauges" },
        { label: "Basis", value: "Customer drawing" },
        { label: "Stage", value: "As applicable" },
      ],
    },
    {
      number: "02",
      title: "In-Process Quality",
      description: "Applicable dimensional checks during machining operations.",
      art: "gauge" as const,
      rows: [
        { label: "Focus", value: "Process control" },
        { label: "Method", value: "In-process checks" },
        { label: "Basis", value: "Drawing requirements" },
        { label: "Stage", value: "During machining" },
      ],
    },
    {
      number: "03",
      title: "Drawing Conformance",
      description:
        "Verification against customer-provided component drawings and requirements.",
      art: "drawing" as const,
      rows: [
        { label: "Reference", value: "Customer drawing" },
        { label: "Focus", value: "Dimensions & tolerances" },
        { label: "Review", value: "Before dispatch" },
        { label: "Records", value: "As applicable" },
      ],
    },
    {
      number: "04",
      title: "Final Inspection",
      description:
        "Final component checks before dispatch, according to applicable requirements.",
      art: "final" as const,
      rows: [
        { label: "Stage", value: "Before dispatch" },
        { label: "Focus", value: "Final component checks" },
        { label: "Method", value: "Applicable instruments" },
        { label: "Records", value: "Job-specific" },
      ],
    },
  ],
  cta: "Quality approach",
  ctaHref: "/manufacturing/quality",
  alt: "Technical illustration of a precision component being measured on a surface plate",
};

export const businessSolutions = {
  eyebrow: "Beyond machining",
  headingLines: ["Software and support", "for the factory floor."],
  description:
    "AKPC's manufacturing experience extends into factory software and an industrial partner network — connected by the same practical understanding of how production environments work.",
  items: [
    {
      number: "01",
      title: "Factory Software",
      description:
        "Production, quality, maintenance and inspection systems built around how a factory actually works.",
      href: "/software",
      cta: "Explore factory software",
      links: [
        { label: "Factory ERP", href: "/software/factory-erp" },
        { label: "Production Management", href: "/software/production-management" },
        { label: "Machine Monitoring", href: "/software/machine-monitoring" },
      ],
    },
    {
      number: "02",
      title: "Industrial Partner Network",
      description:
        "Local service, installation and specialist technical support across the industrial region.",
      href: "/partner-network",
      cta: "Explore the partner network",
      links: [
        { label: "Industrial Service", href: "/partner-network" },
        { label: "Automation & Integration", href: "/partner-network" },
        { label: "Gauging & Inspection", href: "/partner-network" },
      ],
    },
  ],
  smartFactory: {
    label: "AK Smart Factory Lite",
    description:
      "Practical production visibility for CNC and VMC machine shops.",
    href: "/smart-factory",
  },
};

export const contactSection = {
  eyebrow: "Start a conversation",
  headingLines: ["Let's build your", "next component."],
  description:
    "Send us a drawing or tell us what you need. We will review the requirement and respond with the next step.",
  primaryCta: "Talk to AKPC",
  primaryHref: "/contact",
  secondaryCta: "Explore Manufacturing",
  secondaryHref: "/manufacturing",
};

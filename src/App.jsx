import React, { useEffect, useRef, useState } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import groupHeroCapabilities from "./assets/Gemini_Generated_Image_19507f8d4909df62.png";
import groupHeroTruck from "./assets/Gemini_Generated_Image_1989635cddc9fcca.png";
import groupHeroWarehouse from "./assets/Gemini_Generated_Image_499c4f31c1fe913d.png";
import chandanPrasadPhoto from "./assets/chandan-prasad.png";
import ratnadeepBanerjeePhoto from "./assets/ratnadeep-banerjee.png";

const groupHeroSlides = [
  {
    src: groupHeroTruck,
    alt: "REVRUN branded logistics truck outside a warehouse facility",
  },
  {
    src: groupHeroWarehouse,
    alt: "Organised warehouse inventory and storage operations",
  },
  {
    src: groupHeroCapabilities,
    alt: "REVRUN Logistics warehouse storage, inventory, cross-docking and dispatch capabilities",
  },
];
const groupWhatsAppUrl =
  "https://wa.me/919836881500?text=" +
  encodeURIComponent(
    "Hello REVRUN Group, I would like to enquire about your logistics and supply chain services. Please share more details."
  );

const services = [
  {
    number: "01",
    slug: "warehouse-management",
    title: "Warehouse Management",
    description:
      "End-to-end warehouse operations, from receiving and storage to order handling and dispatch.",
    icon: "warehouse",
    intro:
      "REVRUN Logistics provides integrated warehouse management solutions designed to support efficient storage, inventory control and material handling. Our warehouse operations focus on systematic processes, accurate stock management and reliable coordination to support customer supply chains.",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Warehouse storage and goods arranged for logistics operations",
    solutions: [
      "Receipt and inspection of inbound materials",
      "Storage and systematic material placement",
      "Inventory tracking and stock accounting",
      "Barcode scanning and identification, where applicable",
      "Order processing and fulfilment",
      "Picking, packing and dispatch coordination",
      "Loading and unloading support",
      "Warehouse reporting and operational coordination",
    ],
    benefits: [
      "More organised storage processes",
      "Improved inventory visibility",
      "Coordinated order fulfilment",
      "Reliable warehouse execution",
    ],
  },
  {
    number: "02",
    slug: "clearing-forwarding",
    title: "Clearing & Forwarding",
    description:
      "Coordinated support for shipment documentation, transportation and goods forwarding.",
    icon: "boxes",
    intro:
      "REVRUN Logistics coordinates shipment activities and documentation support to help goods move through the supply chain. We work with customers and relevant logistics partners to support transportation, dispatch and delivery follow-up.",
    image:
      "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Freight containers arranged for coordinated logistics movement",
    solutions: [
      "Shipment and dispatch coordination",
      "Documentation support for movement of goods",
      "Transportation coordination",
      "Dispatch and delivery follow-up",
      "Coordination with relevant logistics partners",
    ],
    benefits: [
      "Clearer shipment coordination",
      "Better communication between stakeholders",
      "Improved dispatch visibility",
      "Customer-focused movement support",
    ],
  },
  {
    number: "03",
    slug: "reverse-logistics",
    title: "Reverse Logistics",
    description:
      "Structured returns and reverse-flow coordination to move goods back through the supply chain.",
    icon: "reverse",
    intro:
      "REVRUN Logistics supports the coordinated movement of returned products and materials back through the supply chain. Our reverse logistics processes help customers organise receipt, inspection, sorting and inventory updates, with next steps guided by customer instructions.",
    image:
      "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Packages organised for return handling and logistics processing",
    solutions: [
      "Return material coordination",
      "Product and material movement through the reverse supply chain",
      "Return receipt and inspection",
      "Sorting and segregation of returned goods",
      "Inventory updates following return processing",
      "Coordination for repair, replacement or disposal as instructed by the customer",
    ],
    benefits: [
      "More structured returns handling",
      "Clearer visibility of returned materials",
      "Inventory records kept up to date",
      "Next steps aligned with customer instructions",
    ],
  },
  {
    number: "04",
    slug: "in-plant-logistics-management",
    title: "In-Plant Logistics Management",
    description:
      "On-site logistics coordination to support material flow and day-to-day operations within plant environments.",
    icon: "plant",
    intro:
      "REVRUN Logistics coordinates internal material movement to support day-to-day plant operations. We work with production and warehouse teams to plan line-side supply, material handling, storage and inventory activities.",
    image:
      "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Industrial operations and coordinated material handling",
    solutions: [
      "Internal material movement",
      "Line-side material supply coordination",
      "Material handling coordination",
      "In-plant storage and inventory support",
      "Coordination with production and warehouse teams",
      "Operational manpower and equipment coordination, where applicable",
    ],
    benefits: [
      "Smoother internal material flow",
      "Better coordination with production teams",
      "More organised line-side supply",
      "Customer-focused operational support",
    ],
  },
  {
    number: "05",
    slug: "project-management",
    title: "Project Management",
    description:
      "Planned logistics execution for project requirements, with coordination across people, processes and movement.",
    icon: "inventory",
    intro:
      "REVRUN Logistics provides planning and coordination support for project-related logistics requirements. We align material movement schedules and stakeholder communication to support organised project cargo and delivery activities.",
    image:
      "https://images.unsplash.com/photo-1565891741441-64926e441838?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Freight operations supporting planned project logistics",
    solutions: [
      "Logistics planning for project requirements",
      "Material movement scheduling",
      "Coordination between project stakeholders",
      "Project cargo and delivery coordination",
      "Progress tracking and reporting",
    ],
    benefits: [
      "Better coordination across stakeholders",
      "Clearer movement schedules",
      "Improved progress visibility",
      "Organised project logistics execution",
    ],
  },
  {
    number: "06",
    slug: "critical-mission-logistics",
    title: "Critical Mission Logistics",
    description:
      "Carefully coordinated logistics support for time-sensitive and operationally critical requirements.",
    icon: "shield",
    intro:
      "REVRUN Logistics coordinates priority logistics requirements that call for close attention to timing and handling. We support operational communication and schedule monitoring so customers can stay informed as requirements progress.",
    image:
      "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Time-sensitive freight movement supported by logistics coordination",
    solutions: [
      "Time-sensitive logistics coordination",
      "Priority shipment planning",
      "Special handling coordination",
      "Delivery schedule monitoring",
      "Operational escalation and communication",
    ],
    benefits: [
      "Focused coordination for priority shipments",
      "Clearer schedule monitoring",
      "Timely operational communication",
      "More organised escalation processes",
    ],
  },
  {
    number: "07",
    slug: "e-commerce-logistics",
    title: "E-commerce Logistics",
    description:
      "Flexible fulfilment and distribution support to help e-commerce operations manage orders and deliveries.",
    icon: "truck",
    intro:
      "REVRUN Logistics supports e-commerce operations with coordinated order handling, inventory support and dispatch activities. Our services help organise fulfilment and returns workflows around customer requirements.",
    image:
      "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Warehouse goods prepared for e-commerce order fulfilment",
    solutions: [
      "Order processing coordination",
      "Storage and inventory support",
      "Picking and packing",
      "Dispatch coordination",
      "Returns management",
      "Delivery tracking support",
    ],
    benefits: [
      "More coordinated order fulfilment",
      "Improved inventory visibility",
      "Organised returns workflows",
      "Customer-focused dispatch support",
    ],
  },
  {
    number: "08",
    slug: "a2z-warehouse-consultancy",
    title: "A2Z Warehouse Consultancy",
    description:
      "Practical warehouse consultancy covering layout, processes, storage planning and operational improvement.",
    icon: "consulting",
    intro:
      "REVRUN Logistics provides warehouse consultancy to help businesses review layouts, processes and material flows. Recommendations are shaped around operational requirements, storage needs and opportunities to improve efficiency.",
    image:
      "https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Warehouse storage and equipment used in material handling",
    solutions: [
      "Warehouse layout and space planning",
      "Storage system recommendations",
      "Warehouse process improvement",
      "Inventory workflow planning",
      "Warehouse operational efficiency review",
      "Material flow planning",
    ],
    benefits: [
      "More considered use of warehouse space",
      "Clearer storage and inventory workflows",
      "Practical process improvement opportunities",
      "Better planned material movement",
    ],
  },
  {
    number: "09",
    slug: "forward-logistics",
    title: "Forward Logistics",
    description:
      "Coordinated movement of goods from origin through distribution, designed around your operational needs.",
    icon: "route",
    image:
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Freight truck transporting goods along a highway",
    intro:
      "REVRUN Logistics coordinates the forward movement of goods from suppliers through warehousing and distribution. We support transportation planning, dispatch coordination and supply-chain movement visibility to help customers manage planned flows.",
    solutions: [
      "Supplier-to-warehouse movement coordination",
      "Inbound transportation coordination",
      "Distribution planning",
      "Dispatch and delivery coordination",
      "Supply-chain movement visibility",
    ],
    benefits: [
      "Better coordination of inbound movements",
      "Clearer distribution planning",
      "Improved dispatch visibility",
      "More connected supply-chain flows",
    ],
  },
  {
    number: "10",
    slug: "inventory-management-storage",
    title: "Inventory Management & Storage",
    description:
      "Organised inventory handling and storage support to help businesses manage stock with greater control.",
    icon: "boxes",
    image:
      "https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Stored goods arranged for inventory and warehouse operations",
    intro:
      "REVRUN Logistics supports inventory management and storage through systematic stock recording, movement tracking and reconciliation processes. Our approach helps customers maintain visibility and control of goods across their operations.",
    solutions: [
      "Stock receipt and recording",
      "Inventory reconciliation support",
      "Stock movement tracking",
      "Storage and material identification",
      "Inventory reporting",
      "Stock accuracy and control processes",
    ],
    benefits: [
      "Improved stock visibility",
      "More organised inventory records",
      "Better control of stock movements",
      "Informed inventory coordination",
    ],
  },
];

const industrySolutions = [
  {
    name: "Engineering",
    icon: "consulting",
    image: "/infrastructure/material-handling.jpg",
    imageAlt: "Forklift handling industrial equipment in a warehouse",
    description:
      "Plan storage, inventory and movement support around equipment, components and project requirements.",
  },
  {
    name: "Manufacturing",
    icon: "plant",
    image: "/industry/manufacturing-line.jpg",
    imageAlt: "Technician working beside automated manufacturing equipment",
    description:
      "Coordinate in-plant material flow, warehouse activity, inventory and dispatch around operating requirements.",
  },
  {
    name: "Automotive",
    icon: "truck",
    image: "/industry/automotive-components.jpg",
    imageAlt: "Automotive engine and mechanical components",
    description:
      "Support component handling, storage and transport coordination aligned with agreed workflows.",
  },
  {
    name: "Electrical",
    icon: "inventory",
    image: "/industry/electrical-components.jpg",
    imageAlt: "Electrical circuit board with electronic components",
    description:
      "Organize storage, stock movement and dispatch support for electrical equipment and products.",
  },
  {
    name: "FMCG",
    icon: "boxes",
    image: "/infrastructure/warehouse-operations.jpg",
    imageAlt: "Carton-packed goods stored in warehouse racks for distribution",
    description:
      "Coordinate receiving, inventory, order handling and dispatch processes around customer requirements.",
  },
  {
    name: "Retail",
    icon: "warehouse",
    image: "/industry/retail-stock.jpg",
    imageAlt: "Fresh produce stocked on grocery shelves for retail distribution",
    description:
      "Support stock visibility, warehousing, order processing and distribution activities.",
  },
];

const operatingPrinciples = [
  {
    title: "Safe Handling",
    icon: "shield",
    description:
      "Careful handling and movement practices aligned with goods, site procedures and agreed requirements.",
  },
  {
    title: "Organized Processes",
    icon: "warehouse",
    description:
      "Structured receiving, storage, picking, dispatch and operational hand-offs support consistent execution.",
  },
  {
    title: "Document Control",
    icon: "consulting",
    description:
      "Documentation support can include movement, delivery and transport records organized around agreed processes.",
  },
  {
    title: "Operational Discipline",
    icon: "support",
    description:
      "Clear responsibilities, status communication and process checks help teams coordinate work and follow up on exceptions.",
  },
];

// Publish only verified case studies with client approval.
const caseStudies = [];

const insights = [
  {
    category: "Warehouse Operations",
    title: "Plan warehouse flow around hand-offs",
    summary:
      "Clear receiving, storage, picking and dispatch hand-offs help teams plan the movement of goods through a facility.",
    content:
      "Trace how goods arrive, where they are stored and how orders are prepared for dispatch. Review the distance between steps, handling requirements and points where teams exchange responsibility. A process review can then focus on practical bottlenecks before changes are made.",
  },
  {
    category: "Inventory Management",
    title: "Keep inventory records aligned with movement",
    summary:
      "Consistent records for receipts, transfers, adjustments and dispatch help teams maintain stock visibility.",
    content:
      "Agree which events update inventory records, who records them and how exceptions are reconciled. Pairing a clear process with regular checks helps keep reported stock aligned with physical movement.",
  },
  {
    category: "Transport Coordination",
    title: "Coordinate dispatch before goods are ready to move",
    summary:
      "Aligning order readiness, documents, transport and delivery expectations supports an organized dispatch.",
    content:
      "Confirm shipment details, handling requirements, documents, vehicle scheduling and the receiving window before loading. Early coordination gives teams a chance to resolve missing information and communicate changes in advance.",
  },
];

const infrastructure = [
  {
    title: "Warehouse Operations",
    image: "/infrastructure/warehouse-operations.jpg",
    alt: "Warehouse storage aisles with cartons arranged on organized racks",
    width: 1400,
    height: 933,
  },
  {
    title: "Material Handling",
    image: "/infrastructure/material-handling.jpg",
    alt: "Forklift operator wearing a hard hat handling palletized goods in an industrial warehouse",
    width: 1400,
    height: 1169,
  },
  {
    title: "Loading & Unloading",
    image: "/infrastructure/loading-unloading.jpg",
    alt: "Freight truck positioned at a warehouse loading dock",
    width: 1400,
    height: 933,
  },
];

// Approximate city positions for locations approved for display by REVRUN.
// These are city coordinates, not facility addresses.
const coverageStates = [
  "West Bengal",
  "Odisha",
  "Telangana",
  "Tamil Nadu",
  "Jharkhand",
  "Assam",
  "Manipur",
  "Maharashtra"
];

// City markers are intentionally limited to the locations shown in the revised site map.
const coverageLocations = [

  { id: "kolkata", city: "Kolkata", state: "West Bengal", longitude: 88.3639, latitude: 22.5726, tooltipSide: "left" },
  { id: "bhubaneswar", city: "Bhubaneswar", state: "Odisha", longitude: 85.8245, latitude: 20.2961, tooltipSide: "right" },
  { id: "ranchi", city: "Ranchi", state: "Jharkhand", longitude: 85.3096, latitude: 23.3441, tooltipSide: "left" },
  { id: "hyderabad", city: "Hyderabad", state: "Telangana", longitude: 78.4867, latitude: 17.385, tooltipSide: "right" },
  { id: "chennai", city: "Chennai", state: "Tamil Nadu", longitude: 80.2707, latitude: 13.0827, tooltipSide: "right" },
  { id: "guwahati", city: "Guwahati", state: "Assam", longitude: 91.7362, latitude: 26.1445, tooltipSide: "left" },
  { id: "imphal", city: "Imphal", state: "Manipur", longitude: 93.9368, latitude: 24.8170, tooltipSide: "left" },
  { id: "nagpur", city: "Nagpur", state: "Maharashtra", longitude: 79.0882, latitude: 21.1458, tooltipSide: "right" }
];

const geographicalFootprint = [
  {
    sector: "Automotive & Industrial",
    clients: "CEAT and Kirloskar Pumps",
    states: "West Bengal, Odisha, Telangana and Tamil Nadu",
    services: "C&F and transportation",
  },
  {
    sector: "FMCG",
    clients: "Jovees, Godrej Consumer, Rasna and Dey's Medical",
    states: "West Bengal",
    services: "C&F and transportation",
  },
  {
    sector: "Paints & Lubes",
    clients: "Birla Opus, Macaw Paints, Indigo Paints and Asian Paints PPG",
    states: "West Bengal, Jharkhand",
    services: "C&F and transportation",
  },
  {
    sector: "Ply",
    clients: "Century Ply",
    states: "West Bengal",
    services: "C&F and transportation",
  },
];

const coverageMapProjection = {
  width: 600,
  height: 700,
  minLongitude: 68.09347709896305,
  maxLongitude: 97.4,
  minLatitude: 6.75,
  maxLatitude: 37.077491176566696,
  bounds: { left: 28, right: 29, top: 45, bottom: 48 },
};

function projectCoverageLocation({ longitude, latitude }) {
  const mapWidth =
    coverageMapProjection.width -
    coverageMapProjection.bounds.left -
    coverageMapProjection.bounds.right;
  const mapHeight =
    coverageMapProjection.height -
    coverageMapProjection.bounds.top -
    coverageMapProjection.bounds.bottom;

  return {
    x: coverageMapProjection.bounds.left +
      ((longitude - coverageMapProjection.minLongitude) /
        (coverageMapProjection.maxLongitude - coverageMapProjection.minLongitude)) *
        mapWidth,
    y: coverageMapProjection.bounds.top +
      ((coverageMapProjection.maxLatitude - latitude) /
        (coverageMapProjection.maxLatitude - coverageMapProjection.minLatitude)) *
        mapHeight,
  };
}

const technologyItems = [
  {
    title: "Logistics Operations & Coordination",
    description:
      "We align people, workstreams and hand-offs to support connected warehouse, transport and customer activities.",
    icon: "support",
    points: ["Team coordination", "Operational hand-offs"],
  },
  {
    title: "Digital Documentation & Reporting",
    description:
      "Operational records and updates are organized to support clear communication and consistent reporting.",
    icon: "consulting",
    points: ["Movement records", "Operational reporting"],
  },
  {
    title: "Inventory and Warehouse Process Management",
    description:
      "Structured receiving, storage, stock handling and dispatch processes support orderly warehouse operations.",
    icon: "warehouse",
    points: ["Inventory handling", "Warehouse process coordination"],
  },
  {
    title: "Transport and Dispatch Coordination",
    description:
      "Dispatch plans and transport activities are coordinated around operating schedules and delivery requirements.",
    icon: "truck",
    points: ["Dispatch planning", "Transport coordination"],
  },
  {
    title: "Operational Visibility & Status Updates",
    description:
      "Timely progress updates help customers and stakeholders follow the status of ongoing logistics activities.",
    icon: "route",
    points: ["Progress communication", "Status updates"],
  },
  {
    title: "Process Control and Service Monitoring",
    description:
      "Defined checks and service reviews help teams follow agreed processes and address operational exceptions.",
    icon: "shield",
    points: ["Process checks", "Service review"],
  },
];

const groupCompanies = [
  "Revrun Logistics Private Limited",
  "Revrun Logistics Solution",
  "RMR Agency",
];

function Brand({ footer = false }) {
  return (
    <Link
      className={`brand${footer ? " brand-footer" : ""}`}
      to="/"
      aria-label="REVRUN Group of Companies home"
    >
      <img className="brand-logo" src="/revrun-group-logo.webp" alt="REVRUN Group of Companies" />
      {!footer && (
        <img
          className="brand-logo-red-initial"
          src="/revrun-group-logo.webp"
          alt=""
          aria-hidden="true"
        />
      )}
    </Link>
  );
}

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {diagonal ? (
        <path d="M7 17 17 7M7 7h10v10" />
      ) : (
        <path d="M5 12h14m-6-6 6 6-6 6" />
      )}
    </svg>
  );
}

function ServiceIcon({ type }) {
  const paths = {
    network: (
      <>
        <circle cx="12" cy="5" r="2.5" />
        <circle cx="5" cy="18" r="2.5" />
        <circle cx="19" cy="18" r="2.5" />
        <path d="M12 7.5v3M12 10.5l-7 5M12 10.5l7 5" />
      </>
    ),
    partnership: (
      <>
        <path d="M8 12.5 10.5 15l5.5-5.5" />
        <path d="M3.5 15.5 7 19l4-4M20.5 15.5 17 19l-4-4" />
        <path d="m8 12-2-2a2.1 2.1 0 0 1 3-3l3 3 3-3a2.1 2.1 0 0 1 3 3l-6 6" />
      </>
    ),
    map: (
      <>
        <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z" />
        <path d="M9 3v15M15 6v15" />
        <circle cx="12" cy="11" r="1.5" />
      </>
    ),
    boxes: (
      <>
        <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
        <path d="m4.5 7.7 7.5 4.4 7.5-4.4M12 12v9" />
      </>
    ),
    warehouse: (
      <>
        <path d="M3 10 12 4l9 6v10H3V10Z" />
        <path d="M8 20v-6h8v6M7 10h.01M12 10h.01M17 10h.01" />
      </>
    ),
    truck: (
      <>
        <path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z" />
        <circle cx="7.5" cy="18" r="1.8" />
        <circle cx="17.5" cy="18" r="1.8" />
      </>
    ),
    route: (
      <>
        <circle cx="6" cy="18" r="2" />
        <circle cx="18" cy="6" r="2" />
        <path d="M8 18h3a3 3 0 0 0 3-3v-3a3 3 0 0 1 3-3h1" />
        <path d="m15 6 3 0 0 3" />
      </>
    ),
    inventory: (
      <>
        <path d="M4 5h16M4 10h16M4 15h10M4 20h10" />
        <path d="m17 16 2 2 3-4" />
      </>
    ),
    support: (
      <>
        <path d="M4 13v-2a8 8 0 0 1 16 0v2" />
        <path d="M4 12H3a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2v-6Zm16 0h1a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2v-6Z" />
        <path d="M18 19a6 6 0 0 1-6 2" />
      </>
    ),
    reverse: (
      <>
        <path d="M20 7H8a4 4 0 0 0-4 4v1" />
        <path d="m7 9-3 3-3-3M4 17h12a4 4 0 0 0 4-4v-1" />
        <path d="m17 15 3-3 3 3" />
      </>
    ),
    plant: (
      <>
        <path d="M3 21V10l6 4V8l6 4V5h5v16H3Z" />
        <path d="M16 5V3h4v2M7 17h2m4 0h2m4 0h.01" />
      </>
    ),
    shield: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="M12 8v7m-3.5-3.5h7" />
      </>
    ),
    consulting: (
      <>
        <path d="M5 3h10l4 4v14H5z" />
        <path d="M14 3v5h5M8 12h8m-8 4h5" />
        <path d="m8 8 .01 0M11 8l.01 0" />
      </>
    ),
  };
  return (
    <svg
      className="service-icon"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[type]}
    </svg>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const mobileMenuToggleRef = useRef(null);
  const { pathname } = useLocation();
  const isLogisticsPage = pathname === "/logistics";
  const navItems = [
    { label: "Home", href: "/" },
    {
      label: "Company",
      links: [
        { label: "About Us", href: "/about" },
        { label: "Leadership", href: "/leadership" },
        { label: "Our Presence", href: "/presence" },
        { label: "Sustainability", href: "/sustainability" },
      ],
    },
    {
      label: "Businesses",
      links: [
        { label: "Our Companies", href: "/businesses" },
        { label: "Business Verticals", href: "/businesses/verticals" },
        { label: "Transport ERP Software", href: "/transport-erp" },
      ],
    },
    { label: "News & Insights", href: "/news-insights" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ];

  useEffect(() => {
    const updateCompactState = () => setIsCompact(window.scrollY > 72);
    updateCompactState();
    window.addEventListener("scroll", updateCompactState, { passive: true });

    return () => window.removeEventListener("scroll", updateCompactState);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        mobileMenuToggleRef.current?.focus();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  return (
    <header className={`site-header${isCompact ? " is-compact" : ""}`}>
      <div className="top-info-bar">
        <div className="top-info-inner">
          <div className="top-info-details">
            <span>
              <span className="top-info-pin" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </span>
              Kolkata, West Bengal, India
            </span>
            <span className="top-info-coverage">Diversified Indian Business Group</span>
            <a href="mailto:info@revrungroup.com">info@revrungroup.com</a>
          </div>
        </div>
      </div>
      <div className="header-inner">
        <Brand />
        <button
          ref={mobileMenuToggleRef}
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
        {menuOpen && (
          <button
            className="mobile-menu-backdrop"
            type="button"
            aria-label="Close navigation"
            onClick={() => setMenuOpen(false)}
          />
        )}
        <div
          id="primary-navigation"
          className={`header-navigation${menuOpen ? " is-open" : ""}`}
        >
          <nav className="main-nav" aria-label="Main navigation">
            {navItems.map((item) => item.links ? (
              <details className="services-dropdown nav-dropdown" key={item.label}>
                <summary aria-haspopup="true">
                  {item.label}
                  <svg className="nav-chevron" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="m5.5 7.5 4.5 4.5 4.5-4.5" />
                  </svg>
                </summary>
                <div className="services-menu">
                  {item.links.map((link) => (
                    <Link
                      key={link.label}
                      to={link.href}
                      onClick={() => setMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </details>
            ) : (
              <Link
                key={item.label}
                to={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <Link className="header-quote" to="/contact">
              {isLogisticsPage ? "Get a Quote" : "Start a Conversation"} <ArrowIcon />
            </Link>
            <details className="login-dropdown">
              <summary aria-label="Login">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="8" r="3.5" />
                  <path d="M4.5 21c.7-4.3 3.2-6.5 7.5-6.5s6.8 2.2 7.5 6.5" />
                </svg>
                <span className="login-tooltip">Login</span>
              </summary>
              <div className="login-menu">
                <a
                  href="https://lr.revrungroup.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Employee / Branch Login <ArrowIcon diagonal />
                </a>
                <a href="https://hrms.revrungroup.com/" target="_blank" rel="noreferrer">HR Login <ArrowIcon /></a>
                <Link to="/client-login">Client Login <ArrowIcon /></Link>
              </div>
            </details>
          </div>
        </div>
      </div>
    </header>
  );
}

function SectionHeading({ eyebrow, title, description, centered = false, id }) {
  return (
    <div
      className={`section-heading${centered ? " section-heading-centered" : ""}`}
      data-reveal="up"
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2 id={id}>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function ScrollReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) return;

    const targets = document.querySelectorAll("[data-reveal]");
    if (!targets.length) return;

    document.documentElement.classList.add("has-scroll-reveal");
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 },
    );

    targets.forEach((target) => {
      if (!target.classList.contains("is-visible")) observer.observe(target);
    });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}

function Hero() {
  const whatsappUrl = groupWhatsAppUrl;

  return (
    <section className="hero">
      <div className="hero-image" role="img" aria-label="REVRUN logistics truck on the highway" />
      <div className="hero-content page-width">
        <div className="hero-copy">
          <span className="eyebrow">
            <span className="eyebrow-line" /> PAN INDIA LOGISTICS &amp; SUPPLY CHAIN SOLUTIONS
          </span>
          <h1>
            <span className="hero-title-primary">Engineering Logistics.</span>
            <span className="hero-title-accent">Connecting India.</span>
          </h1>
          <p>
            From warehouse floors to the last mile, we coordinate warehousing,
            transportation and supply-chain operations for businesses across India.
          </p>
          <div className="hero-actions">
            <Link className="button button-red" to="/contact">
              Get in Touch <ArrowIcon />
            </Link>
            <a className="button button-outline" href={whatsappUrl} target="_blank" rel="noreferrer">
              WhatsApp <ArrowIcon diagonal />
            </a>
          </div>
        </div>
        <div className="hero-quick-quote" id="quick-quote">
          <span className="hero-quick-label">Start with a route</span>
          <h2>Tell us what needs to move.</h2>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              const formData = new FormData(event.currentTarget);
              const route = [
                formData.get("pickup"),
                formData.get("delivery"),
              ].filter(Boolean).join(" to ");
              const locationField = document.querySelector(
                '.contact-form input[name="location"]',
              );
              if (locationField) locationField.value = route;
              const messageField = document.querySelector(
                '.contact-form textarea[name="message"]',
              );
              if (messageField && !messageField.value) {
                messageField.value = `Please quote for the following route: ${route}.`;
              }
              window.location.hash = "contact";
            }}
          >
            <label>
              Pickup city
              <input name="pickup" placeholder="Pickup city / pincode" required />
            </label>
            <label>
              Delivery city
              <input name="delivery" placeholder="Delivery city / pincode" required />
            </label>
            <button className="button button-red" type="submit">
              Continue to quote <ArrowIcon />
            </button>
          </form>
          <p>Share the route and one requirement. No account needed.</p>
        </div>
      </div>
      <Link className="scroll-cue" to="/about">
        <span /> Explore REVRUN Group
      </Link>
    </section>
  );
}

function CompanyHighlights() {
  const highlights = [
    ["warehouse", "3PL & 4PL", "Integrated operating models"],
    ["route", "Pan India", "Partner-led coverage"],
    ["inventory", "Warehouse", "Storage and fulfilment"],
    ["shield", "Operations", "Clear responsibilities"],
  ];

  return (
    <section className="trust-bar" aria-label="REVRUN capabilities">
      <div className="page-width trust-bar-grid">
        {highlights.map(([icon, label, detail]) => (
          <div className="trust-bar-item" key={label}>
            <span className="trust-bar-icon" aria-hidden="true"><ServiceIcon type={icon} /></span>
            <div>
              <strong>{label}</strong>
              <span>{detail}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about-section section-pad" id="about">
      <div className="page-width about-grid">
        <div className="group-structure" aria-labelledby="group-structure-title">
          <div className="group-structure-heading" data-reveal="up">
            <span className="eyebrow">REVRUN GROUP</span>
            <h2 id="group-structure-title">
              One Group. Multiple Businesses. One Vision.
            </h2>
          </div>
          <div className="group-tree">
            <div
              className="group-parent"
              data-reveal="up"
              style={{ "--reveal-delay": "80ms" }}
            >
              REVRUN GROUP
            </div>
            <ul className="group-company-list" aria-label="Companies under REVRUN GROUP">
              {groupCompanies.map((company, index) => (
                <li
                  className="group-company-card"
                  key={company}
                  data-reveal="up"
                  style={{ "--reveal-delay": `${(index + 2) * 70}ms` }}
                >
                  <span className="group-company-number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="group-company-name">{company}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="about-copy">
          <SectionHeading eyebrow="About REVRUN" title="Logistics Expertise. Nationwide Reach." />
          <p data-reveal="right" style={{ "--reveal-delay": "70ms" }}>
            REVRUN Logistics Private Limited provides 3PL, 4PL, transportation,
            warehousing and supply-chain solutions, supported by coordinated
            logistics operations across India.
          </p>
          <p data-reveal="right" style={{ "--reveal-delay": "130ms" }}>
            Our expertise spans Forward Flow, Reverse Flow, Inventory Management
            and Storage Facilities, enabling businesses to manage the movement,
            handling and storage of goods efficiently.
          </p>
          <p data-reveal="right" style={{ "--reveal-delay": "190ms" }}>
            At REVRUN, we bring together engineering excellence,
            technology-driven processes and operational expertise to create
            practical and reliable logistics solutions. Our trained and
            experienced team plans and executes logistics operations in a
            systematic and scientific manner, with a strong focus on customer
            satisfaction, service quality and continuous improvement.
          </p>
          <p data-reveal="right" style={{ "--reveal-delay": "250ms" }}>
            With a commitment to operational efficiency and customer-focused
            service, REVRUN aims to support businesses with dependable logistics
            solutions across PAN INDIA.
          </p>
          <Link
            className="text-link"
            to="/logistics#services"
            data-reveal="right"
            style={{ "--reveal-delay": "310ms" }}
          >
            Discover our services <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Solutions() {
  return (
    <section className="solutions-section section-pad" aria-labelledby="solutions-title">
      <div className="page-width">
        <div className="solutions-heading" data-reveal="up">
          <div>
            <span className="eyebrow">One partner. End-to-end thinking.</span>
            <h2 id="solutions-title">The right operating model for every supply chain.</h2>
          </div>
          <p>
            Whether you need a focused operational partner or a strategic
            supply-chain orchestrator, REVRUN builds around the way your business
            works.
          </p>
        </div>
        <div className="solutions-grid">
          <article
            className="solution-panel solution-three"
            data-reveal="up"
            style={{ "--reveal-delay": "80ms" }}
          >
            <span className="solution-number">01 / OPERATE</span>
            <h3>Third-party logistics</h3>
            <p>
              Practical 3PL support across warehousing, inventory, fulfilment
              and transportation—delivered with a clear focus on day-to-day
              execution.
            </p>
            <Link className="text-link" to="/logistics#services">
              Explore our services <ArrowIcon />
            </Link>
          </article>
          <article
            className="solution-panel solution-four"
            data-reveal="up"
            style={{ "--reveal-delay": "150ms" }}
          >
            <span className="solution-number">02 / ORCHESTRATE</span>
            <h3>Fourth-party logistics</h3>
            <p>
              Connected 4PL coordination that brings partners, processes and
              operational information together around your wider supply-chain
              requirements.
            </p>
            <Link className="text-link" to="/contact">
              Shape a solution <ArrowIcon />
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}

function PackagingServices() {
  const activities = [
    "Packing and repacking coordination",
    "Material identification and labelling, where required",
    "Preparation for storage, handling and dispatch",
  ];

  return (
    <section className="packaging-section section-pad" id="packaging">
      <div className="page-width packaging-layout">
        <figure className="packaging-image" data-reveal="left">
          <img
            src="https://images.pexels.com/photos/7857532/pexels-photo-7857532.jpeg?auto=compress&cs=tinysrgb&w=1400"
            alt="Orders being packed for warehouse dispatch"
            loading="lazy"
          />
          <figcaption>Packaging Services · REVRUN Logistics</figcaption>
        </figure>
        <div className="packaging-copy" data-reveal="right">
          <span className="eyebrow">Careful preparation. Coordinated movement.</span>
          <h2>Packaging Services</h2>
          <p>
            REVRUN Logistics Private Limited supports packaging activities that
            help prepare goods for storage, handling and onward movement.
            Packaging workflows are coordinated around customer instructions and
            operational requirements.
          </p>
          <h3>Packaging Support</h3>
          <ul className="packaging-activities">
            {activities.map((activity) => (
              <li key={activity}>{activity}</li>
            ))}
          </ul>
          <Link className="text-link" to="/contact">
            Discuss packaging requirements <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Technology() {
  return (
    <section className="technology-section section-pad" id="technology">
      <div className="page-width">
        <SectionHeading
          eyebrow="Operational capabilities"
          title="Technology Supporting Our Logistics Operations"
          description="Our teams use clear processes, coordinated information and timely updates to support everyday logistics activities."
        />
        <div className="technology-redesign">
          <div className="technology-proof-panel" data-reveal="left">
            <span className="technology-proof-label">ILLUSTRATIVE OPERATING VIEW</span>
            <div className="technology-dashboard-window">
              <aside>
                <strong>R.</strong>
                <span className="is-active">Overview</span>
                <span>Inventory</span>
                <span>Dispatch</span>
                <span>Documents</span>
              </aside>
              <div className="technology-dashboard-main">
                <header><span>Operations dashboard</span><small>Activity view</small></header>
                <div className="technology-metrics">
                  <div><span>Orders</span><strong>—</strong></div>
                  <div><span>Stock</span><strong>—</strong></div>
                  <div><span>Dispatch</span><strong>—</strong></div>
                </div>
                <div className="technology-chart" aria-hidden="true">
                  {[42, 68, 54, 78, 62, 86, 71, 92].map((height, index) => (
                    <span key={index} style={{ "--technology-bar": `${height}%` }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="technology-question-list" data-reveal="right">
            {[
              ["Where is it?", "Inventory visibility, stock movement and reconciliation."],
              ["When will it move?", "Dispatch planning, transport coordination and delivery follow-up."],
              ["What is the proof?", "PODs, movement records, reporting and exception logs."],
            ].map(([question, answer], index) => (
              <article key={question}>
                <span>0{index + 1}</span>
                <div><h3>{question}</h3><p>{answer}</p></div>
              </article>
            ))}
            <details className="technology-capability-details">
              <summary>View all operational capabilities</summary>
              <ul>
                {technologyItems.map((item) => <li key={item.title}>{item.title}</li>)}
              </ul>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceDetailPage({ service }) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${service.title} | REVRUN Logistics`;
    return () => {
      document.title = previousTitle;
    };
  }, [service.title]);

  return (
    <>
      <Header />
      <main className="service-detail-page">
        <section className="service-detail-heading">
          <div className="page-width" data-reveal="up">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link to="/logistics#services">Services</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{service.title}</span>
            </nav>
            <span className="eyebrow">Service {service.number} · PAN INDIA</span>
            <h1>{service.title}</h1>
          </div>
        </section>
        <section className="service-detail-section section-pad">
          <div className="page-width">
            <div className="service-detail-grid">
              <figure className="service-detail-image">
                <img src={service.image} alt={service.imageAlt} />
                <figcaption>
                  <span>REVRUN Logistics</span>
                  <span>PAN INDIA SERVICE COVERAGE</span>
                </figcaption>
              </figure>
              <div className="service-detail-copy">
                <span className="eyebrow">Service Overview</span>
                <p className="service-detail-intro">{service.intro}</p>
                <h2>Our Service Solutions</h2>
                <ul className="service-solutions">
                  {service.solutions.map((solution) => (
                    <li key={solution}>{solution}</li>
                  ))}
                </ul>
              </div>
            </div>
            <section className="service-benefits" aria-labelledby="benefits-title" data-reveal="up">
              <div className="service-benefits-heading">
                <span className="eyebrow">Customer-focused logistics support</span>
                <h2 id="benefits-title">Operational Benefits</h2>
              </div>
              <ul className="service-benefit-grid">
                {service.benefits.map((benefit) => (
                  <li key={benefit}>
                    <span className="benefit-check" aria-hidden="true">✓</span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </section>
            <div className="service-detail-cta" data-reveal="up">
              <div>
                <span className="eyebrow">Let’s work together</span>
                <p>Discuss your {service.title.toLowerCase()} requirements with our team.</p>
              </div>
              <div className="service-detail-actions">
                <Link className="button button-red" to="/contact">
                  Contact Our Team <ArrowIcon />
                </Link>
                <Link className="text-link" to="/logistics#services">
                  All services <ArrowIcon />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function Coverage() {
  const [activeLocation, setActiveLocation] = useState(null);
  const selectedLocation =
    coverageLocations.find((location) => location.id === activeLocation) ?? coverageLocations[0];

  return (
    <section className="coverage-section" aria-labelledby="coverage-title">
      <div className="page-width coverage-layout">
        <div className="coverage-copy" data-reveal="left">
          <span className="eyebrow eyebrow-light">SELECTED-STATE SERVICE FOOTPRINT</span>
          <h2 id="coverage-title">Connecting Five States Through Reliable Logistics</h2>
          <p>
            The 2026 company presentation identifies client-linked logistics
            activity across West Bengal, Odisha, Telangana, Tamil Nadu, Jharkhand. Markers show approximate city positions within those states.
          </p>
          <Link className="coverage-link" to="/contact">
            Connect with our team <ArrowIcon />
          </Link>
        </div>
        <div className="coverage-map-wrap" data-reveal="right">
          <div className="coverage-map-toolbar">
            <div>
              <span>NETWORK OVERVIEW</span>
              <strong>Five states · City-level markers</strong>
            </div>
            <span className="coverage-map-status">Illustrative map</span>
          </div>
          <div
            className="coverage-map-stage"
            role="group"
            aria-label="Illustrative map of India with approximate REVRUN city markers"
          >
            <img
              className="coverage-map"
              src="/maps/india-states.svg"
              alt="India state boundaries"
              loading="lazy"
              width={coverageMapProjection.width}
              height={coverageMapProjection.height}
            />
            {coverageLocations.map((location, index) => {
              const position = projectCoverageLocation(location);
              return (
                <button
                  className={`coverage-marker coverage-marker-${location.tooltipSide}`}
                  key={location.id}
                  type="button"
                  style={{
                    left: `${(position.x / coverageMapProjection.width) * 100}%`,
                    top: `${(position.y / coverageMapProjection.height) * 100}%`,
                    "--marker-delay": `${index * 180}ms`,
                  }}
                  aria-label={`REVRUN footprint marker at ${location.city}, ${location.state}; approximate city position`}
                  aria-expanded={activeLocation === location.id}
                  onMouseEnter={() => setActiveLocation(location.id)}
                  onMouseLeave={() =>
                    setActiveLocation((current) =>
                      current === location.id ? null : current,
                    )
                  }
                  onFocus={() => setActiveLocation(location.id)}
                  onBlur={() =>
                    setActiveLocation((current) =>
                      current === location.id ? null : current,
                    )
                  }
                  onClick={() => setActiveLocation(location.id)}
                >
                  <span className="coverage-marker-pulse" aria-hidden="true" />
                  <span
                    className={`coverage-marker-tooltip${
                      activeLocation === location.id ? " is-active" : ""
                    }`}
                    aria-hidden={activeLocation !== location.id}
                  >
                    <strong>{location.city}, {location.state}</strong>
                    <small>Approximate city location</small>
                  </span>
                </button>
              );
            })}
          </div>
          <div className="coverage-map-legend">
            <span><i aria-hidden="true" /> Approximate city position</span>
            <span>Select a marker to view</span>
          </div>
          <aside className="coverage-detail-panel" aria-live="polite">
            <span>Selected location</span>
            <h3>{selectedLocation.city}, {selectedLocation.state}</h3>
            <ul>
              <li><i className="is-confirmed" /> Warehousing coordination</li>
              <li><i className="is-confirmed" /> Transport coordination</li>
              <li><i /> Partner coverage may apply</li>
            </ul>
            <Link to="/contact">Check this route <ArrowIcon /></Link>
          </aside>
          <p className="coverage-map-note">
            Illustrative network map. Red markers show approximate city locations,
            not confirmed facilities or exact addresses. State-boundary data:{" "}
            <a
              href="https://github.com/datameet/maps/tree/master/States"
              target="_blank"
              rel="noreferrer"
            >
              DataMeet India
            </a>{" "}
            (CC BY 2.5 IN).
          </p>
        </div>
      </div>
    </section>
  );
}

function ClientFocus() {
  const clients = [
    { id: "supreme", name: "Supreme", logo: "/client-logos/supreme.png" },
    { id: "macaw-paints", name: "Macaw Paints", logo: "/client-logos/macaw-paints.png" },
    { id: "centuryply", name: "CenturyPly", logo: "/client-logos/centuryply.png" },
    { id: "emami", name: "Emami", logo: "/client-logos/emami.png" },
    { id: "star-eltech", name: "Star Eltech", logo: "/client-logos/star-eltech.png" },
    { id: "silver-pumps", name: "Silver Pumps", logo: "/client-logos/silver-pumps.png" },
    { id: "ceat", name: "CEAT", logo: "/client-logos/ceat.png" },
    { id: "kirloskar", name: "Kirloskar", logo: "/client-logos/kirloskar.png" },
    { id: "godrej", name: "Godrej", logo: "/client-logos/godrej.png" },
    { id: "birla-opus", name: "Birla Opus", logo: "/client-logos/birla-opus.png" },
    { id: "gm", name: "GM", logo: "/client-logos/gm.png" },
    { id: "parle-agro", name: "Parle Agro", logo: "/client-logos/parle-agro.png" },
    { id: "jovees-herbal", name: "Jovees Herbal", logo: "/client-logos/jovees-herbal.png" },
    { id: "deys", name: "Dey's", logo: "/client-logos/deys.png" },
    { id: "asian-paints", name: "Asian Paints", logo: "/client-logos/asian-paints.png" },
    {
      id: "asian-paints-variation",
      name: "Asian Paints",
      logo: "/client-logos/asian-paints-variation.png",
      variation: true,
    },
    { id: "ipoil-lubricants", name: "IPOil Lubricants", logo: "/client-logos/ipoil-lubricants.png" },
    { id: "gp-petroleums", name: "GP Petroleums", logo: "/client-logos/gp-petroleums.png" },
    { id: "ib-group", name: "IB Group", logo: "/client-logos/ib-group.png" },
  ];

  const renderClientLogo = (client, duplicate = false) => (
    <article
      className="client-logo-card"
      key={`${client.id}${duplicate ? "-duplicate" : ""}`}
    >
      <div className="client-logo-frame">
        <img
          className="client-logo-image"
          src={client.logo}
          alt={duplicate ? "" : `${client.name}${client.variation ? " logo variation" : " logo"}`}
          loading="lazy"
          decoding="async"
        />
      </div>
      <span className="client-name">{client.name}</span>
      {client.variation && (
        <span className="client-variation">Logo variation</span>
      )}
    </article>
  );

  return (
    <section className="clients-section" id="clients">
      <div className="page-width">
        <div className="clients-heading" data-reveal="up">
          <span className="eyebrow">Our clients</span>
          <h2>Client relationships across India's supply chains.</h2>
          <p>Selected client companies working with REVRUN across industries.</p>
        </div>
        <div
          className="client-logo-marquee"
          role="region"
          aria-label="REVRUN client logos"
          aria-roledescription="carousel"
        >
          <div className="client-logo-track">
            <div className="client-logo-set">
              {clients.map((client) => renderClientLogo(client))}
            </div>
            <div className="client-logo-set" aria-hidden="true">
              {clients.map((client) => renderClientLogo(client, true))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Infrastructure() {
  const capabilities = [
    "Spacious Warehouses",
    "Organized Storage",
    "Material Handling",
    "Safe & Efficient Operations",
  ];

  return (
    <section className="infrastructure-section section-pad" id="infrastructure">
      <div className="page-width">
        <SectionHeading
          eyebrow="Our infrastructure"
          title="Warehousing Facilities"
          description="Well-organized warehousing and coordinated material movement help support efficient day-to-day logistics operations."
        />
        <ul className="infra-capabilities" aria-label="Warehousing capabilities">
          {capabilities.map((capability, index) => (
            <li
              className="infra-capability"
              key={capability}
              data-reveal="up"
              style={{ "--reveal-delay": `${index * 70}ms` }}
            >
              <span aria-hidden="true">0{index + 1}</span>
              <strong>{capability}</strong>
            </li>
          ))}
        </ul>
        <div className="infrastructure-grid">
          {infrastructure.map((item, index) => (
            <figure
              className="infra-card"
              key={item.title}
              data-reveal="up"
              style={{ "--reveal-delay": `${index * 90}ms` }}
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                width={item.width}
                height={item.height}
              />
              <figcaption>
                <span>{item.title}</span>
                <span className="infra-number" aria-hidden="true">0{index + 1}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="infra-image-note">
          Illustrative Pexels stock photography; these images do not depict REVRUN-owned facilities.
        </p>
      </div>
    </section>
  );
}

function WhyRevrun() {
  const benefits = [
    {
      number: "01",
      label: "01 — PROTECT",
      title: "Careful, safe operations",
      description:
        "Safe handling, security awareness and hygienic, professional workplaces are part of the way operations are coordinated.",
      icon: "shield",
    },
    {
      number: "02",
      label: "02 — CONNECT",
      title: "Clear operational records",
      description:
        "Structured documentation and ERP-enabled workflows can support more connected operational information, depending on client setup.",
      icon: "inventory",
    },
    {
      number: "03",
      label: "03 — EXECUTE",
      title: "Practical logistics expertise",
      description:
        "Experienced teams coordinate organised storage, material handling and day-to-day warehouse processes.",
      icon: "consulting",
    },
    {
      number: "04",
      label: "04 — PARTNER",
      title: "Support shaped around you",
      description:
        "Customer requirements guide how practical logistics support is planned, communicated and delivered.",
      icon: "partnership",
    },
  ];
  return (
    <section className="why-section section-pad" aria-labelledby="why-title">
      <div className="page-width why-ledger-layout">
        <div className="why-heading why-ledger-heading" data-reveal="up">
          <span className="eyebrow eyebrow-light">Why Choose REVRUN GROUP?</span>
          <h2 id="why-title">We remove uncertainty from logistics execution.</h2>
          <p>Specific operating commitments, clear responsibilities and accountable coordination.</p>
        </div>
        <div className="why-proof-ledger">
          {benefits.map((benefit) => (
            <article
              className="why-ledger-item"
              key={benefit.number}
              data-reveal="up"
              style={{ "--reveal-delay": `${Number(benefit.number) * 55}ms` }}
            >
              <span className="why-ledger-number">{benefit.number}</span>
              <div>
                <span className="benefit-label">{benefit.label}</span>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const erpCallouts = [
  {
    title: "Order & Dispatch Management",
    icon: "truck",
    side: "left",
  },
  {
    title: "Inventory & Stock Control",
    icon: "boxes",
    side: "left",
  },
  {
    title: "Warehouse Operations",
    icon: "warehouse",
    side: "left",
  },
  {
    title: "Transport & Vehicle Tracking",
    icon: "route",
    side: "right",
  },
  {
    title: "Document & POD Management",
    icon: "consulting",
    side: "right",
  },
  {
    title: "MIS Reports & Analytics",
    icon: "inventory",
    side: "right",
  },
  {
    title: "Secure Access & Data Protection",
    icon: "shield",
    side: "right",
  },
];

function ErpShowcase() {
  const categories = [
    {
      number: "01",
      label: "CLEARING & FORWARDING",
      title: "C&F Agent",
      description: "Shipment documentation, clearing, forwarding, and coordination support.",
      icon: "consulting",
    },
    {
      number: "02",
      label: "INTEGRATED LOGISTICS",
      title: "3PL & 4PL Logistics",
      description:
        "Integrated logistics management, supply chain coordination, and operational support.",
      icon: "network",
    },
    {
      number: "03",
      label: "PAN-INDIA NETWORK",
      title: "Distribution",
      description:
        "Organized product movement, distribution planning, and delivery coordination.",
      icon: "map",
    },
    {
      number: "04",
      label: "ROAD FREIGHT",
      title: "Transportation",
      description:
        "Reliable transportation support for local, regional, and Pan India movement.",
      icon: "truck",
    },
    {
      number: "05",
      label: "STORAGE & FULFILMENT",
      title: "Warehousing",
      description:
        "Storage, inventory management, stock control, and warehouse operations.",
      icon: "warehouse",
    },
  ];
  const [expandedCategory, setExpandedCategory] = useState(null);
  const serviceCarouselRef = useRef(null);
  const [autoScrollPaused, setAutoScrollPaused] = useState(false);

  useEffect(() => {
    if (autoScrollPaused) return undefined;

    const intervalId = window.setInterval(
      () => moveServiceCarousel(serviceCarouselRef.current, 1),
      5000
    );
    return () => window.clearInterval(intervalId);
  }, [autoScrollPaused]);

  return (
    <section
      className="erp-section services-bento section-pad"
      id="services"
      aria-label="Our Services"
    >
      <div className="page-width">
        <div className="erp-redesign-heading" data-reveal="up">
          <div>
            <span className="eyebrow">Operating model</span>
            <h2>Two ways we run your supply chain.</h2>
          </div>
          <p>Start with a managed operating model, then add specialist services around your requirement.</p>
        </div>
        <div className="service-offering-carousel" role="region" aria-roledescription="carousel" aria-label="Our services">
          <div
            className="service-offering-grid"
            ref={serviceCarouselRef}
            tabIndex={0}
            onMouseEnter={() => setAutoScrollPaused(true)}
            onMouseLeave={() => setAutoScrollPaused(false)}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                event.preventDefault();
                setAutoScrollPaused(true);
                moveServiceCarousel(
                  serviceCarouselRef.current,
                  event.key === "ArrowRight" ? 1 : -1
                );
              }
            }}
          >
            {categories.map((category) => (
              <article
                className={`service-offering-card${expandedCategory === category.number ? " is-expanded" : ""}`}
                key={category.number}
                role="group"
                aria-roledescription="slide"
                aria-label={`${category.title}, service ${category.number} of ${categories.length}`}
              >
                <button
                  className="service-offering-trigger"
                  type="button"
                  aria-expanded={expandedCategory === category.number}
                  aria-controls={`service-offering-description-${category.number}`}
                  onClick={() => {
                    setAutoScrollPaused(true);
                    setExpandedCategory((current) =>
                      current === category.number ? null : category.number
                    );
                  }}
                >
                  <span className="service-offering-top">
                    <span className="service-offering-icon" aria-hidden="true">
                      <ServiceIcon type={category.icon} />
                    </span>
                    <span className="service-offering-number">{category.number}</span>
                  </span>
                  <span className="service-offering-label">{category.label}</span>
                  <span className="service-offering-title">{category.title}</span>
                  <span className="service-offering-hint" aria-hidden="true">
                    Explore <span>+</span>
                  </span>
                  <span
                    className="service-offering-description"
                    id={`service-offering-description-${category.number}`}
                  >
                    {category.description}
                  </span>
                </button>
              </article>
            ))}
          </div>
          <div className="service-offering-controls">
            <button type="button" aria-label="Previous services" onClick={() => {
              setAutoScrollPaused(true);
              moveServiceCarousel(serviceCarouselRef.current, -1);
            }}>‹</button>
            <button
              type="button"
              aria-label={autoScrollPaused ? "Resume automatic scrolling" : "Pause automatic scrolling"}
              onClick={() => setAutoScrollPaused((paused) => !paused)}
            >
              {autoScrollPaused ? "Play" : "Pause"}
            </button>
            <button type="button" aria-label="Next services" onClick={() => {
              setAutoScrollPaused(true);
              moveServiceCarousel(serviceCarouselRef.current, 1);
            }}>›</button>
          </div>
        </div>
        <div className="erp-showcase-stage">
          <div className="erp-callout-list erp-callout-list-left">
            {erpCallouts
              .filter((callout) => callout.side === "left")
              .map((callout, index) => (
                <article
                  className="erp-callout"
                  key={callout.title}
                  data-reveal="left"
                  style={{ "--reveal-delay": `${index * 70}ms` }}
                >
                  <span className="erp-callout-icon" aria-hidden="true">
                    <ServiceIcon type={callout.icon} />
                  </span>
                  <h3>{callout.title}</h3>
                </article>
              ))}
          </div>
          <figure
            className="erp-laptop"
            data-reveal="up"
            aria-label="Illustrative logistics ERP dashboard concept"
          >
            <div className="erp-laptop-screen">
              <div className="erp-dashboard">
                <aside className="erp-dashboard-sidebar">
                  <div className="erp-dashboard-brand">
                    <span>R</span>
                    <strong>REVRUN</strong>
                  </div>
                  <span className="erp-sidebar-label">WORKSPACE</span>
                  {[
                    ["Overview", "inventory"],
                    ["Orders", "inventory"],
                    ["Inventory", "boxes"],
                    ["Warehouse", "warehouse"],
                    ["Transport", "truck"],
                    ["Documents", "consulting"],
                    ["Reports", "route"],
                  ].map(([label, icon], index) => (
                    <div
                      className={`erp-sidebar-item${index === 0 ? " is-active" : ""}`}
                      key={label}
                    >
                      <ServiceIcon type={icon} />
                      <span>{label}</span>
                    </div>
                  ))}
                  <div className="erp-sidebar-profile">
                    <span>OP</span>
                    <div>
                      <strong>Operations</strong>
                      <small>Workspace</small>
                    </div>
                  </div>
                </aside>
                <div className="erp-dashboard-main">
                  <header className="erp-dashboard-header">
                    <div>
                      <span>WORKSPACE / OVERVIEW</span>
                      <strong>Operations dashboard</strong>
                    </div>
                    <span className="erp-dashboard-status">Illustrative view</span>
                  </header>
                  <div className="erp-dashboard-content">
                    <div className="erp-dashboard-greeting">
                      <div>
                        <span>LOGISTICS OPERATIONS</span>
                        <h3>Operational overview</h3>
                      </div>
                      <span className="erp-date-chip">Activity summary</span>
                    </div>
                    <div className="erp-metric-row">
                      {[
                        ["Order queue", "order"],
                        ["Stock overview", "stock"],
                        ["Dispatch status", "dispatch"],
                      ].map(([label, type]) => (
                        <div className="erp-metric-card" key={type}>
                          <span>{label}</span>
                          <strong>—</strong>
                          <i className={`erp-metric-mark ${type}`} />
                        </div>
                      ))}
                    </div>
                    <div className="erp-dashboard-panels">
                      <div className="erp-dashboard-panel erp-flow-panel">
                        <div className="erp-panel-heading">
                          <strong>Workflow activity</strong>
                          <span>Overview</span>
                        </div>
                        <div className="erp-chart">
                          <div className="erp-chart-y-axis">
                            <span />
                            <span />
                            <span />
                            <span />
                          </div>
                          <div className="erp-chart-bars" aria-hidden="true">
                            {[38, 56, 44, 75, 58, 84, 66, 92, 72, 81, 57, 70].map(
                              (height, index) => (
                                <span key={index} style={{ "--bar-height": `${height}%` }} />
                              ),
                            )}
                          </div>
                        </div>
                        <div className="erp-chart-legend">
                          <span>Orders</span>
                          <span>Warehouse</span>
                          <span>Dispatch</span>
                        </div>
                      </div>
                      <div className="erp-dashboard-panel erp-activity-panel">
                        <div className="erp-panel-heading">
                          <strong>Operations snapshot</strong>
                          <span>View all</span>
                        </div>
                        {[
                          ["Order processing", "order"],
                          ["Warehouse activity", "warehouse"],
                          ["Transport coordination", "transport"],
                          ["Document workflow", "document"],
                        ].map(([label, type]) => (
                          <div className="erp-activity-row" key={type}>
                            <span className={`erp-activity-icon ${type}`} />
                            <span>{label}</span>
                            <i />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="erp-laptop-base" aria-hidden="true">
              <span />
            </div>
          </figure>
          <div className="erp-callout-list erp-callout-list-right">
            {erpCallouts
              .filter((callout) => callout.side === "right")
              .map((callout, index) => (
                <article
                  className="erp-callout"
                  key={callout.title}
                  data-reveal="right"
                  style={{ "--reveal-delay": `${index * 70}ms` }}
                >
                  <span className="erp-callout-icon" aria-hidden="true">
                    <ServiceIcon type={callout.icon} />
                  </span>
                  <h3>{callout.title}</h3>
                </article>
              ))}
          </div>
        </div>
        <p className="erp-disclaimer">
          Illustrative dashboard concept only. It does not confirm that these
          modules or features are currently available in REVRUN software.
        </p>
      </div>
    </section>
  );
}

function IndustrySolutions() {
  const [expandedIndustry, setExpandedIndustry] = useState(null);

  return (
    <section
      className="industry-section section-pad"
      aria-labelledby="industry-title"
    >
      <div className="page-width">
        <div className="industry-redesign-layout">
          <aside className="industry-category-rail">
            <span className="eyebrow">Industry-focused logistics</span>
            <h2 id="industry-title">Built for how your sector moves.</h2>
            <p>Logistics support scoped around operating requirements, not a generic rate card.</p>
            <div className="industry-category-chips" aria-label="Industry categories">
              {industrySolutions.map((industry, index) => (
                <button
                  type="button"
                  key={industry.name}
                  className={expandedIndustry === industry.name ? "is-active" : ""}
                  aria-pressed={expandedIndustry === industry.name}
                  onClick={() => setExpandedIndustry((current) =>
                    current === industry.name ? null : industry.name
                  )}
                >
                  {industry.name}
                </button>
              ))}
            </div>
          </aside>
          <div className="industry-scroll-grid">
            {industrySolutions.map((industry, index) => (
              <button
                className={`industry-card${expandedIndustry === industry.name ? " is-expanded" : ""}`}
                key={industry.name}
                type="button"
                aria-expanded={expandedIndustry === industry.name}
                aria-controls={`industry-description-${index + 1}`}
                onClick={() =>
                  setExpandedIndustry((current) =>
                    current === industry.name ? null : industry.name
                  )
                }
              >
                <span className="industry-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <span className="industry-card-photo" aria-hidden="true">
                  <img src={industry.image} alt="" loading="lazy" decoding="async" />
                </span>
                <span className="industry-icon" aria-hidden="true"><ServiceIcon type={industry.icon} /></span>
                <span className="industry-card-copy">
                  <span className="industry-card-title">{industry.name}</span>
                  <span className="industry-card-description" id={`industry-description-${index + 1}`}>
                    {industry.description}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SafetyQuality() {
  return (
    <section className="safety-section section-pad" aria-labelledby="safety-title">
      <div className="page-width">
        <SectionHeading
          id="safety-title"
          eyebrow="Safe, organized operations"
          title="Safety, Quality & Documentation"
          description="A practical approach built around careful handling, organized workflows, useful records and clear operational responsibilities."
          centered
        />
        <div className="safety-grid">
          {operatingPrinciples.map((principle, index) => (
            <article
              className="safety-card"
              key={principle.title}
              data-reveal="up"
              style={{ "--reveal-delay": `${index * 65}ms` }}
            >
              <span className="safety-number" aria-hidden="true">0{index + 1}</span>
              <span className="safety-icon" aria-hidden="true">
                <ServiceIcon type={principle.icon} />
              </span>
              <div className="safety-card-copy">
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="safety-note">
          Operating procedures are aligned with each customer&apos;s site
          requirements and agreed service scope.
        </p>
      </div>
    </section>
  );
}

function ClientSuccessStories() {
  return (
    <section
      className="stories-section section-pad"
      aria-labelledby="stories-title"
    >
      <div className="page-width">
        <SectionHeading
          id="stories-title"
          eyebrow="Client Success Stories"
          title="Real work. Shared with permission."
          description="Case studies are published only when project details are verified and approved for sharing."
          centered
        />
        <div className="stories-grid">
          {caseStudies.length > 0 ? (
            caseStudies.map((story) => (
              <article className="story-card" key={story.id}>
                <span className="story-industry">{story.industry}</span>
                <h3>{story.title}</h3>
                <p>{story.summary}</p>
                <span className="story-service">{story.service}</span>
              </article>
            ))
          ) : (
            <div className="story-empty-state" data-reveal="up">
              <span className="story-empty-icon" aria-hidden="true">
                <ServiceIcon type="consulting" />
              </span>
              <div>
                <h3>Stories will appear here when approved.</h3>
                <p>
                  No client, project or outcome details are displayed without
                  verification and permission to publish.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function KnowledgeInsights() {
  return (
    <section className="insights-section section-pad" aria-labelledby="insights-title">
      <div className="page-width">
        <div className="insights-heading" data-reveal="up">
          <div>
            <span className="eyebrow">Knowledge &amp; Insights</span>
            <h2 id="insights-title">Practical ideas for connected operations.</h2>
          </div>
          <p>
            Original guidance on warehouse, inventory and transport
            coordination.
          </p>
        </div>
        <div className="insights-grid">
          {insights.map((insight, index) => (
            <article
              className="insight-card"
              key={insight.title}
              data-reveal="up"
              style={{ "--reveal-delay": `${index * 65}ms` }}
            >
              <span className="insight-category">{insight.category}</span>
              <h3>{insight.title}</h3>
              <p>{insight.summary}</p>
              <details className="insight-details">
                <summary>
                  Read insight <ArrowIcon />
                </summary>
                <p>{insight.content}</p>
              </details>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const faqItems = [
  {
    question: "What logistics services does REVRUN provide?",
    answer:
      "REVRUN provides 3PL and 4PL logistics, transportation, warehousing, inventory management, clearing and forwarding, in-plant logistics, project logistics, reverse logistics and supply-chain coordination services.",
  },
  {
    question: "Which industries does REVRUN serve?",
    answer:
      "We support businesses across manufacturing, industrial products, building materials, consumer goods, engineering products, e-commerce and other supply-chain-driven industries.",
  },
  {
    question: "Does REVRUN provide PAN India logistics services?",
    answer:
      "Yes. REVRUN coordinates logistics and supply-chain services across India through its operational network and logistics partners.",
  },
  {
    question: "Can REVRUN manage warehouse operations for our business?",
    answer:
      "Yes. Our services can include receiving, storage, inventory coordination, material handling, order processing and dispatch management, based on the client's operational requirements.",
  },
  {
    question: "Does REVRUN support inventory management?",
    answer:
      "Yes. We support systematic stock handling, inventory records, movement coordination and warehouse reporting according to the agreed operational process.",
  },
  {
    question: "Can REVRUN handle reverse logistics and returns?",
    answer:
      "Yes. We support return movement coordination, collection planning and reverse-flow logistics as per the client's requirements.",
  },
  {
    question: "How does REVRUN manage logistics documentation?",
    answer:
      "We support organized documentation such as LRs, invoices, delivery records, PODs and transport-related documents to improve traceability and coordination.",
  },
  {
    question: "How can I request a logistics quotation?",
    answer:
      "You can contact our team with your pickup and delivery locations, material details, shipment volume, frequency and service requirements. Our team can review the details and provide a suitable quotation.",
  },
  {
    question: "How does REVRUN approach safety and operational quality?",
    answer:
      "Our approach emphasizes careful handling, organized processes, documentation support and clear operational responsibilities, aligned with the agreed service scope and customer requirements.",
  },
  {
    question: "Can REVRUN plan logistics support for different industries?",
    answer:
      "We can discuss service requirements for engineering, manufacturing, automotive, electrical, FMCG, retail and e-commerce operations, then scope support around the customer's needs.",
  },
  {
    question: "How are office and warehouse locations shown on the map?",
    answer:
      "The map marks the REVRUN cities provided for publication with approximate city positions. Exact office, warehouse or operational site markers require confirmed addresses.",
  },
  {
    question: "Can REVRUN share a client case study?",
    answer:
      "Case studies are shared only when project details are verified and approved by the client for publication. Contact our team to discuss your requirements.",
  },
];

function FrequentlyAskedQuestions() {
  const [activeCategory, setActiveCategory] = useState("All");
  const faqCategories = ["All", "Services", "Coverage", "Pricing & Quotes", "Documentation", "Operations"];
  const categoryForFaq = (item) => {
    const text = `${item.question} ${item.answer}`;
    if (/coverage|PAN India|locations|map/i.test(text)) return "Coverage";
    if (/quotation|quote/i.test(text)) return "Pricing & Quotes";
    if (/documentation|POD|LR|invoice/i.test(text)) return "Documentation";
    if (/inventory|safety|quality|industry|case study/i.test(text)) return "Operations";
    return "Services";
  };
  const filteredFaqs =
    activeCategory === "All"
      ? faqItems
      : faqItems.filter((item) => categoryForFaq(item) === activeCategory);

  return (
    <section className="faq-section section-pad" id="faq" aria-labelledby="faq-title">
      <div className="page-width faq-layout">
        <div className="faq-intro" data-reveal="left">
          <span className="eyebrow">FAQs</span>
          <h2 id="faq-title">Frequently Asked Questions</h2>
          <p>Clear answers about REVRUN logistics services and operations.</p>
        </div>
        <div className="faq-filtered-content">
          <div className="faq-filter-chips" aria-label="Filter frequently asked questions">
            {faqCategories.map((category) => (
              <button
                type="button"
                key={category}
                className={activeCategory === category ? "is-active" : ""}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="faq-list">
          {filteredFaqs.map((item, index) => (
            <details
              className="faq-item"
              key={item.question}
              data-reveal="up"
              style={{ "--reveal-delay": `${index * 45}ms` }}
            >
              <summary>
                <span>{item.question}</span>
                <span className="faq-toggle" aria-hidden="true">+</span>
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const company = formData.get("company");
    const subject = `Logistics quotation request - ${company}`;
    const body = [
      `Company name: ${company}`,
      `Contact person: ${formData.get("contactPerson")}`,
      `Email: ${formData.get("email")}`,
      `Phone: ${formData.get("phone") || "Not provided"}`,
      `Required service: ${formData.get("service")}`,
      `Pickup / delivery location: ${formData.get("location")}`,
      "",
      "Message:",
      formData.get("message") || "No additional details provided.",
    ].join("\n");
    window.location.href =
      `mailto:info@revrungroup.com?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;
  }

  return (
    <section className="contact-section section-pad" id="contact" aria-labelledby="contact-title">
      <div className="page-width contact-grid">
        <div className="contact-copy" data-reveal="left">
          <SectionHeading
            eyebrow="Get in touch"
            title="Request a Logistics Quote"
            description="Share your service and shipment requirements. Our team can review the details and respond with next steps."
            id="contact-title"
          />
          <div className="contact-details">
            <span className="contact-label">OFFICE &amp; OPERATIONAL LOCATION</span>
            <strong>REVRUN LOGISTICS PRIVATE LIMITED</strong>
            <span>Kolkata, West Bengal, India</span>
            <a href="mailto:info@revrungroup.com">info@revrungroup.com</a>
            <a
              className="contact-whatsapp"
              href="https://wa.me/?text=Hello%20REVRUN%20Logistics%2C%20I%20would%20like%20a%20logistics%20quote."
              target="_blank"
              rel="noreferrer"
            >
              Chat on WhatsApp <ArrowIcon diagonal />
            </a>
          </div>
          <span className="contact-watermark" aria-hidden="true">R.</span>
        </div>
        <div className="contact-form-wrap" data-reveal="right">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="quote-form-intro">
              <span>START AN ENQUIRY <span>ABOUT 1 MINUTE</span></span>
              <p>Fields marked * are required. You can add more detail if you have it.</p>
            </div>
            <fieldset className="quote-form-step">
              <legend><span>01</span> Your business</legend>
              <div className="form-row">
                <label>
                  Company name *
                  <input
                    name="company"
                    autoComplete="organization"
                    maxLength={160}
                    placeholder="Your company"
                    required
                  />
                </label>
                <label>
                  Contact person *
                  <input
                    name="contactPerson"
                    autoComplete="name"
                    maxLength={160}
                    placeholder="Full name"
                    required
                  />
                </label>
              </div>
              <label>
                Work email *
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  placeholder="name@company.com"
                  required
                />
              </label>
            </fieldset>
            <fieldset className="quote-form-step">
              <legend><span>02</span> What do you need moved?</legend>
              <div className="form-row">
                <label>
                  Service needed *
                  <select name="service" defaultValue="" required>
                    <option value="" disabled>Select a service</option>
                    <option value="3PL / 4PL Logistics">3PL / 4PL Logistics</option>
                    {services.map((service) => (
                      <option key={service.slug} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                    <option value="Other / Not sure">Other / Not sure</option>
                  </select>
                </label>
                <label>
                  Pickup and delivery route *
                  <input
                    name="location"
                    placeholder="e.g. Pune, MH → Ahmedabad, GJ"
                    maxLength={200}
                    required
                  />
                  <span className="field-hint">A city pair or route is enough to get started.</span>
                </label>
              </div>
            </fieldset>
            <details className="quote-more-fields">
              <summary>
                <span>Add phone or shipment details</span>
                <span>Optional</span>
              </summary>
              <div className="quote-more-content">
                <label>
                  Phone number
                  <input
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    maxLength={40}
                    placeholder="If you prefer a call back"
                  />
                </label>
                <label>
                  Extra shipment notes
                  <textarea
                    name="message"
                    rows="3"
                    maxLength={3000}
                    placeholder="Material type, approximate volume, frequency, handling needs..."
                  />
                </label>
              </div>
            </details>
            <button className="button button-red quote-submit" type="submit">
              Prepare quote request <ArrowIcon />
            </button>
            <p className="form-note" id="quote-email-note">
              Submitting opens your email app with the request addressed to
              info@revrungroup.com. Send the email to complete your enquiry.
            </p>
            <div className="privacy-notice" role="note">
              <strong>Privacy notice</strong>
              <p>
                If you send the prepared email, REVRUN will use these details to
                respond to your business enquiry. This website does not submit
                or store the form. See our{" "}
                <Link to="/privacy-policy">Privacy Policy</Link>.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

const careerValues = [
  {
    title: "Teamwork",
    description:
      "Coordinate with colleagues, customers and partners across connected logistics activities.",
  },
  {
    title: "Professional Growth",
    description:
      "Build practical experience through the everyday work of logistics and supply-chain operations.",
  },
  {
    title: "Safety",
    description:
      "Bring awareness, care and safe working practices to people, equipment and goods.",
  },
  {
    title: "Operational Excellence",
    description:
      "Use consistency, ownership and attention to detail in day-to-day execution.",
  },
];

const careersApplicationContact = { email: "info@revrungroup.com" };

const careerPathways = [
  {
    number: "01",
    title: "Current Job Openings",
    description:
      "Confirmed vacancies will be published here with the role, location, department and application instructions.",
    action: "Ask about openings",
    subject: "Current job openings - REVRUN Group",
  },
  {
    number: "02",
    title: "Internship Opportunities",
    description:
      "Students and early-career candidates can contact the Group to enquire about internship opportunities and practical learning exposure.",
    action: "Enquire about internships",
    subject: "Internship enquiry - REVRUN Group",
  },
  {
    number: "03",
    title: "Management Career Opportunities",
    description:
      "Professionals interested in management responsibilities and contributing to business growth may share their profile for consideration.",
    action: "Contact the team",
    subject: "Management career enquiry - REVRUN Group",
  },
];

function Careers() {
  function handleApplicationEnquiry(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = `Career application enquiry - ${formData.get("interest")}`;
    const body = [
      `Name: ${formData.get("name")}`,
      `Email: ${formData.get("email")}`,
      `Phone: ${formData.get("phone") || "Not provided"}`,
      `Area of interest: ${formData.get("interest")}`,
      `Preferred location: ${formData.get("location") || "Not provided"}`,
      "",
      "Message:",
      formData.get("message") || "Not provided",
    ].join("\n");
    window.location.href = `mailto:${careersApplicationContact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section className="careers-section" id="careers" aria-labelledby="careers-title">
      <div className="careers-hero">
        <div className="page-width careers-hero-layout">
          <div className="careers-hero-copy" data-reveal="left">
            <span className="eyebrow eyebrow-light">Careers at REVRUN Group</span>
            <h1 id="careers-title">Build Your Career. Grow With Us.</h1>
            <p>
              We believe that people are the foundation of every successful business.
              Revrun Group aims to provide a professional environment where individuals
              can develop their skills, take ownership of responsibilities and contribute
              to business growth.
            </p>
            <a className="button button-coral" href="#career-opportunities">
              Explore Opportunities <ArrowIcon />
            </a>
          </div>
          <div className="careers-visual" data-reveal="right">
            <div className="careers-photo-frame">
              <img
                className="careers-team-photo"
                src="/group-media/careers/revrun-logistics-team.webp"
                alt="Illustrative REVRUN-style logistics team collaborating in a warehouse"
                loading="eager"
                fetchPriority="high"
                width="1400"
                height="935"
              />
            </div>
            <p className="careers-photo-note">
              Illustrative photography; images do not claim to depict REVRUN employees
              or a specific Group facility.
            </p>
          </div>
        </div>
      </div>

      <div className="page-width careers-content">
        <section className="careers-intro-panel" aria-labelledby="careers-intro-title" data-reveal="up">
          <span className="eyebrow">Grow with purpose</span>
          <h2 id="careers-intro-title">A professional environment to learn, contribute and grow.</h2>
          <p>
            At Revrun Group, people are encouraged to develop their capabilities,
            take ownership of their responsibilities and contribute to the progress
            of the organisation. Our approach is grounded in professional conduct,
            teamwork and a commitment to doing the work responsibly.
          </p>
        </section>

        <div className="careers-values-heading" data-reveal="up">
          <span className="eyebrow">Our approach</span>
          <h3>Why Build Your Career With REVRUN?</h3>
          <p>Principles that guide the way we work with colleagues, customers and partners.</p>
        </div>
        <div className="careers-values-grid">
          {careerValues.map((value, index) => (
            <article
              className="careers-value-card"
              key={value.title}
              data-reveal="up"
              style={{ "--reveal-delay": `${index * 70}ms` }}
            >
              <span className="careers-value-index" aria-hidden="true">0{index + 1}</span>
              <h4>{value.title}</h4>
              <p>{value.description}</p>
            </article>
          ))}
        </div>

        <section className="careers-openings" id="career-opportunities" aria-labelledby="career-openings-title" data-reveal="up">
          <div className="careers-openings-heading">
            <div>
              <span className="eyebrow">Explore possibilities</span>
              <h3 id="career-openings-title">Career Opportunities</h3>
            </div>
            <span className="careers-openings-count">3 pathways</span>
          </div>
          <p className="careers-pathways-intro">
            Explore the routes below and contact our team with your profile and area of interest.
          </p>
          <div className="careers-pathway-grid">
            {careerPathways.map((pathway) => (
              <article className="careers-pathway-card" key={pathway.number}>
                <span className="careers-value-index">{pathway.number}</span>
                <h4>{pathway.title}</h4>
                <p>{pathway.description}</p>
                <a href={`mailto:${careersApplicationContact.email}?subject=${encodeURIComponent(pathway.subject)}`}>
                  {pathway.action} <ArrowIcon diagonal />
                </a>
              </article>
            ))}
          </div>
          <div className="careers-empty-state">
            <span className="careers-empty-indicator" aria-hidden="true" />
            <div>
              <h4>Current openings will be announced here.</h4>
              <p>
                No specific vacancies have been supplied for publication at this time.
                Please contact us for general career enquiries; confirmed roles can be
                added here with their location, department and application details.
              </p>
            </div>
          </div>
        </section>

        <section className="careers-application" aria-labelledby="careers-application-title" data-reveal="up">
          <div className="careers-application-copy">
            <span className="eyebrow eyebrow-light">Career enquiry</span>
            <h3 id="careers-application-title">Take the first step.</h3>
            <p>
              Share your details and the area you are interested in. Your email app
              will open with a prepared enquiry addressed to REVRUN Group.
            </p>
            <div className="careers-application-points">
              <div><strong>01</strong><span>Choose the opportunity that interests you.</span></div>
              <div><strong>02</strong><span>Tell us about your experience and preferred location.</span></div>
              <div><strong>03</strong><span>Send your enquiry to the REVRUN team.</span></div>
            </div>
          </div>
          <form className="careers-application-form" onSubmit={handleApplicationEnquiry}>
            <label>
              Full name *
              <input name="name" autoComplete="name" required maxLength={120} placeholder="Your full name" />
            </label>
            <div className="careers-form-row">
              <label>
                Email address *
                <input name="email" type="email" autoComplete="email" required maxLength={160} placeholder="you@example.com" />
              </label>
              <label>
                Phone number
                <input name="phone" type="tel" autoComplete="tel" maxLength={30} placeholder="Your contact number" />
              </label>
            </div>
            <label>
              Area of interest *
              <select name="interest" required defaultValue="">
                <option value="" disabled>Select an area</option>
                <option>Current job openings</option>
                <option>Internship opportunities</option>
                <option>Management career opportunities</option>
                <option>Other career enquiry</option>
              </select>
            </label>
            <label>
              Preferred location
              <input name="location" maxLength={120} placeholder="City / State" />
            </label>
            <label>
              Brief introduction
              <textarea name="message" rows="4" maxLength={2000} placeholder="Tell us briefly about your skills, experience or interests." />
            </label>
            <button className="button button-coral careers-submit" type="submit">
              Prepare Application Email <ArrowIcon />
            </button>
            <p className="careers-form-note">
              This form prepares an email enquiry. No file upload or attachment is required.
              Your message is sent only when you choose Send in your email app.
            </p>
          </form>
        </section>

        <section className="careers-life" aria-labelledby="careers-life-title" data-reveal="up">
          <div className="careers-life-image-wrap">
            <img src="/group-media/careers/revrun-logistics-team.webp" alt="Illustrative logistics team collaborating in a warehouse" loading="lazy" />
          </div>
          <div>
            <span className="eyebrow">Life at REVRUN Group</span>
            <h3 id="careers-life-title">People are the foundation of every successful business.</h3>
            <p>
              We aim to provide a professional environment where individuals can learn,
              take responsibility, work with others and contribute to business growth.
              Opportunities and day-to-day experiences may vary by role and business area.
            </p>
            <a className="careers-text-link" href={`mailto:${careersApplicationContact.email}?subject=${encodeURIComponent("Career enquiry - REVRUN Group")}`}>
              Connect with our team <ArrowIcon diagonal />
            </a>
            <p className="careers-photo-note careers-life-note">
              Illustrative website photography; not a claim to depict confirmed REVRUN employees or a specific facility.
            </p>
          </div>
        </section>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer group-site-footer">
      <div className="page-width footer-main" data-reveal="up">
        <div className="footer-brand-group">
          <Brand footer />
          <p>Diverse Businesses. One Vision.</p>
          <span className="footer-group-description">
            Building sustainable businesses through operational excellence,
            strategic partnerships and customer-centric solutions.
          </span>
          <div className="footer-contact-group">
            <span className="footer-contact-label">Contact</span>
            <strong>REVRUN Group of Companies</strong>
            <span>Kolkata, West Bengal, India</span>
            <a className="footer-email" href="mailto:info@revrungroup.com">
              info@revrungroup.com
            </a>
            <Link className="footer-contact-link" to="/contact">
              Start a conversation <ArrowIcon diagonal />
            </Link>
          </div>
        </div>
        <div className="footer-links">
          <span>REVRUN Group</span>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/businesses">Our Companies</Link>
          <Link to="/leadership">Leadership</Link>
          <Link to="/careers">Careers</Link>
        </div>
        <div className="footer-links">
          <span>Business</span>
          <Link to="/businesses/verticals">Business Verticals</Link>
          <Link to="/logistics">Revrun Logistics</Link>
          <Link to="/presence">Our Presence</Link>
          <Link to="/sustainability">Sustainability</Link>
          <Link to="/news-insights">News &amp; Insights</Link>
        </div>
        <div className="footer-links">
          <span>Quick links</span>
          <Link to="/contact">Contact Us</Link>
          <span className="footer-links-subheading">Portals</span>
          <a href="https://lr.revrungroup.com/" target="_blank" rel="noreferrer">Employee / Branch Login</a>
          <a href="https://hrms.revrungroup.com/" target="_blank" rel="noreferrer">HR Login</a>
          <Link to="/client-login">Client Login</Link>
          <span className="footer-links-subheading">Legal</span>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
        </div>
      </div>
      <div className="page-width footer-bottom" data-reveal="up" style={{ "--reveal-delay": "80ms" }}>
        <span>© {new Date().getFullYear()} REVRUN Group of Companies</span>
        <span>Established logistics foundation · India</span>
      </div>
    </footer>
  );
}

const groupVerticals = [
  {
    title: "Logistics & Supply Chain Management",
    description: "Transportation, warehousing, distribution and connected supply-chain services form the Group's established business foundation.",
    status: "Established foundation",
    icon: "warehouse",
    featured: true,
  },
  {
    title: "Third-Party Logistics (3PL)",
    description: "Outsourced logistics support covering inventory coordination, fulfilment, material handling and distribution.",
    status: "Established capability",
    icon: "truck",
    featured: true,
  },
  {
    title: "Manufacturing & Industrial Solutions",
    description: "A future area of exploration focused on product quality, operational efficiency and reliable industrial supply.",
    status: "Future opportunity",
    icon: "plant",
  },
  {
    title: "Trading & Distribution",
    description: "Potential business connecting manufacturers, suppliers and customers through sourcing and distribution networks.",
    status: "Future opportunity",
    icon: "boxes",
  },
  {
    title: "Strategic Ventures",
    description: "Exploring partnerships and new opportunities that can support the Group's long-term growth.",
    status: "Future opportunity",
    icon: "network",
  },
];

const groupValues = [
  ["Integrity", "Conducting business with honesty and transparency."],
  ["Excellence", "Maintaining high standards across every business."],
  ["Customer Commitment", "Understanding requirements and delivering dependable solutions."],
  ["Innovation", "Continuously improving processes, technologies and business models."],
  ["People First", "Creating opportunities for people to learn, grow and succeed."],
  ["Sustainable Growth", "Building businesses with a long-term perspective."],
];

const responsibilityPriorities = [
  ["Employee welfare", "Supporting people and respectful workplaces."],
  ["Workplace safety", "Promoting safe and responsible working practices."],
  ["Environmental responsibility", "Considering environmental impact in business decisions."],
  ["Skill development", "Encouraging learning and professional development."],
  ["Community development", "Recognising the role of business in local communities."],
  ["Ethical business", "Maintaining integrity and transparency in business conduct."],
];

const groupInsights = [
  {
    category: "Group perspective",
    title: "A logistics-led foundation",
    summary: "Revrun Logistics Private Limited is the Group's confirmed operating company, with activities across transportation, warehousing, 3PL and C&FA operations.",
    label: "Explore the company",
    href: "/logistics",
  },
  {
    category: "Business approach",
    title: "Building connected operations",
    summary: "Coordinated people, processes and partnerships help businesses manage movement, storage and distribution requirements.",
    label: "Explore business verticals",
    href: "/businesses/verticals",
  },
  {
    category: "Looking ahead",
    title: "Developing opportunities for tomorrow",
    summary: "Manufacturing, trading and strategic ventures are presented as areas of future exploration—not as existing Group companies.",
    label: "Discuss a partnership",
    href: "/contact",
  },
];

function GroupHero() {
  const [activeHeroImage, setActiveHeroImage] = useState(0);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionPreference.matches) return undefined;

    const timer = window.setInterval(() => {
      setActiveHeroImage((current) => (current + 1) % groupHeroSlides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  const showPreviousHeroImage = () => {
    setActiveHeroImage((current) => (current - 1 + groupHeroSlides.length) % groupHeroSlides.length);
  };
  const showNextHeroImage = () => {
    setActiveHeroImage((current) => (current + 1) % groupHeroSlides.length);
  };

  return (
    <section className="group-hero" aria-labelledby="group-hero-title">
      <div className="group-hero-backdrop" aria-hidden="true" />
      <div className="page-width group-hero-layout">
        <div className="group-hero-visual" data-reveal="left" aria-roledescription="carousel" aria-label="REVRUN logistics and warehouse image slideshow">
          <img
            key={activeHeroImage}
            className="group-hero-image"
            src={groupHeroSlides[activeHeroImage].src}
            alt={groupHeroSlides[activeHeroImage].alt}
            fetchPriority={activeHeroImage === 0 ? "high" : "auto"}
          />
          <div className="group-hero-slider-controls">
            <button type="button" className="group-hero-slider-arrow" onClick={showPreviousHeroImage} aria-label="Show previous image">‹</button>
            <div className="group-hero-slider-dots" role="group" aria-label="Choose a hero image">
              {groupHeroSlides.map((slide, index) => (
                <button
                  type="button"
                  key={slide.alt}
                  className={`group-hero-slider-dot${index === activeHeroImage ? " is-active" : ""}`}
                  onClick={() => setActiveHeroImage(index)}
                  aria-label={`Show image ${index + 1} of ${groupHeroSlides.length}`}
                  aria-pressed={index === activeHeroImage}
                />
              ))}
            </div>
            <button type="button" className="group-hero-slider-arrow" onClick={showNextHeroImage} aria-label="Show next image">›</button>
          </div>
          <span className="group-hero-slider-count" aria-live="polite">
            {String(activeHeroImage + 1).padStart(2, "0")} / {String(groupHeroSlides.length).padStart(2, "0")}
          </span>
        </div>
        <div className="group-hero-copy" data-reveal="right">
          <span className="eyebrow eyebrow-light">
            <span className="eyebrow-line" /> REVRUN GROUP OF COMPANIES
          </span>
          <h1 id="group-hero-title">
            Driving Growth.
            <span>Creating Opportunities.</span>
            Building the Future.
          </h1>
          <p>
            An emerging Indian business group committed to delivering excellence
            across industries through innovation, operational expertise and
            long-term partnerships.
          </p>
          <div className="group-hero-actions">
            <Link className="button button-red" to="/businesses">
              Explore Our Companies <ArrowIcon />
            </Link>
            <div className="group-hero-partnership-row">
              <Link className="button button-light-outline" to="/contact">
                Start a Partnership <ArrowIcon />
              </Link>
              <div className="group-hero-caption">
                <span className="group-hero-caption-mark">R</span>
                <span>Diverse Businesses.<br />One Vision.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
function GroupCapabilityStrip() {
  const capabilities = [
    ["network", "Confirmed group company", "Revrun Logistics Private Limited"],
    ["truck", "Transportation", "Coordinated movement of goods"],
    ["warehouse", "Warehousing", "Storage and fulfilment support"],
    ["boxes", "3PL / 4PL", "Integrated logistics models"],
  ];

  return (
    <section className="group-capability-strip" aria-label="REVRUN Group at a glance">
      <div className="page-width group-capability-grid">
        {capabilities.map(([icon, title, detail]) => (
          <article className="group-capability-item" key={title}>
            <span className="group-capability-icon"><ServiceIcon type={icon} /></span>
            <div>
              <h2>{title}</h2>
              <p>{detail}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function GroupAbout() {
  return (
    <section className="group-about-section section-pad" id="about">
      <div className="page-width group-about-layout">
        <div className="group-about-brand" data-reveal="left">
          <span className="eyebrow">About REVRUN Group</span>
          <h2>Building Businesses.<br /><span>Delivering Excellence.</span></h2>
          <div className="group-about-statement">
            <span className="group-about-mark">“</span>
            <p>We don't just build businesses. We build partnerships, create opportunities and develop solutions that contribute to long-term growth.</p>
          </div>
        </div>
        <div className="group-about-copy" data-reveal="right">
          <p>
            Revrun Group is an Indian business group focused on building
            sustainable businesses through operational excellence, strategic
            partnerships and customer-centric solutions. With a foundation in
            logistics and supply chain management, the Group is pursuing
            opportunities across multiple business sectors, including
            transportation, warehousing, third-party logistics and manufacturing.
          </p>
          <p>
            Our approach combines industry knowledge, professional management
            and a commitment to delivering measurable value to customers and
            business partners. At Revrun Group, we believe long-term success is
            built on trust, performance, innovation and strong relationships.
          </p>
          <p>
            REVRUN Logistics draws on the experience of its parent business,
            M/s. Lokenath Agency, founded by Late Mr. Tapan Banerjee in 2004.
            Trust, reliability and transparency remain central to the company's
            approach to sustainable growth.
          </p>
          <Link className="text-link" to="/businesses">Discover our company <ArrowIcon /></Link>
        </div>
      </div>
    </section>
  );
}

function GroupCompanies() {
  return (
    <section className="group-companies-section section-pad" id="our-companies">
      <div className="page-width">
        <div className="group-section-heading" data-reveal="up">
          <div>
            <span className="eyebrow">Our companies</span>
            <h2>Our Companies.<br /><span>One Shared Vision.</span></h2>
          </div>
          <p>
            Each company within Revrun Group is intended to operate with a
            commitment to quality, reliability and sustainable growth.
          </p>
        </div>
        <article className="group-company-feature" data-reveal="up">
         <div className="group-company-feature-visual">
  <img
    className="group-company-feature-image"
    src="/a_crisp_high_detail_wide_landscape_photo_graphic.png"
    alt="REVRUN Logistics warehouse and supply chain operations"
    loading="lazy"
  />
  
</div>
          <div className="group-company-feature-content">
            <span className="group-company-sector">LOGISTICS &amp; SUPPLY CHAIN</span>
            <h3>Revrun Logistics Private Limited</h3>
            <p>
              Transportation, warehousing, third-party logistics (3PL) and
              C&amp;FA operations—supporting customers with coordinated
              movement, storage and supply-chain services.
            </p>
            <div className="group-company-tags">
              <span>Transportation</span><span>Warehousing</span><span>3PL / 4PL</span><span>C&amp;FA</span>
            </div>
            <Link className="button button-navy" to="/logistics">
              Explore Company Profile <ArrowIcon />
            </Link>
          </div>
        </article>
        <div className="group-additional-companies" aria-label="Additional REVRUN Group business listings">
          <article className="group-additional-company-card">
            <span className="group-additional-company-mark">RL</span>
            <div>
              <span className="group-company-sector">GOODS TRANSPORT AGENCY (GTA)</span>
              <h3>Revrun Logistics Solution</h3>
              <p>Road-freight and goods-transport services as a Goods Transport Agency (GTA). Eligible GTA supplies may use the 5% GST option without input tax credit (ITC), or the 18% option with full ITC, subject to the applicable conditions and selected tax option.</p>
            </div>
          </article>
          <article className="group-additional-company-card">
            <span className="group-additional-company-mark">RMR</span>
            <div>
              <span className="group-company-sector">TRANSPORT &amp; DISTRIBUTION</span>
              <h3>RMR Agency</h3>
              <p>Transport agency and distribution operations, supporting road movement coordination, fleet deployment and delivery execution.</p>
            </div>
          </article>
        </div>
        <p className="group-company-note">
          Revrun Logistics Solution focuses on Goods Transport Agency (GTA) road-freight services, with GST applied under the option and conditions applicable to each supply. RMR Agency supports transport and distribution operations.
        </p>
      </div>
    </section>
  );
}

function BusinessVerticals() {
  return (
    <section className="group-verticals-section section-pad" id="business-verticals">
      <div className="page-width">
        <div className="group-section-heading" data-reveal="up">
          <div>
            <span className="eyebrow">Business verticals</span>
            <h2>Diversified Expertise.<br /><span>Integrated Strength.</span></h2>
          </div>
          <p>
            The Group's established logistics foundation supports its ambition
            to explore complementary opportunities over time.
          </p>
        </div>
        <div className="group-vertical-grid">
          {groupVerticals.map((item, index) => (
            <article className={`group-vertical-card${item.featured ? " is-established" : ""}`} key={item.title} data-reveal="up" style={{ "--reveal-delay": `${index * 65}ms` }}>
              <div className="group-vertical-card-top">
                <span className="group-vertical-icon"><ServiceIcon type={item.icon} /></span>
                <span className="group-vertical-index">0{index + 1}</span>
              </div>
              <span className={`group-vertical-status${item.featured ? " status-established" : ""}`}>{item.status}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              {item.featured && <Link to={item.title.startsWith("Third") ? "/contact" : "/logistics"} className="text-link">Explore capability <ArrowIcon /></Link>}
            </article>
          ))}
        </div>
        <p className="group-vertical-disclaimer">
          Manufacturing, trading and strategic ventures are shown as future
          opportunities under exploration, not as currently operating Group companies.
        </p>
      </div>
    </section>
  );
}

function GroupStrength() {
  const strengths = [
    ["Operational foundation", "Built on logistics and supply-chain management."],
    ["Connected capabilities", "Transportation, warehousing, 3PL and C&FA operations."],
    ["Professional approach", "Industry knowledge, coordinated execution and customer focus."],
    ["Long-term partnerships", "Trust, reliability and shared objectives guide our approach."],
  ];
  return (
    <section className="group-strength-section section-pad">
      <div className="page-width group-strength-layout">
        <div className="group-strength-intro" data-reveal="left">
          <span className="eyebrow eyebrow-light">Group strength</span>
          <h2>Strong Foundations.<br /><span>Greater Ambitions.</span></h2>
          <p>
            Revrun Group is building from an established logistics and supply-chain
            foundation while developing a long-term vision for responsible growth.
          </p>
        </div>
        <div className="group-strength-list">
          {strengths.map(([title, description]) => (
            <article className="group-strength-item" key={title} data-reveal="right">
              <div><h3>{title}</h3><p>{description}</p></div>
            </article>
          ))}
        </div>
      </div>
      <div className="page-width group-resource-block" data-reveal="up">
        <div className="group-resource-heading">
          <span className="eyebrow eyebrow-light">Resource strength · 2026 presentation</span>
          <h3>Capability Built Around People, Space and Fleet.</h3>
        </div>
        <div className="group-resource-stats">
          <article><strong>2,00,000+</strong><span>sq. ft. warehousing footprint across India</span></article>
          <article><strong>30+</strong><span>corporate entities served</span></article>
          <article><strong>300+</strong><span>vehicles across EV, owned and associate fleets</span></article>
          <article><strong>150+</strong><span>team members across white-collar and blue-collar operations</span></article>
        </div>
        <p className="group-resource-note">Updated operating figures supplied by REVRUN Group.</p>
        <div className="group-kpi-heading">
          <span className="eyebrow eyebrow-light">KPI focus areas</span>
          <p>Priority mix shown in the 2026 presentation.</p>
        </div>
        <div className="group-kpi-list">
          {[
            ["Stock accuracy", 35],
            ["Inbound & outbound compliance", 25],
            ["Reporting & MIS", 20],
            ["FMFO / FIFO adherence", 15],
            ["Clean & lean infrastructure", 5],
          ].map(([label, value]) => (
            <div className="group-kpi-item" key={label}>
              <div><span>{label}</span><strong>{value}%</strong></div>
              <span className="group-kpi-track"><i style={{ width: `${value}%` }} /></span>
            </div>
          ))}
        </div>
        <div className="group-operations-focus">
          <div className="group-kpi-heading">
            <span className="eyebrow eyebrow-light">Operational focus areas</span>
            <p>Service and process priorities from the presentation.</p>
          </div>
          <div className="group-operations-focus-grid">
            {[
              ["Last-mile execution", "Track shipments through delivery completion."],
              ["5S and inventory discipline", "Use 5S, FMFO / FIFO and stock-control practices."],
              ["ERP-capable teams", "Professional manpower familiar with SAP, JDE and Oracle environments."],
              ["Safety compliance", "Safety procedures, PPE awareness and operational risk assessment."],
              ["Digital operations", "WMS, vehicle tracking, TMS and e-POD support where required."],
              ["SLA and TMS adherence", "Timely delivery, material and vehicle hygiene, driver compliance and troubleshooting."],
            ].map(([title, description]) => (
              <article key={title} className="group-operations-focus-item">
                <h4>{title}</h4>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function VisionMissionValues() {
  return (
    <section className="group-purpose-section section-pad" id="vision">
      <div className="page-width">
        <div className="group-section-heading" data-reveal="up">
          <div><span className="eyebrow">Our direction</span><h2>Purpose That Moves<br /><span>Us Forward.</span></h2></div>
          <p>Our vision, mission and values shape how we build businesses and relationships for the long term.</p>
        </div>
        <div className="group-direction-system">
          <div className="group-purpose-grid">
            <article className="group-purpose-card group-purpose-vision" data-reveal="up">
              <span>OUR VISION</span>
              <h3>To be the most preferred and efficient service provider across industries, simplifying lives through logistics and technological innovations.</h3>
            </article>
            <article className="group-purpose-card group-purpose-mission" data-reveal="up" style={{ "--reveal-delay": "90ms" }}>
              <span>OUR MISSION</span>
              <h3>To provide quality service and auto-pilot operations through innovative logistics planning, professional management and cost-effective operations.</h3>
            </article>
          </div>
          <div className="group-values-grid">
            {groupValues.map(([title, description], index) => (
              <article className="group-value-card" key={title} data-reveal="up" style={{ "--reveal-delay": `${index * 45}ms` }}>
                <span>0{index + 1}</span><h4>{title}</h4><p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Leadership() {
  const leadershipPrinciples = [
    ["Entrepreneurial approach", "Recognising opportunities and taking a long-term view of business development."],
    ["Professional management", "Building strong organisations, developing teams and maintaining clear responsibilities."],
    ["Responsible growth", "Creating value through strategic expansion, trusted partnerships and operational discipline."],
  ];
  return (
    <section className="group-leadership-section section-pad" id="leadership">
      <div className="page-width group-leadership-layout">
        <div className="group-leadership-heading" data-reveal="left">
          <span className="eyebrow eyebrow-light">Leadership</span>
          <h2>Leadership That<br /><span>Drives Progress.</span></h2>
          <p>
            Revrun Group is guided by an entrepreneurial approach, industry
            experience and a commitment to responsible business development.
          </p>
        </div>
        <div className="group-leadership-content" data-reveal="right">
          <p className="group-leadership-lead">
            Our leadership focuses on building strong organisations, developing
            professional teams and creating long-term value through strategic expansion.
          </p>
          <div className="group-leadership-grid">
            {leadershipPrinciples.map(([title, description], index) => (
              <article className="group-leadership-principle" key={title}>
                <span>0{index + 1}</span>
                <div><h3>{title}</h3><p>{description}</p></div>
              </article>
            ))}
          </div>
          <div className="group-directors-grid" aria-label="REVRUN Group directors">
            <article className="group-director-card">
              <div className="group-director-photo-wrap">
                <img src={chandanPrasadPhoto} alt="Chandan Prasad, Director of REVRUN Group" loading="lazy" />
              </div>
              <div className="group-director-info">
                <span className="group-director-role">DIRECTOR</span>
                <h3>Chandan Prasad</h3>
                <p>
                  Brings years of logistics leadership experience, including
                  senior positions at Godrej and Borosil. His focus is on
                  addressing the operational challenges faced by the industry.
                </p>
                <a href="https://www.linkedin.com/in/chandan-prasad-ba37b546/" target="_blank" rel="noreferrer">
                  View LinkedIn profile <ArrowIcon diagonal />
                </a>
              </div>
            </article>
            <article className="group-director-card">
              <div className="group-director-photo-wrap">
                <img className="ratnadeep-director-photo" src={ratnadeepBanerjeePhoto} alt="Ratnadeep Banerjee, Director of REVRUN Group" loading="lazy" />
              </div>
              <div className="group-director-info">
                <span className="group-director-role">DIRECTOR</span>
                <h3>Ratnadeep Banerjee</h3>
                <p>
                  Developed his understanding of the logistics sector and East
                  India geography through industry experience and family guidance,
                  helping build a solution-oriented chain of standard operating
                  procedures.
                </p>
                <a href="https://www.linkedin.com/in/ratnadeep-banerjee-b2945383/" target="_blank" rel="noreferrer">
                  View LinkedIn profile <ArrowIcon diagonal />
                </a>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

function GroupPresence() {
  return (
    <section className="group-presence-section section-pad" id="our-presence">
      <div className="page-width group-presence-layout">
        <div className="group-presence-copy" data-reveal="left">
          <span className="eyebrow">Geographical footprint · 2026 presentation</span>
          <h2>Eight States.<br /><span>Connected Operations.</span></h2>
          <p>The Group's stated geographical footprint includes West Bengal, Odisha, Telangana, Tamil Nadu, Jharkhand, Assam, Manipur, Maharashtra. City markers highlight selected locations including Kolkata, Bhubaneswar, Ranchi, Hyderabad, Chennai, Guwahati, Imphal and Nagpur.</p>
          <div className="group-city-list" aria-label="States in the published geographical footprint">
            {coverageStates.map((state) => (
              <span className="group-city-chip" key={state}>{state}</span>
            ))}
          </div>
        </div>
        <div className="group-presence-map-wrap" data-reveal="right">
          <div className="group-map-controls"><span>Selected state footprint</span></div>
          <div className="group-presence-map" role="img" aria-label="Illustrative India map showing selected locations across West Bengal, Odisha, Telangana, Tamil Nadu, Jharkhand, Assam, Manipur, Maharashtra, including Guwahati, Imphal and Nagpur. Markers are approximate and are not facility-address pins.">
            <img src="/maps/india-states.svg" alt="" aria-hidden="true" loading="lazy" width={coverageMapProjection.width} height={coverageMapProjection.height} />
            {coverageLocations.map((location, index) => {
              const position = projectCoverageLocation(location);
              return (
                <span
                  key={location.id}
                  className="group-map-marker"
                  style={{ left: `${(position.x / coverageMapProjection.width) * 100}%`, top: `${(position.y / coverageMapProjection.height) * 100}%`, "--marker-delay": `${index * 120}ms` }}
                  aria-hidden="true"
                >
                  <span className="group-map-pulse" />
                </span>
              );
            })}
          </div>
          <p className="group-map-note">The map displays selected coverage locations. Markers are illustrative and do not identify confirmed office, warehouse or facility addresses.</p>
        </div>
      </div>
      <div className="page-width group-footprint-table-section" data-reveal="up">
        <div className="group-footprint-table-heading">
          <span className="eyebrow">Client-wise presence</span>
          <h3>Sector Experience Across the Network.</h3>
          <p>Sector, client and state coverage reproduced from the 2026 presentation.</p>
        </div>
        <div className="group-footprint-table-scroll">
          <table className="group-footprint-table">
            <thead><tr><th>Industry</th><th>Clients named in presentation</th><th>States</th><th>Services</th></tr></thead>
            <tbody>
              {geographicalFootprint.map((item) => (
                <tr key={item.sector}>
                  <th scope="row">{item.sector}</th>
                  <td>{item.clients}</td>
                  <td>{item.states}</td>
                  <td>{item.services}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function PartnerWithRevrun() {
  const benefits = [
    "Industry knowledge and operational understanding",
    "Customer-focused business solutions",
    "Professional management and execution",
    "Long-term commercial relationships",
    "Flexible and scalable business models",
    "Continuous improvement and innovation",
  ];
  return (
    <section className="group-partner-section section-pad">
      <div className="page-width group-partner-layout">
        <div className="group-partner-heading" data-reveal="up">
          <span className="eyebrow eyebrow-light">Why partner with Revrun Group?</span>
          <h2>Your Growth.<br /><span>Our Commitment.</span></h2>
          <p>Successful partnerships are built on trust, reliability and shared objectives.</p>
        </div>
        <div className="group-partner-list" data-reveal="up">
          {benefits.map((benefit) => <div key={benefit}><span className="group-partner-marker" aria-hidden="true" /><p>{benefit}</p></div>)}
        </div>
        <Link to="/contact" className="button button-red group-partner-cta">Become Our Business Partner <ArrowIcon /></Link>
      </div>
    </section>
  );
}

function moveServiceCarousel(track, direction) {
  const firstCard = track?.querySelector(".service-offering-card");
  if (!track || !firstCard) return;

  const gap = parseFloat(window.getComputedStyle(track).columnGap) || 0;
  const step = firstCard.getBoundingClientRect().width + gap;
  const maxScrollLeft = track.scrollWidth - track.clientWidth;
  if (maxScrollLeft <= 1) return;

  const atStart = track.scrollLeft <= 1;
  const atEnd = track.scrollLeft >= maxScrollLeft - 1;
  const target =
    direction > 0
      ? atEnd
        ? 0
        : Math.min(track.scrollLeft + step, maxScrollLeft)
      : atStart
        ? maxScrollLeft
        : Math.max(track.scrollLeft - step, 0);

  track.scrollTo({ left: target, behavior: "smooth" });
}

function Sustainability() {
  const responsibilityIcons = [
    "network",
    "shield",
    "map",
    "support",
    "partnership",
    "consulting",
  ];

  return (
    <section className="group-sustainability-section section-pad" id="sustainability">
      <div className="page-width">
        <div className="group-section-heading" data-reveal="up">
          <div><span className="eyebrow">Sustainability &amp; responsibility</span><h2>Growing Responsibly.<br /><span>Creating Positive Impact.</span></h2></div>
          <p>
            Responsible business development calls for care for people, safe
            workplaces, ethical practices and a long-term view of growth.
          </p>
        </div>
        <div className="group-responsibility-grid">
          {responsibilityPriorities.map(([title, description], index) => (
            <article key={title} className="group-responsibility-card" data-reveal="up" style={{ "--reveal-delay": `${index * 50}ms` }}>
              <span className="group-responsibility-icon"><ServiceIcon type={responsibilityIcons[index]} /></span>
              <h3>{title}</h3><p>{description}</p>
            </article>
          ))}
        </div>
        <p className="group-sustainability-note">These are Group responsibility priorities. Specific programmes and outcomes will be shared when confirmed and approved for publication.</p>
      </div>
    </section>
  );
}

function GroupCareersTeaser() {
  return (
    <section className="group-careers-teaser">
      <div className="page-width group-careers-layout" data-reveal="up">
        <div className="group-careers-copy">
          <div>
            <span className="eyebrow eyebrow-light">Careers at REVRUN</span>
            <h2>Build Your Career.<br /><span>Grow With Us.</span></h2>
            <p>People are the foundation of every successful business. Explore our approach and current opportunities.</p>
          </div>
          <Link to="/careers" className="button button-light-outline">Explore Careers <ArrowIcon /></Link>
        </div>
        <div className="group-careers-image">
          <img
            src="/group-media/careers/revrun-logistics-team.webp"
            alt="Illustrative logistics team collaborating in a warehouse"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

function GroupNews() {
  return (
    <section className="group-news-section section-pad" id="news">
      <div className="page-width">
        <div className="group-section-heading" data-reveal="up">
          <div><span className="eyebrow">News &amp; insights</span><h2>Latest From<br /><span>REVRUN Group.</span></h2></div>
          <p>Business perspectives and Group updates, with announcements published when details are confirmed.</p>
        </div>
        <div className="group-news-grid">
          {groupInsights.map((item, index) => (
            <article className="group-news-card" key={item.title} data-reveal="up" style={{ "--reveal-delay": `${index * 65}ms` }}>
              <span className="group-news-category">{item.category}</span>
              <span className="group-news-number">0{index + 1}</span>
              <h3>{item.title}</h3><p>{item.summary}</p>
              <Link to={item.href}>{item.label} <ArrowIcon /></Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function GroupContact() {
  const [fieldErrors, setFieldErrors] = useState({});
  const [submissionState, setSubmissionState] = useState("idle");
  const [submissionMessage, setSubmissionMessage] = useState("");
  const contactEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim();

  function getFieldError(field) {
    if (field.validity.valueMissing) return "This field is required.";
    if (field.validity.typeMismatch) return "Enter a valid email address.";
    return "";
  }

  function handleFieldBlur(event) {
    const { name } = event.target;
    const error = getFieldError(event.target);
    setFieldErrors((current) => ({ ...current, [name]: error }));
  }

  function handleFieldChange(event) {
    const { name } = event.target;
    const error = getFieldError(event.target);
    setFieldErrors((current) => ({ ...current, [name]: error }));
    if (submissionState !== "idle") {
      setSubmissionState("idle");
      setSubmissionMessage("");
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = Array.from(form.querySelectorAll("input, select, textarea"));
    const errors = {};
    fields.forEach((field) => {
      errors[field.name] = getFieldError(field);
    });
    setFieldErrors(errors);

    if (Object.values(errors).some(Boolean)) {
      setSubmissionState("error");
      setSubmissionMessage("Please review the highlighted fields.");
      form.querySelector(":invalid")?.focus();
      return;
    }

    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    const subject = `${payload.category} - REVRUN Group enquiry`;
    const body = [
      `Enquiry type: ${payload.category}`,
      `Company: ${payload.company || "Not provided"}`,
      `Contact person: ${payload.contactPerson}`,
      `Email: ${payload.email}`,
      `Phone: ${payload.phone || "Not provided"}`,
      "",
      "Message:",
      payload.message,
    ].join("\n");
    if (!contactEndpoint) {
      window.location.href = `mailto:info@revrungroup.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setSubmissionState("success");
      setSubmissionMessage("Your email draft is ready. Review and send it from your email application.");
      return;
    }

    setSubmissionState("loading");
    setSubmissionMessage("");
    try {
      const response = await fetch(contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        throw new Error(`Contact endpoint returned ${response.status}.`);
      }

      setSubmissionState("success");
      setSubmissionMessage("Thank you. Your enquiry has been submitted.");
      form.reset();
      setFieldErrors({});
    } catch (error) {
      console.error("REVRUN Group contact submission failed.", error);
      setSubmissionState("error");
      setSubmissionMessage(
        "We couldn't submit your enquiry. Please try again or email info@revrungroup.com.",
      );
    }
  }
  return (
    <section className="group-contact-section section-pad" id="contact">
      <div className="page-width group-contact-layout">
        <div className="group-contact-copy" data-reveal="left">
          <span className="eyebrow">Contact Revrun Group</span>
          <h2>Let's Build<br /><span>Opportunities Together.</span></h2>
          <p>For business enquiries, partnerships, vendor proposals and career enquiries, connect with our team.</p>
          <div className="group-contact-details">
            <span>BUSINESS ENQUIRIES</span>
            <a href="mailto:info@revrungroup.com">info@revrungroup.com</a>
            <a className="group-contact-whatsapp" href={groupWhatsAppUrl} target="_blank" rel="noreferrer" aria-label="Chat with REVRUN Group on WhatsApp">
              <WhatsAppIcon />
              <strong>Chat on WhatsApp</strong>
            </a>
            <span className="group-contact-location">Kolkata, West Bengal, India</span>
          </div>
        </div>
        <form className="group-contact-form" onSubmit={handleSubmit} data-reveal="right" noValidate>
          <div className="group-contact-form-heading"><span>START A CONVERSATION</span><h3>How can we work together?</h3></div>
          <label htmlFor="group-contact-category">Enquiry category *
            <select id="group-contact-category" name="category" defaultValue="Business Enquiry" required aria-invalid={Boolean(fieldErrors.category)} aria-describedby={fieldErrors.category ? "group-contact-category-error" : undefined} onBlur={handleFieldBlur} onChange={handleFieldChange}>
              <option>Business Enquiry</option><option>Partnership Proposal</option><option>Vendor Registration</option><option>Career Opportunity</option><option>General Enquiry</option>
            </select>
            {fieldErrors.category && <span className="group-form-error" id="group-contact-category-error">{fieldErrors.category}</span>}
          </label>
          <div className="group-contact-form-row">
            <label htmlFor="group-contact-company">Company name (optional)<input id="group-contact-company" name="company" maxLength={160} autoComplete="organization" onBlur={handleFieldBlur} onChange={handleFieldChange} /></label>
            <label htmlFor="group-contact-person">Contact person *
              <input id="group-contact-person" name="contactPerson" maxLength={160} autoComplete="name" required aria-invalid={Boolean(fieldErrors.contactPerson)} aria-describedby={fieldErrors.contactPerson ? "group-contact-person-error" : undefined} onBlur={handleFieldBlur} onChange={handleFieldChange} />
              {fieldErrors.contactPerson && <span className="group-form-error" id="group-contact-person-error">{fieldErrors.contactPerson}</span>}
            </label>
          </div>
          <div className="group-contact-form-row">
            <label htmlFor="group-contact-email">Email address *
              <input id="group-contact-email" name="email" type="email" maxLength={254} autoComplete="email" required aria-invalid={Boolean(fieldErrors.email)} aria-describedby={fieldErrors.email ? "group-contact-email-error" : undefined} onBlur={handleFieldBlur} onChange={handleFieldChange} />
              {fieldErrors.email && <span className="group-form-error" id="group-contact-email-error">{fieldErrors.email}</span>}
            </label>
            <label htmlFor="group-contact-phone">Phone (optional)<input id="group-contact-phone" name="phone" type="tel" maxLength={40} autoComplete="tel" onBlur={handleFieldBlur} onChange={handleFieldChange} /></label>
          </div>
          <label htmlFor="group-contact-message">Your message *
            <textarea id="group-contact-message" name="message" rows="4" maxLength={3000} required aria-invalid={Boolean(fieldErrors.message)} aria-describedby={fieldErrors.message ? "group-contact-message-error" : undefined} onBlur={handleFieldBlur} onChange={handleFieldChange} />
            {fieldErrors.message && <span className="group-form-error" id="group-contact-message-error">{fieldErrors.message}</span>}
          </label>
          <button className="button button-navy" type="submit" disabled={submissionState === "loading"}>
            {submissionState === "loading" ? "Sending enquiry..." : contactEndpoint ? "Send enquiry" : "Prepare enquiry email"} <ArrowIcon />
          </button>
          {submissionMessage && (
            <p className={`group-contact-feedback is-${submissionState}`} role={submissionState === "error" ? "alert" : "status"} aria-live="polite">
              {submissionMessage}
            </p>
          )}
          <p className="group-contact-note">
            {contactEndpoint
              ? "Your enquiry will be sent to the configured contact endpoint."
              : "This form opens a draft in your email application addressed to info@revrungroup.com. It does not send or store your enquiry automatically."}
          </p>
        </form>
      </div>
    </section>
  );
}

const transportErpFeatures = [
  {
    number: "01",
    title: "Customer & booking management",
    description: "Maintain customer details and organise booking entries and shipment references.",
    icon: "inventory",
  },
  {
    number: "02",
    title: "LR & invoice records",
    description: "Keep LR / bilty records linked with invoice-wise shipment details and totals.",
    icon: "boxes",
  },
  {
    number: "03",
    title: "Dispatch & trip planning",
    description: "Coordinate dispatches, vehicle allocation, trip progress and proof-of-delivery follow-up.",
    icon: "route",
  },
  {
    number: "04",
    title: "Fleet & driver management",
    description: "Maintain vehicle, transporter and driver records for day-to-day operations.",
    icon: "truck",
  },
  {
    number: "05",
    title: "Billing, expenses & MIS",
    description: "Organise billing, operating expenses and management information reports.",
    icon: "consulting",
  },
  {
    number: "06",
    title: "Company, branch & user access",
    description: "Support company and branch structures with role-based staff access.",
    icon: "shield",
  },
];

const transportErpMailto =
  "mailto:info@revrungroup.com?subject=" +
  encodeURIComponent("REVRUN Transport ERP - Demo / Quotation Enquiry") +
  "&body=" +
  encodeURIComponent(
    "Hello REVRUN Team,\n\nI would like to know more about your Transport ERP software and request a product discussion / quotation.\n\nCompany name:\nContact person:\nPhone:\nNumber of vehicles / branches:\nRequirements:\n\nThank you."
  );

function TransportERPTeaser() {
  return (
    <section className="transport-erp-teaser section-pad" aria-labelledby="transport-erp-teaser-title">
      <div className="page-width transport-erp-teaser-layout">
        <div className="transport-erp-teaser-copy" data-reveal="left">
          <span className="eyebrow">A REVRUN technology initiative</span>
          <h2 id="transport-erp-teaser-title">Transport operations.<br /><span>One connected ERP.</span></h2>
          <p>
            Our in-house Transport ERP is being developed to organise bookings,
            LR and invoice records, dispatch, fleet activity, billing and branch-wise
            operations in one connected workspace.
          </p>
          <div className="transport-erp-tags">
            <span>Transport ERP</span><span>Fleet &amp; drivers</span><span>Branch-wise workflows</span>
          </div>
          <div className="transport-erp-actions">
            <Link className="button button-red" to="/transport-erp">Explore Transport ERP <ArrowIcon /></Link>
            <a className="transport-erp-secondary-link" href={transportErpMailto}>Request a demo / quotation <ArrowIcon /></a>
          </div>
          <p className="transport-erp-development-note">Product in development. The modules shown are planned capabilities, not a claim that every feature is currently live.</p>
        </div>
        <div className="transport-erp-teaser-panel" data-reveal="right">
          <div className="transport-erp-panel-top">
            <div><span className="transport-erp-panel-kicker">REVRUN WORKSPACE</span><strong>Transport operations overview</strong></div>
            <span className="transport-erp-status">IN DEVELOPMENT</span>
          </div>
          <div className="transport-erp-showcase-grid">
            <div className="transport-erp-laptop" aria-label="Illustrative laptop view of a transport ERP dashboard">
              <div className="transport-erp-laptop-screen">
                <div className="transport-erp-ui-topbar"><span className="transport-erp-ui-brand-mark">R</span><strong>REVFLEET ERP</strong><span className="transport-erp-ui-user">●</span></div>
                <div className="transport-erp-ui-layout">
                  <aside className="transport-erp-ui-sidebar">
                    <span className="is-active">Overview</span><span>Bookings</span><span>LR Records</span><span>Dispatch</span><span>Fleet</span><span>Reports</span>
                  </aside>
                  <div className="transport-erp-ui-main">
                    <div className="transport-erp-ui-heading"><strong>Operations dashboard</strong><span>Workspace preview</span></div>
                    <div className="transport-erp-ui-stats">
                      <div><small>Bookings</small><strong>—</strong></div>
                      <div><small>Dispatch</small><strong>—</strong></div>
                      <div><small>Vehicles</small><strong>—</strong></div>
                    </div>
                    <div className="transport-erp-ui-chart"><span>Shipment activity</span><div className="transport-erp-ui-bars"><i /><i /><i /><i /><i /><i /><i /><i /></div></div>
                    <div className="transport-erp-ui-table"><i /><i /><i /></div>
                  </div>
                </div>
              </div>
              <div className="transport-erp-laptop-base"><span /></div>
            </div>
            <div className="transport-erp-feature-list">
              <span className="transport-erp-feature-list-kicker">KEY FEATURES</span>
              {transportErpFeatures.map((feature) => (
                <div className="transport-erp-feature-row" key={feature.number}>
                  <span>{feature.number}</span>
                  <strong>{feature.title}</strong>
                </div>
              ))}
            </div>
          </div>
          <span className="transport-erp-panel-footnote">Illustrative interface only — not a live dashboard or production screenshot.</span>
        </div>
      </div>
    </section>
  );
}

function GroupStandalonePage({ eyebrow, title, description, children }) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${title} | REVRUN Group of Companies`;
    window.scrollTo(0, 0);
    return () => { document.title = previousTitle; };
  }, [title]);

  return (
    <>
      <Header />
      <main className="group-subpage">
        <section className="group-subpage-hero">
          <div className="page-width">
            <div className="group-subpage-breadcrumb"><Link to="/">Home</Link><span>/</span><span>{title}</span></div>
            <div className="group-subpage-hero-copy">
              <span className="eyebrow eyebrow-light">{eyebrow}</span>
              <h1>{title}</h1>
              <p>{description}</p>
            </div>
          </div>
        </section>
        {children}
      </main>
      <Footer />
    </>
  );
}

function AboutGroupPage() {
  return (
    <GroupStandalonePage
      eyebrow="Who we are"
      title="Building Businesses. Delivering Excellence."
      description="Get to know the REVRUN Group, our operating foundation, values and long-term approach to building dependable businesses."
    >
      <GroupAbout />
      <GroupStrength />
      <VisionMissionValues />
    </GroupStandalonePage>
  );
}

function LeadershipPage() {
  return (
    <GroupStandalonePage
      eyebrow="Company"
      title="Leadership That Drives Progress."
      description="Our approach to leadership is grounded in responsibility, professional management, long-term thinking and strong partnerships."
    >
      <Leadership />
    </GroupStandalonePage>
  );
}

function PresencePage() {
  return (
    <GroupStandalonePage
      eyebrow="Our network"
      title="Expanding Our Reach. Strengthening Our Network."
      description="Explore the five states identified in REVRUN's 2026 client-wise geographical footprint. Map markers are approximate city positions, not confirmed facility addresses."
    >
      <GroupPresence />
      <GroupStrength />
    </GroupStandalonePage>
  );
}

function SustainabilityPage() {
  return (
    <GroupStandalonePage
      eyebrow="Responsible growth"
      title="Growing Responsibly. Creating Positive Impact."
      description="Our responsibility priorities guide how we think about people, safe operations, ethical conduct and sustainable business development."
    >
      <Sustainability />
    </GroupStandalonePage>
  );
}

function BusinessesPage() {
  return (
    <GroupStandalonePage
      eyebrow="Our businesses"
      title="Connected Capabilities. One Group Vision."
      description="Explore REVRUN's confirmed logistics foundation and the complementary business opportunities being developed for the future."
    >
      <GroupCompanies />
      <BusinessVerticals />
      <TransportERPTeaser />
    </GroupStandalonePage>
  );
}

function BusinessVerticalsPage() {
  return (
    <GroupStandalonePage
      eyebrow="Business verticals"
      title="Diversified Expertise. Integrated Strength."
      description="Our established logistics foundation connects transportation, warehousing and supply-chain services, while we continue to explore new opportunities."
    >
      <BusinessVerticals />
      <TransportERPTeaser />
    </GroupStandalonePage>
  );
}

function NewsInsightsPage() {
  return (
    <GroupStandalonePage
      eyebrow="News & insights"
      title="Ideas, Updates and Business Perspectives."
      description="Read about the REVRUN Group's operating foundation, business approach and future areas of exploration."
    >
      <GroupNews />
    </GroupStandalonePage>
  );
}

function ContactPage() {
  return (
    <GroupStandalonePage
      eyebrow="Get in touch"
      title="Let's Build the Next Opportunity Together."
      description="Tell us about your logistics, technology, partnership or business requirement. Our team can review the details and respond by email."
    >
      <GroupContact />
    </GroupStandalonePage>
  );
}

function TransportERPPage() {
  return (
    <GroupStandalonePage
      eyebrow="REVRUN Transport ERP software · Product in development"
      title="Transport ERP Software for Growing Businesses."
      description="REVRUN is developing its own Transport ERP software to connect day-to-day transport operations with fleet, documentation and business visibility."
    >
      <section className="transport-erp-page-section section-pad">
        <div className="page-width">
          <div className="transport-erp-page-intro">
            <div>
              <span className="eyebrow">Designed around transport operations</span>
              <h2>From booking to delivery.<br /><span>From fleet to finance.</span></h2>
            </div>
            <p>
              Transport businesses often coordinate work across registers,
              spreadsheets, calls and separate tools. Our product direction is
              to bring essential workflows into one structured platform, with
              access shaped around each business and its branches.
            </p>
          </div>
          <div className="transport-erp-feature-grid">
            {transportErpFeatures.map((feature) => (
              <article className="transport-erp-feature-card" key={feature.number}>
                <div className="transport-erp-feature-top"><span className="transport-erp-feature-icon"><ServiceIcon type={feature.icon} /></span><span>{feature.number}</span></div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <small>Planned capability</small>
              </article>
            ))}
          </div>
          <div className="transport-erp-page-cta">
            <div>
              <span className="eyebrow eyebrow-light">For transporters, fleet owners and logistics teams</span>
              <h2>Discuss your requirements.<br /><span>Shape the right solution.</span></h2>
              <p>Share your vehicle count, branch structure and key workflows. We can discuss the proposed scope and prepare a quotation based on your requirements.</p>
            </div>
            <div className="transport-erp-page-cta-actions">
              <a className="button button-red" href={transportErpMailto}>Request a demo / quotation <ArrowIcon /></a>
              <Link className="button button-light-outline" to="/contact">Contact REVRUN <ArrowIcon /></Link>
            </div>
          </div>
          <p className="transport-erp-product-disclaimer">Important: REVRUN Transport ERP is currently in development. The capabilities shown here describe the product direction and planned modules; they should not be treated as confirmation that every feature or third-party integration is already available.</p>
        </div>
      </section>
    </GroupStandalonePage>
  );
}

function HomePage() {
  return (
    <>
      <Header />
      <main className="group-home">
        <GroupHero />
        <GroupCapabilityStrip />
        <ClientFocus />
        <GroupCompanies />
        <BusinessVerticals />
        <TransportERPTeaser />
        <GroupStrength />
        <GroupPresence />
        <PartnerWithRevrun />
        <GroupAbout />
        <VisionMissionValues />
        <Leadership />
        <Sustainability />
        <GroupNews />
        <GroupCareersTeaser />
        <GroupContact />
      </main>
      <Footer />
    </>
  );
}

function LogisticsHomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CompanyHighlights />
        <ClientFocus />
        <About />
        <WhyRevrun />
        <ErpShowcase />
        <Technology />
        <IndustrySolutions />
        <Solutions />
        <SafetyQuality />
        <PackagingServices />
        <Coverage />
        <ClientSuccessStories />
        <Infrastructure />
        <KnowledgeInsights />
        <FrequentlyAskedQuestions />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

const privacyPolicyPage = {
  title: "Privacy Policy",
  eyebrow: "Website privacy notice",
  introduction:
    "This draft explains what information the REVRUN Group of Companies website handles when you contact the Group or its confirmed operating company, Revrun Logistics Private Limited.",
  sections: [
    {
      title: "Scope and contact",
      paragraphs: [
        "This notice applies to the public REVRUN Group of Companies website. The currently confirmed operating company featured on the website is Revrun Logistics Private Limited. The website lists Kolkata, West Bengal, India as its contact location. Confirm the full legal entity details, registered postal address and appropriate privacy contact before publishing a final policy.",
        "For a business enquiry, the website currently lists info@revrungroup.com. A dedicated privacy or grievance contact has not been supplied.",
      ],
    },
    {
      title: "Information you provide",
      paragraphs: [
        "The Request a Logistics Quote form asks for your company name, contact person, email address, required service, pickup or delivery location and message. Phone is optional. The form applies browser-side required-field and email-format validation, with length limits to keep email drafts manageable. These checks are for convenience only; this website has no quote-submission backend or server-side spam protection.",
        "Please do not include passwords, payment-card information, government identification numbers or other sensitive personal information in the message.",
      ],
    },
    {
      title: "What happens when you request a quote",
      paragraphs: [
        "Selecting “Prepare quote request” opens your email application with a draft addressed to info@revrungroup.com. The website does not send the message automatically, submit the form to a website server or store its fields. You can review or change the draft before choosing whether to send it.",
        "If you send the email, REVRUN can use the information in it to review and respond to your business enquiry. Your email providers and REVRUN’s email service may process or retain the message. The specific email provider, retention period and internal access practices require confirmation.",
      ],
    },
    {
      title: "Website requests and third-party services",
      paragraphs: [
        "Some service and portfolio images are requested from Unsplash and Pexels. When your browser loads those images, the relevant provider receives a standard web request and associated connection information. The website source does not identify the hosting provider or its server-log practices; confirm these providers and their privacy terms before publication.",
        "The Employee LR Portal link opens a separate external service outside the scope of this public website. Check the portal operator’s information for how that service handles data. The Client Portal page on this website is a coming-soon placeholder and does not provide access to employee LR data.",
      ],
    },
    {
      title: "Cookies and analytics",
      paragraphs: [
        "The current website source contains no analytics or advertising tracker and does not intentionally set application cookies or use browser storage for tracking. No cookie-consent control has been added because no non-essential tracking technology is configured in this project. Hosting or third-party providers may have separate practices that must be checked before production.",
        "If analytics, advertising pixels or other consent-requiring technologies are added later, this notice and the consent experience should be reviewed before they are enabled.",
      ],
    },
    {
      title: "Retention, security and requests",
      paragraphs: [
        "Because the quote form is handled as an email draft, this website does not keep a copy of the form submission. After you send an email, its retention and handling depend on the email systems used by you and REVRUN. The company’s retention schedule, access controls, security measures and deletion or request-handling procedures have not been provided and are not represented here.",
        "For a question about an enquiry you have emailed, contact info@revrungroup.com. The company should confirm the appropriate privacy contact and applicable request process before making specific response-time, deletion or legal-rights commitments.",
      ],
    },
  ],
  confirmation:
    "Before publication, confirm the registered address and legal entity particulars, privacy contact, hosting/email/image providers and their data practices, retention and request procedures, effective date, and production HTTPS configuration with the hosting provider.",
  relatedPath: "/terms-and-conditions",
  relatedLabel: "Read Terms & Conditions",
};

const termsAndConditionsPage = {
  title: "Terms & Conditions",
  eyebrow: "Website terms",
  introduction:
    "These draft terms describe basic use of the REVRUN Group of Companies website. Company-specific legal details require review before these terms are treated as final.",
  sections: [
    {
      title: "Website information",
      paragraphs: [
        "This website provides general information about REVRUN Group of Companies and its currently confirmed operating company, Revrun Logistics Private Limited, including its logistics and supply-chain services. Descriptions are informational; actual service availability, locations, scope and operating arrangements depend on the requirements discussed with the customer and any applicable written agreement.",
        "Please contact REVRUN to confirm current service details rather than relying on a page as a guaranteed commitment.",
      ],
    },
    {
      title: "Enquiries and quotations",
      paragraphs: [
        "The Request a Logistics Quote form prepares an email draft for you to review and send. A draft is not transmitted until you send it from your email application. Submitting or sending an enquiry does not itself confirm a booking, price, service level or agreed scope. Any engagement should be confirmed through the appropriate written quotation or agreement.",
      ],
    },
    {
      title: "Acceptable use",
      paragraphs: [
        "Use the website lawfully and do not attempt to disrupt its operation, access restricted systems or submit unlawful content. Do not send sensitive information through the quote form; it is intended for ordinary business enquiries.",
      ],
    },
    {
      title: "Content and third-party material",
      paragraphs: [
        "Website text, marks, photographs and other materials may belong to REVRUN Logistics or their respective rights holders. Do not reproduce or use material beyond what applicable law permits without permission from the relevant rights holder.",
        "Some images are provided by third-party image services, and external links may lead to services operated by others. Their content, availability and terms are controlled by those providers.",
      ],
    },
    {
      title: "Separate portals",
      paragraphs: [
        "The Employee LR Portal link leads to a separate external service and is not part of this public website. The Client Portal page is currently a placeholder. Do not use either page to assume that public website enquiries provide portal access or expose internal employee or client-system information.",
      ],
    },
    {
      title: "Changes and legal review",
      paragraphs: [
        "Website content may be updated as services or information change. These terms are a draft for review and should not be treated as final legal terms until REVRUN confirms and publishes them. No governing law, jurisdiction, registered address or dispute process has been supplied for this draft.",
      ],
    },
  ],
  confirmation:
    "Before publication, confirm the registered entity and address, governing law and jurisdiction, liability and dispute wording, effective date, and how customers accept any final terms.",
  relatedPath: "/privacy-policy",
  relatedLabel: "Read Privacy Policy",
};

function LegalPage({ page }) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${page.title} | REVRUN Group of Companies`;
    return () => {
      document.title = previousTitle;
    };
  }, [page.title]);

  return (
    <>
      <Header />
      <main className="legal-main" aria-labelledby="legal-page-title">
        <div className="page-width legal-content">
          <Link className="legal-back-link" to="/">
            <span aria-hidden="true">←</span> Back to REVRUN Logistics
          </Link>
          <header className="legal-header">
            <span className="eyebrow">{page.eyebrow}</span>
            <h1 id="legal-page-title">{page.title}</h1>
            <p>{page.introduction}</p>
            <span className="legal-draft-status">Draft for review</span>
          </header>
          <div className="legal-sections">
            {page.sections.map((section) => (
              <section className="legal-section" key={section.title}>
                <h2>{section.title}</h2>
                {section.paragraphs.map((paragraph, index) => (
                  <p key={`${section.title}-${index}`}>{paragraph}</p>
                ))}
              </section>
            ))}
          </div>
          <aside className="legal-confirmation" role="note">
            <h2>Details to confirm before publication</h2>
            <p>{page.confirmation}</p>
          </aside>
          <Link className="legal-related-link" to={page.relatedPath}>
            {page.relatedLabel}
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}

function PortalPlaceholder({ portal }) {
  const isHr = portal === "HRM";
  return (
    <div className="portal-page">
      <Header />
      <main className="portal-main">
        <div className="portal-card" data-reveal="up">
          <Brand />
          <span className="eyebrow">REVRUN {portal} PORTAL</span>
          <h1>{isHr ? "REVRUN HRM Portal" : "REVRUN Client Portal"}</h1>
          <p>
            {isHr
              ? "Human Resource Management System – Coming Soon"
              : "Client portal – Coming Soon"}
          </p>
          <span className="portal-status">Portal under development</span>
          <Link className="button button-navy" to="/">
            <span className="back-arrow">←</span> Back to Website
          </Link>
          <span className="portal-caption">
            Secure portal access will be available here in the future.
          </span>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function NotFound() {
  return (
    <div className="portal-page">
      <Header />
      <main className="portal-main">
        <div className="portal-card" data-reveal="up">
          <span className="eyebrow">PAGE NOT FOUND</span>
          <h1>This route isn’t on our map.</h1>
          <p>The page you’re looking for may have moved or is not available.</p>
          <Link className="button button-navy" to="/">Back to Website <ArrowIcon /></Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.47 14.38c-.29-.15-1.74-.86-2.01-.96-.26-.1-.45-.15-.65.15-.19.3-.74.96-.91 1.16-.17.19-.34.22-.63.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.04-.17-.3-.02-.46.13-.61.13-.13.3-.34.45-.52.14-.17.19-.29.29-.49.1-.2.05-.37-.02-.52-.08-.15-.65-1.57-.89-2.15-.24-.57-.48-.49-.65-.5h-.56c-.19 0-.5.07-.77.37-.26.3-.1.0-1.01 1.01-.99 1.04-1.01 2.09-1.01 2.35 0 1.46 1.06 2.87 1.21 3.07.15.2 2.09 3.19 5.06 4.47.71.31 1.26.49 1.69.63.71.23 1.35.19 1.86.12.57-.09 1.74-.71 1.99-1.4.24-.69.24-1.28.17-1.41-.08-.13-.27-.2-.56-.35ZM12.05 21.5h-.01a9.52 9.52 0 0 1-4.86-1.33l-.35-.21-3.62.95.97-3.53-.23-.36A9.53 9.53 0 1 1 12.05 21.5Zm8.14-17.68A11.43 11.43 0 0 0 12.05 0C5.66 0 0.42 5.17.4 11.54c0 2.03.53 4.01 1.54 5.76L.04 24l6.83-1.79a11.5 11.5 0 0 0 5.18 1.3h.01c6.39 0 11.63-5.18 11.65-11.56a11.45 11.45 0 0 0-3.52-7.13Z" />
    </svg>
  );
}

function StickyActions() {
  return (
    <>
      <div className="sticky-mobile-actions" aria-label="Quick contact actions">
        <a
          className="sticky-mobile-whatsapp"
          href={groupWhatsAppUrl}
          target="_blank"
          rel="noreferrer"
        >
          <WhatsAppIcon /> WhatsApp
        </a>
        <Link className="sticky-mobile-quote" to="/contact">
          Get a Quote <ArrowIcon />
        </Link>
      </div>
      <a
        className="floating-whatsapp"
        href={groupWhatsAppUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with REVRUN Logistics on WhatsApp"
      >
        <WhatsAppIcon />
      </a>
    </>
  );
}

export default function App() {
  return (
    <>
      <ScrollReveal />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutGroupPage />} />
        <Route path="/leadership" element={<LeadershipPage />} />
        <Route path="/presence" element={<PresencePage />} />
        <Route path="/sustainability" element={<SustainabilityPage />} />
        <Route path="/businesses" element={<BusinessesPage />} />
        <Route path="/businesses/verticals" element={<BusinessVerticalsPage />} />
        <Route path="/news-insights" element={<NewsInsightsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/transport-erp" element={<TransportERPPage />} />
        <Route path="/logistics" element={<LogisticsHomePage />} />
        <Route
          path="/careers"
          element={
            <>
              <Header />
              <main>
                <Careers />
              </main>
              <Footer />
            </>
          }
        />
        <Route
          path="/privacy-policy"
          element={<LegalPage page={privacyPolicyPage} />}
        />
        <Route
          path="/terms-and-conditions"
          element={<LegalPage page={termsAndConditionsPage} />}
        />
        {services.map((service) => (
          <Route
            key={service.slug}
            path={`/services/${service.slug}`}
            element={<ServiceDetailPage service={service} />}
          />
        ))}
        <Route path="/hr-login" element={<PortalPlaceholder portal="HRM" />} />
        <Route path="/client-login" element={<PortalPlaceholder portal="CLIENT" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <StickyActions />
    </>
  );
}

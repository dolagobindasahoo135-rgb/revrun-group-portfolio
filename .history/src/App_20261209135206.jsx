import React, { useEffect, useState } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import revrunLogo from "./assets/revrun-logo.png";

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
    description:
      "Plan storage, inventory and movement support around equipment, components and project requirements.",
  },
  {
    name: "Manufacturing",
    icon: "plant",
    description:
      "Coordinate in-plant material flow, warehouse activity, inventory and dispatch around operating requirements.",
  },
  {
    name: "Automotive",
    icon: "truck",
    description:
      "Support component handling, storage and transport coordination aligned with agreed workflows.",
  },
  {
    name: "Electrical",
    icon: "inventory",
    description:
      "Organize storage, stock movement and dispatch support for electrical equipment and products.",
  },
  {
    name: "FMCG",
    icon: "boxes",
    description:
      "Coordinate receiving, inventory, order handling and dispatch processes around customer requirements.",
  },
  {
    name: "Retail",
    icon: "warehouse",
    description:
      "Support stock visibility, warehousing, order processing and distribution activities.",
  },
  {
    name: "E-commerce",
    icon: "route",
    description:
      "Coordinate order fulfilment, dispatch and returns workflows for online retail operations.",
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

// Add verified, publication-approved { id, city, type, x, y, tooltipSide } entries here.
// Marker coordinates use the map's 600 × 560 viewBox.
const coverageLocations = [];

// India outline generated from Natural Earth public-domain country boundary data.
const indiaOutlinePath =
  "M 528.8,155.4 L 530.0,162.2 L 524.5,165.6 L 525.8,176.8 L 514.5,173.5 L 494.1,186.0 L 494.6,196.4 L 485.9,211.7 L 485.1,220.5 L 478.1,235.5 L 465.8,231.3 L 465.2,250.1 L 461.7,256.3 L 463.3,264.0 L 455.6,268.3 L 447.3,239.5 L 442.9,239.6 L 440.3,251.2 L 431.7,241.8 L 436.6,231.4 L 443.6,230.4 L 450.9,215.0 L 441.8,211.9 L 427.2,212.2 L 412.2,209.7 L 410.9,197.1 L 403.3,196.2 L 390.9,188.3 L 385.3,200.7 L 396.7,210.3 L 386.8,217.0 L 383.3,223.7 L 393.0,228.5 L 390.3,239.5 L 395.8,253.1 L 398.3,268.1 L 396.0,274.7 L 385.3,274.5 L 365.9,278.3 L 366.8,291.9 L 358.4,302.7 L 335.7,314.9 L 318.1,336.3 L 306.3,347.7 L 290.6,359.6 L 290.6,368.0 L 282.7,372.4 L 268.6,378.9 L 261.2,379.9 L 256.5,393.8 L 259.8,417.4 L 260.6,432.4 L 253.9,449.7 L 253.9,480.6 L 245.7,481.4 L 238.5,495.3 L 243.3,501.3 L 229.0,506.4 L 223.7,518.8 L 217.4,524.0 L 202.5,507.0 L 195.2,481.6 L 189.1,463.3 L 183.6,454.7 L 175.3,437.2 L 171.4,414.5 L 168.6,403.2 L 154.3,378.2 L 147.8,343.0 L 143.1,319.8 L 143.2,297.8 L 140.1,280.8 L 117.2,291.7 L 106.1,289.5 L 85.5,267.5 L 93.1,260.9 L 88.5,253.8 L 70.0,238.4 L 80.5,226.2 L 115.1,226.3 L 112.0,210.7 L 103.2,201.5 L 101.4,187.5 L 91.1,179.3 L 108.4,160.3 L 126.7,161.7 L 143.1,142.6 L 153.0,124.2 L 168.3,106.0 L 168.0,93.0 L 181.5,82.5 L 168.8,73.6 L 163.3,61.3 L 157.7,45.4 L 165.4,37.5 L 189.3,42.0 L 206.9,39.3 L 222.1,24.0 L 239.0,45.3 L 237.4,60.1 L 243.6,69.4 L 243.1,78.7 L 231.8,76.2 L 236.2,96.3 L 251.7,107.8 L 273.6,120.5 L 263.6,128.7 L 257.5,145.7 L 272.7,152.6 L 287.6,161.5 L 308.1,171.7 L 329.7,174.0 L 338.8,183.2 L 350.9,185.0 L 369.8,189.2 L 383.0,188.9 L 384.8,181.7 L 382.7,170.2 L 383.9,162.4 L 393.5,158.5 L 394.8,172.8 L 395.2,176.5 L 409.5,183.4 L 419.4,180.5 L 432.7,181.8 L 445.5,181.2 L 446.6,170.1 L 440.2,164.3 L 452.9,162.0 L 467.2,148.5 L 485.4,136.9 L 498.6,141.4 L 509.8,133.7 L 517.2,145.0 L 511.8,152.6 L 528.8,155.4 Z";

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
  "Revrun Logistics Pvt. Ltd.",
  "Revrun Logistics Solution",
  "RMR Agency",
];

function Brand({ footer = false }) {
  return (
    <Link
      className={`brand${footer ? " brand-footer" : ""}`}
      to="/"
      aria-label="REVRUN Logistics home"
    >
      <img className="brand-logo" src={revrunLogo} alt="REVRUN Logistics Private Limited" />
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
  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/#about" },
    { label: "Services" },
    { label: "Technology", href: "/#technology" },
    { label: "Infrastructure", href: "/#infrastructure" },
    { label: "Our Clients", href: "/#clients" },
    { label: "Careers", href: "/careers" },
    { label: "Contact Us", href: "/#contact" },
  ];

  return (
    <header className="site-header">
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
            <span className="top-info-coverage">Pan India Logistics Services</span>
            <a href="mailto:info@revrunlogistics.com">info@revrunlogistics.com</a>
          </div>
          <div className="top-social" aria-label="Social media">
            <span aria-hidden="true" title="LinkedIn">
              <svg viewBox="0 0 24 24"><path d="M5.2 8.6H2.1V22h3.1V8.6ZM3.7 2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM22 14.3c0-4-2.1-5.9-4.9-5.9a4.2 4.2 0 0 0-3.8 2.1V8.6h-3V22h3.1v-6.6c0-1.8.4-3.5 2.6-3.5s2.2 2 2.2 3.6V22H22v-7.7Z"/></svg>
            </span>
            <span aria-hidden="true" title="Facebook">
              <svg viewBox="0 0 24 24"><path d="M13.5 22v-9h3l.5-3.5h-3.5V7.3c0-1 .3-1.7 1.8-1.7h1.9V2.5c-.9-.1-1.8-.2-2.7-.2-2.7 0-4.5 1.7-4.5 4.7v2.5H7v3.5h3V22h3.5Z"/></svg>
            </span>
            <span aria-hidden="true" title="Instagram">
              <svg viewBox="0 0 24 24"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2.2A2.8 2.8 0 0 0 4.2 7v10A2.8 2.8 0 0 0 7 19.8h10a2.8 2.8 0 0 0 2.8-2.8V7A2.8 2.8 0 0 0 17 4.2H7Zm5 3a4.8 4.8 0 1 1 0 9.6 4.8 4.8 0 0 1 0-9.6Zm0 2.2a2.6 2.6 0 1 0 0 5.2 2.6 2.6 0 0 0 0-5.2Zm5.1-3.1a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z"/></svg>
            </span>
          </div>
        </div>
      </div>
      <div className="header-inner">
        <Brand />
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
        <div className={`header-navigation${menuOpen ? " is-open" : ""}`}>
          <nav className="main-nav" aria-label="Main navigation">
            {navLinks.map(({ label, href }) =>
              label === "Services" ? (
                <details className="services-dropdown" key={label}>
                  <summary>
                    Services <span className="nav-chevron" aria-hidden="true" />
                  </summary>
                  <div className="services-menu">
                    <a
                      className="services-menu-all"
                      href="/#services"
                      onClick={() => setMenuOpen(false)}
                    >
                      View all services <ArrowIcon />
                    </a>
                    {services.map((service) => (
                      <Link
                        key={service.slug}
                        to={`/services/${service.slug}`}
                        onClick={() => setMenuOpen(false)}
                      >
                        {service.title}
                      </Link>
                    ))}
                  </div>
                </details>
              ) : (
                <a
                  key={label}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </a>
              ),
            )}
          </nav>
          <a className="header-quote" href="/#contact">
            Get a Quote <ArrowIcon />
          </a>
          <details className="login-dropdown">
            <summary aria-label="Open login portals">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="8" r="3.5" />
                <path d="M4.5 21c.7-4.3 3.2-6.5 7.5-6.5s6.8 2.2 7.5 6.5" />
              </svg>
              <span className="login-tooltip">Login</span>
            </summary>
            <div className="login-menu">
              <a
                href="https://revrun-lr-portal.vercel.app/"
                target="_blank"
                rel="noreferrer"
              >
                Employee Login <ArrowIcon diagonal />
              </a>
              <Link to="/hr-login">HR Login <ArrowIcon /></Link>
              <Link to="/client-login">Client Login <ArrowIcon /></Link>
            </div>
          </details>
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
  return (
    <section className="hero">
      <div className="hero-image" role="img" aria-label="Modern logistics warehouse with loading docks" />
      <div className="hero-content page-width">
        <div className="hero-copy">
          <span className="eyebrow">
            <span className="eyebrow-line" /> PAN INDIA LOGISTICS &amp; SUPPLY CHAIN SOLUTIONS
          </span>
          <h1>
            Engineering Logistics. <span>Connecting India.</span>
          </h1>
          <p>
            From warehouse floors to the last mile, we coordinate warehousing,
            transportation and supply-chain operations for businesses across India.
          </p>
          <div className="hero-actions">
            <a className="button button-red" href="#services">
              Get in Touch <ArrowIcon />
            </a>
            <a className="button button-outline" href="/#contact">
              WhatsApp
            </a>
          </div>
        </div>
        <div className="hero-note">
          <span className="hero-note-mark">R.</span>
          <p>Moving goods.<br />Connecting business.</p>
        </div>
      </div>
      <a className="scroll-cue" href="/#about">
        <span /> Scroll to explore
      </a>
    </section>
  );
}

function CompanyHighlights() {
  const highlights = [
    ["warehouse", "3PL & 4PL Solutions"],
    ["route", "Pan India Coverage"],
    ["inventory", "Technology Driven"],
    ["shield", "Quality Operations"],
    ["support", "Customer Focused"],
  ];

  return (
    <section className="highlights-section" aria-label="REVRUN capabilities">
      <div className="page-width highlights-grid">
        {highlights.map(([icon, label]) => (
          <div className="highlight-item" key={label}>
            <ServiceIcon type={icon} />
            <span>{label}</span>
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
          <a
            className="text-link"
            href="/#services"
            data-reveal="right"
            style={{ "--reveal-delay": "310ms" }}
          >
            Discover our services <ArrowIcon />
          </a>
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
            <a className="text-link" href="/#services">
              Explore our services <ArrowIcon />
            </a>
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
            <a className="text-link" href="/#contact">
              Shape a solution <ArrowIcon />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const [expandedService, setExpandedService] = useState(null);

  function toggleService(slug) {
    setExpandedService((current) => (current === slug ? null : slug));
  }

  return (
    <section className="services-section section-pad" id="services" aria-labelledby="services-title">
      <div className="page-width">
        <div className="services-intro" data-reveal="up">
          <span className="eyebrow">Our Services</span>
          <h2 id="services-title">Logistics services, coordinated around your needs.</h2>
          <p>
            Explore REVRUN&apos;s logistics service areas and the operational
            support each can provide.
          </p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => {
            const isExpanded = expandedService === service.slug;
            const detailsId = `service-details-${service.slug}`;
            const toggleId = `service-toggle-${service.slug}`;

            return (
              <article
                className={`service-card${isExpanded ? " is-expanded" : ""}`}
                key={service.slug}
                data-reveal="up"
                style={{ "--reveal-delay": `${(index % 3) * 55}ms` }}
              >
                <button
                  className="service-card-trigger"
                  id={toggleId}
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={detailsId}
                  onClick={() => toggleService(service.slug)}
                >
                  <span className="service-card-top">
                    <span className="service-icon-wrap" aria-hidden="true">
                      <ServiceIcon type={service.icon} />
                    </span>
                    <span className="service-card-number">{service.number}</span>
                  </span>
                  <span className="service-card-title">{service.title}</span>
                  <span className="service-card-description">{service.description}</span>
                  <span className="service-card-action">
                    <span>{isExpanded ? "Hide Details" : "View Details"}</span>
                    <span
                      className="service-card-action-icon"
                      aria-hidden="true"
                    >
                      <ArrowIcon />
                    </span>
                  </span>
                </button>
                <div
                  className="service-card-details"
                  id={detailsId}
                  role="region"
                  aria-labelledby={toggleId}
                  aria-hidden={!isExpanded}
                  inert={!isExpanded}
                >
                  <div className="service-card-details-inner">
                    <div className="service-card-details-content">
                      <p>{service.intro}</p>
                      <div className="service-card-detail-columns">
                        <div>
                          <h4>Service support</h4>
                          <ul>
                            {service.solutions.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4>Potential benefits</h4>
                          <ul>
                            {service.benefits.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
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
          <a className="text-link" href="/#contact">
            Discuss packaging requirements <ArrowIcon />
          </a>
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
        <div className="technology-grid">
          {technologyItems.map((item, index) => (
            <article
              className="technology-card"
              key={item.title}
              data-reveal="up"
              style={{ "--reveal-delay": `${(index % 3) * 70}ms` }}
            >
              <div className="technology-card-copy">
                <div className="technology-card-top">
                  <ServiceIcon type={item.icon} />
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <ul>
                  {item.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </div>
            </article>
          ))}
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
              <Link to="/#services">Services</Link>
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
                <a className="button button-red" href="/#contact">
                  Contact Our Team <ArrowIcon />
                </a>
                <Link className="text-link" to="/#services">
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
  const [pincode, setPincode] = useState("");
  const [pincodeResult, setPincodeResult] = useState("");
  const routePath =
    "M 154 250 C 207 220 257 208 310 232 C 355 253 398 279 449 208 C 440 264 407 302 363 334 C 322 364 282 388 244 418 C 211 372 176 318 154 250 Z";

  const truck = (
    <g className="coverage-truck">
      <rect x="0" y="5" width="27" height="14" rx="2" fill="#fff" />
      <path d="M27 9h8l7 7v3H27z" fill="#e25b40" />
      <path d="M29 11h5l4 4h-9z" fill="#102437" />
      <rect x="3" y="8" width="14" height="2" rx="1" fill="#e25b40" />
      <text x="4" y="15" fill="#102437" fontSize="4.3" fontWeight="800">
        REVRUN
      </text>
      <circle cx="10" cy="21" r="3" fill="#0a1927" />
      <circle cx="10" cy="21" r="1.2" fill="#d9e0e3" />
      <circle cx="34" cy="21" r="3" fill="#0a1927" />
      <circle cx="34" cy="21" r="1.2" fill="#d9e0e3" />
    </g>
  );

  return (
    <section className="coverage-section" aria-labelledby="coverage-title">
      <div className="page-width coverage-layout">
        <div className="coverage-copy" data-reveal="left">
          <span className="eyebrow eyebrow-light">PAN INDIA SERVICE COVERAGE</span>
          <h2 id="coverage-title">Connecting India Through Reliable Logistics</h2>
          <p>
            From strategic locations to nationwide movement, REVRUN connects
            businesses through coordinated logistics and supply-chain solutions.
          </p>
          <a className="coverage-link" href="/#contact">
            Connect with our team <ArrowIcon />
          </a>
        </div>
        <form
          className="pincode-checker"
          data-reveal="up"
          onSubmit={(event) => {
            event.preventDefault();
            if (!/^\d{6}$/.test(pincode)) {
              setPincodeResult("Please enter a valid 6-digit pincode.");
              return;
            }
            setPincodeResult(`Serviceability check for ${pincode} is ready. Our team will confirm coverage.`);
          }}
        >
          <span className="eyebrow">Pincode checker</span>
          <h3>Check service coverage</h3>
          <label htmlFor="coverage-pincode">Enter pincode</label>
          <div className="pincode-input-row">
            <input
              id="coverage-pincode"
              value={pincode}
              onChange={(event) => setPincode(event.target.value.replace(/\D/g, "").slice(0, 6))}
              inputMode="numeric"
              autoComplete="postal-code"
              placeholder="700001"
              aria-describedby="pincode-result"
            />
            <button type="submit" aria-label="Check pincode coverage">
              <ArrowIcon />
            </button>
          </div>
          <p id="pincode-result" role="status">{pincodeResult || "PAN India service support is available."}</p>
        </form>
        <div className="coverage-map-wrap" data-reveal="right">
          <div
            className="coverage-map-stage"
            role="group"
            aria-label="Map of India with support for confirmed logistics location markers"
          >
            <svg
              className="coverage-map"
              viewBox="0 0 600 560"
              role="img"
              aria-labelledby="coverage-map-title coverage-map-description"
            >
              <title id="coverage-map-title">India logistics coverage map</title>
              <desc id="coverage-map-description">
                An illustrative India outline and stylized movement path. The path
                does not identify a verified route or facility.
              </desc>
              <defs>
                <filter id="coverage-route-glow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <path className="coverage-india-fill" d={indiaOutlinePath} />
              <path className="coverage-india-outline" d={indiaOutlinePath} />
              <path className="coverage-route-glow" d={routePath} />
              <path
                className="coverage-route"
                id="coverage-logistics-route"
                d={routePath}
              />
              <g className="coverage-truck-moving">
                {truck}
                <animateMotion
                  dur="25s"
                  repeatCount="indefinite"
                  rotate="auto"
                  keyPoints="0;1"
                  keyTimes="0;1"
                  calcMode="linear"
                >
                  <mpath href="#coverage-logistics-route" />
                </animateMotion>
              </g>
              <g className="coverage-truck-static" transform="translate(297 301)">
                {truck}
              </g>
            </svg>
            {coverageLocations.map((location) => (
              <button
                className={`coverage-marker coverage-marker-${location.tooltipSide}`}
                key={location.id}
                type="button"
                style={{
                  left: `${(location.x / 600) * 100}%`,
                  top: `${(location.y / 560) * 100}%`,
                }}
                aria-label={`${location.type} location: ${location.city}`}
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
                  <strong>{location.city}</strong>
                  <small>{location.type} location</small>
                </span>
              </button>
            ))}
          </div>
          <p className="coverage-map-note">
            Verified office, warehouse and operational markers can be shown
            once site details are approved for publication.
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
      <div className="page-width">
        <div className="why-heading" data-reveal="up">
          <span className="eyebrow eyebrow-light">Why Choose REVRUN GROUP?</span>
          <h2 id="why-title">One Group. Complete Business Support.</h2>
        </div>
        <div className="benefit-grid">
          {benefits.map((benefit) => (
            <article
              className="benefit-card"
              key={benefit.number}
              data-reveal="up"
              style={{ "--reveal-delay": `${Number(benefit.number) * 55}ms` }}
            >
              <div className="benefit-card-top">
                <span className="benefit-number">{benefit.number}</span>
                <span className="benefit-icon" aria-hidden="true">
                  <ServiceIcon type={benefit.icon} />
                </span>
              </div>
              <span className="benefit-label">{benefit.label}</span>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
              <span className="benefit-accent" aria-hidden="true" />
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
      title: "Warehouse & inventory",
      description: "Storage, stock control and warehouse improvement, built around how goods move through your operation.",
      icon: "warehouse",
      size: "category-warehouse",
      serviceSlugs: ["warehouse-management", "inventory-management-storage", "a2z-warehouse-consultancy"],
    },
    {
      number: "02",
      title: "Freight & transport",
      description: "Coordinated movement and shipment support from origin through distribution.",
      icon: "truck",
      size: "category-freight",
      serviceSlugs: ["clearing-forwarding", "forward-logistics", "critical-mission-logistics"],
    },
    {
      number: "03",
      title: "Plant & project logistics",
      description: "On-site material flow and logistics coordination for planned project work.",
      icon: "plant",
      size: "category-project",
      serviceSlugs: ["in-plant-logistics-management", "project-management"],
    },
    {
      number: "04",
      title: "Fulfilment & returns",
      description: "Order handling and reverse flows coordinated to customer requirements.",
      icon: "reverse",
      size: "category-fulfilment",
      serviceSlugs: ["e-commerce-logistics", "reverse-logistics"],
    },
  ];
  return (
    <section className="erp-section services-bento section-pad" id="technology" aria-labelledby="erp-title">
      <div className="page-width">
        <div className="erp-heading" data-reveal="up">
          <span className="eyebrow">Our services</span>
          <h2 id="erp-title">Logistics solutions for every operational need</h2>
          <p>
            Our 10 specialist services are organised into four integrated service areas.
          </p>
        </div>
        <div className="service-category-grid">
          {categories.map((category, index) => (
            <article className={`service-category-card ${category.size}`} key={category.title} data-reveal="up" style={{ "--reveal-delay": `${index * 70}ms` }}>
              <div className="service-category-heading">
                <span className="service-category-icon" aria-hidden="true"><ServiceIcon type={category.icon} /></span>
                <span className="service-category-number">{category.number} / 04</span>
              </div>
              <span className="service-category-kicker">SERVICE AREA {category.number}</span>
              <h3>{category.title}</h3>
              <p>{category.description}</p>
              <ul className="service-category-links" aria-label={`${category.title} services`}>
                {category.serviceSlugs.map((slug) => {
                  const service = services.find((item) => item.slug === slug);
                  return service ? (
                    <li key={slug}>
                      <Link to={`/services/${slug}`}>{service.title}<ArrowIcon /></Link>
                    </li>
                  ) : null;
                })}
              </ul>
            </article>
          ))}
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
  return (
    <section
      className="industry-section section-pad"
      aria-labelledby="industry-title"
    >
      <div className="page-width">
        <SectionHeading
          id="industry-title"
          eyebrow="Industry-focused logistics"
          title="Solutions shaped around your supply chain."
          description="Logistics support can be discussed and scoped around operating requirements across these sectors."
          centered
        />
        <div className="industry-grid">
          {industrySolutions.map((industry, index) => (
            <article
              className="industry-card"
              key={industry.name}
              data-reveal="up"
              style={{ "--reveal-delay": `${(index % 4) * 55}ms` }}
            >
              <span className="industry-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <span className="industry-icon" aria-hidden="true">
                <ServiceIcon type={industry.icon} />
              </span>
              <div className="industry-card-copy">
                <h3>{industry.name}</h3>
                <p>{industry.description}</p>
              </div>
            </article>
          ))}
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
      "Location markers are added after office, warehouse or operational site details are verified and approved for publication.",
  },
  {
    question: "Can REVRUN share a client case study?",
    answer:
      "Case studies are shared only when project details are verified and approved by the client for publication. Contact our team to discuss your requirements.",
  },
];

function FrequentlyAskedQuestions() {
  return (
    <section className="faq-section section-pad" id="faq" aria-labelledby="faq-title">
      <div className="page-width faq-layout">
        <div className="faq-intro" data-reveal="left">
          <span className="eyebrow">FAQs</span>
          <h2 id="faq-title">Frequently Asked Questions</h2>
          <p>Clear answers about REVRUN logistics services and operations.</p>
        </div>
        <div className="faq-list">
          {faqItems.map((item, index) => (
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
      formData.get("message"),
    ].join("\n");
    window.location.href =
      `mailto:info@revrunlogistics.com?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;
  }

  return (
    <section className="contact-section section-pad" id="contact">
      <div className="page-width contact-grid">
        <div className="contact-copy" data-reveal="left">
          <SectionHeading
            eyebrow="Get in touch"
            title="Request a Logistics Quote"
            description="Share your service and shipment requirements. Our team can review the details and respond with next steps."
          />
          <div className="contact-details">
            <span className="contact-label">OFFICE &amp; OPERATIONAL LOCATION</span>
            <strong>REVRUN LOGISTICS PRIVATE LIMITED</strong>
            <span>Kolkata, West Bengal, India</span>
            <a href="mailto:info@revrunlogistics.com">info@revrunlogistics.com</a>
          </div>
          <span className="contact-watermark" aria-hidden="true">R.</span>
        </div>
        <div className="contact-form-wrap" data-reveal="right">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <label>
                Company name
                <input
                  name="company"
                  autoComplete="organization"
                  maxLength={160}
                  required
                />
              </label>
              <label>
                Contact person
                <input
                  name="contactPerson"
                  autoComplete="name"
                  maxLength={160}
                  required
                />
              </label>
            </div>
            <div className="form-row">
              <label>
                Email
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  required
                />
              </label>
              <label>
                Phone
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={40}
                />
              </label>
            </div>
            <div className="form-row">
              <label>
                Required service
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
                Pickup / delivery location
                <input
                  name="location"
                  placeholder="City, state or route"
                  maxLength={200}
                  required
                />
              </label>
            </div>
            <label>
              Message
              <textarea name="message" rows="4" maxLength={3000} required />
            </label>
            <button className="button button-navy" type="submit">
              Prepare quote request <ArrowIcon />
            </button>
            <p className="form-note">
              Submitting opens your email app with the request addressed to
              info@revrunlogistics.com. Send the email to complete your enquiry.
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

const careerOpenings = [];
const careersApplicationContact = { email: "info@revrunlogistics.com" };

function Careers() {
  return (
    <section className="careers-section" id="careers" aria-labelledby="careers-title">
      <div className="careers-hero">
        <div className="page-width careers-hero-layout">
          <div className="careers-hero-copy" data-reveal="left">
            <span className="eyebrow eyebrow-light">Careers at REVRUN</span>
            <h2 id="careers-title">Build Your Career. Move India Forward.</h2>
            <p>
              Join REVRUN and be part of a team connecting businesses, people
              and supply chains across India.
            </p>
            <a className="button button-coral" href="#career-opportunities">
              Explore Opportunities <ArrowIcon />
            </a>
          </div>
          <div className="careers-visual" data-reveal="right">
            <div className="careers-photo-frame">
              <img
                className="careers-team-photo"
                src="/careers/warehouse-team.jpg"
                alt="Warehouse team members discussing work in high-visibility safety vests"
                loading="eager"
                fetchPriority="high"
                width="1400"
                height="935"
              />
              <div className="careers-operations-photo">
                <img
                  src="/infrastructure/warehouse-operations.jpg"
                  alt="Warehouse storage aisles with cartons arranged on organized racks"
                  loading="lazy"
                  width="1400"
                  height="933"
                />
                <span>Warehouse operations</span>
              </div>
            </div>
            <p className="careers-photo-note">
              Illustrative stock photography; these images do not depict REVRUN
              employees or facilities.
            </p>
          </div>
        </div>
      </div>

      <div className="page-width careers-content">
        <div className="careers-values-heading" data-reveal="up">
          <span className="eyebrow">Our approach</span>
          <h3>Why Join REVRUN?</h3>
          <p>
            Explore the principles that shape thoughtful, coordinated logistics
            work.
          </p>
        </div>
        <div className="careers-values-grid">
          {careerValues.map((value, index) => (
            <article
              className="careers-value-card"
              key={value.title}
              data-reveal="up"
              style={{ "--reveal-delay": `${index * 70}ms` }}
            >
              <span className="careers-value-index" aria-hidden="true">
                0{index + 1}
              </span>
              <h4>{value.title}</h4>
              <p>{value.description}</p>
            </article>
          ))}
        </div>

        <div
          className="careers-openings"
          id="career-opportunities"
          aria-labelledby="career-openings-title"
          data-reveal="up"
        >
          <div className="careers-openings-heading">
            <div>
              <span className="eyebrow">Opportunities</span>
              <h3 id="career-openings-title">Current Openings</h3>
            </div>
            <span className="careers-openings-count">
              {String(careerOpenings.length).padStart(2, "0")} roles
            </span>
          </div>
          {careerOpenings.length > 0 ? (
            <div className="careers-opening-list">
              {careerOpenings.map((opening) => (
                <article className="careers-opening-card" key={opening.id}>
                  <div>
                    <h4>{opening.title}</h4>
                    <p>
                      <span>{opening.location}</span>
                      <span>{opening.department}</span>
                    </p>
                  </div>
                  {opening.applicationLink && (
                    <a
                      className="button button-navy"
                      href={opening.applicationLink}
                      target={
                        opening.applicationLink.startsWith("http")
                          ? "_blank"
                          : undefined
                      }
                      rel={
                        opening.applicationLink.startsWith("http")
                          ? "noreferrer"
                          : undefined
                      }
                    >
                      Apply Now <ArrowIcon diagonal />
                    </a>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className="careers-empty-state">
              <span className="careers-empty-indicator" aria-hidden="true" />
              <div>
                <h4>No roles are listed here at the moment.</h4>
                <p>
                  Confirmed opportunities will appear here with their title,
                  location, department and application instructions.
                </p>
              </div>
            </div>
          )}
          <p className="careers-application-contact">
            No current roles are listed. For general career enquiries, email{" "}
            <a
              href={`mailto:${careersApplicationContact.email}?subject=${encodeURIComponent("Career enquiry - REVRUN Logistics")}`}
            >
              {careersApplicationContact.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-main" data-reveal="up">
        <div className="footer-brand-group">
          <Brand footer />
          <p>Moving goods. Connecting business.</p>
        </div>
        <div className="footer-links">
          <span>Company</span>
          <a href="/">Home</a>
          <a href="/#about">About us</a>
          <a href="/#clients">Our clients</a>
          <a href="/careers">Careers</a>
        </div>
        <div className="footer-links">
          <span>Services</span>
          <a href="/#services">Warehousing</a>
          <a href="/#services">Transportation</a>
          <a href="/#services">Reverse logistics</a>
          <a href="/#services">Consultancy</a>
        </div>
        <div className="footer-links">
          <span>Resources</span>
          <a href="/#technology">Technology</a>
          <a href="/#infrastructure">Infrastructure</a>
          <a href="/#packaging">Packaging</a>
          <a href="https://revrun-lr-portal.vercel.app/" target="_blank" rel="noreferrer">Employee login</a>
          <Link to="/hr-login">HR login</Link>
          <Link to="/client-login">Client login</Link>
          <span className="footer-links-subheading">Legal</span>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
        </div>
        <div className="footer-contact-group">
          <span className="footer-contact-label">Contact</span>
          <strong>REVRUN Logistics Private Limited</strong>
          <span>Kolkata, West Bengal, India</span>
          <a className="footer-email" href="mailto:info@revrunlogistics.com">
            info@revrunlogistics.com
          </a>
          <a className="footer-contact-link" href="/#contact">
            Start a conversation <ArrowIcon diagonal />
          </a>
        </div>
      </div>
      <div className="page-width footer-bottom" data-reveal="up" style={{ "--reveal-delay": "80ms" }}>
        <span>© {new Date().getFullYear()} REVRUN Logistics Private Limited</span>
        <span>PAN INDIA service coverage · Office &amp; operations: Kolkata, West Bengal</span>
      </div>
    </footer>
  );
}

function HomePage() {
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
        <IndustrySolutions />
        <Solutions />
        <Services />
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
    "This draft explains what information the REVRUN Logistics portfolio website handles when you contact us or request a logistics quote.",
  sections: [
    {
      title: "Scope and contact",
      paragraphs: [
        "This notice applies to the public REVRUN Logistics portfolio website only. The site identifies REVRUN Logistics Private Limited and lists Kolkata, West Bengal, India as its office and operational location. Confirm the full legal entity details, registered postal address and appropriate privacy contact before publishing a final policy.",
        "For a business enquiry, the website currently lists info@revrunlogistics.com. A dedicated privacy or grievance contact has not been supplied.",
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
        "Selecting “Prepare quote request” opens your email application with a draft addressed to info@revrunlogistics.com. The website does not send the message automatically, submit the form to a website server or store its fields. You can review or change the draft before choosing whether to send it.",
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
        "For a question about an enquiry you have emailed, contact info@revrunlogistics.com. The company should confirm the appropriate privacy contact and applicable request process before making specific response-time, deletion or legal-rights commitments.",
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
    "These draft terms describe basic use of the REVRUN Logistics portfolio website. Company-specific legal details require review before these terms are treated as final.",
  sections: [
    {
      title: "Website information",
      paragraphs: [
        "This website provides general information about REVRUN Logistics and its logistics and supply-chain services. Descriptions are informational; actual service availability, locations, scope and operating arrangements depend on the requirements discussed with the customer and any applicable written agreement.",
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
    document.title = `${page.title} | REVRUN Logistics`;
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

export default function App() {
  return (
    <>
      <ScrollReveal />
      <Routes>
        <Route path="/" element={<HomePage />} />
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
    </>
  );
}

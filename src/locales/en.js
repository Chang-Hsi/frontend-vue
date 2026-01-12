// src/i18n/en.js
export default {
  brand: { name: "CloudBuild Intelligence", en: "CLOUDBUILD" },

  header: {
    home: "Go to homepage",
    primaryNav: "Primary navigation",
    orderNow: "Order now",
    language: "Switch language",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    mobileMenu: "Mobile menu",
    menu: "Menu",
  },

  footer: {
    companyName: "CloudBuild Intelligence Co., Ltd.",
    phoneLabel: "Tel",
    phoneText: "+886-2-0000-0000",
    phoneHref: "tel:+886200000000",
    phoneAria: "Call +886-2-0000-0000",

    emailLabel: "Email",
    emailText: "service{'@'}ennowell.com",
    emailHref: "mailto:service{'@'}ennowell.com",
    emailAria: "Send email to service{'@'}ennowell.com",

    mapTitle: "Google Map: Taipei, Taiwan",
    mapAria: "Google Map: Taipei, Taiwan",
    openMap: "Open in Google Maps",
    openMapAria: "Open in Google Maps: Taipei, Taiwan",

    mapHref: "https://www.google.com/maps?q=Taipei%2C%20Taiwan",
    mapEmbedSrc: "https://www.google.com/maps?q=Taipei%2C%20Taiwan&output=embed",

    cols: {
      about: {
        title: "About",
        links: {
          l1: "About CloudBuild Intelligence",
          l2: "Organization",
          l3: "Awards & Patents",
        },
      },
      solutions: {
        title: "Solutions",
        links: {
          l1: "Smart Building",
          l2: "Smart Energy",
          l3: "One-stop Carbon",
          l4: "Digital Twins",
          l5: "Smart Facility Management",
          l6: "Building Management Platform",
          l7: "Smart Campus Management",
          l8: "Cloud Services",
        },
      },
      cases: {
        title: "Cases",
        links: {
          l1: "Facility Management",
          l2: "Smart Building & EMS",
          l3: "Smart Home & More",
          l4: "Digital Twins",
        },
      },
      news: { title: "News", links: { l1: "Latest News" } },
    },

    social: { facebook: "Facebook", linkedin: "LinkedIn", youtube: "YouTube" },

    policies: {
      privacy: "Privacy Policy",
      terms: "Terms of Use",
      cookies: "Cookie Policy",
    },

    copyright: "©2026 CLOUDBUILD. All rights reserved.",
  },

  nav: {
    about: "About",
    aboutIntro: "Company",
    aboutOrg: "Organization",
    aboutAwards: "Awards & Patents",
    solution: "Solutions",
    cases: "Case Studies",
    news: "News",
    contact: "Contact",
  },

  solution: {
    b1: "Smart Building",
    b2: "Energy Management",
    b3: "Carbon Management",
    b3_1: "GHG Inventory",
    b3_2: "Product Carbon Footprint",
    b4: "Digital Twin",
    b5: "Property Management",
    b6: "Building Ops Platform",
    b7: "Smart Park Management",
    b7_1: "Road Excavation",
    b7_2: "Park Operations",
    b8: "Cloud Services",
  },

  solutions: {
    smartBuilding: {
      banner: {
        aria: "Smart Building page banner",
        title: "Smart Building",
        bgAlt: "Building background image",
      },
      article: {
        aria: "Smart building platform introduction",
        title: "Smart Building Management Platform",
        paragraphs: [
          "Industry research widely indicates that buildings are one of the largest energy consumers. CloudBuild Intelligence’s smart building platform combines IoT connectivity with practical energy-saving strategies. It supports multi-vendor environments and helps connect subsystems—such as lighting, HVAC, power, access control, and fire safety—into one operational view. By centralizing data in the cloud, teams can streamline monitoring, reduce operational overhead, and improve day-to-day efficiency.",
        ],
      },
      why: {
        aria: "Why smart buildings matter",
        title: "Why do buildings need to be “smart”?",
        items: {
          i1: { alt: "Energy efficiency icon", text: "Improve energy efficiency" },
          i2: { alt: "O&M cost saving icon", text: "Reduce O&M costs" },
          i3: { alt: "Safety and environment icon", text: "Enhance safety & indoor quality" },
          i4: {
            alt: "Predictive analytics icon",
            text: "Predictive insights for better operations",
          },
        },
      },
      advantages: {
        aria: "Smart building platform advantages",
        title: "Our Advantages",
        listAria: "Advantages list",
        items: {
          a1: {
            title: "Integration with Existing Systems",
            desc: "Connect heterogeneous subsystems without forcing a single-vendor replacement plan.",
          },
          a2: {
            title: "Visualized Operations",
            desc: "Use 2D/3D views and real-time dashboards to support daily operations monitoring.",
          },
          a3: {
            title: "Smart Alerts & Workflows",
            desc: "Configure cross-system events and receive timely notifications when anomalies occur.",
          },
          a4: {
            title: "Real-time Energy Monitoring",
            desc: "Track power usage, demand trends, and energy behavior patterns for better control.",
          },
          a5: {
            title: "Equipment Health Visibility",
            desc: "Aggregate runtime and anomaly signals to support diagnostics and maintenance planning.",
          },
          a6: {
            title: "Data-driven Optimization",
            desc: "Apply analytics to turn raw data into actionable improvement recommendations.",
          },
        },
      },
      services: {
        aria: "Smart building service items",
        title: "Services",
        listAria: "Service item menu",
        panelAria: "Service item illustration",
        baseImageAlt: "Illustration of smart building service items",
        openItemAria: "Switch to: {title}",
        items: {
          wc: "Top floor (WC)",
          window: "Middle (Windows)",
          service: "Ground (Equipment)",
        },
      },
      struct: {
        aria: "Smart building system architecture",
        title: "System Architecture",
        imageAlt: "Diagram of smart building system architecture",
      },
    },

    smartEnergy: {
      banner: {
        aria: "Smart Energy Management page banner",
        title: "Smart Energy Management",
        bgAlt: "Energy management background image",
      },
      article: {
        aria: "Smart energy platform introduction",
        title: "Smart Energy Management (ISO 50001-ready)",
        paragraphs: [
          "Our energy management platform is designed to align with ISO 50001 practices, bringing together real-time monitoring and flexible governance in a cloud environment. It supports live metering, EUI indicators, demand forecasting, and anomaly alerts—helping teams understand energy flows and build consistent energy baselines.",
          "By analyzing historical usage and equipment-level patterns, the system highlights opportunities, tracks improvements, and supports audit-friendly reporting—so organizations can reduce costs while staying on track with sustainability targets.",
        ],
      },
      why: {
        aria: "Why smart energy management matters",
        title: "Why do we need “Smart Energy Management”?",
        items: {
          i1: { alt: "Real-time insights icon", text: "Real-time insights & EUI indicators" },
          i2: { alt: "Consumption analysis icon", text: "Consumption breakdown & behavior analysis" },
          i3: { alt: "Demand and alerts icon", text: "Demand control & anomaly alerts" },
          i4: { alt: "Reporting and carbon icon", text: "Reporting automation & carbon readiness" },
        },
      },
      advantages: {
        aria: "Smart energy management advantages",
        title: "Our Advantages",
        listAria: "Advantages list",
        items: {
          a1: {
            title: "Vendor-agnostic Integration",
            desc: "Integrate meters and systems across brands without replacing what already works.",
          },
          a2: {
            title: "Modular & Scalable Design",
            desc: "Adopt modules as needed and expand step-by-step based on site scale and goals.",
          },
          a3: {
            title: "Carbon-ready Data Foundation",
            desc: "Build structured energy and carbon data to support inventories, audits, and planning.",
          },
          a4: {
            title: "ISO 50001-aligned Loop",
            desc: "A practical management loop for baselines, targets, control, verification, and improvement.",
          },
        },
      },
      services: {
        aria: "Smart energy service process",
        title: "Service Process",
        listAria: "Service process steps",
        openStepAria: "Step: {title}",
        steps: {
          s1: { title: "Inquiry & Consultation", alt: "Inquiry and consultation icon" },
          s2: { title: "Planning & Quotation", alt: "Planning and quotation icon" },
          s3: { title: "Integration & Deployment", alt: "Integration and deployment icon" },
          s4: { title: "Extended Application Services", alt: "Extended application services icon" },
        },
      },
      features: {
        title: "Features & Functions",
        aria: "Smart energy features and functions",
        listAria: "Feature list",
        itemAria: "Item {no}: {title}",
        items: {
          f1: {
            title: "Real-time Energy Analytics",
            desc:
              "View real-time electricity usage and calculate EUI from consumption patterns and categories; support capacity planning with time-of-use scenarios.",
            alt: "Real-time energy analytics screen",
          },
          f2: {
            title: "Energy Behavior Analysis",
            desc:
              "Visualize energy usage across major systems to understand distribution and identify improvement opportunities.",
            alt: "Energy behavior analysis screen",
          },
          f3: {
            title: "Abnormal Usage Alerts",
            desc:
              "Configure demand alerts with time ranges and limits to prevent overuse and unexpected off-hours consumption.",
            alt: "Abnormal usage alerts screen",
          },
          f4: {
            title: "Energy-saving Performance",
            desc:
              "Plan initiatives with tasks and costs, then compare outcomes over time to evaluate effectiveness.",
            alt: "Energy-saving performance analysis screen",
          },
          f5: {
            title: "Report Management",
            desc:
              "Generate analytical reports covering consumption, demand, and event logs for audits and internal reviews.",
            alt: "Report management screen",
          },
        },
      },
      struct: {
        aria: "Smart energy management system architecture",
        title: "System Architecture",
        imageAlt: "Diagram of smart energy management system architecture",
      },
    },

    carbon: {
      banner: {
        aria: "Carbon management banner",
        title: "One-stop Carbon Management",
        bgAlt: "Carbon management background image",
      },
      article: {
        aria: "One-stop carbon management introduction",
        title: "One-stop Carbon Management",
        paragraphs: [
          "As climate risks intensify, organizations face growing pressure to quantify and reduce emissions. Embedding carbon management into everyday operations helps reduce compliance and financial risks, improves competitiveness, and supports the transition toward net zero through measurable actions and transparent reporting.",
        ],
      },
      why: {
        aria: "Why do carbon management",
        title: "Why do “Carbon Management”?",
        items: {
          i1: {
            alt: "Global pledges and shared consensus on carbon reduction",
            text: "Global climate commitments and reporting expectations",
          },
          i2: {
            alt: "The EU announces the Carbon Border Adjustment Mechanism (CBAM)",
            text: "Carbon border measures and trade requirements (e.g., CBAM)",
          },
          i3: {
            alt: "Green supply chains are forming across upstream and downstream partners",
            text: "Value-chain decarbonization and supplier collaboration",
          },
          i4: { alt: "Taiwan's 2050 net-zero target", text: "Net-zero roadmaps and policy alignment" },
        },
      },
      hard: {
        aria: "Challenges companies face",
        title: "Challenges Companies Face",
        items: {
          h1: { alt: "How to measure and monitor emissions", text: "How to measure and monitor emissions" },
          h2: { alt: "Selecting and applying emissions factors", text: "Selecting and applying emissions factors" },
          h3: { alt: "Limited expertise and resources", text: "Limited expertise and resources" },
        },
      },
      struct: {
        aria: "Helping companies build a one-stop carbon platform",
        title: "Helping companies build a “One-stop Carbon Management” platform",
        imageAlt: "One-stop carbon management architecture diagram",
      },
      features: {
        title: "Key Features",
        aria: "Key features of the one-stop carbon management solution",
        listAria: "Key features list",
        itemAria: "Item {no}: {title}",
        items: {
          f1: {
            title: "Consulting & Enablement Support",
            desc: "Work with professionals to shape practical, measurable decarbonization roadmaps.",
            alt: "Consulting & enablement support",
          },
          f2: {
            title: "Intuitive Data Visualization",
            desc: "Track key metrics and trends with dashboards designed for fast decision-making.",
            alt: "Intuitive data visualization",
          },
          f3: {
            title: "Supply-chain Collaboration",
            desc: "Coordinate data collection and progress across partners using a unified workflow.",
            alt: "Supply-chain collaboration",
          },
        },
      },
    },

    ghg: {
      banner: {
        aria: "GHG inventory banner",
        title: "GHG Inventory",
        bgAlt: "GHG inventory background image",
      },
      article: {
        aria: "GHG inventory platform introduction",
        title: "GHG Inventory Platform",
        paragraphs: [
          "A practical carbon management toolkit designed around widely adopted standards (e.g., ISO 14064-1). The platform helps organizations organize inventory data, collaborate across teams, and maintain clear records for internal governance and third-party verification—supporting continuous improvement toward emissions reduction goals.",
        ],
      },
      hard: {
        aria: "Challenges companies face",
        title: "Challenges Companies Face",
        items: {
          h1: { alt: "Too much data, hard to organize", text: "Too much data, hard to organize" },
          h2: { alt: "Difficult multi-site management", text: "Difficult multi-site management" },
          h3: { alt: "Insufficient staffing for inventory work", text: "Insufficient staffing for inventory work" },
        },
      },
      struct: {
        aria: "Helping companies build a one-stop carbon platform",
        title: "Helping companies build a “One-stop Carbon Management” platform",
        imageAlt: "One-stop carbon management architecture diagram",
      },
      advantages: {
        aria: "Platform advantages",
        title: "Our Advantages",
        listAria: "Platform advantages list",
        items: {
          a1: {
            title: "Standards-aligned Structure",
            desc: "Organize data with a structure aligned to common reporting and verification needs.",
          },
          a2: {
            title: "Digital Documentation",
            desc: "Centralize documents and evidence to reduce time spent searching and reconciling data.",
          },
          a3: {
            title: "Guided Workflow",
            desc: "Step-by-step guidance and templates to help teams complete entries consistently.",
          },
          a4: {
            title: "Decision Dashboards",
            desc: "Dashboards summarize hotspots and trends to support prioritization and actions.",
          },
          a5: {
            title: "Flexible Factor Library",
            desc: "Use built-in factors and support custom factor sets to match organizational contexts.",
          },
        },
      },
      features: {
        title: "Key Features",
        aria: "Key features of the GHG inventory solution",
        listAria: "Key features list",
        itemAria: "Item {no}: {title}",
        items: {
          f1: {
            title: "Consulting & Enablement Support",
            desc: "Work with professionals to shape practical, measurable decarbonization roadmaps.",
            alt: "Consulting & enablement support",
          },
          f2: {
            title: "Intuitive Data Visualization",
            desc: "Track key metrics and trends with dashboards designed for fast decision-making.",
            alt: "Intuitive data visualization",
          },
          f3: {
            title: "Supply-chain Collaboration",
            desc: "Coordinate data collection and progress across partners using a unified workflow.",
            alt: "Supply-chain collaboration",
          },
        },
      },
      video: {
        title: "Company Video",
        note: "If the video can’t play, watch it on YouTube:",
        openYoutube: "Open YouTube",
      },
      services: {
        aria: "GHG inventory service process",
        title: "Service Process",
        subTitle: "GHG Inventory Process",
        title2: "Service Highlights",
        listAria: "Service process steps list",
        openStepAria: "Process step: {title}",
        processImageAlt: "GHG inventory process diagram",
        featureImageAlt: "Service highlights overview diagram",
        steps: {
          s1: { title: "Initial Consultation", alt: "Initial consultation icon" },
          s2: { title: "System Planning & Quotation", alt: "System planning and quotation icon" },
          s3: { title: "Integration & Implementation", alt: "Integration and implementation icon" },
          s4: { title: "Additional Application Services", alt: "Additional application services icon" },
        },
      },
    },

    cfv: {
      banner: {
        aria: "Product Carbon Footprint Assessment banner",
        title: "Product Carbon Footprint Assessment",
        bgAlt: "Product carbon footprint assessment background image",
      },
      article: {
        aria: "Product carbon footprint assessment introduction",
        title: "Product Carbon Footprint Platform",
        paragraphs: [
          "Aligned with ISO 14067 concepts, the platform helps calculate emissions across a product or service life cycle—from raw materials and manufacturing to distribution, use, and end-of-life. It supports hotspot analysis and structured collaboration with value-chain partners to improve data completeness and identify effective reduction actions.",
        ],
      },
      hard: {
        aria: "Life cycle stages",
        title: "Life Cycle of Products and Services",
        items: {
          h1: { alt: "Raw material stage", text: "Raw Material Stage" },
          h2: { alt: "Manufacturing stage", text: "Manufacturing Stage" },
          h3: { alt: "Distribution and sales stage", text: "Distribution & Sales Stage" },
          h4: { alt: "Use stage", text: "Service / Use Stage" },
          h5: { alt: "End-of-life stage", text: "End-of-Life Treatment Stage" },
        },
      },
      struct: {
        aria: "Helping enterprises build a one-stop carbon platform",
        title: "Helping enterprises build\na “One-Stop Carbon Management” platform",
        imageAlt: "One-stop carbon management architecture diagram",
      },
      advantages: {
        aria: "Platform advantages",
        title: "Our Advantages",
        listAria: "Platform advantages list",
        items: {
          a1: { title: "ISO 14067-ready", desc: "Guided workflows based on life-cycle thinking and ISO 14067 practices." },
          a2: { title: "Allocation Principles", desc: "Support allocation rules to improve consistency and assessment accuracy." },
          a3: { title: "Hotspot Visualization", desc: "Charts highlight emission hotspots to help prioritize actions." },
          a4: { title: "Collaborative Data Collection", desc: "Coordinate supplier data with less back-and-forth and clearer responsibilities." },
          a5: { title: "Mass-balance Checks", desc: "Review input–output balance to spot data gaps and improvement opportunities." },
        },
      },
      features: {
        title: "Features & Functions",
        aria: "Product carbon footprint features and functions",
        listAria: "Features and functions list",
        itemAria: "Item {no}: {title}",
        items: {
          f1: {
            title: "Life-Cycle Carbon Visualization",
            desc: "Track emissions by stage, trend lines, and hotspot breakdowns for faster analysis.",
            alt: "Life-cycle carbon visualization charts",
          },
          f2: {
            title: "Guided Project Workflow",
            desc: "Guide users through boundary definition, data input, calculation, reporting, and review.",
            alt: "Guided project workflow",
          },
          f3: {
            title: "Process Map Editing",
            desc: "Create process maps and upload diagrams to define boundaries and included activities.",
            alt: "Process map editing",
          },
        },
      },
      services: {
        aria: "Service process",
        title: "Service Content",
        subTitle: "Carbon Footprint Calculation Process",
        title2: "Service Highlights",
        listAria: "Service process steps list",
        openStepAria: "Process step: {title}",
        steps: {
          s1: { title: "Life-Cycle Carbon Visualization", alt: "Life-cycle carbon visualization" },
          s2: { title: "Guided Project Workflow", alt: "Guided project workflow" },
          s3: { title: "Process Map Editing", alt: "Process map editing" },
          s4: { title: "Activity Data Calculation", alt: "Activity data calculation" },
        },
      },
    },

    sm: {
      banner: {
        aria: "Smart property management banner",
        title: "Smart Property Management",
        bgAlt: "Smart property management background image",
      },
      article: {
        aria: "Smart building and property management integration introduction",
        title: "Smart Building × Property Management",
        paragraphs: [
          "Built on BIM or 2D mapping foundations, and enhanced with operational data and analytics, this solution supports real-time alerts, work orders, and performance insights. By connecting field workflows with building systems, teams can improve response time, control energy performance, and standardize daily operations—making property management more predictable and efficient.",
        ],
      },
      hard: {
        aria: "Challenges in property management today",
        title: "Challenges in Property Management Today",
        items: {
          h1: { alt: "Complex data that is hard to organize", text: "Complex data, hard to organize" },
          h2: { alt: "High difficulty managing multiple sites", text: "Multi-site management complexity" },
          h3: { alt: "Insufficient manpower for inspections", text: "Limited manpower for inspections" },
          h4: { alt: "Lack of professional data analytics tools", text: "Lack of actionable analytics tools" },
        },
      },
      struct: {
        aria: "Helping enterprises build a one-stop carbon platform",
        title: "Helping enterprises build\na “One-Stop Carbon Management” platform",
        imageAlt: "One-stop carbon management architecture diagram",
      },
      advantages: {
        aria: "Smart property management advantages",
        title: "Six Core Strengths to Improve Service & Management Efficiency",
        listAria: "Six core strengths to improve service and management efficiency",
        items: {
          a1: {
            title: "BIM-based Views for Fast Asset Location",
            desc: "Use BIM-enabled views to locate assets quickly and reduce time spent on troubleshooting.",
          },
          a2: {
            title: "Predictive Alerts with Data Signals",
            desc: "Detect risk patterns earlier and notify the right teams to act proactively.",
          },
          a3: {
            title: "Unified Operations & Data Hub",
            desc: "Bring maintenance workflows and operational data into a single management hub.",
          },
          a4: {
            title: "Mobile-first Workflows",
            desc: "Handle tasks and updates on-site with mobile-friendly tools and status tracking.",
          },
          a5: {
            title: "Cross-module Data Reuse",
            desc: "Reduce duplicated work by sharing data across modules and standardizing records.",
          },
          a6: {
            title: "Clear, Operator-friendly UI",
            desc: "A clean interface helps teams learn faster and execute daily tasks with less friction.",
          },
        },
      },
      features: {
        title: "Features & Functions",
        aria: "Smart property management features and functions",
        listAria: "Features and functions list",
        itemAria: "Item {no}: {title}",
        items: {
          f1: {
            title: "Web & Mobile for Real-time Operations",
            desc: "Manage repair requests, inspections, and work orders on web or mobile—supporting field teams and back-office coordination.",
            alt: "Web and mobile operations",
          },
          f2: {
            title: "Asset Lifecycle Records",
            desc: "Maintain asset profiles including specs, attributes, maintenance history, and incident logs for consistent lifecycle management.",
            alt: "Asset lifecycle records",
          },
          f3: {
            title: "3D Context & Maintenance Insights",
            desc: "Combine spatial context with operational data to review issues, plan repairs, and improve maintenance outcomes.",
            alt: "3D context and maintenance insights",
          },
        },
      },
      services: {
        aria: "Compliant with smart building related standards",
        title: "Aligned with Smart Building Evaluation Practices",
        subTitle: "Modular capabilities with flexible selection to fit your needs",
        title2: "A cloud-based platform that integrates workflows and simplifies operations",
        listAria: "Management platform list",
        openStepAria: "Management platform: {title}",
        steps: {
          s1: { title: "Visualization & Dashboards", alt: "Visualization and dashboards" },
          s2: { title: "Work Orders & Dispatch", alt: "Work orders and dispatch" },
          s3: { title: "Asset Records & Maintenance", alt: "Asset records and maintenance" },
          s4: { title: "Analytics & Reporting", alt: "Analytics and reporting" },
        },
      },
    },

    digital: {
      banner: {
        aria: "Digital twin banner",
        title: "Digital Twin",
        bgAlt: "Digital twin background image",
      },
      article: {
        aria: "Digital twin introduction",
        title: "Explore What Digital Twins Can Enable",
        paragraphs: [
          "Digital twins help connect physical spaces with data-driven models—supporting simulation, monitoring, and what-if analysis across a building’s life cycle. By combining operational data with model-based views, teams can improve planning accuracy, discover inefficiencies earlier, and make better decisions with clearer context.",
        ],
      },
      hard: {
        aria: "Benefits of digital twins",
        title: "Benefits of Digital Twins",
        items: {
          h1: { alt: "Improve customer experience", text: "Improve customer experience" },
          h2: { alt: "Optimize operational processes", text: "Optimize operational processes" },
          h3: { alt: "Reduce time spent", text: "Reduce time spent" },
          h4: { alt: "AI-assisted optimization", text: "AI-assisted optimization" },
        },
      },
      struct: {
        aria: "Helping enterprises build a one-stop carbon platform",
        title: "Helping enterprises build\na “One-Stop Carbon Management” platform",
        imageAlt: "One-stop carbon management architecture diagram",
      },
      advantages: {
        aria: "Digital twin advantages",
        title: "Key Strengths",
        listAria: "Key strengths list",
        items: {
          a1: { title: "Practical Simulation", desc: "Model scenarios based on real-world constraints to compare outcomes faster." },
          a2: { title: "Better Design & Ops Decisions", desc: "Test strategies earlier to reduce rework during build and operations phases." },
          a3: { title: "Risk Forecasting", desc: "Identify potential operational risks and maintenance needs with data signals." },
          a4: {
            title: "Energy Strategy Optimization",
            desc: "Use conditions and operational data to refine long-term energy strategies and control policies.",
          },
          a5: { title: "Clearer Visibility", desc: "Unify sensor data and spatial context to improve operational awareness." },
        },
      },
      features: {
        title: "Applications",
        aria: "Digital twin applications",
        listAria: "Applications list",
        itemAria: "Item {no}: {title}",
        items: {
          f1: {
            title: "Fault Detection & Diagnostics (FDD)",
            desc: "Review performance and detect degradation or faults earlier to reduce downtime.",
            alt: "Fault detection and diagnostics",
          },
          f2: {
            title: "Smart Controls",
            desc: "Optimize comfort and efficiency with strategies such as pre-cooling and fresh-air control using model-driven analysis.",
            alt: "Smart controls",
          },
          f3: {
            title: "Forward-looking Carbon Insights",
            desc: "Estimate emissions across time horizons to support planning and reduction actions.",
            alt: "Forward-looking carbon insights",
          },
        },
      },
      services: {
        aria: "Embodied carbon explanation",
        title: "Understand Embodied Carbon",
        subTitle:
          "Embodied carbon covers emissions across the building life cycle—materials, construction, operations, and end-of-life—often representing a substantial share of total impact.",
      },
    },
  },

  cases: {
    c1: "Property Management",
    c2: "Smart Building & Energy",
    c3: "Smart Living & More",
    c4: "Digital Twin",
    banner: {
      aria: "Cases banner",
      title: "Cases",
      cta: "More Cases",
      ctaAria: "Go to more cases",
    },
  },

  home: {
    banner: "Homepage banner",
    prevSlide: "Previous slide",
    nextSlide: "Next slide",
    goToSlide: "Go to slide {n}",

    bannerTitle1: "A Practical Partner for ESG & Sustainability",
    bannerSub1: "Reimagine the future and build a better world together.",

    bannerTitle2: "Empowering Buildings with Technology",
    bannerSub2: "Smarter operations and energy performance, with better comfort.",

    bannerTitle3: "Accelerating the Net-Zero Journey",
    bannerSub3: "Move faster with carbon management and digital twin solutions.",

    news: {
      aria: "Home latest news section",
      title: "Latest News",
      more: "Learn More",
      moreAll: "More News",
      listAria: "Latest news list",
      open: "Open news: {title}",
      moreAria: "Learn more: {title}",
      moreAllAria: "Go to news list",
      items: {
        n1: {
          title: "Webinar: Improving Workforce Efficiency for Smart Property Operations",
          imageAlt: "Webinar promotional banner",
        },
        n2: {
          title: "Energy Management Upgrade: New Reporting and Alerting Capabilities Released",
          imageAlt: "Product update announcement image",
        },
        n3: {
          title: "Smart Building Insights: Practical Approaches to Energy Optimization",
          imageAlt: "Smart building themed image",
        },
      },
    },

    connect: {
      title: "Contact Us",
      a11yHint:
        "This form contains required fields. Please fill in company name, name, email, industry, how you heard about us, and your message.",
      required: "This field is required",
      invalidEmail: "Invalid email format",

      company: "Company Name",
      companyPlaceholder: "Enter company name",

      name: "Name",
      namePlaceholder: "Enter your name",

      email: "Email",
      emailPlaceholder: "Enter your email",

      phone: "Phone",
      phonePlaceholder: "Enter phone number",

      industry: "Industry",
      source: "How did you hear about us?",
      selectPlaceholder: "Select",

      products: "Products of Interest (Multiple selection)",
      message: "Message",
      messagePlaceholder: "Enter your message",

      agreePrefix: "By submitting this form, you agree to our",
      privacyPolicy: "Privacy Policy",
      agreeSuffix: "",
      mustAgree: "Please check the box to agree to the Privacy Policy",

      submit: "Submit",
      submitting: "Submitting…",

      industryOpt1: "Construction / Real Estate",
      industryOpt2: "Manufacturing",
      industryOpt3: "Government / Public Sector",
      industryOpt4: "Services",
      industryOpt5: "Other",

      sourceOpt1: "Search Engine",
      sourceOpt2: "Social Media",
      sourceOpt3: "Referral",
      sourceOpt4: "Event / Exhibition",
      sourceOpt5: "Other",

      prodOpt1: "Smart Building Solutions",
      prodOpt2: "Smart Energy Management",
      prodOpt3: "Smart Property Management",
      prodOpt4: "Building Management Platform",
      prodOpt5: "Digital Twin & AI Optimization",
      prodOpt6: "One-stop Carbon Management",
      prodOpt7: "Other",
    },
  },

  homeServices: {
    title: "Features & Services",
    more: "Learn more",
    prev: "Previous",
    next: "Next",
    goToGroup: "Go to group {n}",
    items: {
      svc1: { title: "Smart Building", desc: "Safer, more efficient building operations." },
      svc2: { title: "Energy Management", desc: "Use data to optimize energy consumption." },
      svc3: { title: "Carbon Management", desc: "Support net-zero transformation with standards-ready tools." },
      svc4: { title: "Digital Twin", desc: "Visualize operations and gain insights faster." },
      svc5: { title: "Property Management", desc: "Unify repairs, inspections, and work orders." },
      svc6: { title: "Building Ops Platform", desc: "Centralize devices, alerts, and daily operations." },
      svc7: { title: "Smart Park Management", desc: "One platform for mobility, facilities, events, and energy." },
      svc8: { title: "Cloud Services", desc: "Scalable and reliable cloud architecture support." },
    },
  },

  homeAchievements: {
    aria: "Service advantages",
    title: "Service Advantages",
    unit: { item: "", yearsPlus: "+ years" },
    patents: "Patents",
    team: "Experienced Team",
    integration: "System Integrations",
  },

  homeAchievement: {
    achievements: {
      title: "Case Studies",
      more: "Learn More",
      cards: {
        a1: {
          title1: "Smart Home",
          title2: "&",
          subtitle: "Integrated applications to improve living quality and operational efficiency.",
        },
        a2: {
          title1: "Digital Twin",
          title2: "",
          subtitle: "Visualization and modeling to accelerate decisions and operational insights.",
        },
        a3: {
          title1: "Smart Park",
          title2: "",
          subtitle: "Remote monitoring to enhance site security and management efficiency.",
        },
        a4: {
          title1: "Smart Building",
          title2: "&",
          subtitle: "Integrate subsystems and efficiency concepts for automated monitoring.",
        },
      },
    },
  },

  about: {
    banner: {
      aria: "About banner",
      slogan:
        "Driving sustainability with technology,\nand making smart buildings more practical and scalable.",
    },
    article: {
      aria: "About article",
      title: "About CloudBuild Intelligence",
      html: `
        <p>CloudBuild Intelligence brings together expertise across building operations, software engineering, and data integration to help organizations modernize how they run and improve buildings. We focus on practical, measurable outcomes—turning on-site data into <b>actionable insights</b> and operational workflows.</p>
        <p>
          <span class="text-[#0c4aa6]">
            With a cloud-first approach, we deliver solutions spanning smart building operations, <b>energy management</b>, property workflows, carbon-related readiness, and digital twin applications—supporting ESG initiatives through standardized processes and measurable <b>KPIs</b>.
          </span>
        </p>
        <p>Our teams work across diverse building types and operational contexts, helping customers connect legacy systems, improve visibility, and streamline maintenance and decision-making. We emphasize interoperability, modular expansion, and long-term maintainability to ensure solutions remain useful as needs evolve.</p>
        <p>As sustainability requirements and reporting expectations grow, we help organizations build a reliable data foundation, identify reduction opportunities, and implement changes that can be tracked over time—supporting a steady path toward improved efficiency and lower emissions.</p>
      `,
    },
    principle: {
      title: "Our Principles",
      item1Title: "Meet Needs",
      item1Sub: "Start from real operational needs and deliver outcomes that teams can sustain.",
      item2Title: "Pursue Innovation",
      item2Sub: "Adopt useful technologies that improve quality, speed, and reliability.",
      item3Title: "Smart Sustainability",
      item3Sub: "Use data and integration to optimize energy use and build resilient operations.",
    },
    video: {
      title: "Company Video",
      note: "If the video can’t play, watch it on YouTube:",
      openYoutube: "Open YouTube",
    },
    team: {
      title: "Team Advantages",
      card1Title: "Cross-domain Expertise",
      card1Desc:
        "A team spanning building operations, integration engineering, and software delivery—capable of aligning field realities with scalable platforms.",
      card2Title: "Strong Delivery Capability",
      card2Desc:
        "Modular architecture and repeatable implementation practices to support phased rollouts and continuous improvement.",
      card3Title: "Integration-focused Approach",
      card3Desc:
        "Designed to work with existing systems and mixed-vendor environments, reducing disruption while improving visibility.",
      card4Title: "Operational Support Mindset",
      card4Desc:
        "Ongoing support with maintenance planning, monitoring optimization, and issue analysis to keep systems dependable.",
    },
    recruit: {
      title: "Careers",
      subtitle: "Join CloudBuild Intelligence",
      cta: "Learn More",
      ctaA11y: "Learn more: careers",
      a11yHint: "This section contains career information and a link button to the recruitment page.",
    },
    organization: { title: "Organization Structure" },
    award: {
      aria: "Awards & Recognition",
      title: "Awards & Recognition",
      cards: {
        a2025_1: {
          imageAlt: "Award image",
          sub1: "Industry Awards",
          sub2: "Smart & Sustainable",
          sub3: "Building Recognition",
          awardTitle: "Product / Solution Award",
        },
        a2025_2: {
          imageAlt: "Award image",
          sub1: "Technology Awards",
          sub2: "Innovation",
          awardTitle: "Excellence Recognition",
        },
        a2025_3: {
          imageAlt: "Award image",
          sub1: "Public Collaboration",
          sub2: "Partnership",
          awardTitle: "Certificate of Appreciation",
        },
        a2024_1: {
          imageAlt: "Award image",
          sub1: "Sustainability",
          sub2: "Net-zero & Efficiency",
          awardTitle: "Merit Award",
        },
        a2024_2: {
          imageAlt: "Award image",
          sub1: "Smart Building",
          sub2: "Systems & Platform",
          sub3: "Recognition",
          awardTitle: "Platinum-level Recognition",
        },
        a2024_3: {
          imageAlt: "Award image",
          sub1: "Smart Building",
          sub2: "Systems & Platform",
          sub3: "Recognition",
          awardTitle: "Silver-level Recognition",
        },
        a2023_1: {
          imageAlt: "Award image",
          sub1: "Regional Awards",
          sub2: "Smart Green Building",
          sub3: "Recognition",
          awardTitle: "Platinum-level Recognition",
        },
        a2019_1: {
          imageAlt: "Award image",
          sub1: "Legacy Recognition",
          sub2: "Smart Building Systems",
          sub3: "Recognition",
          awardTitle: "Platinum-level Recognition",
        },
      },
    },
  },
};

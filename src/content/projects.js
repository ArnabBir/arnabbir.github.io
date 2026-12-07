export default [
  {
    name: "PhonePe Transaction Store (TStore)",
    description:
    "Transaction Store (TStore) is the transactional data storage and retrieval system that powers post payment experience at PhonePe.",
    image: "/images/tstore2.png",
    tags: ["Distributed Systems", "Reliability", "Payments"],
    highlights: [
      "Architecture deep dive: datastores, queues, DR strategy, and security.",
      "Practical lessons on scaling, SLOs, and operational excellence.",
    ],
    links: [
      {
        label: "Chapter 1",
        href: "https://tech.phonepe.com/demystifying-tstore-the-backbone-of-billions-of-transactions-at-phonepe/",
      },
      {
        label: "Chapter 2",
        href: "https://tech.phonepe.com/demystifying-tstore-the-backbone-of-billions-of-transactions-at-phonepe-chapter-2/",
      },
    ],
    featured: true,
    kind: "featured",
  },
  {
    name: "Google Cloud Directory Sync (GCDS)",
    description:
      "An enterprise synchronization tool used by Google Workspace and Cloud Identity customers worldwide to sync users, groups, org units, contacts, and calendar resources from Active Directory / LDAP to their Google domain.",
    image: "/images/gcds-screenshot.png",
    tags: ["Google Cloud", "Identity", "Enterprise", "LDAP", "Active Directory"],
    highlights: [
      "Syncs users, groups, org units, shared contacts, calendar resources, and custom schemas from any LDAP-compliant directory.",
      "Powers identity lifecycle management for enterprises across Google Workspace, GCP, Android, and Chrome.",
      "Built analytics pipelines to understand sync reliability, adoption, and usage patterns at scale.",
    ],
    links: [
      {
        label: "Product page",
        href: "https://tools.google.com/dlpage/dirsync/",
      },
      {
        label: "Documentation",
        href: "https://support.google.com/a/topic/2679497",
      },
    ],
    featured: true,
    kind: "featured",
  },
  {
    name: "Google Cloud User Auto Provisioning",
    description:
      "Automated user provisioning for SAML apps in Google Workspace: changes to user identities in the Admin console are automatically synced to supported third-party cloud applications.",
    image: "/images/auto-provisioning-screenshot.png",
    tags: ["Google Cloud", "Identity", "SAML", "Provisioning", "Enterprise"],
    highlights: [
      "Add, modify, or delete users in the Admin console and changes propagate automatically to third-party apps.",
      "Supports up to 100 SAML apps for Business Standard, Business Plus, Frontline, and Enterprise editions.",
      "Operates on active, suspended, and deleted users with periodic sync cycles.",
    ],
    links: [
      {
        label: "Documentation",
        href: "https://support.google.com/a/answer/7681608?hl=en",
      },
    ],
    featured: true,
    kind: "featured",
  },
  {
    name: "Arkham: Supply Chain Insights Platform (Flipkart)",
    description:
      "A real-time supply chain intelligence platform at Flipkart that provides end-to-end visibility into the fulfilment journey, from warehouse to last-mile delivery, enabling proactive decision-making and reducing SLA breaches.",
    image: "/images/arkham-screenshot.png",
    tags: ["Supply Chain", "Full Stack", "Data Platform", "Flipkart"],
    highlights: [
      "End-to-end fulfilment visibility across warehousing, transportation, and last-mile delivery.",
      "Proactive alerting and insights to reduce SLA breaches and improve delivery performance.",
      "Built as the cockpit for Flipkart's supply chain: ensuring passengers within the airport never miss a flight.",
    ],
    links: [
      {
        label: "Flipkart Tech Blog",
        href: "https://blog.flipkart.tech/services-fulfilment-cockpit-why-passengers-within-flipkarts-airport-never-miss-a-flight-693855697f45",
      },
    ],
    featured: true,
    kind: "featured",
  },
  {
    name: "Pigeon | Universal Network Protocol Client",
    description:
      "A desktop application that unifies HTTP, GraphQL, WebSocket, SSE, TCP, UDP, MQTT, and Socket.IO into a single developer interface.",
    image: "/images/pigeon.png",
    tags: ["Electron", "React", "TypeScript", "Networking", "Developer Tools"],
    highlights: [
      "Multi-protocol support: HTTP, GraphQL, WebSocket, SSE, TCP, UDP, MQTT, Socket.IO",
      "Request authoring, collections with sequential execution, and automatic response analysis",
      "Privacy-first: All storage is local with zero tracking or telemetry",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/ArnabBir/pigeon-releases",
      }
    ],
    featured: true,
    kind: "featured",
  },
  {
    name: "Orator | Web Narrator",
    description:
      "A privacy-first browser extension that narrates web pages with natural voices, click-to-seek, sentence highlighting, and speed control. Available on Chrome and Firefox.",
    image: "/images/orator-screenshot.png",
    tags: ["Chrome Extension", "Firefox Add-on", "Accessibility", "TTS"],
    highlights: [
      "Click any sentence to start narration from that exact point.",
      "Multiple system voices with searchable picker and speed control.",
      "Runs entirely on-device: no servers, no AI, no tracking.",
    ],
    links: [
      {
        label: "Chrome Web Store",
        href: "https://chromewebstore.google.com/detail/orator-%E2%80%94-web-narrator/becblgoenaekioaddgjgenjldaniadao",
      },
      {
        label: "Firefox Add-ons",
        href: "https://addons.mozilla.org/en-US/firefox/addon/orator-web-narrator/",
      },
      {
        label: "How it works",
        href: "/projects/orator",
      },
    ],
    featured: true,
    kind: "featured",
  },
    {
    name: "ID Obfuscator",
    description:
      "A lightweight Java library for deterministic, reversible obfuscation of sequential database IDs using modular arithmetic. Published on Maven Central.",
    image: "/images/id_obfuscator.png",
    tags: ["Java", "Security", "Maven Central", "Open Source", "System Design"],
    highlights: [
      "Deterministic, reversible ID transformation using modular multiplicative inverses",
      "O(1) encode/decode performance with zero external dependencies",
      "Prevents enumeration attacks and hides business intelligence patterns while maintaining 8-byte longs",
      "Published on Maven Central with comprehensive overflow-safe arithmetic implementation",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/ArnabBir/id-obfuscator",
      },
      {
        label: "Maven Central",
        href: "https://central.sonatype.com/search?q=com.arnabbir",
      },
      {
        label: "Blog Series",
        href: "/blogs",
      },
    ],
    featured: true,
    kind: "featured",
  },
  {
    name: "HUIM-ACO",
    description: "High Utility Itemset Mining using Ant Colony Optimization.",
    tags: ["Algorithms", "Research"],
    highlights: [
      "Implements HUIM with an ACO-based search strategy.",
      "Reproducible experiments and clear documentation.",
    ],
    links: [{ label: "GitHub", href: "https://github.com/ArnabBir/huim-aco" }],
    featured: false,
    kind: "open-source",
  },
  {
    name: "Scalable Matrix Computation",
    description: "Efficient algorithms for large-scale matrix operations.",
    tags: ["Distributed Systems", "Linear Algebra"],
    highlights: ["Focus on performance and practical scalability constraints."],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/ArnabBir/scalable-matrix-computation",
      },
    ],
    featured: false,
    kind: "open-source",
  },
  {
    name: "IIKH",
    description: "Interactive Intelligent Kitchen Helper: an AI-powered kitchen assistant app.",
    tags: ["AI", "Product"],
    highlights: ["Explores conversational UX and practical workflows for cooking."],
    links: [{ label: "GitHub", href: "https://github.com/ArnabBir/IIKH" }],
    featured: false,
    kind: "open-source",
  },
  {
    name: "Apache Pinot Playbook",
    description:
      "A comprehensive, hands-on learning guide for Apache Pinot that bridges the gap between scattered documentation and real-world understanding. Covers architecture, schema design, indexing, ingestion, querying, and operations with interactive labs and runnable examples.",
    image: "/images/pinot.png",
    tags: ["Apache Pinot", "Real-time Analytics", "OLAP", "Data Engineering", "Streaming"],
    highlights: [
      "Chapter-wise documentation from beginner to advanced: architecture, storage, schema design, indexing, ingestion, upserts, and operations.",
      "Hands-on labs to run concepts locally with Docker Compose and example services.",
      "Practical examples: schemas, table configs, SQL queries, and observability configurations.",
      "Visual explanations and diagrams to build mental models for Pinot's distributed query execution.",
    ],
    links: [
      { label: "Live", href: "https://arnabbir.github.io/apache-pinot-playbook/" },
      { label: "GitHub", href: "https://github.com/ArnabBir/apache-pinot-playbook" },
    ],
    featured: true,
    kind: "featured",
  },
  {
    name: "AI Engineering Explained",
    description:
      "A visual study companion for building AI applications with foundation models, covering evaluation, prompt engineering, RAG, agents, finetuning, and production architecture.",
    image: "/images/ai-engineering-explained-cover.jpg",
    tags: ["AI Engineering", "LLMs", "RAG", "Agents"],
    highlights: [
      "Ten chapters with architecture diagrams and practitioner checklists.",
      "Decision frameworks for evaluation, inference optimization, and production feedback loops.",
    ],
    links: [
      { label: "Live", href: "https://arnabbir.github.io/ai-engineering-explained/" },
      { label: "GitHub", href: "https://github.com/ArnabBir/ai-engineering-explained" },
    ],
    featured: true,
    kind: "featured",
  },
  {
    name: "Java DSA Daily Revision Cheat Sheet",
    description:
      "A single-page interactive Java DSA handbook for SWE and Senior SWE interview prep: Big-O constraint decoding, 20 pattern-recognition cues, 18 copy-paste Java templates, quiz mode with active recall, live search, and print-to-PDF support.",
    tags: ["Java", "DSA", "Interview Prep", "Interactive", "Education"],
    highlights: [
      "Big-O and constraint-to-algorithm decoder to eliminate non-viable approaches in the first 30 seconds.",
      "Copy-paste Java templates for core and senior-level patterns: sliding window, segment trees, LRU/LFU, KMP, and more.",
      "Active-recall quiz mode that blurs patterns and code, plus a 10-minute daily revision timer.",
      "Live search, category filters, dark mode, and print-optimized Save-as-PDF layout.",
    ],
    links: [
      { label: "Live", href: "/java_dsa_daily_revision_cheat_sheet.html" },
    ],
    featured: true,
    kind: "featured",
  },
];

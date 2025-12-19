import { 
  ScanText, 
  FileSpreadsheet, 
  Users, 
  Workflow, 
  Bot, 
  Receipt, 
  ShieldCheck, 
  IdCard, 
  Gauge, 
  UserPlus, 
  Handshake, 
  Archive,
  Cpu,
  Zap,
  FileText,
  PenTool,
  Settings,
  Box
} from 'lucide-react';

export const COLORS = {
  deep: '#3E2F6C',
  mid: '#506096',
  teal: '#8BBCC4',
  mint: '#E0F5F2',
};

export const NAV_LINKS = [
  { name: 'Vision', href: '#about' },
];

export const COMPANY_LINKS = [
  "About Us",
  "Privacy Policy",
  "Terms of Service",
  "Service",
  "FAQs",
  "Contact Us"
];

// The 3 items for the Homepage Hero/Services section
export const SERVICES = [
  {
    id: 'hyperautomation',
    title: 'Component of Hyperautomation',
    description: 'Orchestrating AI, RPA, and Machine Learning to automate complex business processes end-to-end.',
    icon: Cpu,
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'impact',
    title: 'Impact of Hyperautomation in Business',
    description: 'Delivering exponential ROI through reduced operational costs, error elimination, and accelerated throughput.',
    icon: Zap,
    image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=2076&auto=format&fit=crop',
  },
  {
    id: 'idp',
    title: 'Intelligent Document Processing',
    description: 'Transforming unstructured data from documents into structured, actionable insights using advanced OCR and NLP.',
    icon: FileText,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop',
  },
];

export const PRODUCTS = [
  {
    title: 'SequelExtract',
    description: 'Template-less AI data extraction with 90%+ accuracy for any document format',
    icon: PenTool,
  },
  {
    title: 'SequelInvoice',
    description: 'End-to-end invoice automation with SAP integration and compliance',
    icon: FileSpreadsheet,
  },
  {
    title: 'SequelVendor',
    description: 'Self-service vendor management with lifecycle tracking and compliance',
    icon: Users,
  },
  {
    title: 'SequelFlow',
    description: 'Customizable workflow automation for approvals and business processes',
    icon: Settings,
  },
  {
    title: 'SequelChat',
    description: '24/7 multilingual NLP bots for customer support and internal services',
    icon: Bot,
  },
  {
    title: 'SequelExpense',
    description: 'Automated expense management with policy enforcement and analytics',
    icon: Receipt,
  },
  {
    title: 'SequelComply',
    description: 'Continuous compliance monitoring and audit readiness automation',
    icon: ShieldCheck,
  },
  {
    title: 'SequelCard',
    description: 'AI-powered visiting card scanner with CRM integration',
    icon: IdCard,
  },
  {
    title: 'SequelMeter',
    description: 'Automated utility meter reading with GPS tagging and real-time data',
    icon: Gauge,
  },
  {
    title: 'SequelCustomer',
    description: 'Mobile-first customer onboarding with photo-based eKYC',
    icon: UserPlus,
  },
  {
    title: 'SequelVendorOnboard',
    description: 'Zero-form vendor onboarding with automated PAN/GST verification',
    icon: Handshake,
  },
  {
    title: 'SequelDigitize',
    description: 'Document digitization with AI-powered OCR and intelligent indexing',
    icon: Box,
  },
];

export const COMPANY_INFO = {
  name: "SequelString AI",
  tagline: "Weaving Data into Digital Success",
  address: "123 Innovation Drive, Tech Valley, CA 94000",
  email: "contact@sequelstring.ai",
};

export const NEWS_ARTICLES = [
  {
    id: 'mahindra-home-finance',
    title: "Rural Housing Finance Leader: Digital Transformation",
    description: "End-to-end automation of loan disbursement and customer KYC processing, reducing turnaround time significantly.",
    category: "Finance",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1200&auto=format&fit=crop", 
    heroImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop",
    fullContent: `
      ### Problem Statement
      A major rural housing finance institution handles a massive volume of loan applications from rural India. The manual processing of these applications, including KYC verification, credit checks, and disbursement approvals, was time-consuming and prone to human error. They needed a solution to speed up the loan lifecycle while ensuring strict compliance with regulatory norms.

      ### The Solution
      SequelString implemented a comprehensive Hyperautomation suite:
      1. **Intelligent KYC Extraction:** We deployed our proprietary IDP engine to automatically extract data from government ID cards and handwritten application forms with high accuracy, handling vernacular scripts.
      2. **Automated Credit Decisioning:** A rule-based engine integrated with their core banking system to perform instant eligibility checks based on the extracted data.
      3. **Disbursement Bot:** Robotic Process Automation (RPA) bots were deployed to handle the final disbursement entries in the enterprise SAP system, ensuring 100% accuracy in fund transfers.

      ### Business Impact
      - **80% Reduction in TAT:** Loan processing time dropped from days to minutes.
      - **Zero Errors:** Automated data entry eliminated manual transcription errors.
      - **Scalability:** The system now handles thousands of applications daily without additional headcount.
    `
  },
  {
    id: 'ondc-network',
    title: "Open Commerce Network: Seller App Integration",
    description: "Enabling retailers to join a national open network for digital commerce with seamless catalog digitization and inventory sync.",
    category: "E-Commerce",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=1200&auto=format&fit=crop",
    heroImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop",
    fullContent: `
      ### Problem Statement
      National digital commerce initiatives aim to democratize e-commerce. However, onboarding millions of small retailers onto an open network requires complex technical integration with open-source protocols. Retailers needed a simple way to digitize their catalogs and manage inventory in real-time.

      ### The Solution
      SequelString developed a robust **Seller App Connector**:
      1. **Catalog Digitization:** An AI-powered tool that allows sellers to simply take photos of their products. The system identifies the product, auto-fills descriptions, and maps it to the correct taxonomy.
      2. **Middleware:** We built the bridge that translates the retailer's inventory data into standardized messages required by the national network.
      3. **Real-Time Inventory Sync:** A lightweight agent that syncs the retailer's local POS or inventory sheet with the network to prevent stockouts.

      ### Business Impact
      - **Rapid Onboarding:** Reduced the technical barrier for sellers to join the network.
      - **Network Compliance:** 100% adherence to national API specifications.
      - **Market Access:** Enabled local retailers to be discoverable by buyers across national consumer apps.
    `
  },
  {
    id: 'hero-motocorp',
    title: "Global Automotive Giant: Vendor Onboarding",
    description: "Streamlining the supply chain by automating vendor verification, SAP integration, and compliance checks.",
    category: "Automotive",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1200&auto=format&fit=crop",
    heroImage: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2000&auto=format&fit=crop",
    fullContent: `
      ### Problem Statement
      The world's largest manufacturer of two-wheelers deals with a vast network of suppliers. The vendor onboarding process involved collecting, verifying, and entering data from thousands of documents manually into their ERP system. This was slow and delayed the supply chain.

      ### The Solution
      SequelString deployed **SequelVendorOnboard**, a zero-touch onboarding platform:
      1. **Self-Service Portal:** Vendors upload their documents directly to a secure portal.
      2. **AI Verification:** The system uses OCR and API integrations to validate the authenticity of the documents in real-time.
      3. **ERP Integration:** Once verified, an RPA bot automatically creates the vendor master record in the corporate SAP system, triggering the generation of vendor codes.

      ### Business Impact
      - **90% Faster Onboarding:** Vendor code generation time reduced from 15 days to 24 hours.
      - **Compliance:** Automated checks ensure no blacklisted or non-compliant vendors are onboarded.
      - **Process Visibility:** Real-time dashboards provide procurement teams with the status of every application.
    `
  },
  {
    id: 'delhi-metro',
    title: "Metropolitan Transit Authority: Mobile Ticketing",
    description: "Revolutionizing urban transit with QR-based mobile ticketing, reducing queues and enabling contactless travel.",
    category: "Transit",
    readTime: "3 min read",
    image: "https://images.unsplash.com/photo-1496302662116-35cc4f36df92?q=80&w=1200&auto=format&fit=crop",
    heroImage: "https://images.unsplash.com/photo-1538563188159-070c8db9730d?q=80&w=2000&auto=format&fit=crop",
    fullContent: `
      ### Problem Statement
      A leading metropolitan rail corporation faced massive congestion at ticket counters and vending machines during peak hours. They needed a solution to reduce queues, lower operational costs of physical tokens, and provide a contactless travel experience.

      ### The Solution
      SequelString partnered to deliver the **OneTicket Mobile QR System**:
      1. **Mobile App Integration:** We built the backend engine that generates secure, encrypted QR codes for travel.
      2. **AFC Gate Integration:** Our solution integrated with the Automatic Fare Collection (AFC) gates to validate these mobile QR codes in under 300 milliseconds.
      3. **Dynamic Fare Calculation:** A complex fare engine that handles interchanges, peak-hour pricing, and penalty calculations seamlessly.

      ### Business Impact
      - **Queue Elimination:** Significant reduction in ticket counter queues.
      - **Cost Savings:** Reduced the procurement and management cost of physical tokens.
      - **Commuter Experience:** Enabled a truly contactless, "on-the-go" ticketing experience for millions of daily commuters.
    `
  },
  {
    id: 'times-group',
    title: "National Media House: Digital Archival & Indexing",
    description: "Preserving history by digitizing and indexing over 100 years of media archives using advanced OCR and NLP.",
    category: "Media",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=1200&auto=format&fit=crop",
    heroImage: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?q=80&w=2000&auto=format&fit=crop",
    fullContent: `
      ### Problem Statement
      A historic national media conglomerate possesses over a century of news archives in physical newspapers and microfilms. These historical records were deteriorating and difficult to search. They needed a way to preserve this heritage and make it digitally accessible and searchable.

      ### The Solution
      SequelString implemented a massive **Digital Archival & Indexing Factory**:
      1. **High-Fidelity Scanning:** Physical archives were scanned at high resolution.
      2. **Advanced OCR & Layout Analysis:** Our AI models were trained to recognize vintage fonts and complex newspaper layouts to extract text accurately.
      3. **NLP Tagging:** The extracted text was analyzed using NLP to auto-tag entities (people, places, events), making the archive semantically searchable.

      ### Business Impact
      - **Heritage Preservation:** Secured 100+ years of history from physical decay.
      - **Monetization:** Created a new revenue stream by allowing research and public access to the digital archives.
      - **Instant Retrieval:** Journalists can now find historical context for current stories in seconds.
    `
  },
  {
    id: 'luminous-power',
    title: "Energy & Power Solutions Leader: Supply Chain Visibility",
    description: "Automating inventory tracking and demand forecasting to optimize the supply chain for power solutions.",
    category: "Manufacturing",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=1200&auto=format&fit=crop",
    heroImage: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2000&auto=format&fit=crop",
    fullContent: `
      ### Problem Statement
      A leader in power backup solutions struggled with visibility across its vast distribution network. Manual reporting from warehouses and distributors led to delayed data, resulting in either stockouts or overstocking of batteries and inverters.

      ### The Solution
      SequelString deployed an **Intelligent Supply Chain Control Tower**:
      1. **Automated Data Aggregation:** Bots were deployed to pull stock reports from distributor systems and emails automatically every morning.
      2. **Demand Forecasting:** Machine Learning models analyzed historical sales data and seasonality to predict demand at a SKU level.
      3. **Stock Rebalancing:** The system automatically recommended stock transfer orders to move inventory from low-demand to high-demand regions.

      ### Business Impact
      - **Inventory Optimization:** Reduced working capital locked in excess inventory.
      - **Availability:** Improved stock availability in key markets during peak seasons.
      - **Visibility:** Real-time dashboard for leadership to monitor supply chain health.
    `
  },
  {
    id: 'cosmo-films',
    title: "Specialty Films Manufacturer: Vision-Based Quality Control",
    description: "Implementing Computer Vision to detect manufacturing defects in real-time for specialty films.",
    category: "Manufacturing",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1200&auto=format&fit=crop",
    heroImage: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?q=80&w=2000&auto=format&fit=crop",
    fullContent: `
      ### Problem Statement
      A global specialty packaging manufacturer produces high-grade polypropylene films. Detecting minute defects on high-speed production lines is impossible for the human eye. Defective rolls led to customer returns and brand risk.

      ### The Solution
      SequelString implemented a **Computer Vision Quality Inspection System**:
      1. **High-Speed Cameras:** Installed line-scan cameras capable of capturing the moving web of film at high resolution.
      2. **Defect Detection AI:** A deep learning model trained on thousands of images of defect types to identify anomalies in real-time.
      3. **Auto-Marking:** The system automatically logs the exact meter count of the defect and triggers a marker to flag the section for removal during processing.

      ### Business Impact
      - **Zero Defect Delivery:** Ensured that only prime quality material reaches customers.
      - **Waste Reduction:** Allowed for precise removal of defective portions rather than scrapping entire rolls.
      - **Operational Efficiency:** Removed the bottleneck of manual visual inspection.
    `
  }
];

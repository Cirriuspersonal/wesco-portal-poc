// =============================================================================
// WESCO Customer Portal POC — Mock Data
// Realistic National project data based on WESCO SFDC object model
// =============================================================================

const WESCO_DATA = {

  // ─── Customer Info ─────────────────────────────────────────────────────
  customer: {
    name: "National Retail Corp",
    accountId: "001Rm00000AbCdEfG",
    accountType: "Customer - Global Parent",
    contactName: "Sarah Mitchell",
    contactTitle: "VP Facilities & Construction",
    contactEmail: "s.mitchell@nationalretail.com",
    region: "National",
    logo: null
  },

  // ─── KPI Summary ──────────────────────────────────────────────────────
  kpis: {
    activeProjects: 8,
    openWorkOrders: 23,
    pendingInvoices: 5,
    upcomingMilestones: 12,
    totalBudget: 14850000,
    totalSpend: 9127500,
    avgCompletion: 62
  },

  // ─── Opportunities (National Standing Base) ────────────────────────────
  opportunities: [
    {
      id: "006Rm00000NRC001",
      name: "National Retail Corp — 2026 LED Retrofit Program",
      type: "National",
      status: "Active",
      amount: 8500000,
      startDate: "2026-01-15",
      endDate: "2026-12-31",
      pm: "Marcus Chen",
      pmEmail: "m.chen@wesco.com",
      operationCount: 6
    }
  ],

  // ─── Operations (ON) — tied to the National Opportunity ────────────────
  operations: [
    {
      id: "ON-2026-001",
      opportunityId: "006Rm00000NRC001",
      name: "NRC Northeast — LED Retrofit Phase 1",
      operationNumber: "ON-40821",
      type: "Turnkey",
      status: "In Progress",
      region: "Northeast",
      state: "NY",
      endCustomer: "National Retail Corp — Northeast Division",
      installer: "BrightPath Electrical",
      pm: "Marcus Chen",
      startDate: "2026-01-20",
      endDate: "2026-06-30",
      percentComplete: 72,
      totalExpectedQty: 1200,
      totalInstalledQty: 864,
      budget: 1850000,
      incurred: 1332000,
      encumbered: 185000,
      siteAddress: "450 Commerce Dr, Albany, NY 12205",
      siteCount: 15,
      completedSites: 11
    },
    {
      id: "ON-2026-002",
      opportunityId: "006Rm00000NRC001",
      name: "NRC Southeast — LED Retrofit Phase 1",
      operationNumber: "ON-40822",
      type: "Turnkey",
      status: "In Progress",
      region: "Southeast",
      state: "GA",
      endCustomer: "National Retail Corp — Southeast Division",
      installer: "Southern Electric Services",
      pm: "Marcus Chen",
      startDate: "2026-02-01",
      endDate: "2026-07-15",
      percentComplete: 58,
      totalExpectedQty: 980,
      totalInstalledQty: 568,
      budget: 1425000,
      incurred: 826500,
      encumbered: 213750,
      siteAddress: "2200 Peachtree Rd, Atlanta, GA 30309",
      siteCount: 12,
      completedSites: 7
    },
    {
      id: "ON-2026-003",
      opportunityId: "006Rm00000NRC001",
      name: "NRC Midwest — LED Retrofit Phase 1",
      operationNumber: "ON-40823",
      type: "Turnkey",
      status: "In Progress",
      region: "Midwest",
      state: "IL",
      endCustomer: "National Retail Corp — Midwest Division",
      installer: "Great Lakes Electric",
      pm: "Lisa Patel",
      startDate: "2026-02-15",
      endDate: "2026-08-30",
      percentComplete: 45,
      totalExpectedQty: 1450,
      totalInstalledQty: 652,
      budget: 2100000,
      incurred: 945000,
      encumbered: 420000,
      siteAddress: "500 N Michigan Ave, Chicago, IL 60611",
      siteCount: 18,
      completedSites: 8
    },
    {
      id: "ON-2026-004",
      opportunityId: "006Rm00000NRC001",
      name: "NRC West Coast — LED Retrofit Phase 1",
      operationNumber: "ON-40824",
      type: "Turnkey",
      status: "Planning",
      region: "West",
      state: "CA",
      endCustomer: "National Retail Corp — West Coast Division",
      installer: "Pacific Lighting Solutions",
      pm: "Lisa Patel",
      startDate: "2026-04-01",
      endDate: "2026-10-15",
      percentComplete: 12,
      totalExpectedQty: 1100,
      totalInstalledQty: 0,
      budget: 1650000,
      incurred: 198000,
      encumbered: 0,
      siteAddress: "1200 3rd St, Los Angeles, CA 90015",
      siteCount: 14,
      completedSites: 0
    },
    {
      id: "ON-2026-005",
      opportunityId: "006Rm00000NRC001",
      name: "NRC Southwest — Controls Upgrade",
      operationNumber: "ON-40825",
      type: "Multi-location",
      status: "In Progress",
      region: "Southwest",
      state: "TX",
      endCustomer: "National Retail Corp — Southwest Division",
      installer: "Lone Star Controls",
      pm: "James Rodriguez",
      startDate: "2026-03-01",
      endDate: "2026-09-30",
      percentComplete: 35,
      totalExpectedQty: 640,
      totalInstalledQty: 224,
      budget: 975000,
      incurred: 341250,
      encumbered: 146250,
      siteAddress: "800 Main St, Dallas, TX 75201",
      siteCount: 8,
      completedSites: 3
    },
    {
      id: "ON-2026-006",
      opportunityId: "006Rm00000NRC001",
      name: "NRC Pacific NW — Energy Audit & Design",
      operationNumber: "ON-40826",
      type: "Turnkey",
      status: "Complete",
      region: "Northwest",
      state: "WA",
      endCustomer: "National Retail Corp — Pacific NW Division",
      installer: "Cascade Energy Partners",
      pm: "Marcus Chen",
      startDate: "2025-10-01",
      endDate: "2026-02-28",
      percentComplete: 100,
      totalExpectedQty: 320,
      totalInstalledQty: 320,
      budget: 485000,
      incurred: 472000,
      encumbered: 0,
      siteAddress: "700 Pike St, Seattle, WA 98101",
      siteCount: 4,
      completedSites: 4
    },
    {
      id: "ON-2026-007",
      opportunityId: "006Rm00000NRC001",
      name: "NRC Mountain — Signage & Exterior Lighting",
      operationNumber: "ON-40827",
      type: "Multi-location",
      status: "Planning",
      region: "Mountain",
      state: "CO",
      endCustomer: "National Retail Corp — Mountain Division",
      installer: "Rocky Mountain Electric",
      pm: "James Rodriguez",
      startDate: "2026-05-01",
      endDate: "2026-11-30",
      percentComplete: 5,
      totalExpectedQty: 280,
      totalInstalledQty: 0,
      budget: 420000,
      incurred: 21000,
      encumbered: 0,
      siteAddress: "1600 California St, Denver, CO 80202",
      siteCount: 7,
      completedSites: 0
    },
    {
      id: "ON-2026-008",
      opportunityId: "006Rm00000NRC001",
      name: "NRC Mid-Atlantic — Emergency Lighting Compliance",
      operationNumber: "ON-40828",
      type: "Turnkey",
      status: "In Progress",
      region: "Mid-Atlantic",
      state: "PA",
      endCustomer: "National Retail Corp — Mid-Atlantic Division",
      installer: "Keystone Electrical",
      pm: "Marcus Chen",
      startDate: "2026-01-10",
      endDate: "2026-05-15",
      percentComplete: 88,
      totalExpectedQty: 560,
      totalInstalledQty: 493,
      budget: 780000,
      incurred: 686400,
      encumbered: 39000,
      siteAddress: "300 Market St, Philadelphia, PA 19106",
      siteCount: 7,
      completedSites: 6
    }
  ],

  // ─── PMO Line Items (for Project Detail) ──────────────────────────────
  pmoItems: {
    "ON-2026-001": [
      { area: "Floor Sales", space: "Main Floor", fixture: "LED Troffer 2x4", expected: 180, installed: 180, status: "Complete", installDate: "2026-02-15" },
      { area: "Floor Sales", space: "Entrance", fixture: "LED Downlight 6\"", expected: 45, installed: 45, status: "Complete", installDate: "2026-02-20" },
      { area: "Warehouse", space: "Bay 1-4", fixture: "LED High Bay 200W", expected: 96, installed: 96, status: "Complete", installDate: "2026-03-05" },
      { area: "Warehouse", space: "Bay 5-8", fixture: "LED High Bay 200W", expected: 96, installed: 80, status: "In Progress", installDate: null },
      { area: "Office", space: "Admin Wing", fixture: "LED Panel 2x2", expected: 64, installed: 64, status: "Complete", installDate: "2026-03-15" },
      { area: "Exterior", space: "Parking Lot", fixture: "LED Area Light 300W", expected: 32, installed: 24, status: "In Progress", installDate: null },
      { area: "Exterior", space: "Building Perimeter", fixture: "LED Wall Pack 80W", expected: 48, installed: 48, status: "Complete", installDate: "2026-03-20" },
      { area: "Floor Sales", space: "Fitting Rooms", fixture: "LED Recessed 4\"", expected: 28, installed: 28, status: "Complete", installDate: "2026-02-28" }
    ]
  },

  // ─── Milestones ────────────────────────────────────────────────────────
  milestones: [
    { id: "MS-001", operationId: "ON-2026-001", name: "Material Procurement Complete", date: "2026-02-01", status: "Complete" },
    { id: "MS-002", operationId: "ON-2026-001", name: "Phase 1 Install — Interior", date: "2026-03-15", status: "Complete" },
    { id: "MS-003", operationId: "ON-2026-001", name: "Phase 2 Install — Exterior", date: "2026-04-30", status: "In Progress" },
    { id: "MS-004", operationId: "ON-2026-001", name: "Final Inspection & Commissioning", date: "2026-05-30", status: "Upcoming" },
    { id: "MS-005", operationId: "ON-2026-001", name: "Project Closeout & Warranty", date: "2026-06-30", status: "Upcoming" },
    { id: "MS-006", operationId: "ON-2026-002", name: "Site Assessments Complete", date: "2026-02-28", status: "Complete" },
    { id: "MS-007", operationId: "ON-2026-002", name: "Material Delivery — All Sites", date: "2026-03-20", status: "Complete" },
    { id: "MS-008", operationId: "ON-2026-002", name: "Phase 1 Install (Sites 1-6)", date: "2026-04-15", status: "In Progress" },
    { id: "MS-009", operationId: "ON-2026-002", name: "Phase 2 Install (Sites 7-12)", date: "2026-06-01", status: "Upcoming" },
    { id: "MS-010", operationId: "ON-2026-003", name: "Engineering & Design Approval", date: "2026-03-01", status: "Complete" },
    { id: "MS-011", operationId: "ON-2026-003", name: "Material Procurement", date: "2026-03-30", status: "In Progress" },
    { id: "MS-012", operationId: "ON-2026-003", name: "Phase 1 Install (Sites 1-9)", date: "2026-05-15", status: "Upcoming" },
    { id: "MS-013", operationId: "ON-2026-003", name: "Phase 2 Install (Sites 10-18)", date: "2026-07-30", status: "Upcoming" },
    { id: "MS-014", operationId: "ON-2026-004", name: "Site Surveys & Design", date: "2026-04-30", status: "Upcoming" },
    { id: "MS-015", operationId: "ON-2026-004", name: "Material Procurement", date: "2026-05-30", status: "Upcoming" },
    { id: "MS-016", operationId: "ON-2026-005", name: "Controls Design Approval", date: "2026-03-15", status: "Complete" },
    { id: "MS-017", operationId: "ON-2026-005", name: "Phase 1 Install (Sites 1-4)", date: "2026-05-15", status: "In Progress" },
    { id: "MS-018", operationId: "ON-2026-005", name: "Phase 2 Install (Sites 5-8)", date: "2026-08-01", status: "Upcoming" },
    { id: "MS-019", operationId: "ON-2026-008", name: "Compliance Assessment Complete", date: "2026-01-31", status: "Complete" },
    { id: "MS-020", operationId: "ON-2026-008", name: "Emergency Lighting Install", date: "2026-03-30", status: "Complete" },
    { id: "MS-021", operationId: "ON-2026-008", name: "Final Testing & Certification", date: "2026-04-30", status: "In Progress" },
    { id: "MS-022", operationId: "ON-2026-008", name: "Project Closeout", date: "2026-05-15", status: "Upcoming" }
  ],

  // ─── Work Orders ───────────────────────────────────────────────────────
  workOrders: [
    { id: "WO-10421", operationId: "ON-2026-001", title: "Install LED Troffers — Main Floor, Sites 12-15", status: "In Progress", priority: "High", assignee: "BrightPath Electrical", created: "2026-03-01", due: "2026-03-20" },
    { id: "WO-10422", operationId: "ON-2026-001", title: "Parking Lot Area Lights — Remaining 8 fixtures", status: "Open", priority: "Medium", assignee: "BrightPath Electrical", created: "2026-03-02", due: "2026-04-05" },
    { id: "WO-10423", operationId: "ON-2026-002", title: "Interior Retrofit — Atlanta Store #4", status: "In Progress", priority: "High", assignee: "Southern Electric Services", created: "2026-02-28", due: "2026-03-15" },
    { id: "WO-10424", operationId: "ON-2026-002", title: "Interior Retrofit — Savannah Store #7", status: "Open", priority: "Medium", assignee: "Southern Electric Services", created: "2026-03-01", due: "2026-03-25" },
    { id: "WO-10425", operationId: "ON-2026-003", title: "High Bay Install — Chicago Distribution Center", status: "In Progress", priority: "High", assignee: "Great Lakes Electric", created: "2026-03-03", due: "2026-03-30" },
    { id: "WO-10426", operationId: "ON-2026-003", title: "Material Delivery Coordination — Sites 5-9", status: "Open", priority: "High", assignee: "WESCO Supply Chain", created: "2026-03-04", due: "2026-03-18" },
    { id: "WO-10427", operationId: "ON-2026-005", title: "Controls Panel Install — Dallas Store #2", status: "In Progress", priority: "Medium", assignee: "Lone Star Controls", created: "2026-03-02", due: "2026-03-20" },
    { id: "WO-10428", operationId: "ON-2026-005", title: "Sensor Calibration — Houston Store #1", status: "Complete", priority: "Low", assignee: "Lone Star Controls", created: "2026-02-15", due: "2026-03-01" },
    { id: "WO-10429", operationId: "ON-2026-008", title: "Emergency Exit Signs — Philly Store #5", status: "In Progress", priority: "High", assignee: "Keystone Electrical", created: "2026-03-01", due: "2026-03-12" },
    { id: "WO-10430", operationId: "ON-2026-008", title: "Final Inspection Prep — All PA Sites", status: "Open", priority: "Medium", assignee: "Keystone Electrical", created: "2026-03-05", due: "2026-04-15" },
    { id: "WO-10431", operationId: "ON-2026-001", title: "Warehouse Bay 5-8 High Bay Completion", status: "In Progress", priority: "High", assignee: "BrightPath Electrical", created: "2026-03-04", due: "2026-03-25" },
    { id: "WO-10432", operationId: "ON-2026-002", title: "Material Staging — Jacksonville Store #9", status: "Open", priority: "Low", assignee: "Southern Electric Services", created: "2026-03-05", due: "2026-04-01" }
  ],

  // ─── Project Ledger (Financials) ───────────────────────────────────────
  projectLedger: [
    { operationId: "ON-2026-001", category: "Materials", budgeted: 740000, incurred: 695000, encumbered: 45000, variance: 0 },
    { operationId: "ON-2026-001", category: "Labor", budgeted: 850000, incurred: 512000, encumbered: 140000, variance: 198000 },
    { operationId: "ON-2026-001", category: "Equipment", budgeted: 120000, incurred: 95000, encumbered: 0, variance: 25000 },
    { operationId: "ON-2026-001", category: "Overhead", budgeted: 140000, incurred: 30000, encumbered: 0, variance: 110000 },
    { operationId: "ON-2026-002", category: "Materials", budgeted: 570000, incurred: 412000, encumbered: 85000, variance: 73000 },
    { operationId: "ON-2026-002", category: "Labor", budgeted: 625000, incurred: 320000, encumbered: 128750, variance: 176250 },
    { operationId: "ON-2026-002", category: "Equipment", budgeted: 95000, incurred: 62500, encumbered: 0, variance: 32500 },
    { operationId: "ON-2026-002", category: "Overhead", budgeted: 135000, incurred: 32000, encumbered: 0, variance: 103000 }
  ],

  // ─── Invoices ──────────────────────────────────────────────────────────
  invoices: [
    { id: "INV-2026-0041", operationId: "ON-2026-001", amount: 185000, date: "2026-02-15", due: "2026-03-15", status: "Paid", description: "Phase 1 Interior — Progress Billing #3" },
    { id: "INV-2026-0042", operationId: "ON-2026-001", amount: 142000, date: "2026-03-01", due: "2026-03-31", status: "Pending", description: "Phase 1 Interior — Progress Billing #4" },
    { id: "INV-2026-0043", operationId: "ON-2026-002", amount: 95000, date: "2026-02-28", due: "2026-03-30", status: "Pending", description: "Southeast Phase 1 — Progress Billing #2" },
    { id: "INV-2026-0044", operationId: "ON-2026-003", amount: 210000, date: "2026-03-05", due: "2026-04-04", status: "Pending", description: "Midwest — Material Advance" },
    { id: "INV-2026-0045", operationId: "ON-2026-005", amount: 68000, date: "2026-03-01", due: "2026-03-31", status: "Pending", description: "Controls — Phase 1 Install Progress" },
    { id: "INV-2026-0046", operationId: "ON-2026-008", amount: 125000, date: "2026-02-20", due: "2026-03-20", status: "Overdue", description: "Emergency Lighting — Progress Billing #3" },
    { id: "INV-2026-0047", operationId: "ON-2026-006", amount: 472000, date: "2026-02-28", due: "2026-03-30", status: "Paid", description: "Pacific NW Audit — Final Invoice" }
  ],

  // ─── Communications / Messages ─────────────────────────────────────────
  messages: [
    {
      id: "MSG-001",
      operationId: "ON-2026-001",
      from: "Marcus Chen",
      fromRole: "Project Manager",
      to: "Sarah Mitchell",
      date: "2026-03-06T09:15:00",
      subject: "Northeast Phase 2 Exterior — Schedule Update",
      body: "Hi Sarah, wanted to give you a quick update on the exterior lighting for the Northeast sites. We've completed 24 of 32 parking lot fixtures and all 48 wall packs. The remaining 8 area lights are scheduled for install March 15-20. Weather has been cooperating and we're tracking ahead of the April 30 milestone. Let me know if you have any questions.",
      read: true
    },
    {
      id: "MSG-002",
      operationId: "ON-2026-003",
      from: "Lisa Patel",
      fromRole: "Project Manager",
      to: "Sarah Mitchell",
      date: "2026-03-05T14:30:00",
      subject: "Midwest Material Procurement — Lead Time Alert",
      body: "Sarah, heads up on the Midwest project. We're seeing 6-8 week lead times on the 200W High Bay fixtures for the Chicago distribution center. I've placed the order but wanted you to be aware this may push the Phase 1 install start by approximately 2 weeks. I'm working with our supply chain team to see if we can expedite. Will keep you posted.",
      read: true
    },
    {
      id: "MSG-003",
      operationId: null,
      from: "Sarah Mitchell",
      fromRole: "Customer",
      to: "Marcus Chen",
      date: "2026-03-04T11:00:00",
      subject: "Q2 Executive Review Meeting",
      body: "Marcus, I'd like to schedule our Q2 executive review for the National program. Can we look at the week of April 7? I'll need a comprehensive status across all regions plus an updated budget forecast. Please coordinate with Lisa and James to pull the data together. Thanks.",
      read: true
    },
    {
      id: "MSG-004",
      operationId: "ON-2026-008",
      from: "Marcus Chen",
      fromRole: "Project Manager",
      to: "Sarah Mitchell",
      date: "2026-03-06T11:45:00",
      subject: "Mid-Atlantic Emergency Lighting — Almost Done!",
      body: "Great news — the Mid-Atlantic emergency lighting compliance project is at 88% complete. Site #5 in Philadelphia is the last major install and our team is on-site now finishing the emergency exit signs. Final testing and certification will begin next week. We should have full sign-off by end of April, ahead of the May 15 deadline.",
      read: false
    },
    {
      id: "MSG-005",
      operationId: "ON-2026-005",
      from: "James Rodriguez",
      fromRole: "Project Manager",
      to: "Sarah Mitchell",
      date: "2026-03-03T16:20:00",
      subject: "Southwest Controls — Site #1 Calibration Complete",
      body: "Sarah, pleased to report that the Houston Store #1 sensor calibration is now complete and the controls system is performing to spec. Energy savings are tracking at 34% reduction vs. baseline which exceeds our 30% target. Dallas Store #2 panel install is in progress and on schedule. Photos attached from the Houston walkthrough.",
      read: true
    }
  ],

  // ─── Recent Activity Feed ──────────────────────────────────────────────
  recentActivity: [
    { date: "2026-03-06T11:45:00", type: "message", icon: "envelope", text: "New message from Marcus Chen: Mid-Atlantic Emergency Lighting update", link: "#" },
    { date: "2026-03-06T09:15:00", type: "message", icon: "envelope", text: "New message from Marcus Chen: Northeast Phase 2 schedule update", link: "#" },
    { date: "2026-03-05T16:00:00", type: "milestone", icon: "flag", text: "Milestone completed: Controls Design Approval (Southwest)", link: "#" },
    { date: "2026-03-05T14:30:00", type: "alert", icon: "exclamation-triangle", text: "Lead time alert: Midwest High Bay fixtures — 6-8 week delay", link: "#" },
    { date: "2026-03-05T10:00:00", type: "workorder", icon: "clipboard-list", text: "Work Order WO-10426 created: Material Delivery — Midwest Sites 5-9", link: "#" },
    { date: "2026-03-04T14:00:00", type: "invoice", icon: "file-invoice-dollar", text: "Invoice INV-2026-0044 issued: $210,000 — Midwest Material Advance", link: "#" },
    { date: "2026-03-03T16:20:00", type: "update", icon: "check-circle", text: "Houston Store #1 sensor calibration complete — 34% energy savings", link: "#" },
    { date: "2026-03-02T09:00:00", type: "workorder", icon: "clipboard-list", text: "Work Order WO-10428 completed: Sensor Calibration — Houston", link: "#" },
    { date: "2026-03-01T12:00:00", type: "milestone", icon: "flag", text: "Milestone completed: Material Delivery — Southeast All Sites", link: "#" },
    { date: "2026-02-28T15:00:00", type: "update", icon: "check-circle", text: "Pacific NW Energy Audit project marked Complete", link: "#" }
  ],

  // ─── Documents ─────────────────────────────────────────────────────────
  documents: [
    { id: "DOC-001", operationId: "ON-2026-001", name: "NRC Northeast — Design Specifications v2.1", type: "PDF", size: "4.2 MB", uploaded: "2026-01-25", category: "Design" },
    { id: "DOC-002", operationId: "ON-2026-001", name: "Material Submittal — LED Troffers", type: "PDF", size: "2.8 MB", uploaded: "2026-01-30", category: "Submittal" },
    { id: "DOC-003", operationId: "ON-2026-001", name: "Site Assessment Report — Albany", type: "PDF", size: "8.1 MB", uploaded: "2026-01-20", category: "Assessment" },
    { id: "DOC-004", operationId: "ON-2026-002", name: "NRC Southeast — Scope of Work", type: "PDF", size: "3.5 MB", uploaded: "2026-02-01", category: "Scope" },
    { id: "DOC-005", operationId: "ON-2026-003", name: "Midwest Distribution Center — Floor Plans", type: "DWG", size: "12.4 MB", uploaded: "2026-02-20", category: "Design" },
    { id: "DOC-006", operationId: "ON-2026-005", name: "Controls System Architecture Diagram", type: "PDF", size: "1.9 MB", uploaded: "2026-03-01", category: "Design" },
    { id: "DOC-007", operationId: "ON-2026-008", name: "Emergency Lighting Code Compliance Report", type: "PDF", size: "5.6 MB", uploaded: "2026-01-31", category: "Compliance" },
    { id: "DOC-008", operationId: null, name: "2026 National Program — Master Schedule", type: "XLSX", size: "890 KB", uploaded: "2026-01-15", category: "Schedule" },
    { id: "DOC-009", operationId: null, name: "National Retail Corp — Energy Savings Summary", type: "PDF", size: "2.1 MB", uploaded: "2026-02-28", category: "Report" }
  ],

  // ─── Notifications ─────────────────────────────────────────────────────
  notifications: [
    { id: 1, type: "warning", text: "Invoice INV-2026-0046 is overdue ($125,000)", time: "2 hours ago", read: false },
    { id: 2, type: "info", text: "New message from Marcus Chen", time: "3 hours ago", read: false },
    { id: 3, type: "success", text: "WO-10428 marked complete", time: "1 day ago", read: true },
    { id: 4, type: "warning", text: "Lead time alert: Midwest fixtures", time: "1 day ago", read: false },
    { id: 5, type: "info", text: "Milestone completed: SE Material Delivery", time: "5 days ago", read: true }
  ]
};

// ─── Utility Functions ─────────────────────────────────────────────────────
function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(amount);
}

function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function formatDateTime(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
}

function getStatusColor(status) {
  const colors = {
    'In Progress': 'bg-blue-100 text-blue-800',
    'Planning': 'bg-amber-100 text-amber-800',
    'Complete': 'bg-green-100 text-green-800',
    'Open': 'bg-gray-100 text-gray-700',
    'Paid': 'bg-green-100 text-green-800',
    'Pending': 'bg-amber-100 text-amber-800',
    'Overdue': 'bg-red-100 text-red-800',
    'Upcoming': 'bg-purple-100 text-purple-800',
    'High': 'bg-red-100 text-red-800',
    'Medium': 'bg-amber-100 text-amber-800',
    'Low': 'bg-gray-100 text-gray-600'
  };
  return colors[status] || 'bg-gray-100 text-gray-600';
}

function getStatusDot(status) {
  const dots = {
    'In Progress': 'bg-blue-500',
    'Planning': 'bg-amber-500',
    'Complete': 'bg-green-500',
    'Open': 'bg-gray-400',
    'Upcoming': 'bg-purple-500'
  };
  return dots[status] || 'bg-gray-400';
}

function getOperationById(id) {
  return WESCO_DATA.operations.find(op => op.id === id);
}

function getMilestonesByOperation(operationId) {
  return WESCO_DATA.milestones.filter(m => m.operationId === operationId);
}

function getWorkOrdersByOperation(operationId) {
  return WESCO_DATA.workOrders.filter(wo => wo.operationId === operationId);
}

function getDocumentsByOperation(operationId) {
  return WESCO_DATA.documents.filter(d => d.operationId === operationId || d.operationId === null);
}

function getMessagesByOperation(operationId) {
  return WESCO_DATA.messages.filter(m => m.operationId === operationId || m.operationId === null);
}

function getProjectLedgerByOperation(operationId) {
  return WESCO_DATA.projectLedger.filter(pl => pl.operationId === operationId);
}

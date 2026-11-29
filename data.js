/* ==========================================================================
   OUR VILLAGE PANCHAYAT - SEED DATA FOR PARCHURU MANDAL, AP
   ========================================================================== */

const INITIAL_PANCHAYAT_DATA = {
  mandal: "Parchuru",
  district: "Bapatla (Prakasam)",
  state: "Andhra Pradesh",
  pincode: "523169",
  villages: [
    "Parchuru (Headquarters)",
    "Cherukur",
    "Adusumalli",
    "Nagandla",
    "Upputuru",
    "Bodavada",
    "Veerannapalem",
    "Ramanayapalem"
  ],
  defaultVillage: "Parchuru (Headquarters)",
  wardsCount: 14,

  // Announcements & Hero Notices
  announcements: [
    "Notice: Next Grama Sabha scheduled on 28th September 2026 at 10:30 AM at Panchayat Community Hall. All villagers are cordially requested to attend.",
    "Jal Jeevan Mission: Tap water quality testing and pipeline maintenance work commencing across Wards 3, 4, and 7 from Monday.",
    "Rythu Bharosa & PM-KISAN e-KYC biometric verification camp is open at Rythu Bharosa Kendram (RBK) till 30th September.",
    "House Tax & Water Tax rebate of 5% is available for payments completed before 31st October 2026."
  ],

  // Grama Sabha & MGNREGA Meetings
  meetings: {
    gramaSabha: {
      title: "Quarterly Public Grama Sabha Meeting",
      date: "28/09/2026",
      time: "10:30 AM",
      venue: "Panchayat Community Hall, Main Road, Parchuru",
      chairperson: "Sri M. Venkateswara Rao (Sarpanch)",
      agenda: [
        "Review of Q2 2026-27 Revenue and Expenditure audit report",
        "Approval of new Cement Concrete (CC) road in Ward 6 & 8",
        "Selection of eligible beneficiaries for PMAY-Gramin housing phase 3",
        "Sanitation & monsoon vector control measures discussion",
        "Public grievance hearing directly by Panchayat body"
      ]
    },
    mgnrega: {
      title: "MGNREGA Social Audit & Rozgar Diwas",
      date: "05/10/2026",
      time: "11:00 AM",
      venue: "Rythu Bharosa Kendram (RBK) Meeting Hall, Parchuru",
      chairperson: "Smt. K. Lakshmi Devi (MGNREGA Coordinator)",
      agenda: [
        "Social audit of village pond desilting work in Cherukur Road",
        "Issuance of new job cards to eligible rural households",
        "Approval of field channel bunding works for upcoming rabi season",
        "Wage payment verification and grievance resolution for muster roll workers"
      ]
    }
  },

  // Important Circulars
  notices: [
    {
      id: "not-01",
      title: "Monsoon Dengue & Malaria Prevention Guidelines 2026",
      date: "18/09/2026",
      category: "Health & Sanitation",
      targetDocId: "doc-01"
    },
    {
      id: "not-02",
      title: "Special Drive for Updating Village Voter List (SSR 2027)",
      date: "14/09/2026",
      category: "Elections & Revenue",
      targetDocId: "doc-02"
    },
    {
      id: "not-03",
      title: "Drinking Water Pipeline Disinfection Schedule",
      date: "10/09/2026",
      category: "Water Supply",
      targetDocId: "doc-03"
    }
  ],

  // 2. FUNDS LEDGER
  funds: {
    receivedTotal: 5050000,
    expenditureTotal: 3470000,
    currency: "INR",
    transactions: [
      {
        id: "tx-100",
        type: "received",
        amount: 200000,
        year: 2026,
        month: 9,
        date: "18/09/2026 10:30 AM",
        category: "Road Development Grant",
        department: "Roads and Infrastructure",
        source: "District Panchayat, Bapatla",
        reason: "Received from District Panchayat for rural road repairs and pothole filling"
      },
      {
        id: "tx-101",
        type: "received",
        amount: 1550000,
        year: 2026,
        month: 9,
        date: "15/09/2026 11:30 AM",
        category: "15th Finance Commission Grant",
        department: "Roads and Infrastructure",
        source: "Central Government Grant via AP State Treasury",
        reason: "Tied grant received for rural internal CC road construction and storm water drains"
      },
      {
        id: "tx-102",
        type: "expenditure",
        amount: 420000,
        year: 2026,
        month: 9,
        date: "12/09/2026 04:15 PM",
        category: "Road Construction",
        department: "Roads and Infrastructure",
        source: "Panchayat Treasury Account",
        reason: "Final milestone payment to contractor for CC road paving in Ward 4 & Ward 5"
      },
      {
        id: "tx-102b",
        type: "expenditure",
        amount: 45000,
        year: 2026,
        month: 9,
        date: "08/09/2026 02:00 PM",
        category: "Streetlight Repair",
        department: "Streetlights",
        source: "Local Energy Maintenance Fund",
        reason: "Spent for replacement and maintenance of broken streetlights and LED bulbs in Ward 3"
      },
      {
        id: "tx-103",
        type: "received",
        amount: 820000,
        year: 2026,
        month: 9,
        date: "01/09/2026 10:00 AM",
        category: "Jal Jeevan Mission Allocation",
        department: "Water Supply",
        source: "Rural Water Supply & Sanitation (RWSS) AP",
        reason: "Grant for replacement of 1.8km distribution pipeline and automatic chlorination plant"
      },
      {
        id: "tx-104",
        type: "expenditure",
        amount: 185000,
        year: 2026,
        month: 8,
        date: "28/08/2026 02:45 PM",
        category: "Sanitation & Vector Control",
        department: "Sanitation",
        source: "Local Body Fund",
        reason: "Procurement of organic mosquito larvicide, lime powder, and battery fogging machines"
      },
      {
        id: "tx-105",
        type: "received",
        amount: 640000,
        year: 2026,
        month: 8,
        date: "15/08/2026 01:20 PM",
        category: "Property & Water Tax Collection",
        department: "Revenue/Tax Department",
        source: "Citizen Direct Tax Collection Counters & Digital CFMS",
        reason: "Q1 village house tax and water tap annual user tariff receipts deposited"
      },
      {
        id: "tx-106",
        type: "expenditure",
        amount: 78000,
        year: 2026,
        month: 8,
        date: "10/08/2026 05:00 PM",
        category: "Streetlight Maintenance",
        department: "Streetlights",
        source: "Energy Maintenance Allocation",
        reason: "Replacement of 42 damaged 45W LED fixtures and automatic dusk-to-dawn sensors"
      },
      {
        id: "tx-107",
        type: "received",
        amount: 1200000,
        year: 2026,
        month: 7,
        date: "20/07/2026 10:45 AM",
        category: "State Finance Commission Grant",
        department: "Health and Welfare",
        source: "Panchayati Raj Dept, Government of AP",
        reason: "Un-tied grant for modernization of village primary health sub-centre and anganwadi"
      },
      {
        id: "tx-108",
        type: "expenditure",
        amount: 650000,
        year: 2026,
        month: 7,
        date: "05/07/2026 03:30 PM",
        category: "Water Plant Upgrade",
        department: "Water Supply",
        source: "RWSS Tied Fund",
        reason: "Installation of 2,000 LPH RO water plant filtration membranes and solar inverter backup"
      },
      {
        id: "tx-109",
        type: "expenditure",
        amount: 92000,
        year: 2026,
        month: 6,
        date: "22/06/2026 12:15 PM",
        category: "Sanitation Staff Wages",
        department: "Sanitation",
        source: "General Grama Panchayat Fund",
        reason: "Disbursement of monthly wages for 8 Grama Swachhata worker team"
      },
      {
        id: "tx-110",
        type: "received",
        amount: 640000,
        year: 2025,
        month: 12,
        date: "14/12/2025 11:00 AM",
        category: "State Finance Commission Grant",
        department: "Roads and Infrastructure",
        source: "State Treasury AP",
        reason: "Winter rural connectivity grant received for link road desilting and side drains"
      }
    ]
  },

  // 3. DEVELOPMENT WORKS
  projects: [
    {
      id: "prj-01",
      name: "Parchuru Main Bazaar to Temple Road CC Paving",
      status: "ongoing",
      description: "Construction of 1.2 KM heavy-duty cement concrete road with side drainage channels and utility duct covers.",
      contractor: "Sri Sai Venkateswara Infra, Bapatla",
      dateGranted: "12/04/2026",
      expectedCompletion: "15/11/2026",
      fundsGranted: 1450000,
      department: "Roads and Infrastructure",
      progress: 80,
      location: "Ward 4 & Ward 5, Main Bazaar Road",
      photo: "https://images.unsplash.com/photo-1541888946425-d0fbb1861593?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "prj-02",
      name: "High-Capacity 2,000 LPH Community RO Drinking Water Plant",
      status: "ongoing",
      description: "Setting up automated solar-powered Reverse Osmosis water kiosk ensuring 20 liters of pure drinking water per family daily.",
      contractor: "AquaTech Rural Solutions Ltd, Vijayawada",
      dateGranted: "20/05/2026",
      expectedCompletion: "30/10/2026",
      fundsGranted: 850000,
      department: "Water Supply",
      progress: 90,
      location: "Near ZP High School, Ward 2",
      photo: "https://images.unsplash.com/photo-1584467735815-f778f274e296?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "prj-03",
      name: "Solar-Powered Energy Efficient Streetlighting Phase-II",
      status: "ongoing",
      description: "Installation of 120 smart LED solar streetlights with dusk-to-dawn sensors covering all arterial roads and SC/ST colonies.",
      contractor: "Surya Urja Green Power Solutions, Guntur",
      dateGranted: "15/07/2026",
      expectedCompletion: "25/12/2026",
      fundsGranted: 580000,
      department: "Streetlights",
      progress: 45,
      location: "Ward 7, 8, 9 & 11",
      photo: "https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "prj-04",
      name: "Modern Anganwadi Child Welfare Centre & Play Area",
      status: "upcoming",
      description: "Construction of child-friendly model anganwadi building with nutritious meal kitchen, sanitized toilets, and learning courtyard.",
      contractor: "Bidding in Progress (Tender No: PR/PAR/2026/08)",
      dateGranted: "05/08/2026",
      expectedCompletion: "30/03/2027",
      fundsGranted: 920000,
      department: "Women and Child Welfare",
      progress: 0,
      location: "Ward 3, Near Rythu Seva Kendram",
      photo: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "prj-05",
      name: "Underground Storm Drainage Network & Desilting",
      status: "upcoming",
      description: "Comprehensive stormwater drain grid to permanently avoid waterlogging during monsoon downpours.",
      contractor: "Technical sanction received from Superintending Engineer, Ongole",
      dateGranted: "01/09/2026",
      expectedCompletion: "15/05/2027",
      fundsGranted: 1680000,
      department: "Sanitation",
      progress: 0,
      location: "Wards 1, 2, 6 and Low-Lying Agricultural belts",
      photo: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "prj-06",
      name: "Overhead Reservoir Water Tank at Railway Colony Junction",
      status: "cancelled",
      description: "Proposed 50,000-liter overhead balancing tank for drinking water storage.",
      contractor: "Not awarded",
      dateGranted: "10/01/2026",
      expectedCompletion: "N/A",
      fundsGranted: 1100000,
      department: "Water Supply",
      progress: 0,
      location: "Railway Colony Border, Parchuru",
      cancellationDate: "15/05/2026",
      cancellationReason: "Geotechnical soil testing revealed high groundwater salinity and loose subterranean layer unsuitable for high load. Project funds successfully reallocated to direct pressurized pipeline connection from Krishna Canal intake point under Jal Jeevan Mission.",
      photo: "https://images.unsplash.com/photo-1508873696983-2df5703bc20d?auto=format&fit=crop&w=600&q=80"
    }
  ],

  // 4. TAXES
  taxes: {
    houseTax: {
      totalTarget: 1450000,
      collectedAmount: 1120000,
      pendingAmount: 330000,
      householdsTotal: 1650,
      householdsPaid: 1290,
      householdsPending: 360,
      lastUpdated: "19/09/2026"
    },
    waterTax: {
      totalTarget: 620000,
      collectedAmount: 480000,
      pendingAmount: 140000,
      householdsTotal: 1200,
      householdsPaid: 940,
      householdsPending: 260,
      lastUpdated: "19/09/2026"
    }
  },

  // 5. PANCHAYAT MEMBERS
  members: [
    {
      id: "mem-01",
      name: "Sri Mandava Venkateswara Rao",
      role: "Sarpanch / President",
      ward: "Executive Head (All Wards)",
      phone: "+91 94401 23456",
      email: "sarpanch.parchuru@ap.gov.in",
      department: "General Administration & Village Development",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80"
    },
    {
      id: "mem-02",
      name: "Smt. Yeluri Sujatha",
      role: "Upa Sarpanch / Vice President",
      ward: "Ward 3",
      phone: "+91 94401 23457",
      email: "vicepresident.parchuru@ap.gov.in",
      department: "Education & Health Welfare",
      photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80"
    },
    {
      id: "mem-03",
      name: "Sri K. Rama Krishna Reddy",
      role: "Panchayat Secretary (Grade-I)",
      ward: "Official Secretariat",
      phone: "+91 94401 23458",
      email: "sec.parchuru-bpt@ap.gov.in",
      department: "Executive Revenue, Audits & Civil Registrations",
      photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80"
    },
    {
      id: "mem-04",
      name: "Sri G. Sivaiah",
      role: "Sanitation Department Representative",
      ward: "Ward 6",
      phone: "+91 94401 23459",
      email: "sanitation.parchuru@ap.gov.in",
      department: "Solid Waste Management & Drainage Cleanliness",
      photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80"
    },
    {
      id: "mem-05",
      name: "Sri B. Sambasiva Rao",
      role: "Water Supply Representative",
      ward: "Ward 4",
      phone: "+91 94401 23460",
      email: "water.parchuru@ap.gov.in",
      department: "Drinking Water Supply, RO Plant & Tap Connections",
      photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80"
    },
    {
      id: "mem-06",
      name: "Sri P. Anjaneyulu",
      role: "Streetlight & Electricity Representative",
      ward: "Ward 9",
      phone: "+91 94401 23461",
      email: "power.parchuru@ap.gov.in",
      department: "LED Lighting, Transformers & Energy Conservation",
      photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80"
    },
    {
      id: "mem-07",
      name: "Smt. K. Lakshmi Devi",
      role: "MGNREGA Representative & Field Coordinator",
      ward: "Ward 7",
      phone: "+91 94401 23462",
      email: "mgnrega.parchuru@ap.gov.in",
      department: "Rural Employment, Farm Ponds & Wage Welfare",
      photo: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=300&q=80"
    },
    {
      id: "mem-08",
      name: "Smt. D. Parvathi",
      role: "Ward Member (Ward 1)",
      ward: "Ward 1",
      phone: "+91 94401 23463",
      email: "ward1.parchuru@ap.gov.in",
      department: "Public Grievances & Anganwadi Welfare",
      photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80"
    }
  ],

  // 6. EVENTS
  events: [
    {
      id: "ev-01",
      name: "Mega Grama Swachhata & Vector Sanitation Drive",
      category: "current",
      description: "Community cleanup drive covering all village drains, fogging against mosquitoes, and free distribution of bleaching packets.",
      date: "20/09/2026",
      time: "07:30 AM - 12:30 PM",
      venue: "Starting from Parchuru Bus Stand Circle to All Wards",
      organizer: "Sanitation Dept & NSS Volunteers",
      status: "Running Today",
      image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "ev-02",
      name: "Free Village Comprehensive Health & Eye Screening Camp",
      category: "upcoming",
      description: "Diagnostic camp with general physicians, ophthalmologists, free BP/Sugar tests, and distribution of subsidized spectacles.",
      date: "02/10/2026",
      time: "09:00 AM - 04:00 PM",
      venue: "Zilla Parishad High School Grounds, Parchuru",
      organizer: "Health & Welfare Dept in association with District Hospital Bapatla",
      status: "Upcoming",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "ev-03",
      name: "Vana Mahotsavam: Haritha Andhra Tree Plantation Camp",
      category: "upcoming",
      description: "Distribution of 2,500 fruit and shade tree saplings (Neem, Guava, Jamun) to farmers and households with tree guard kits.",
      date: "15/10/2026",
      time: "08:30 AM",
      venue: "Rythu Bharosa Kendram (RBK), Parchuru",
      organizer: "Agriculture & Forest Dept",
      status: "Upcoming",
      image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "ev-04",
      name: "79th Independence Day Grama Celebrations & Flag Hoisting",
      category: "completed",
      description: "Ceremonial flag hoisting, cultural dances by school students, felicitation of veteran village farmers and top academic students.",
      date: "15/08/2026",
      time: "08:00 AM",
      venue: "Panchayat Office Grounds, Parchuru",
      organizer: "Grama Panchayat Body",
      status: "Completed",
      image: "https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "ev-05",
      name: "National Pulse Polio Universal Immunization Drive",
      category: "completed",
      description: "Administered polio immunization drops to 480 children aged 0-5 years across 6 village booths with 100% target coverage.",
      date: "23/06/2026",
      time: "08:00 AM - 05:00 PM",
      venue: "Village Health Sub-Centre & Mobile Anganwadi Booths",
      organizer: "Medical Officer, PHC Parchuru",
      status: "Completed",
      image: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=600&q=80"
    }
  ],

  // 7. DEPARTMENTS (10 Mandated)
  departments: [
    {
      id: "dept-01",
      name: "Sanitation Department",
      officer: "Sri G. Sivaiah (Sanitation Inspector)",
      projectsCount: 3,
      fundsUsed: 420000,
      expectedCompletion: "Ongoing Regular Operation",
      status: "Active & Monitored",
      contact: "+91 94401 23459 | sanitation.parchuru@ap.gov.in",
      responsibilities: "Door-to-door waste collection, drainage desilting, mosquito fogging, public toilet sanitation."
    },
    {
      id: "dept-02",
      name: "Water Supply Department",
      officer: "Sri B. Sambasiva Rao (Water Works Engineer)",
      projectsCount: 2,
      fundsUsed: 1470000,
      expectedCompletion: "30/10/2026",
      status: "Active & Upgrading",
      contact: "+91 94401 23460 | water.parchuru@ap.gov.in",
      responsibilities: "Daily tap water delivery, RO plant operation, pipeline leak fixes, Jal Jeevan Mission execution."
    },
    {
      id: "dept-03",
      name: "Roads and Infrastructure",
      officer: "Sri M. Venkateswara Rao & Assistant Engineer (PR)",
      projectsCount: 2,
      fundsUsed: 1450000,
      expectedCompletion: "15/11/2026",
      status: "Under Construction",
      contact: "+91 94401 23456 | roads.parchuru@ap.gov.in",
      responsibilities: "Cement concrete road paving, culvert repairs, storm drains, street signboards."
    },
    {
      id: "dept-04",
      name: "Streetlights & Electricity",
      officer: "Sri P. Anjaneyulu (Line Inspector)",
      projectsCount: 1,
      fundsUsed: 210000,
      expectedCompletion: "25/12/2026",
      status: "Phase II Installation",
      contact: "+91 94401 23461 | power.parchuru@ap.gov.in",
      responsibilities: "LED streetlights, automated timers, daytime blackout fixes, high-mast lamps."
    },
    {
      id: "dept-05",
      name: "Health and Welfare",
      officer: "Dr. K. Srinivas (Medical Officer, PHC Parchuru)",
      projectsCount: 2,
      fundsUsed: 380000,
      expectedCompletion: "Continuous Community Care",
      status: "Functional Daily",
      contact: "+91 86192 23344 | phc.parchuru@ap.gov.in",
      responsibilities: "Primary health clinic, maternal care, routine child immunization, seasonal fever clinics."
    },
    {
      id: "dept-06",
      name: "Education Department",
      officer: "Smt. Yeluri Sujatha & Mandal Education Officer (MEO)",
      projectsCount: 1,
      fundsUsed: 520000,
      expectedCompletion: "20/11/2026",
      status: "Nadu-Nedu Upgrades",
      contact: "+91 94401 23457 | edu.parchuru@ap.gov.in",
      responsibilities: "Government schools infrastructure, midday meal quality inspection, digital smart classrooms."
    },
    {
      id: "dept-07",
      name: "Agriculture Department",
      officer: "Sri T. Harish (Village Agriculture Assistant - VAA)",
      projectsCount: 3,
      fundsUsed: 340000,
      expectedCompletion: "Kharif & Rabi Cycles",
      status: "RBK Operational",
      contact: "+91 98480 34567 | rbk.parchuru@ap.gov.in",
      responsibilities: "Rythu Bharosa Kendram, seed/fertilizer distribution, soil health cards, crop insurance e-crop."
    },
    {
      id: "dept-08",
      name: "MGNREGA Department",
      officer: "Smt. K. Lakshmi Devi (Field Assistant / Coordinator)",
      projectsCount: 4,
      fundsUsed: 890000,
      expectedCompletion: "Weekly Muster Rolls",
      status: "Active Worksite",
      contact: "+91 94401 23462 | mgnrega.parchuru@ap.gov.in",
      responsibilities: "100 days guaranteed wage employment, pond desilting, plantation trenches, wage payment tracking."
    },
    {
      id: "dept-09",
      name: "Women and Child Welfare",
      officer: "Smt. D. Parvathi (CDPO & Anganwadi Supervisor)",
      projectsCount: 2,
      fundsUsed: 460000,
      expectedCompletion: "30/03/2027",
      status: "Active Monitoring",
      contact: "+91 94401 23463 | wcw.parchuru@ap.gov.in",
      responsibilities: "Anganwadi centers, YSR Sampoorna Poshana nutritious rations, girl child welfare."
    },
    {
      id: "dept-10",
      name: "Revenue / Tax Department",
      officer: "Sri K. Rama Krishna Reddy (Panchayat Secretary)",
      projectsCount: 1,
      fundsUsed: 120000,
      expectedCompletion: "Year-Round Operation",
      status: "Collection Active",
      contact: "+91 94401 23458 | sec.parchuru-bpt@ap.gov.in",
      responsibilities: "Property tax assessments, tap water tariff receipts, trade licensing, birth/death records."
    }
  ],

  // 8. PUBLIC DOCUMENTS & CIRCULARS
  documents: [
    {
      id: "doc-01",
      title: "Grama Sabha Resolution No. 4/2026: Annual Budget Approval",
      category: "Grama Sabha Meeting Minutes",
      uploadDate: "15/07/2026",
      fileSize: "1.4 MB",
      format: "PDF",
      description: "Official un-animous resolution passed by Parchuru Grama Sabha approving development estimates for FY 2026-27."
    },
    {
      id: "doc-02",
      title: "15th Finance Commission Fund Utilization Audit Report (Q1 2026-27)",
      category: "Fund Utilization Reports",
      uploadDate: "05/08/2026",
      fileSize: "2.1 MB",
      format: "PDF",
      description: "Certified audit statements of central tied and untied grants with voucher lists and geotagged project completion proofs."
    },
    {
      id: "doc-03",
      title: "Panchayat Annual Budget Estimates 2026-27 Summary",
      category: "Budget Reports",
      uploadDate: "01/04/2026",
      fileSize: "980 KB",
      format: "PDF",
      description: "Projected revenues from house tax, trade licenses, state transfers, and allocated capital expenditures."
    },
    {
      id: "doc-04",
      title: "Revised House Tax and Water User Charges Assessment Notice 2026",
      category: "Tax Notices",
      uploadDate: "10/05/2026",
      fileSize: "650 KB",
      format: "PDF",
      description: "Schedule of property tax slabs based on plinth area and annual water tap maintenance guidelines."
    },
    {
      id: "doc-05",
      title: "Application Form: New Domestic Drinking Water Tap Connection",
      category: "Application Forms",
      uploadDate: "20/03/2026",
      fileSize: "420 KB",
      format: "PDF",
      description: "Standard citizen application form along with list of required attachments for household water connection."
    },
    {
      id: "doc-06",
      title: "Application Form: Building Construction Permission & NOC",
      category: "Application Forms",
      uploadDate: "12/02/2026",
      fileSize: "510 KB",
      format: "PDF",
      description: "Panchayat layout and individual house construction approval request format under AP Panchayat Raj Act."
    },
    {
      id: "doc-07",
      title: "Jal Jeevan Mission Detailed Project Report (DPR) - Parchuru Mandal",
      category: "Project Documents",
      uploadDate: "18/06/2026",
      fileSize: "4.8 MB",
      format: "PDF",
      description: "Complete engineering blueprint for tap connections, chlorination, and solar pump storage systems."
    },
    {
      id: "doc-08",
      title: "Govt of AP Circular: Monsoon Dengue Prevention & Disinfection Mandate",
      category: "Government Circulars",
      uploadDate: "18/09/2026",
      fileSize: "750 KB",
      format: "PDF",
      description: "Directive instructing daily fogging in all wards, drain flushing, and zero stagnant water enforcement."
    }
  ],

  // 9. GOVERNMENT SCHEMES (12 Mandated Central & AP Schemes)
  schemes: [
    {
      id: "sch-01",
      name: "Pradhan Mantri Mudra Yojana (PMMY)",
      category: "Business",
      level: "Central Government",
      about: "Provides collateral-free institutional micro-credit loans up to ₹10 Lakhs to non-corporate, non-farm small and micro enterprises.",
      eligibility: "Any Indian citizen or rural entrepreneur having a viable business plan for trading, manufacturing, or service sectors.",
      applicationProcess: "Apply online at udyamimitra.in or submit project loan proposal at any Parchuru nationalized or Grameena bank branch.",
      benefit: "Loans under Shishu (up to ₹50,000), Kishore (₹50,000 to ₹5 Lakh), and Tarun (₹5 Lakh to ₹10 Lakh) with minimal interest.",
      documents: "Aadhaar Card, PAN Card, Business Address Proof, 6 months bank statement, quotation for machinery/stock.",
      portal: "https://www.mudra.org.in"
    },
    {
      id: "sch-02",
      name: "Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA)",
      category: "Employment",
      level: "Central & State",
      about: "Guarantees at least 100 days of wage employment in every financial year to adult members of rural households willing to do unskilled manual work.",
      eligibility: "All adult members of rural households residing in Parchuru Grama Panchayat boundaries.",
      applicationProcess: "Submit Form 1 at Panchayat Secretariat or Rythu Bharosa Kendram. Job cards are issued within 15 days.",
      benefit: "Statutory minimum daily wage credited directly to bank/post office account within 15 days of muster roll submission.",
      documents: "Aadhaar Card, Ration Card / Rice Card, Passport size photo, Active Bank Account Passbook.",
      portal: "https://nrega.nic.in"
    },
    {
      id: "sch-03",
      name: "Pradhan Mantri Awas Yojana – Gramin (PMAY-G)",
      category: "Housing",
      level: "Central & State",
      about: "Provides financial assistance to homeless families and those living in kutcha or dilapidated houses for pucca house construction.",
      eligibility: "Households categorized under SECC 2011 deprivation criteria and Grama Sabha validated beneficiary list with no pucca house in India.",
      applicationProcess: "Beneficiary list prepared via Awaas+ survey and verified by Grama Sabha. Applications verified by Panchayat Secretary.",
      benefit: "Financial grant of ₹1,30,000 to ₹1,50,000 in geo-tagged installments + 90 days MGNREGA unskilled wage assistance.",
      documents: "Aadhaar Card, Land possession certificate / D-Form patta, Bank Passbook, MGNREGA Job Card.",
      portal: "https://pmayg.nic.in"
    },
    {
      id: "sch-04",
      name: "PM-KISAN Samman Nidhi",
      category: "Agriculture",
      level: "Central Government",
      about: "Direct income support to all landholding farmer families across the country to supplement financial needs for agricultural inputs.",
      eligibility: "Farmer families with cultivable landholding in revenue records (excluding institutional landholders and IT taxpayers).",
      applicationProcess: "Register at Rythu Bharosa Kendram (RBK) or online on pmkisan.gov.in with land revenue 1-B adangal.",
      benefit: "₹6,000 per year paid in three equal four-monthly installments of ₹2,000 directly into Aadhaar-linked bank accounts.",
      documents: "Aadhaar Card, 1-B Record of Rights, Pattadar Passbook, Aadhaar-seeded Bank Account.",
      portal: "https://pmkisan.gov.in"
    },
    {
      id: "sch-05",
      name: "Ayushman Bharat / PM-JAY & Dr. YSR Aarogyasri",
      category: "Health",
      level: "Central & State",
      about: "Flagship health assurance scheme providing cashless tertiary and secondary healthcare coverage in empanelled network hospitals.",
      eligibility: "Families possessing Rice Card / BPL card or listed under socio-economic deprivation database.",
      applicationProcess: "Visit Parchuru PHC or any empanelled hospital with Aarogyasri / Rice card. Aarogya Mithra assists on-spot.",
      benefit: "Cashless coverage up to ₹5,00,000 per family per year for over 2,400 specified surgeries, hospitalizations, and therapies.",
      documents: "Aadhaar Card, AP Rice Card, Family Member ID Proof.",
      portal: "https://pmjay.gov.in"
    },
    {
      id: "sch-06",
      name: "Swachh Bharat Mission – Gramin (SBM-G)",
      category: "Health",
      level: "Central & State",
      about: "Promotes universal sanitation coverage, elimination of open defecation, and sustained rural solid and liquid waste management.",
      eligibility: "Rural households without an existing toilet (Individual Household Latrine - IHHL).",
      applicationProcess: "Submit application to Panchayat Sanitation Wing or apply via sbm.gov.in citizen portal.",
      benefit: "Financial incentive of ₹12,000 for construction of twin-pit pour-flush individual household latrine.",
      documents: "Aadhaar Card, Bank Passbook copy, Electricity Bill / Residence Certificate, Photograph of construction site.",
      portal: "https://swachhbharatmission.ddws.gov.in"
    },
    {
      id: "sch-07",
      name: "Jal Jeevan Mission (Har Ghar Jal)",
      category: "Health",
      level: "Central & State",
      about: "Aims to provide safe and adequate drinking water through individual Functional Household Tap Connections (FHTC) to every rural home.",
      eligibility: "Every registered residential household in Parchuru Mandal villages without tap water connectivity.",
      applicationProcess: "Survey conducted by Grama Panchayat Village Water & Sanitation Committee (VWSC). Submit tap request form at Panchayat office.",
      benefit: "Potable piped drinking water supply of 55 liters per capita per day directly at home doorstep.",
      documents: "Aadhaar Card, House Tax Assessment Receipt, Ward Number details.",
      portal: "https://jaljeevanmission.gov.in"
    },
    {
      id: "sch-08",
      name: "Pradhan Mantri Ujjwala Yojana (PMUY 2.0)",
      category: "Women",
      level: "Central Government",
      about: "Provides deposit-free LPG cooking gas connections to adult women belonging to poor households to protect health from smoke hazard.",
      eligibility: "Adult woman from BPL / SC / ST / PMAY-G beneficiary household without existing LPG connection in the same dwelling.",
      applicationProcess: "Submit form at nearest Parchuru Indane / Bharat Gas / HP Gas LPG distributorship or through Grama Ward Sachivalayam.",
      benefit: "Free LPG connection with security deposit waived, first refill cylinder free of cost, and free hotplate/stove.",
      documents: "Aadhaar Card of Applicant and adult family members, AP Rice Card, Bank Account Details (IFSC).",
      portal: "https://www.pmuy.gov.in"
    },
    {
      id: "sch-09",
      name: "National Social Assistance Programme (NSAP) Pensions",
      category: "Pension",
      level: "Central Government",
      about: "Provides social security pensions to elderly persons, widows, and persons with disabilities living below the poverty line.",
      eligibility: "Senior citizens aged 60+, destitute widows aged 40+, and severely disabled persons belonging to BPL households.",
      applicationProcess: "Apply at Panchayat Secretariat. Applications evaluated by Panchayat Secretary and verified by Mandal Tehsildar.",
      benefit: "Monthly direct pension remittance ensuring dignified living support.",
      documents: "Aadhaar Card, Age Proof / Medical Disability Certificate, BPL Card, Bank/Post Office Account.",
      portal: "https://nsap.nic.in"
    },
    {
      id: "sch-10",
      name: "Sukanya Samriddhi Yojana (SSY)",
      category: "Education",
      level: "Central Government",
      about: "Government-backed savings scheme for girl children as part of 'Beti Bachao, Beti Padhao' campaign offering attractive interest rates.",
      eligibility: "Parents or legal guardians of a girl child below 10 years of age (maximum 2 girl children per family).",
      applicationProcess: "Open account at Parchuru Post Office or any public sector bank with minimum deposit of ₹250.",
      benefit: "High government-guaranteed interest rate (currently 8.2% p.a.), exempt under 80C, matures for higher education/marriage at age 21.",
      documents: "Birth Certificate of Girl Child, Aadhaar Card of Parent/Guardian, Address Proof, Initial deposit ₹250.",
      portal: "https://www.indiapost.gov.in"
    },
    {
      id: "sch-11",
      name: "Andhra Pradesh YSR Pension Kanuka",
      category: "Pension",
      level: "Andhra Pradesh State",
      about: "Welfare monthly pension scheme by Government of Andhra Pradesh to impoverished seniors, widows, disabled, and single women.",
      eligibility: "Residents of AP possessing Rice Card; Old age pension (60+ yrs), Widow pension, Weavers, Toddy tappers, Dialysis patients.",
      applicationProcess: "Apply via Grama Sachivalayam volunteer desk in your ward. Verification completed within 21 days.",
      benefit: "Monthly direct doorstep cash disbursement of ₹3,000 to ₹4,000 per month on the 1st of every month.",
      documents: "Aadhaar Card, Rice Card, Age proof / Death certificate of spouse (for widow pension), Medical certificate (for disability).",
      portal: "https://sspensions.ap.gov.in"
    },
    {
      id: "sch-12",
      name: "Andhra Pradesh Rythu Bharosa",
      category: "Agriculture",
      level: "Andhra Pradesh State",
      about: "Financial assistance program by Govt of AP for farmers (including tenant farmers belonging to SC/ST/BC/Minority) for crop investment.",
      eligibility: "Land-owning cultivators and recognized CCPA tenant farmers cultivating agriculture in Parchuru Mandal.",
      applicationProcess: "Enrollment handled at Rythu Bharosa Kendram (RBK) through e-Crop biometric verification.",
      benefit: "Total ₹13,500 financial grant per year (combined with PM-KISAN) provided before sowing seasons in three installments.",
      documents: "Pattadar Passbook, CCRC Card (for tenant farmers), Aadhaar Card, Rice Card, Bank Account.",
      portal: "https://karshak.ap.gov.in"
    }
  ],

  // 10. GALLERY (Photos & Videos across 5 categories)
  gallery: [
    {
      id: "gal-01",
      title: "Grama Sabha Public Deliberations & Q2 Budget Review",
      type: "photo",
      category: "Grama Sabha meetings",
      date: "15/07/2026",
      mediaUrl: "https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=800&q=80",
      description: "Active citizen participation during discussion of village infrastructure grants at Panchayat Community Hall."
    },
    {
      id: "gal-02",
      title: "CC Road Laying & Leveling Work in Ward 4",
      type: "photo",
      category: "Development works",
      date: "10/08/2026",
      mediaUrl: "https://images.unsplash.com/photo-1541888946425-d0fbb1861593?auto=format&fit=crop&w=800&q=80",
      description: "Heavy road paver concrete laying with quality slump test overseen by Panchayat engineering team."
    },
    {
      id: "gal-03",
      title: "79th Independence Day Flag Hoisting & Celebrations",
      type: "photo",
      category: "National festival celebrations",
      date: "15/08/2026",
      mediaUrl: "https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=800&q=80",
      description: "Sarpanch hoisting the National Flag accompanied by village elders, school students, and ward representatives."
    },
    {
      id: "gal-04",
      title: "Mosquito Larvicide & Fogging Awareness Campaign",
      type: "photo",
      category: "Public awareness programmes",
      date: "05/09/2026",
      mediaUrl: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80",
      description: "Health workers educating villagers on clearing stagnant water to prevent monsoon viral fevers."
    },
    {
      id: "gal-05",
      title: "Solar Streetlight Installation in SC Colony",
      type: "photo",
      category: "Development works",
      date: "18/08/2026",
      mediaUrl: "https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=800&q=80",
      description: "Installation of durable 45W smart solar streetlights on newly constructed poles."
    },
    {
      id: "gal-06",
      title: "Ugadi Rural Folk Dance & Cultural Fair 2026",
      type: "photo",
      category: "Village events",
      date: "09/04/2026",
      mediaUrl: "https://images.unsplash.com/photo-1609137144822-0d102e3b2e79?auto=format&fit=crop&w=800&q=80",
      description: "Villagers gathered for traditional Ugadi celebrations and Panchanga Sravanam at temple courtyard."
    },
    {
      id: "gal-07",
      title: "Documentary: Modernizing Parchuru Drinking Water",
      type: "video",
      category: "Development works",
      date: "25/08/2026",
      mediaUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      videoThumb: "https://images.unsplash.com/photo-1584467735815-f778f274e296?auto=format&fit=crop&w=800&q=80",
      description: "Walkthrough of how the RO water plant and Jal Jeevan Mission pipelines operate daily."
    }
  ],

  // 11. COMPLAINTS (Grievance Redressal with realistic initial entries)
  complaints: [
    {
      id: "CMP-2026-1042",
      villagerName: "G. Venkateswarlu",
      mobile: "9848011223",
      village: "Parchuru (Headquarters)",
      ward: "Ward 4",
      category: "Streetlights",
      description: "LED streetlight fixture on Pole #14 near Ramalayam street has been flickering and completely off for the last 3 days.",
      location: "Near Ramalayam Temple, Ward 4",
      photo: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=600&q=80",
      dateFiled: "17/09/2026",
      status: "In Progress",
      adminRemarks: "Electrical lineman assigned. Replacement LED driver issued from Panchayat inventory; scheduled for fix by tomorrow morning."
    },
    {
      id: "CMP-2026-1039",
      villagerName: "Smt. K. Subbamma",
      mobile: "9989022334",
      village: "Parchuru (Headquarters)",
      ward: "Ward 2",
      category: "Water Supply",
      description: "Low water pressure in municipal tap line connecting house numbers 2-45 to 2-52 during morning supply hours.",
      location: "Bazaar Street, Ward 2",
      photo: null,
      dateFiled: "15/09/2026",
      status: "Resolved",
      adminRemarks: "Pipeline airlock cleared and valve serviced by RWSS technician. Water pressure restored to normal on 16/09/2026."
    },
    {
      id: "CMP-2026-1035",
      villagerName: "P. Srinivasa Rao",
      mobile: "9440155667",
      village: "Parchuru (Headquarters)",
      ward: "Ward 6",
      category: "Sanitation",
      description: "Drainage overflow near school crossroad due to silt buildup after recent heavy downpour.",
      location: "ZP High School Cross, Ward 6",
      photo: null,
      dateFiled: "12/09/2026",
      status: "Resolved",
      adminRemarks: "Sanitation squad deployed with suction equipment; 250 meters of open drain desilted and bleached."
    },
    {
      id: "CMP-2026-1048",
      villagerName: "M. Nageswara Rao",
      mobile: "9701233445",
      village: "Parchuru (Headquarters)",
      ward: "Ward 8",
      category: "Roads & Infrastructure",
      description: "Large pothole formed at entrance of SC colony approach road causing danger to two-wheelers.",
      location: "SC Colony Arch, Ward 8",
      photo: null,
      dateFiled: "19/09/2026",
      status: "Under Review",
      adminRemarks: "Site inspection scheduled by Assistant Engineer on Monday along with patching materials."
    }
  ],

  // Emergency Hotlines for Urgent Issues
  emergencyContacts: [
    { name: "Drinking Water Emergency Helpline", phone: "+91 86192 23301", department: "Water Supply" },
    { name: "Electricity & Streetlight Breakdown", phone: "+91 86192 23302", department: "Electricity Wing" },
    { name: "Sanitation & Drainage Emergency", phone: "+91 86192 23303", department: "Sanitation Wing" },
    { name: "Primary Health Centre (PHC) & Ambulance", phone: "108 / +91 86192 23344", department: "Medical" }
  ],

  // 12. EMPLOYMENT OPPORTUNITIES
  employmentOpportunities: [
    {
      id: "emp-01",
      title: "MGNREGA 100-Day Guaranteed Wage Employment & Job Card",
      category: "Wage Employment",
      targetAudience: ["All", "Farmers", "Women", "Youth"],
      level: "Central & State Government",
      eligibility: "Any adult rural resident aged 18+ willing to undertake unskilled manual work residing in Parchuru Grama Panchayat.",
      documents: "Aadhaar Card, AP Rice Card / Ration Card, Bank Account Passbook (Aadhaar linked), Passport photo.",
      howToApply: "Submit Form-1 application at Parchuru Panchayat Office or Rythu Bharosa Kendram (RBK). Job card issued within 15 days free of cost.",
      officialSource: "Ministry of Rural Development, Govt of India",
      sourceUrl: "https://nrega.nic.in",
      lastDate: "Open Year-Round (100 Days Guaranteed)",
      badge: "Active Local Work"
    },
    {
      id: "emp-02",
      title: "AP Grama & Ward Sachivalayam Functionaries Recruitment Alert",
      category: "Government Job",
      targetAudience: ["Youth", "Students"],
      level: "Andhra Pradesh State Government",
      eligibility: "Candidates with Intermediate / Degree / Diploma in relevant discipline. Age 18 to 42 years (relaxations for SC/ST/BC/PWD applicable).",
      documents: "Aadhaar, SSC Marks Sheet, Highest Degree Certificate, Integrated Community Certificate, Residence Certificate.",
      howToApply: "Apply online through AP Grama/Ward Sachivalayam official recruitment portal when notification is active. Written test conducted by APPSC/PR Dept.",
      officialSource: "AP Department of Gram Volunteers/Ward Volunteers & Village Secretariats",
      sourceUrl: "https://gramawardsachivalayam.ap.gov.in",
      lastDate: "Upcoming Notification (Check Portal)",
      badge: "Govt Job Alert"
    },
    {
      id: "emp-03",
      title: "National Apprenticeship Promotion Scheme (NAPS) & APSSDC Apprenticeship",
      category: "Apprenticeship",
      targetAudience: ["Youth", "Students"],
      level: "Central & State Government",
      eligibility: "ITI passed, Polytechnic Diploma, or 10th/12th pass youth seeking on-the-job industrial training with monthly stipend.",
      documents: "Aadhaar Card, ITI/Diploma Marksheets, Bank Account Details, Resume.",
      howToApply: "Register on the official Apprenticeship India portal (apprenticeshipindia.gov.in) or visit nearest APSSDC Skill Hub in Bapatla.",
      officialSource: "Ministry of Skill Development & Entrepreneurship",
      sourceUrl: "https://www.apprenticeshipindia.gov.in",
      lastDate: "Ongoing Quarterly Batches",
      badge: "Stipend Provided"
    },
    {
      id: "emp-04",
      title: "DDU-GKY Free Residential Placement-Linked Skill Training",
      category: "Skill Development",
      targetAudience: ["Youth", "Women", "Persons with Disabilities"],
      level: "Central Government",
      eligibility: "Rural poor youth aged 15–35 years (up to 45 for women/PWD) from BPL/Rice Card households.",
      documents: "Aadhaar Card, Rice Card, School Transfer Certificate/Marksheet, Bank Passbook.",
      howToApply: "Enroll at Parchuru Panchayat Secretariat or contact Mandal APSSDC Coordinator. Free lodging, boarding, uniforms, and placement assistance.",
      officialSource: "Deen Dayal Upadhyaya Grameen Kaushalya Yojana (MoRD)",
      sourceUrl: "https://ddugky.gov.in",
      lastDate: "Batch starts 1st of every month",
      badge: "100% Free + Job Placement"
    },
    {
      id: "emp-05",
      title: "Parchuru & Bapatla District Mega Rozgar Mela (Job Fair)",
      category: "Local Job Fair",
      targetAudience: ["Youth", "Students", "Persons with Disabilities", "All"],
      level: "AP State Skill Development Corporation (APSSDC)",
      eligibility: "10th, Inter, ITI, Diploma, Degree, B.Tech candidates seeking private sector jobs in pharma, manufacturing, retail, and tech.",
      documents: "5 sets of Resumes, Photocopies of all educational certificates, Aadhaar Card, Passport photos.",
      howToApply: "Pre-register at apssdc.in or direct walk-in with resume on the scheduled job mela day at Bapatla District Collectorate / ZP High School.",
      officialSource: "Andhra Pradesh State Skill Development Corporation",
      sourceUrl: "https://www.apssdc.in",
      lastDate: "Quarterly Schedule (Next: Oct 2026)",
      badge: "Spot Interview"
    },
    {
      id: "emp-06",
      title: "Prime Minister's Employment Generation Programme (PMEGP) Loan",
      category: "Self Employment",
      targetAudience: ["Youth", "Women", "All"],
      level: "Central Government",
      eligibility: "Any individual above 18 years for setting up new micro-enterprises in manufacturing (up to ₹50 Lakh) or service (up to ₹20 Lakh).",
      documents: "Project Proposal Report, Aadhaar, PAN Card, Caste Certificate (for subsidy), Education qualification proof.",
      howToApply: "Apply online at kviconline.gov.in/pmegpep portal. Rural projects get 25% to 35% government subsidy.",
      officialSource: "Khadi and Village Industries Commission (KVIC)",
      sourceUrl: "https://www.kviconline.gov.in/pmegpep",
      lastDate: "Open Throughout the Year",
      badge: "35% Subsidy"
    },
    {
      id: "emp-07",
      title: "YSR Cheyutha & Stree Nidhi SHG Women Entrepreneurship Fund",
      category: "Women Entrepreneurship",
      targetAudience: ["Women"],
      level: "Andhra Pradesh State Government",
      eligibility: "Women members of recognized Self Help Groups (SHGs) aged 45–60 years belonging to SC/ST/BC/Minority categories.",
      documents: "SHG Member Passbook, Aadhaar Card, Rice Card, Caste Certificate, Bank Account.",
      howToApply: "Apply through your Village Organization (VO) animator or Mandal Samakhya in Parchuru. Tied with ITC, Reliance, Amul for dairy & retail units.",
      officialSource: "Society for Elimination of Rural Poverty (SERP) AP",
      sourceUrl: "https://serp.ap.gov.in",
      lastDate: "Annual Phase Enrolment",
      badge: "Zero Interest Loan"
    },
    {
      id: "emp-08",
      title: "Farmer Producer Organisation (FPO) Agribusiness & Processing",
      category: "Farmer Enterprise",
      targetAudience: ["Farmers"],
      level: "Central & State Government",
      eligibility: "Small and marginal farmers, chili, cotton, and paddy cultivators in Parchuru Mandal forming a producer group.",
      documents: "Pattadar Passbook, 1-B Adangal, Aadhaar Card, Bank Details of FPO.",
      howToApply: "Contact Parchuru Rythu Bharosa Kendram (RBK) or NABARD District Development Manager, Ongole/Bapatla for equity grant up to ₹15 Lakhs.",
      officialSource: "National Bank for Agriculture and Rural Development (NABARD)",
      sourceUrl: "https://www.nabard.org",
      lastDate: "Ongoing Support",
      badge: "Matching Equity Grant"
    }
  ],

  // 13. SKILLS TO DEVELOP
  skillPrograms: [
    {
      id: "skl-01",
      title: "Digital Literacy & Smartphone Online Citizen Services",
      category: "Digital Literacy",
      targetAudience: ["All", "Women", "Farmers", "Persons with Disabilities"],
      duration: "15 Days (2 hours/day)",
      syllabus: "Operating smartphones, Aadhaar-UPI payments (PhonePe/GPay), booking railway/bus tickets, MeeSeva online certificates, DigiLocker, cyber safety & avoiding online frauds.",
      howToJoin: "Free weekend batches at Parchuru Grama Sachivalayam digital literacy desk.",
      provider: "PM Rural Digital Literacy Abhiyan (PMGDISHA) & AP Sachivalayam",
      officialSource: "Ministry of Electronics & IT",
      sourceUrl: "https://www.pmgdisha.in"
    },
    {
      id: "skl-02",
      title: "Computer Basics, MS Office & Internet Application Skills",
      category: "Computer Skills",
      targetAudience: ["Youth", "Students"],
      duration: "30 Days Certificate Course",
      syllabus: "Computer fundamentals, MS Word, Excel for accounts/spreadsheets, PowerPoint, typing in English & Telugu, emailing, and online government job applications.",
      howToJoin: "Enroll at APSSDC Skill Development Centre at Parchuru ZP High School campus.",
      provider: "APSSDC Technical Wing",
      officialSource: "AP State Skill Development Corporation",
      sourceUrl: "https://www.apssdc.in"
    },
    {
      id: "skl-03",
      title: "Modern Tailoring, Blouse Designing, Embroidery & Handicrafts",
      category: "Tailoring & Crafts",
      targetAudience: ["Women", "Persons with Disabilities"],
      duration: "45 Days Hands-On Course",
      syllabus: "Garment cutting, stitching, computerized embroidery, blouse making, saree kuchu work, and boutique business management with marketing guidance.",
      howToJoin: "Register with Anganwadi Supervisor or Village SHG VO Animator. Free sewing kit provided upon course completion.",
      provider: "AP Mahila Prerana & DDU-GKY Women Wing",
      officialSource: "Ministry of Rural Development",
      sourceUrl: "https://rural.gov.in"
    },
    {
      id: "skl-04",
      title: "Domestic Electrical, Solar Photovoltaic & Plumbing Technician",
      category: "Technical Trades",
      targetAudience: ["Youth", "All"],
      duration: "60 Days Hands-On Technical Training",
      syllabus: "House wiring, single/three-phase motors, solar pump maintenance, inverter setup, PVC piping, tap fixtures, and leakage troubleshooting.",
      howToJoin: "Apply at Government ITI or Mandal APSSDC Rozgar coordinator office.",
      provider: "National Skill Development Corporation (NSDC)",
      officialSource: "Ministry of Skill Development",
      sourceUrl: "https://www.nsdcindia.org"
    },
    {
      id: "skl-05",
      title: "Organic Farming, Natural Pest Management & Dairy Farming",
      category: "Agriculture & Dairy",
      targetAudience: ["Farmers", "Youth"],
      duration: "7 Days Practical Field Workshop",
      syllabus: "Jeevamrutham preparation, subhash palekar natural farming, soil carbon enrichment, azolla fodder cultivation, cow/buffalo breed care, and milk testing.",
      howToJoin: "Register at Rythu Bharosa Kendram (RBK), Parchuru with Agriculture Assistant.",
      provider: "Andhra Pradesh Community Managed Natural Farming (APCNF)",
      officialSource: "Dept of Agriculture, Govt of AP",
      sourceUrl: "https://apcnf.in"
    },
    {
      id: "skl-06",
      title: "Spoken English, Interview Confidence & Workplace Communication",
      category: "Communication",
      targetAudience: ["Youth", "Students"],
      duration: "30 Days Interactive Sessions",
      syllabus: "Everyday English conversational phrases, self-introduction, overcoming hesitation, attending job interviews, resume creation, and customer handling.",
      howToJoin: "Daily evening sessions conducted at Parchuru Community Library Hall.",
      provider: "AP Higher Education Skill Initiative",
      officialSource: "AP Higher Education Council",
      sourceUrl: "https://apsche.ap.gov.in"
    },
    {
      id: "skl-07",
      title: "Light Commercial Vehicle (LCV) & Tractor Safe Driving Training",
      category: "Driving & Logistics",
      targetAudience: ["Youth", "Farmers"],
      duration: "30 Days with Driving License Assistance",
      syllabus: "Road safety regulations, defensive driving, highway signs, basic vehicle troubleshooting, tire changing, and LMV license test preparation.",
      howToJoin: "Contact Mandal Youth Services Officer at Parchuru MPDO Office.",
      provider: "AP Transport Dept & Motor Driving School Association",
      officialSource: "AP Road Transport Authority",
      sourceUrl: "https://aprtacitizen.epragathi.org"
    },
    {
      id: "skl-08",
      title: "General Duty Assistant (GDA) & Home Healthcare Support",
      category: "Healthcare Support",
      targetAudience: ["Youth", "Women"],
      duration: "90 Days Hospital Internship Included",
      syllabus: "Patient vital signs check (BP, Pulse, Temperature, Glucose), first aid, CPR basics, elder care assistance, hygiene maintenance, and medicine scheduling.",
      howToJoin: "Apply at Community Health Centre (CHC) / District Hospital Training Cell, Bapatla.",
      provider: "Healthcare Sector Skill Council (HSSC)",
      officialSource: "National Skill Development Corporation",
      sourceUrl: "https://www.healthcare-ssc.in"
    }
  ],

  // 14. AI PANCHAYAT ASSISTANT (PANCHAYAT MITRA) KNOWLEDGE BASE
  aiAssistantKB: [
    {
      id: "kb-mgnrega",
      keywords: ["mgnrega", "job card", "100 days", "wage", "rozgar", "employment guarantee", "ఉపాధి హామీ", "జాబ్ కార్డు", "కూలి"],
      questionEn: "How do I apply for an MGNREGA job card and what are my rights?",
      questionTe: "ఉపాధి హామీ జాబ్ కార్డు కోసం ఎలా దరఖాస్తు చేసుకోవాలి? నా హక్కులు ఏమిటి?",
      level: "Central & State Government",
      answerEn: "Under the Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA), every rural household has the legal right to receive at least 100 days of guaranteed wage employment per financial year for adult members willing to do unskilled manual work.\n\n**Steps to Apply for Job Card:**\n1. Collect Form-1 (Job Card Application) from the Parchuru Grama Panchayat Office, Sachivalayam, or Rythu Bharosa Kendram (RBK).\n2. Attach copies of: Aadhaar Card, AP Rice Card/Ration Card, active Aadhaar-linked Bank Account passbook, and 2 passport-size photographs.\n3. Submit the application to the Panchayat Secretary or Field Assistant.\n4. The Panchayat body must verify and issue the Job Card within **15 days** free of charge.\n\n**Key Citizen Rights:**\n- If work is not provided within 15 days of applying for work, you are entitled to a statutory **Daily Unemployment Allowance**.\n- Wages must be credited directly into your bank account within 15 days of muster roll submission.\n- Worksites must provide safe drinking water, first-aid box, and crèche facility if more than 5 children are present.",
      answerTe: "మహాత్మా గాంధీ జాతీయ గ్రామీణ ఉపాధి హామీ చట్టం (MGNREGA) ప్రకారం, అకౌశల శారీరక శ్రమ చేయడానికి సిద్ధంగా ఉన్న ప్రతి గ్రామీణ కుటుంబానికి ఒక ఆర్థిక సంవత్సరంలో కనీసం 100 రోజుల వేతన ఉపాధి పొందే చట్టబద్ధమైన హక్కు ఉంది.\n\n**జాబ్ కార్డు కోసం దరఖాస్తు విధానం:**\n1. పర్చూరు గ్రామ పంచాయతీ కార్యాలయం లేదా గ్రామ సచివాలయం నుండి ఫారం-1 పొందండి.\n2. ఆధార్ కార్డు, రైస్ కార్డు, ఆధార్ లింక్ అయిన బ్యాంక్ పాస్‌బుక్ మరియు 2 పాస్‌పోర్ట్ సైజు ఫోటోలను జతచేయండి.\n3. పంచాయతీ కార్యదర్శి లేదా ఫీల్డ్ అసిస్టెంట్‌కు సమర్పించండి.\n4. దరఖాస్తు చేసిన **15 రోజుల్లోగా ఉచితంగా** జాబ్ కార్డు జారీ చేయబడుతుంది.\n\n**పౌరుల ముఖ్య హక్కులు:**\n- పని కోరిన 15 రోజుల్లోగా పని కల్పించకపోతే నిరుద్యోగ భృతి పొందే హక్కు ఉంది.\n- మస్టర్ రోల్ ముగిసిన 15 రోజుల్లోగా వేతనం నేరుగా మీ బ్యాంక్ ఖాతాలో జమ కావాలి.",
      sourceName: "Ministry of Rural Development, Govt of India",
      sourceUrl: "https://nrega.nic.in",
      disclaimer: "Confirm current wage rate and muster roll openings with the Parchuru Field Assistant or MGNREGA Coordinator."
    },
    {
      id: "kb-gramsabha",
      keywords: ["gram sabha", "grama sabha", "meeting", "rights", "powers", "resolution", "social audit", "గ్రామసభ", "హక్కులు", "తీర్మానం"],
      questionEn: "What are Gram Sabha member rights and how can citizens participate?",
      questionTe: "గ్రామసభ సభ్యుల హక్కులు ఏమిటి? పౌరులు ఎలా పాల్గొనవచ్చు?",
      level: "Constitution of India (73rd Amendment) & AP Panchayat Raj Act",
      answerEn: "Under Article 243A of the Indian Constitution and the AP Panchayat Raj Act, the Gram Sabha is the foundational democratic assembly of all registered voters in the village.\n\n**Key Rights of Every Gram Sabha Member:**\n1. **Right to Attend & Speak:** Every adult whose name appears in the village voter list has the statutory right to attend, ask questions, and voice community needs.\n2. **Approval of Village Budget:** The Gram Panchayat must present its annual budget, revenue receipts, and expenditure statements before the Gram Sabha for public approval.\n3. **Beneficiary Selection:** Selection of beneficiaries for housing (PMAY-G), pensions, and welfare schemes must be ratified in the Gram Sabha.\n4. **Social Audit:** Members have the right to inspect muster rolls, bills, vouchers, and project measurement books for any CC road, water plant, or sanitation work executed.\n5. **Quorum Requirement:** A meeting cannot proceed without the required quorum of village voters, including mandatory representation of women and SC/ST members.",
      answerTe: "భారత రాజ్యాంగంలోని 243A అధికరణం మరియు ఆంధ్రప్రదేశ్ పంచాయతీ రాజ్ చట్టం ప్రకారం, గ్రామంలోని నమోదైన ఓటర్లందరితో కూడిన గ్రామసభ గ్రామీణ ప్రజాస్వామ్యానికి పునాది.\n\n**గ్రామసభలో పౌరుల హక్కులు:**\n1. **పాల్గొనే & మాట్లాడే హక్కు:** గ్రామ ఓటర్ల జాబితాలో పేరున్న ప్రతి ఒక్కరూ సమావేశానికి హాజరై గ్రామాభివృద్ధిపై మాట్లాడవచ్చు.\n2. **ఆదాయ-వ్యయాల ఆడిట్ తనిఖీ:** పంచాయతీ బడ్జెట్, ఖర్చులను గ్రామసభ ఆమోదించాలి.\n3. **లబ్ధిదారుల ఎంపిక:** ఇళ్ల పథకాలు (PMAY), పెన్షన్ల లబ్ధిదారుల ఎంపిక గ్రామసభలోనే నిర్ణయించాలి.\n4. **సామాజిక తనిఖీ (సోషల్ ఆడిట్):** ఏ అభివృద్ధి పనుల బిల్లులు, రికార్డులనైనా పరిశీలించే హక్కు గ్రామస్తులకు ఉంది.",
      sourceName: "Ministry of Panchayati Raj, Govt of India",
      sourceUrl: "https://panchayat.gov.in",
      disclaimer: "Next Grama Sabha meeting details are posted on the Home page. Contact Panchayat Secretary for quorum rules."
    },
    {
      id: "kb-housing",
      keywords: ["housing", "house", "pmay", "pmay-g", "awas", "jagananna", "pucca house", "illu", "ఇల్లు", "గృహ నిర్మాణం", "ఆవాస్"],
      questionEn: "Which housing schemes am I eligible for and how do I apply?",
      questionTe: "నేను ఏ గృహ నిర్మాణ పథకాలకు అర్హుడిని? ఎలా దరఖాస్తు చేసుకోవాలి?",
      level: "Central Government (PMAY-G) & Andhra Pradesh State Government",
      answerEn: "Under Pradhan Mantri Awas Yojana – Gramin (PMAY-G) and Andhra Pradesh Housing Programs, homeless families and those living in kutcha/dilapidated houses are eligible for assistance.\n\n**Eligibility Criteria:**\n- Household must not own a pucca (concrete) house anywhere in India.\n- Must be listed under the Socio-Economic and Caste Census (SECC) / Awaas+ survey verified by the Grama Sabha.\n- Priority to SC, ST, primitive tribal groups, widows, and families with disabled members.\n\n**Financial Benefit:**\n- ₹1.30 Lakh to ₹1.50 Lakh financial assistance disbursed in geo-tagged construction stages.\n- Additional 90 days of unskilled wage labor support under MGNREGA (~₹24,000).\n- ₹12,000 incentive for household toilet under Swachh Bharat Mission.\n\n**Required Documents:**\n- Aadhaar Card (all adult family members), AP Rice Card, Land possession certificate / D-Form patta, Bank Passbook, MGNREGA Job Card.\n\n**How to Apply:** Apply through your Ward Volunteer or Grama Sachivalayam Housing Assistant in Parchuru.",
      answerTe: "ప్రధాన మంత్రి ఆవాస్ యోజన - గ్రామీణ్ (PMAY-G) మరియు ఆంధ్రప్రదేశ్ గృహ నిర్మాణ పథకం కింద పక్కా ఇల్లు లేని పేద కుటుంబాలకు ఆర్థిక సహాయం అందుతుంది.\n\n**అర్హతలు:**\n- భారతదేశంలో ఎక్కడా పక్కా ఇల్లు ఉండకూడదు.\n- గ్రామసభ ఆమోదించిన ఆవాస్+ జాబితాలో పేరు ఉండాలి.\n\n**ఆర్థిక లబ్ధి:**\n- దశలవారీగా రూ. 1,30,000 నుండి రూ. 1,50,000 సహాయం.\n- అదనంగా ఉపాధి హామీ కింద 90 రోజుల కూలి వేతనం.\n- స్వచ్ఛ భారత్ కింద మరుగుదొడ్డి నిర్మాణానికి రూ. 12,000.\n\n**కావలసిన పత్రాలు:** ఆధార్ కార్డు, రైస్ కార్డు, స్థల పట్టా, బ్యాంక్ పాస్‌బుక్, ఉపాధి జాబ్ కార్డు.\n**దరఖాస్తు విధానం:** గ్రామ సచివాలయంలోని వెల్ఫేర్ & ఎడ్యుకేషన్ అసిస్టెంట్‌ను సంప్రదించండి.",
      sourceName: "Ministry of Rural Development (PMAY-G)",
      sourceUrl: "https://pmayg.nic.in",
      disclaimer: "Final sanctions depend on Central/State targets and Grama Sabha verification."
    },
    {
      id: "kb-pension",
      keywords: ["pension", "ysr pension kanuka", "nsap", "old age", "widow", "disabled", "oap", "పెన్షన్", "వృద్ధాప్య", "వితంతు", "దివ్యాంగుల"],
      questionEn: "What are the documents required for pension application in Andhra Pradesh?",
      questionTe: "ఆంధ్రప్రదేశ్ లో పెన్షన్ దరఖాస్తుకు అవసరమైన పత్రాలు ఏమిటి?",
      level: "Andhra Pradesh State (YSR Pension Kanuka) & Central Government (NSAP)",
      answerEn: "Under the AP YSR Pension Kanuka and National Social Assistance Programme (NSAP), financial security pensions are provided monthly to vulnerable sections.\n\n**Required Documents for All Pension Categories:**\n1. **Aadhaar Card** of the applicant (original for biometric e-KYC).\n2. **AP White Rice Card** proving BPL status.\n3. **Age Proof:** Birth Certificate, School Certificate, Voter ID, or Medical Board Age Certificate (Must be 60+ for Old Age Pension).\n4. **Aadhaar-seeded Active Bank Account** or Post Office Account passbook copy.\n5. **Passport-size Photograph**.\n\n**Category-Specific Additional Documents:**\n- **Widow Pension (40+ years):** Death Certificate of late husband.\n- **Disability Pension (any age):** SADAREM Certificate showing 40% or higher permanent disability.\n- **Single Women Pension (35+ unmarried or 30+ deserted):** Non-cohabitation certificate from Mandal Tehsildar.\n- **Weavers / Toddy Tappers (50+ years):** Registration certificate with relevant cooperative society.\n\n**Where to Apply:** Submit documents to your Ward Volunteer or Grama Sachivalayam Welfare Assistant in Parchuru.",
      answerTe: "ఆంధ్రప్రదేశ్ వైఎస్సార్ పెన్షన్ కానుక మరియు కేంద్ర ప్రభుత్వ ఎన్‌ఎస్‌ఎపి కింద వృద్ధులు, వితంతువులు, దివ్యాంగులకు ప్రతి నెలా 1వ తేదీన పెన్షన్ అందుతుంది.\n\n**అవసరమైన ముఖ్య పత్రాలు:**\n1. దరఖాస్తుదారుడి **ఆధార్ కార్డు**.\n2. **రైస్ కార్డు (తెల్ల రేషన్ కార్డు)**.\n3. **వయస్సు ధ్రువీకరణ పత్రం** (వృద్ధాప్య పెన్షన్‌కు 60 ఏళ్లు నిండి ఉండాలి).\n4. ఆధార్ లింక్ అయిన **బ్యాంక్ పాస్‌బుక్**.\n5. **పాస్‌పోర్ట్ సైజు ఫోటో**.\n\n**ప్రత్యేక పత్రాలు:**\n- వితంతు పెన్షన్‌కు: భర్త మరణ ధ్రువీకరణ పత్రం (Death Certificate).\n- దివ్యాంగుల పెన్షన్‌కు: 40% అంతకంటే ఎక్కువ సదరం (SADAREM) సర్టిఫికెట్.\n\n**దరఖాస్తు కేంద్రం:** మీ గ్రామ సచివాలయంలోని వెల్ఫేర్ అసిస్టెంట్‌కు సమర్పించండి.",
      sourceName: "AP Society for Social Audit, Accountability and Transparency (SSAAT)",
      sourceUrl: "https://sspensions.ap.gov.in",
      disclaimer: "Eligibility is verified within 21 days by the Mandal Tehsildar."
    },
    {
      id: "kb-complaint",
      keywords: ["complaint", "grievance", "file complaint", "problem", "spandana", "redressal", "issue", "drainage problem", "streetlight broken", "ఫిర్యాదు", "సమస్య"],
      questionEn: "How can I file a Panchayat complaint and track its resolution?",
      questionTe: "పంచాయతీలో ఫిర్యాదు ఎలా నమోదు చేయాలి? పరిష్కారాన్ని ఎలా ట్రాక్ చేయాలి?",
      level: "Grama Panchayat Parchuru & AP Spandana Portal",
      answerEn: "Villagers can register civic problems directly online through this portal or in-person at the Panchayat Secretariat.\n\n**How to Register on This Website:**\n1. Go to the **Complaints / ఫిర్యాదులు** section in the navigation menu.\n2. Fill in your name, 10-digit mobile number, village name, ward number, and category (Water, Drainage, Streetlights, Roads, Health).\n3. Describe the exact location and nature of the problem.\n4. You can optionally **attach a photo of the issue** directly from your phone/computer.\n5. Click **Submit Complaint** to receive an instant tracking ID (e.g., `CMP-2026-1042`).\n\n**How to Track Status:**\n- Enter your Complaint ID and mobile number in the Tracking box to see live status: `Submitted` → `Under Review` → `In Progress` → `Resolved`.\n\n**Alternate Channels:**\n- Toll Free AP Helpline: **1902** (Spandana Grievance Portal).\n- Visit Parchuru Panchayat Office on any working day (Mon–Sat 10 AM to 5 PM).",
      answerTe: "గ్రామస్తులు తమ వార్డులోని సమస్యలను ఈ వెబ్‌సైట్ ద్వారా నేరుగా నమోదు చేసుకోవచ్చు లేదా గ్రామ సచివాలయంలో సంప్రదించవచ్చు.\n\n**ఈ వెబ్‌సైట్ ద్వారా ఫిర్యాదు విధానం:**\n1. వెబ్‌సైట్ లోని **‘Complaints / ఫిర్యాదులు’** విభాగానికి వెళ్లండి.\n2. మీ పేరు, 10 అంకెల మొబైల్ నంబర్, వార్డు మరియు సమస్య వర్గాన్ని ఎంచుకోండి.\n3. సమస్య వివరాలు మరియు స్థలాన్ని నమోదు చేయండి. మీ మొబైల్ నుండి **ఫోటోను కూడా జతచేయవచ్చు**.\n4. సమర్పించిన వెంటనే మీకు ట్రాకింగ్ ఐడీ (ఉదా: `CMP-2026-1042`) లభిస్తుంది.\n\n**ట్రాకింగ్ విధానం:**\n- మీ కంప్లైంట్ ఐడీ మరియు మొబైల్ నంబర్ నమోదు చేసి స్థితిని తెలుసుకోవచ్చు.\n- అదనంగా రాష్ట్ర టోల్ ఫ్రీ నంబర్ **1902** కు కూడా కాల్ చేయవచ్చు.",
      sourceName: "Parchuru Grama Panchayat & AP Spandana Grievance Redressal",
      sourceUrl: "https://www.spandana.ap.gov.in",
      disclaimer: "For emergency water or power cut, use the emergency hotlines in the Complaints tab."
    },
    {
      id: "kb-jjm",
      keywords: ["jal jeevan", "drinking water", "tap connection", "water supply", "fhtc", "కుళాయి", "మంచినీరు", "జల్ జీవన్"],
      questionEn: "How do I get a household drinking water tap connection under Jal Jeevan Mission?",
      questionTe: "జల్ జీవన్ మిషన్ కింద ఇంటి తాగునీటి కుళాయి కనెక్షన్ ఎలా పొందాలి?",
      level: "Central & State Government (Jal Jeevan Mission / RWSS)",
      answerEn: "Under the Jal Jeevan Mission (Har Ghar Jal), every rural household is entitled to a Functional Household Tap Connection (FHTC) providing 55 liters per capita per day of potable drinking water.\n\n**Application Steps:**\n1. Download or collect the **New Domestic Water Tap Connection Application Form** from the Documents section of this portal or the Panchayat Office.\n2. Attach: Aadhaar Card, Property/House Tax Assessment receipt, and door number details.\n3. Submit to the Water Works Representative (Sri B. Sambasiva Rao) or Village Water and Sanitation Committee (VWSC).\n4. Technical verification of distribution line pressure is conducted by the RWSS Assistant Engineer within 7 working days.",
      answerTe: "జల్ జీవన్ మిషన్ ద్వారా ప్రతి గ్రామీణ ఇంటికి రోజుకు తలసరి 55 లీటర్ల సురక్షిత తాగునీరు అందించే కుళాయి కనెక్షన్ పొందవచ్చు.\n\n**దరఖాస్తు విధానం:**\n1. ఈ వెబ్‌సైట్ లోని ‘Documents’ విభాగం నుండి లేదా పంచాయతీ కార్యాలయం నుండి కుళాయి దరఖాస్తు ఫారాన్ని పొందండి.\n2. ఆధార్ కార్డు మరియు ఇంటి పన్ను రశీదు జతచేయండి.\n3. పంచాయతీ నీటి సరఫరా విభాగం ఇంజనీర్‌కు సమర్పించండి.",
      sourceName: "Department of Drinking Water and Sanitation, Govt of India",
      sourceUrl: "https://jaljeevanmission.gov.in",
      disclaimer: "Connection charges depend on VWSC local body tariff guidelines."
    },
    {
      id: "kb-pmkisan",
      keywords: ["pm-kisan", "pm kisan", "rythu bharosa", "farmer", "agriculture", "kisan samman", "రైతు భరోసా", "రైతు", "పీఎం కిసాన్"],
      questionEn: "How do farmers receive PM-KISAN and Andhra Pradesh Rythu Bharosa benefits?",
      questionTe: "రైతులకు పీఎం-కిసాన్ మరియు ఆంధ్రప్రదేశ్ రైతు భరోసా లబ్ధి ఎలా అందుతుంది?",
      level: "Central Government (PM-KISAN) + AP State (Rythu Bharosa)",
      answerEn: "Small, marginal, and tenant farmers receive combined income support of **₹13,500 per year** to cover crop cultivation and seed/fertilizer inputs.\n\n**Breakdown:**\n- **PM-KISAN (Central):** ₹6,000/year paid in 3 equal four-monthly installments of ₹2,000.\n- **AP Rythu Bharosa (State):** Additional state top-up providing total ₹13,500/year (including PM-KISAN).\n\n**Eligibility & Documents:**\n- Must own cultivable land in revenue 1-B records or possess a recognized CCRC card (for tenant farmers).\n- Required: Pattadar Passbook, 1-B Adangal, Aadhaar Card, Aadhaar-linked Bank Passbook.\n- **Mandatory:** e-KYC biometric verification and e-Crop booking must be completed at Parchuru Rythu Bharosa Kendram (RBK).",
      answerTe: "పీఎం-కిసాన్ మరియు ఆంధ్రప్రదేశ్ రైతు భరోసా పథకాల ద్వారా రైతులకు పెట్టుబడి సహాయంగా ఏడాదికి మొత్తం **రూ. 13,500** అందుతుంది.\n\n- కేంద్ర ప్రభుత్వ పీఎం-కిసాన్ కింద రూ. 6,000 (3 విడతల్లో రూ. 2,000 చొప్పున).\n- రాష్ట్ర ప్రభుత్వ రైతు భరోసా కింద అదనపు మొత్తంతో కలిపి రూ. 13,500.\n\n**కావలసిన పత్రాలు:** పట్టాదారు పాస్‌బుక్, 1-బి అడంగల్, ఆధార్ కార్డు, బ్యాంక్ ఖాతా.\n**ముఖ్య గమనిక:** పర్చూరు రైతు భరోసా కేంద్రం (RBK) లో ఈ-క్రాప్ బుకింగ్ మరియు బయోమెట్రిక్ ఈ-కెవైసి పూర్తి చేయాలి.",
      sourceName: "Ministry of Agriculture & Farmers Welfare / AP Karshak",
      sourceUrl: "https://pmkisan.gov.in",
      disclaimer: "Institutional landholders and income tax payees are excluded as per statutory guidelines."
    },
    {
      id: "kb-swachhbharat",
      keywords: ["swachh bharat", "toilet", "ihhl", "sanitation", "latrine", "మరుగుదొడ్డి", "స్వచ్ఛ భారత్", "పారిశుధ్యం"],
      questionEn: "How can a household apply for toilet construction incentive under Swachh Bharat?",
      questionTe: "స్వచ్ఛ భారత్ కింద మరుగుదొడ్డి నిర్మాణ సహాయం కోసం ఎలా దరఖాస్తు చేయాలి?",
      level: "Central & State Government (SBM-Gramin)",
      answerEn: "Under Swachh Bharat Mission – Gramin (SBM-G), eligible rural households without an individual toilet receive an incentive of **₹12,000** for constructing a twin-pit pour-flush toilet.\n\n**Application Process:**\n1. Apply online via `swachhbharatmission.ddws.gov.in` or submit Form to Parchuru Panchayat Sanitation Wing.\n2. Attach: Aadhaar Card, AP Rice Card, Bank Passbook, and photograph of the site.\n3. Geo-tagging is done in two stages (pit foundation and superstructure completion) by the Panchayat Secretary.",
      answerTe: "స్వచ్ఛ భారత్ మిషన్ - గ్రామీణ్ కింద ఇంట్లో వ్యక్తిగత మరుగుదొడ్డి లేని గ్రామీణ కుటుంబాలకు **రూ. 12,000** ప్రోత్సాహకం అందుతుంది.\n\nపంచాయతీ పారిశుధ్య విభాగానికి ఆధార్, రేషన్ కార్డు మరియు బ్యాంక్ పాస్‌బుక్ తో దరఖాస్తు సమర్పించండి. నిర్మాణం పూర్తయిన తర్వాత జియో ట్యాగింగ్ ఆధారంగా నేరుగా బ్యాంక్ ఖాతాలో నగదు జమ అవుతుంది.",
      sourceName: "Department of Drinking Water & Sanitation",
      sourceUrl: "https://swachhbharatmission.ddws.gov.in",
      disclaimer: "Beneficiary must have no prior IHHL grant under SBM Phase 1."
    }
  ]
};


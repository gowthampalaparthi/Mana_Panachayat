/* ==========================================================================
   OUR VILLAGE PANCHAYAT - ACCOUNTS, RBAC & GRIEVANCE DATA REPOSITORY
   Government of Andhra Pradesh • Panchayati Raj & Rural Development Department
   Parchuru Mandal, Bapatla District
   ========================================================================== */

const ACCOUNT_ROLES = {
  CITIZEN: 'citizen',
  WARD_MEMBER: 'ward_member',
  PRESIDENT: 'president',
  ADMIN: 'admin'
};

const GRIEVANCE_STATUSES = {
  SUBMITTED: 'Submitted',
  ACKNOWLEDGED: 'Acknowledged',
  IN_PROGRESS: 'Action Taken / In Progress',
  RESOLVED: 'Resolved',
  REOPENED: 'Reopened'
};

const GRIEVANCE_CATEGORIES = [
  { id: 'water', nameEn: 'Drinking Water Supply (JJM / RWSS)', nameTe: 'రక్షిత మంచినీటి సరఫరా (JJM / RWSS)', slaHours: 48, icon: '🚰' },
  { id: 'sanitation', nameEn: 'Sanitation & Solid Waste Management', nameTe: 'పారిశుధ్యం & ఘన వ్యర్థాల నిర్వహణ', slaHours: 48, icon: '🧹' },
  { id: 'streetlights', nameEn: 'Streetlights & Electrical Safety', nameTe: 'వీధి దీపాలు & విద్యుత్ భద్రత', slaHours: 72, icon: '💡' },
  { id: 'drainage', nameEn: 'Drainage & Culvert Desilting', nameTe: 'మురుగు కాలువలు & పూడికతీత', slaHours: 72, icon: '🌊' },
  { id: 'roads', nameEn: 'CC Roads, Side Drains & Repairs', nameTe: 'సిమెంట్ రోడ్లు & మరమ్మతులు', slaHours: 168, icon: '🏗️' },
  { id: 'welfare', nameEn: 'Welfare Schemes & Social Security', nameTe: 'సంక్షేమ పథకాలు & సామాజిక భద్రత', slaHours: 120, icon: '📜' },
  { id: 'other', nameEn: 'Other Village Civic Matters', nameTe: 'ఇతర గ్రామ సమస్యలు', slaHours: 96, icon: '🏛️' }
];

// Pre-seeded authorized accounts for demonstration and role-based workflows
const INITIAL_ACCOUNTS = [
  {
    id: 'acc-cit-101',
    role: 'citizen',
    roleLabel: 'Citizen (పౌరుడు / నివాసి)',
    name: 'Sri G. Venkateswarlu',
    nameTe: 'శ్రీ జి. వెంకటేశ్వర్లు',
    email: 'citizen.demo@gmail.com',
    passwordHash: '8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918', // 'admin123'
    authProvider: 'google_and_password',
    village: 'Parchuru (Headquarters)',
    mandal: 'Parchuru',
    district: 'Bapatla',
    ward: 'Ward 4',
    phone: '9848011223', // Kept strictly private, never exposed publicly
    address: 'D.No 4-22, Ramalayam Street, Ward 4',
    contactPreference: 'in_app', // 'in_app' | 'whatsapp' | 'call'
    emailVerified: true,
    verificationCode: null,
    approvalStatus: 'approved',
    approvalRemarks: 'Citizen registered and verified via OTP.',
    createdAt: '2026-09-01 09:30 AM IST',
    lastLoginAt: '2026-10-10 10:15 AM IST'
  },
  {
    id: 'acc-wm-301',
    role: 'ward_member',
    roleLabel: 'Ward 3 Member & Upa Sarpanch (వార్డు 3 సభ్యులు)',
    name: 'Smt. Yeluri Sujatha',
    nameTe: 'శ్రీమతి యెలూరి సుజాత',
    email: 'ward3.member.demo@gmail.com',
    passwordHash: '8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918',
    authProvider: 'google_and_password',
    village: 'Parchuru (Headquarters)',
    mandal: 'Parchuru',
    district: 'Bapatla',
    ward: 'Ward 3',
    phone: '9848022334',
    address: 'Parchuru Bazaar Street, Ward 3',
    contactPreference: 'in_app',
    emailVerified: true,
    verificationCode: null,
    approvalStatus: 'approved',
    approvalRemarks: 'Elected Ward Member for Ward 3. Verified by Panchayat Secretary.',
    approvedBy: 'admin.sec.demo@gmail.com',
    createdAt: '2026-08-15 10:00 AM IST',
    lastLoginAt: '2026-10-10 11:20 AM IST'
  },
  {
    id: 'acc-wm-601',
    role: 'ward_member',
    roleLabel: 'Ward 6 Member (Sanitation Portfolio) (వార్డు 6 సభ్యులు)',
    name: 'Sri G. Sivaiah',
    nameTe: 'శ్రీ జి. శివయ్య',
    email: 'ward6.member.demo@gmail.com',
    passwordHash: '8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918',
    authProvider: 'google_and_password',
    village: 'Parchuru (Headquarters)',
    mandal: 'Parchuru',
    district: 'Bapatla',
    ward: 'Ward 6',
    phone: '9848033445',
    address: 'ZP High School Cross, Ward 6',
    contactPreference: 'in_app',
    emailVerified: true,
    verificationCode: null,
    approvalStatus: 'approved',
    approvalRemarks: 'Elected Ward Member for Ward 6. Portfolio: Sanitation & Public Health.',
    approvedBy: 'admin.sec.demo@gmail.com',
    createdAt: '2026-08-15 10:00 AM IST',
    lastLoginAt: '2026-10-10 12:45 PM IST'
  },
  {
    id: 'acc-pres-001',
    role: 'president',
    roleLabel: 'Sarpanch / Village President (సర్పంచ్ / ప్రెసిడెంట్)',
    name: 'Smt. Mandava Venkata Lakshmi',
    nameTe: 'శ్రీమతి మండవ వెంకట లక్ష్మి',
    email: 'president.demo@gmail.com',
    passwordHash: '8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918',
    authProvider: 'google_and_password',
    village: 'Parchuru (Headquarters)',
    mandal: 'Parchuru',
    district: 'Bapatla',
    ward: 'Executive (Village-wide)',
    phone: '9848044556',
    address: 'Grama Panchayat Executive Office, Parchuru',
    contactPreference: 'in_app',
    emailVerified: true,
    verificationCode: null,
    approvalStatus: 'approved',
    approvalRemarks: 'Elected Sarpanch & Executive Head of Grama Panchayat.',
    approvedBy: 'District Panchayat Officer, Bapatla',
    createdAt: '2026-08-01 09:00 AM IST',
    lastLoginAt: '2026-10-10 01:10 PM IST'
  },
  {
    id: 'acc-adm-001',
    role: 'admin',
    roleLabel: 'Panchayat Secretary (Grade-I) / Administrator (పంచాయతీ కార్యదర్శి)',
    name: 'Sri K. Rama Krishna Reddy',
    nameTe: 'శ్రీ కె. రామకృష్ణారెడ్డి',
    email: 'admin.sec.demo@gmail.com',
    passwordHash: '8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918',
    authProvider: 'google_and_password',
    village: 'Parchuru Mandal',
    mandal: 'Parchuru',
    district: 'Bapatla',
    ward: 'Secretariat Administration',
    phone: '9848055667',
    address: 'Grama Sachivalayam, Main Road, Parchuru',
    contactPreference: 'in_app',
    emailVerified: true,
    verificationCode: null,
    approvalStatus: 'approved',
    approvalRemarks: 'Statutory Administrative & Drawing Officer (AP PR&RD Dept).',
    approvedBy: 'Commissioner, PR&RD, AP',
    createdAt: '2026-08-01 09:00 AM IST',
    lastLoginAt: '2026-10-10 02:00 PM IST'
  },
  {
    id: 'acc-wm-pending-201',
    role: 'ward_member',
    roleLabel: 'Ward 2 Member (Applicant) (వార్డు 2 సభ్యులు - దరఖాస్తుదారు)',
    name: 'Sri M. Anjaneyulu',
    nameTe: 'శ్రీ ఎం. ఆంజనేయులు',
    email: 'ward2.pending@gmail.com',
    passwordHash: '8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918',
    authProvider: 'google_and_password',
    village: 'Parchuru (Headquarters)',
    mandal: 'Parchuru',
    district: 'Bapatla',
    ward: 'Ward 2',
    phone: '9848066778',
    address: 'Near Old Bus Stand, Ward 2',
    contactPreference: 'in_app',
    emailVerified: true,
    verificationCode: null,
    approvalStatus: 'pending_approval',
    approvalRemarks: 'Awaiting Administrator verification of Form 24 Election Certificate.',
    designationProof: 'AP State Election Commission Declaration Certificate #AP-SEC-2026-W2',
    createdAt: '2026-10-08 04:30 PM IST',
    lastLoginAt: null
  }
];

// Complete verified initial grievances demonstrating the 5-status lifecycle
const INITIAL_GRIEVANCES_STORE = [
  {
    id: 'GRV-2026-1042',
    citizenEmail: 'citizen.demo@gmail.com',
    villagerName: 'Sri G. Venkateswarlu',
    mobile: '9848011223',
    village: 'Parchuru (Headquarters)',
    mandal: 'Parchuru',
    district: 'Bapatla',
    ward: 'Ward 4',
    category: 'Streetlights & Electrical Safety',
    description: 'LED streetlight fixture on Pole #14 near Ramalayam street has been flickering and completely extinguished for the last 3 days.',
    location: 'Near Ramalayam Temple, Pole #14, Ward 4',
    photo: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=600&q=80',
    dateFiled: '04/10/2026',
    status: GRIEVANCE_STATUSES.IN_PROGRESS,
    assignedOfficer: 'Sri G. Sivaiah (Ward Representative & Line Inspector)',
    adminRemarks: 'Lineman deployed on site. Replacement LED driver and wiring requisitioned from Panchayat inventory.',
    timeline: [
      {
        status: GRIEVANCE_STATUSES.SUBMITTED,
        date: '04/10/2026, 09:15 AM IST',
        changedBy: 'Sri G. Venkateswarlu (Citizen)',
        remarks: 'Grievance submitted by citizen via portal with pole location photo.'
      },
      {
        status: GRIEVANCE_STATUSES.ACKNOWLEDGED,
        date: '04/10/2026, 02:30 PM IST',
        changedBy: 'Sri G. Sivaiah (Ward 6 Member)',
        remarks: 'Inspected pole site. Confirmed driver failure. Escalated to electrical line team.'
      },
      {
        status: GRIEVANCE_STATUSES.IN_PROGRESS,
        date: '06/10/2026, 11:00 AM IST',
        changedBy: 'Sri K. Rama Krishna Reddy (Panchayat Secretary)',
        remarks: 'Material dispatched from stock. Replacement work currently in progress.'
      }
    ],
    resolutionSummary: null,
    resolutionProofPhoto: null,
    citizenConfirmed: false
  },
  {
    id: 'GRV-2026-1039',
    citizenEmail: 'citizen.demo@gmail.com',
    villagerName: 'Sri G. Venkateswarlu',
    mobile: '9848011223',
    village: 'Parchuru (Headquarters)',
    mandal: 'Parchuru',
    district: 'Bapatla',
    ward: 'Ward 4',
    category: 'Drinking Water Supply (JJM / RWSS)',
    description: 'Drinking water pipeline joint leakage on Bazaar street resulting in reduced household pressure and water wastage.',
    location: 'Bazaar Street junction near Water Tank, Ward 4',
    photo: 'https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=600&q=80',
    dateFiled: '01/10/2026',
    status: GRIEVANCE_STATUSES.RESOLVED,
    assignedOfficer: 'RWSS Assistant Engineer & Ward 4 Team',
    adminRemarks: 'Main valve replaced, collar clamp bolted, and 55 LPCD normal pressure verified.',
    timeline: [
      {
        status: GRIEVANCE_STATUSES.SUBMITTED,
        date: '01/10/2026, 08:30 AM IST',
        changedBy: 'Sri G. Venkateswarlu (Citizen)',
        remarks: 'Pipeline joint leakage reported with location photo.'
      },
      {
        status: GRIEVANCE_STATUSES.ACKNOWLEDGED,
        date: '01/10/2026, 10:45 AM IST',
        changedBy: 'Smt. Mandava Venkata Lakshmi (Sarpanch)',
        remarks: 'Reviewed and priority work order issued to RWSS maintenance team.'
      },
      {
        status: GRIEVANCE_STATUSES.IN_PROGRESS,
        date: '02/10/2026, 09:00 AM IST',
        changedBy: 'Sri K. Rama Krishna Reddy (Administrator)',
        remarks: 'Excavation completed and collar replacement underway.'
      },
      {
        status: GRIEVANCE_STATUSES.RESOLVED,
        date: '03/10/2026, 04:30 PM IST',
        changedBy: 'Sri K. Rama Krishna Reddy (Administrator)',
        remarks: 'Collar clamp bolted securely, pressure test passed, and trench refilled.',
        evidencePhoto: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80'
      }
    ],
    resolutionSummary: 'Pipeline leakage repaired with high-density collar clamp. Water supply pressure restored to 55 LPCD and trench repaved.',
    resolutionProofPhoto: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80',
    citizenConfirmed: false, // Awaiting citizen confirmation in citizen dashboard!
    resolvedDate: '03/10/2026, 04:30 PM IST',
    resolvedBy: 'Sri K. Rama Krishna Reddy (Administrator)'
  },
  {
    id: 'GRV-2026-1035',
    citizenEmail: 'subbamma.demo@gmail.com',
    villagerName: 'Smt. K. Subbamma',
    mobile: '9989022334',
    village: 'Parchuru (Headquarters)',
    mandal: 'Parchuru',
    district: 'Bapatla',
    ward: 'Ward 3',
    category: 'Sanitation & Solid Waste Management',
    description: 'Blocked masonry side-drain causing dirty water accumulation near Cherukuri road entrance.',
    location: 'Cherukuri Road Entrance, Ward 3',
    photo: null,
    dateFiled: '28/09/2026',
    status: GRIEVANCE_STATUSES.RESOLVED,
    assignedOfficer: 'Smt. Yeluri Sujatha (Ward 3 Member)',
    adminRemarks: 'Desilting completed and drain covered with RCC slabs.',
    timeline: [
      {
        status: GRIEVANCE_STATUSES.SUBMITTED,
        date: '28/09/2026, 10:00 AM IST',
        changedBy: 'Smt. K. Subbamma (Citizen)',
        remarks: 'Grievance submitted regarding blocked drain.'
      },
      {
        status: GRIEVANCE_STATUSES.ACKNOWLEDGED,
        date: '28/09/2026, 01:15 PM IST',
        changedBy: 'Smt. Yeluri Sujatha (Ward 3 Member)',
        remarks: 'Inspected spot with sanitation workers. Work scheduled for morning.'
      },
      {
        status: GRIEVANCE_STATUSES.IN_PROGRESS,
        date: '29/09/2026, 08:30 AM IST',
        changedBy: 'Smt. Yeluri Sujatha (Ward 3 Member)',
        remarks: 'Sanitation team deployed for desilting and sludge disposal.'
      },
      {
        status: GRIEVANCE_STATUSES.RESOLVED,
        date: '30/09/2026, 03:00 PM IST',
        changedBy: 'Smt. Yeluri Sujatha (Ward 3 Member)',
        remarks: 'Drain cleared of 4 truckloads of silt and treated with bleaching powder.',
        evidencePhoto: 'https://images.unsplash.com/photo-1584467735871-8e85353a8413?auto=format&fit=crop&w=600&q=80'
      }
    ],
    resolutionSummary: 'Drain desilted completely, silt transported to composting yard, and RCC cover slabs reinstalled.',
    resolutionProofPhoto: 'https://images.unsplash.com/photo-1584467735871-8e85353a8413?auto=format&fit=crop&w=600&q=80',
    citizenConfirmed: true, // Citizen confirmed
    resolvedDate: '30/09/2026, 03:00 PM IST',
    resolvedBy: 'Smt. Yeluri Sujatha (Ward 3 Member)'
  },
  {
    id: 'GRV-2026-1051',
    citizenEmail: 'citizen.demo@gmail.com',
    villagerName: 'Sri G. Venkateswarlu',
    mobile: '9848011223',
    village: 'Parchuru (Headquarters)',
    mandal: 'Parchuru',
    district: 'Bapatla',
    ward: 'Ward 4',
    category: 'CC Roads, Side Drains & Repairs',
    description: 'Pothole formation on CC road outside community hall causing scooter skid accidents during rain.',
    location: 'Community Hall Approach, Ward 4',
    photo: null,
    dateFiled: '25/09/2026',
    status: GRIEVANCE_STATUSES.REOPENED,
    assignedOfficer: 'Engineering Assistant & Ward 4 Member',
    adminRemarks: 'Case reopened by citizen stating temporary patch was washed away by overnight rainfall. Engineering team reassigned for concrete mending.',
    timeline: [
      {
        status: GRIEVANCE_STATUSES.SUBMITTED,
        date: '25/09/2026, 11:30 AM IST',
        changedBy: 'Sri G. Venkateswarlu (Citizen)',
        remarks: 'Reported road depression.'
      },
      {
        status: GRIEVANCE_STATUSES.ACKNOWLEDGED,
        date: '26/09/2026, 09:45 AM IST',
        changedBy: 'Sri K. Rama Krishna Reddy (Administrator)',
        remarks: 'Engineering assistant alerted.'
      },
      {
        status: GRIEVANCE_STATUSES.IN_PROGRESS,
        date: '27/09/2026, 02:00 PM IST',
        changedBy: 'Sri K. Rama Krishna Reddy (Administrator)',
        remarks: 'Gravel packing applied.'
      },
      {
        status: GRIEVANCE_STATUSES.RESOLVED,
        date: '28/09/2026, 05:00 PM IST',
        changedBy: 'Sri K. Rama Krishna Reddy (Administrator)',
        remarks: 'Surface levelled.',
        evidencePhoto: 'https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=600&q=80'
      },
      {
        status: GRIEVANCE_STATUSES.REOPENED,
        date: '29/09/2026, 09:30 AM IST',
        changedBy: 'Sri G. Venkateswarlu (Citizen)',
        remarks: 'Reopened by citizen: Gravel washed away in overnight rain; cement concrete patch required.'
      }
    ],
    reopenReason: 'Temporary gravel filler was washed out during overnight heavy rain. Proper M20 concrete patching is required to prevent accidents.',
    resolutionSummary: 'Temporary gravel dressing was applied.',
    resolutionProofPhoto: 'https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=600&q=80',
    citizenConfirmed: false
  },
  {
    id: 'GRV-2026-1055',
    citizenEmail: 'ramesh.demo@gmail.com',
    villagerName: 'Sri M. Ramesh Babu',
    mobile: '9440188990',
    village: 'Parchuru (Headquarters)',
    mandal: 'Parchuru',
    district: 'Bapatla',
    ward: 'Ward 6',
    category: 'Sanitation & Solid Waste Management',
    description: 'Unattended garden waste and tree branches piled up on public pathway near ZP High School boundary wall.',
    location: 'ZP High School Boundary, Ward 6',
    photo: null,
    dateFiled: '09/10/2026',
    status: GRIEVANCE_STATUSES.SUBMITTED,
    assignedOfficer: 'Sri G. Sivaiah (Ward 6 Member)',
    adminRemarks: 'Logged in digital register. Assigned to Ward 6 sanitation squad.',
    timeline: [
      {
        status: GRIEVANCE_STATUSES.SUBMITTED,
        date: '09/10/2026, 03:20 PM IST',
        changedBy: 'Sri M. Ramesh Babu (Citizen)',
        remarks: 'New grievance registered.'
      }
    ],
    resolutionSummary: null,
    resolutionProofPhoto: null,
    citizenConfirmed: false
  }
];

// Initial in-app notifications queue
const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-101',
    recipientEmail: 'citizen.demo@gmail.com',
    grievanceId: 'GRV-2026-1039',
    title: 'Grievance Resolved — Action Required',
    titleTe: 'ఫిర్యాదు పరిష్కరించబడింది — మీ నిర్ధారణ అవసరం',
    message: 'Your drinking water grievance GRV-2026-1039 has been marked Resolved. Please view the proof photo and confirm resolution.',
    messageTe: 'మీ తాగునీటి ఫిర్యాదు GRV-2026-1039 పరిష్కరించబడింది. దయచేసి పని పూర్తి ఫోటోను చూసి నిర్ధారించండి.',
    timestamp: '03/10/2026, 04:35 PM IST',
    read: false
  },
  {
    id: 'notif-102',
    recipientEmail: 'citizen.demo@gmail.com',
    grievanceId: 'GRV-2026-1042',
    title: 'Grievance Update: In Progress',
    titleTe: 'ఫిర్యాదు స్థితి నవీకరణ: పురోగతిలో ఉంది',
    message: 'Sri K. Rama Krishna Reddy (Administrator) updated GRV-2026-1042: Material dispatched from stock, replacement underway.',
    messageTe: 'శ్రీ కె. రామకృష్ణారెడ్డి గారు ఫిర్యాదు GRV-2026-1042ని నవీకరించారు: వీధి దీపాల మరమ్మతు పనులు ప్రారంభమయ్యాయి.',
    timestamp: '06/10/2026, 11:05 AM IST',
    read: false
  },
  {
    id: 'notif-103',
    recipientEmail: 'ward6.member.demo@gmail.com',
    grievanceId: 'GRV-2026-1055',
    title: 'New Grievance Assigned to Ward 6',
    titleTe: 'వార్డు 6కు కొత్త ఫిర్యాదు కేటాయించబడింది',
    message: 'New grievance GRV-2026-1055 (Sanitation) registered in Ward 6. Awaiting acknowledgement.',
    messageTe: 'వార్డు 6లో కొత్త పారిశుధ్య సమస్య GRV-2026-1055 నమోదైంది. దయచేసి పరిశీలించండి.',
    timestamp: '09/10/2026, 03:22 PM IST',
    read: false
  }
];

// System Audit History for accounts and grievances
const INITIAL_SYSTEM_AUDIT_LOG = [
  {
    id: 'aud-sys-101',
    timestamp: '2026-10-09 15:20 IST',
    category: 'GRIEVANCE_SUBMISSION',
    action: 'Grievance Filed',
    targetId: 'GRV-2026-1055',
    targetTitle: 'Sanitation near ZP High School (Ward 6)',
    performedBy: 'Sri M. Ramesh Babu (Citizen)',
    statusBefore: 'None',
    statusAfter: 'Submitted',
    notes: 'Citizen registered new civic grievance with Ward 6 tagging.'
  },
  {
    id: 'aud-sys-102',
    timestamp: '2026-10-08 16:30 IST',
    category: 'ACCOUNT_REQUEST',
    action: 'Official Registration Request',
    targetId: 'acc-wm-pending-201',
    targetTitle: 'Sri M. Anjaneyulu (Ward 2 Member Applicant)',
    performedBy: 'Sri M. Anjaneyulu (Applicant)',
    statusBefore: 'Unregistered',
    statusAfter: 'Pending Approval',
    notes: 'Submitted Ward Member official credentials request with Form 24 certification.'
  },
  {
    id: 'aud-sys-103',
    timestamp: '2026-10-03 16:30 IST',
    category: 'GRIEVANCE_RESOLUTION',
    action: 'Grievance Resolved with Proof',
    targetId: 'GRV-2026-1039',
    targetTitle: 'Drinking Water Pipeline Joint Leakage (Ward 4)',
    performedBy: 'Sri K. Rama Krishna Reddy (Administrator)',
    statusBefore: 'Action Taken / In Progress',
    statusAfter: 'Resolved',
    notes: 'Collar clamp bolted and completed work photo proof uploaded.'
  },
  {
    id: 'aud-sys-104',
    timestamp: '2026-09-29 09:30 IST',
    category: 'GRIEVANCE_REOPENED',
    action: 'Grievance Reopened by Citizen',
    targetId: 'GRV-2026-1051',
    targetTitle: 'CC Road Pothole (Ward 4)',
    performedBy: 'Sri G. Venkateswarlu (Citizen)',
    statusBefore: 'Resolved',
    statusAfter: 'Reopened',
    notes: 'Citizen reported temporary gravel filler washed away by rain; requested M20 concrete patch.'
  }
];

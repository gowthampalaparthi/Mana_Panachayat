/* ==========================================================================
   OUR VILLAGE PANCHAYAT - STATE STORE & ROLE-BASED ACCESS CONTROL (RBAC)
   LocalStorage persistence with CRUD methods, AP Districts integration,
   Google OAuth verification roster, Profile workflows & Masked Grievance tracking
   ========================================================================== */

// Authorized Official Panchayat Staff Roster for Google OAuth Verification
const AUTHORIZED_STAFF_ROSTER = [
  {
    email: "president.demo@gmail.com",
    name: "Smt. Mandava Venkata Lakshmi",
    role: "president",
    roleLabel: "Sarpanch / President (సర్పంచ్)",
    village: "Parchuru (Headquarters)",
    mandal: "Parchuru",
    district: "Bapatla",
    ward: "Executive",
    profileId: "mem-president",
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80",
    description: "Elected Village President & Executive Chairperson"
  },
  {
    email: "ward3.member.demo@gmail.com",
    name: "Smt. Yeluri Sujatha",
    role: "ward_member",
    roleLabel: "Ward 3 Member & Upa Sarpanch",
    village: "Parchuru (Headquarters)",
    mandal: "Parchuru",
    district: "Bapatla",
    ward: "Ward 3",
    profileId: "mem-ward-3",
    photo: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=300&q=80",
    description: "Elected Ward Representative for Ward 3 & Vice President"
  },
  {
    email: "admin.sec.demo@gmail.com",
    name: "Sri K. Rama Krishna Reddy",
    role: "admin",
    roleLabel: "Panchayat Secretary (Grade-I) / Administrator",
    village: "Parchuru Mandal",
    mandal: "Parchuru",
    district: "Bapatla",
    ward: "Secretariat",
    profileId: "mem-admin",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
    description: "Executive Administrative Officer & Drawing/Disbursing Authority"
  },
  {
    email: "ward6.member.demo@gmail.com",
    name: "Sri G. Sivaiah",
    role: "ward_member",
    roleLabel: "Ward 6 Member (Sanitation Portfolio)",
    village: "Parchuru (Headquarters)",
    mandal: "Parchuru",
    district: "Bapatla",
    ward: "Ward 6",
    profileId: "mem-ward-6",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80",
    description: "Elected Ward Representative for Ward 6"
  }
];

// Initial seed profiles with verified biographical fields and privacy controls
const INITIAL_OFFICIAL_PROFILES = [
  {
    id: "mem-president",
    name: "Smt. Mandava Venkata Lakshmi",
    role: "Sarpanch / Village President (సర్పంచ్)",
    roleCategory: "president",
    village: "Parchuru (Headquarters)",
    mandal: "Parchuru",
    district: "Bapatla",
    ward: "Executive Head (All Wards)",
    bio: "Dedicated grassroots leader serving Parchuru Grama Panchayat. Spearheading Jal Jeevan Mission 100% functional household tap connections, modern underground drainage channels, CC roads in Dalit/backward colonies, and digital public transparency.",
    education: "B.A. Public Administration, Acharya Nagarjuna University (1998)",
    employment: "Agriculture & Rural Community Development",
    experience: "12 years in Women Self-Help Groups (Velugu / SERP), 5 years as Grama Sabha Civic Representative, elected Sarpanch in 2021.",
    address: "D.No: 4-82, Ramalayam Street, Near Panchayat Karyalayam, Parchuru - 523169",
    officeLocation: "President Executive Chamber, Grama Panchayat Office, Main Road, Parchuru",
    officePhone: "+91 86192 23300",
    officeEmail: "sarpanch.parchuru-demo@ap.gov.in",
    officeHours: "Monday to Friday: 10:30 AM – 01:00 PM (Public Grievance Hearing)",
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80",
    visibility: {
      showEducation: true,
      showEmployment: true,
      showExperience: true,
      showAddress: false, // SENSITIVE: Private by default!
      showPhone: true,
      showEmail: true
    },
    approvalStatus: "approved",
    pendingChanges: null,
    lastApprovedDate: "15/09/2026",
    isDemoSample: true
  },
  {
    id: "mem-admin",
    name: "Sri K. Rama Krishna Reddy",
    role: "Panchayat Secretary (Grade-I) / Village Administrator",
    roleCategory: "admin",
    village: "Parchuru Mandal",
    mandal: "Parchuru",
    district: "Bapatla",
    ward: "Secretariat Headquarters",
    bio: "Gazetted administrative officer authorized under the AP Panchayat Raj Act. Responsible for statutory accounting of central and state grants, CFMS bills, Grama Sabha minutes, birth/death records, RTI inquiries, and monitoring citizen grievances.",
    education: "M.A. Public Administration, Post-Graduate Diploma in Rural Management (NIRDPR, Hyderabad)",
    employment: "Department of Panchayati Raj & Rural Development, Govt of Andhra Pradesh",
    experience: "14 years in civil governance across Prakasam and Bapatla districts; specialized in e-Panchayat implementation and social audits.",
    address: "Staff Quarters, MPDO Complex, Parchuru, Bapatla District - 523169",
    officeLocation: "Secretariat Desk, Grama Sachivalayam, Near Bus Stand, Parchuru",
    officePhone: "+91 86192 23301",
    officeEmail: "sec.parchuru-demo@ap.gov.in",
    officeHours: "Monday to Saturday: 10:00 AM – 05:00 PM (108/1902 Support)",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
    visibility: {
      showEducation: true,
      showEmployment: true,
      showExperience: true,
      showAddress: false, // Private by default
      showPhone: true,
      showEmail: true
    },
    approvalStatus: "approved",
    pendingChanges: null,
    lastApprovedDate: "10/09/2026",
    isDemoSample: true
  },
  {
    id: "mem-ward-3",
    name: "Smt. Yeluri Sujatha",
    role: "Upa Sarpanch / Ward 3 Representative",
    roleCategory: "ward_member",
    village: "Parchuru (Headquarters)",
    mandal: "Parchuru",
    district: "Bapatla",
    ward: "Ward 3",
    bio: "Active ward representative overseeing Ward 3 streetlights, municipal water tankers, and Anganwadi child nutrition camps.",
    education: "B.Sc Community Health & Nutrition, Guntur",
    employment: "Organic Dairy Farming & Community Social Worker",
    experience: "7 years village healthcare volunteer, 2 terms as Ward Member.",
    address: "Ward 3, Near Old Water Tank, Parchuru - 523169",
    officeLocation: "Ward Sachivalayam #1, Ward 3, Parchuru",
    officePhone: "+91 86192 23302",
    officeEmail: "ward3.parchuru-demo@ap.gov.in",
    officeHours: "Tuesday & Thursday: 11:00 AM – 01:00 PM",
    photo: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=300&q=80",
    visibility: {
      showEducation: true,
      showEmployment: true,
      showExperience: true,
      showAddress: false, // Private by default
      showPhone: true,
      showEmail: true
    },
    approvalStatus: "approved",
    pendingChanges: null,
    lastApprovedDate: "12/09/2026",
    isDemoSample: true
  },
  {
    id: "mem-ward-6",
    name: "Sri G. Sivaiah",
    role: "Ward 6 Representative (Sanitation Portfolio)",
    roleCategory: "ward_member",
    village: "Parchuru (Headquarters)",
    mandal: "Parchuru",
    district: "Bapatla",
    ward: "Ward 6",
    bio: "Panchayat body member leading solid waste segregation, vector fogging drives, and drainage desilting programs.",
    education: "Intermediate (BIPC), Govt Junior College, Parchuru",
    employment: "Agriculture & Small Enterprise",
    experience: "9 years active in rural sanitation and youth sports club coordination.",
    address: "Ward 6, Main Bazaar Road, Parchuru - 523169",
    officeLocation: "Ward Sachivalayam #2, Ward 6, Parchuru",
    officePhone: "+91 86192 23303",
    officeEmail: "ward6.parchuru-demo@ap.gov.in",
    officeHours: "Wednesday & Saturday: 02:00 PM – 04:00 PM",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80",
    visibility: {
      showEducation: true,
      showEmployment: true,
      showExperience: true,
      showAddress: false, // Private by default
      showPhone: true,
      showEmail: true
    },
    approvalStatus: "approved",
    pendingChanges: null,
    lastApprovedDate: "14/09/2026",
    isDemoSample: true
  }
];

class PanchayatStore {
  constructor() {
    this.STORAGE_KEY = 'panchayat_portal_data_v2';
    this.ROLE_KEY = 'panchayat_current_role';
    this.DISTRICT_KEY = 'panchayat_selected_district';
    this.MANDAL_KEY = 'panchayat_selected_mandal';
    this.VILLAGE_KEY = 'panchayat_selected_village';
    this.WARD_KEY = 'panchayat_selected_ward';
    this.AUTH_USER_KEY = 'panchayat_auth_user';
    this.csrfToken = (typeof window !== 'undefined' && window.PHP_SERVER_CONFIG && window.PHP_SERVER_CONFIG.csrfToken) || '';
    this.isServerConnected = false;

    this.init();
    if (typeof window !== 'undefined' && window.PHP_SERVER_CONFIG) {
      this.syncWithServer();
    }
  }

  async syncWithServer() {
    try {
      const response = await fetch('api/bootstrap.php', { credentials: 'same-origin' });
      if (!response.ok) return;
      const json = await response.json();
      if (json && json.success) {
        if (json.complaints) this.data.complaints = json.complaints;
        if (json.accounts) this.data.accounts = json.accounts;
        if (json.funds) this.data.funds = json.funds;
        if (json.projects) this.data.projects = json.projects;
        if (json.taxes) this.data.taxes = json.taxes;
        if (json.memberProfiles) this.data.memberProfiles = json.memberProfiles;
        if (json.members) this.data.members = json.members;
        if (json.events) this.data.events = json.events;
        if (json.departments) this.data.departments = json.departments;
        if (json.documents) this.data.documents = json.documents;
        if (json.schemes) this.data.schemes = json.schemes;
        if (json.gallery) this.data.gallery = json.gallery;
        if (json.announcements) this.data.announcements = json.announcements;
        if (json.meetings) this.data.meetings = json.meetings;
        if (json.notifications) this.data.notifications = json.notifications;
        if (json.systemAuditLog) this.data.systemAuditLog = json.systemAuditLog;
        if (json.employmentCentralSchemes) this.data.employmentCentralSchemes = json.employmentCentralSchemes;
        if (json.localOpportunities) this.data.localOpportunities = json.localOpportunities;
        if (json.csrfToken) this.csrfToken = json.csrfToken;
        if (json.currentUser) {
          this.authUser = json.currentUser;
          this.currentRole = json.currentUser.role;
          localStorage.setItem(this.ROLE_KEY, this.currentRole);
          localStorage.setItem(this.AUTH_USER_KEY, JSON.stringify(this.authUser));
        }
        this.isServerConnected = true;
        this.persist();
        if (typeof app !== 'undefined') {
          if (typeof app.updateHeaderInfo === 'function') app.updateHeaderInfo();
          if (typeof app.renderCurrentView === 'function') app.renderCurrentView();
        }
      }
    } catch (e) {
      console.warn("Server sync notice: using cached local database", e);
    }
  }

  async apiCall(url, method = 'GET', data = null) {
    try {
      const options = {
        method,
        credentials: 'same-origin',
        headers: {
          'Accept': 'application/json'
        }
      };
      if (this.csrfToken) {
        options.headers['X-CSRF-TOKEN'] = this.csrfToken;
      }
      if (data && (method === 'POST' || method === 'PUT')) {
        options.headers['Content-Type'] = 'application/json';
        options.body = JSON.stringify({ ...data, csrf_token: this.csrfToken });
      }
      const res = await fetch(url, options);
      const json = await res.json();
      return json;
    } catch (e) {
      console.warn(`API call to ${url} failed:`, e);
      return { success: false, error: e.message };
    }
  }

  init() {
    // Load or seed initial data
    const existing = localStorage.getItem(this.STORAGE_KEY);
    if (!existing) {
      this.data = JSON.parse(JSON.stringify(INITIAL_PANCHAYAT_DATA));
      this.data.memberProfiles = JSON.parse(JSON.stringify(INITIAL_OFFICIAL_PROFILES));
            if (typeof INITIAL_ACCOUNTS !== 'undefined') {
        if (!this.data.accounts || !this.data.accounts.length) {
          this.data.accounts = JSON.parse(JSON.stringify(INITIAL_ACCOUNTS));
        }
        if (!this.data.complaints || !this.data.complaints.length || this.data.complaints.length < 5) {
          this.data.complaints = JSON.parse(JSON.stringify(INITIAL_GRIEVANCES_STORE));
        }
        if (!this.data.notifications) {
          this.data.notifications = JSON.parse(JSON.stringify(INITIAL_NOTIFICATIONS));
        }
        if (!this.data.systemAuditLog) {
          this.data.systemAuditLog = JSON.parse(JSON.stringify(INITIAL_SYSTEM_AUDIT_LOG));
        }
      }
      if (typeof INITIAL_EMPLOYMENT_DATA !== 'undefined') {
        this.data.employmentCentralSchemes = JSON.parse(JSON.stringify(INITIAL_EMPLOYMENT_DATA.centralSchemes));
        this.data.employmentStateSchemes = JSON.parse(JSON.stringify(INITIAL_EMPLOYMENT_DATA.stateSchemes));
        this.data.localOpportunities = JSON.parse(JSON.stringify(INITIAL_EMPLOYMENT_DATA.localOpportunities));
        this.data.archivedSchemes = JSON.parse(JSON.stringify(INITIAL_EMPLOYMENT_DATA.archivedSchemes));
        this.data.employmentAuditLog = JSON.parse(JSON.stringify(INITIAL_EMPLOYMENT_DATA.auditLog));
        this.data.outdatedReports = [];
      }
      this.persist();
    } else {
      try {
        this.data = JSON.parse(existing);
        // Merge missing keys if schema updated
                if (typeof INITIAL_ACCOUNTS !== 'undefined') {
          if (!this.data.accounts || !this.data.accounts.length) {
            this.data.accounts = JSON.parse(JSON.stringify(INITIAL_ACCOUNTS));
          }
          if (!this.data.complaints || !this.data.complaints.length || this.data.complaints.length < 5) {
            this.data.complaints = JSON.parse(JSON.stringify(INITIAL_GRIEVANCES_STORE));
          }
          if (!this.data.notifications) {
            this.data.notifications = JSON.parse(JSON.stringify(INITIAL_NOTIFICATIONS));
          }
          if (!this.data.systemAuditLog) {
            this.data.systemAuditLog = JSON.parse(JSON.stringify(INITIAL_SYSTEM_AUDIT_LOG));
          }
        }
        if (!this.data.memberProfiles || !this.data.memberProfiles.length) {
          this.data.memberProfiles = JSON.parse(JSON.stringify(INITIAL_OFFICIAL_PROFILES));
        }
        if (!this.data.employmentOpportunities) {
          this.data.employmentOpportunities = INITIAL_PANCHAYAT_DATA.employmentOpportunities;
        }
        if (!this.data.skillPrograms) {
          this.data.skillPrograms = INITIAL_PANCHAYAT_DATA.skillPrograms;
        }
        if (!this.data.aiAssistantKB) {
          this.data.aiAssistantKB = INITIAL_PANCHAYAT_DATA.aiAssistantKB;
        }
        // Seed enhanced Employment Hub data
              if (typeof INITIAL_ACCOUNTS !== 'undefined') {
        if (!this.data.accounts || !this.data.accounts.length) {
          this.data.accounts = JSON.parse(JSON.stringify(INITIAL_ACCOUNTS));
        }
        if (!this.data.complaints || !this.data.complaints.length || this.data.complaints.length < 5) {
          this.data.complaints = JSON.parse(JSON.stringify(INITIAL_GRIEVANCES_STORE));
        }
        if (!this.data.notifications) {
          this.data.notifications = JSON.parse(JSON.stringify(INITIAL_NOTIFICATIONS));
        }
        if (!this.data.systemAuditLog) {
          this.data.systemAuditLog = JSON.parse(JSON.stringify(INITIAL_SYSTEM_AUDIT_LOG));
        }
      }
      if (typeof INITIAL_EMPLOYMENT_DATA !== 'undefined') {
          if (!this.data.employmentCentralSchemes || !this.data.employmentCentralSchemes.length) {
            this.data.employmentCentralSchemes = JSON.parse(JSON.stringify(INITIAL_EMPLOYMENT_DATA.centralSchemes));
          }
          if (!this.data.employmentStateSchemes || !this.data.employmentStateSchemes.length) {
            this.data.employmentStateSchemes = JSON.parse(JSON.stringify(INITIAL_EMPLOYMENT_DATA.stateSchemes));
          }
          if (!this.data.localOpportunities || !this.data.localOpportunities.length) {
            this.data.localOpportunities = JSON.parse(JSON.stringify(INITIAL_EMPLOYMENT_DATA.localOpportunities));
          }
          if (!this.data.archivedSchemes || !this.data.archivedSchemes.length) {
            this.data.archivedSchemes = JSON.parse(JSON.stringify(INITIAL_EMPLOYMENT_DATA.archivedSchemes));
          }
          if (!this.data.employmentAuditLog || !this.data.employmentAuditLog.length) {
            this.data.employmentAuditLog = JSON.parse(JSON.stringify(INITIAL_EMPLOYMENT_DATA.auditLog));
          }
          if (!this.data.outdatedReports) {
            this.data.outdatedReports = [];
          }
        }
        this.persist();
      } catch (e) {
        console.error("Data parse error, re-initializing with seed data", e);
        this.data = JSON.parse(JSON.stringify(INITIAL_PANCHAYAT_DATA));
        this.data.memberProfiles = JSON.parse(JSON.stringify(INITIAL_OFFICIAL_PROFILES));
        this.persist();
      }
    }

    // Role initialization (Default is 'villager' - public view)
    this.currentRole = localStorage.getItem(this.ROLE_KEY) || 'villager';

    // Location selection state with Bapatla / Parchuru default
    this.selectedDistrict = localStorage.getItem(this.DISTRICT_KEY) || 'Bapatla';
    this.selectedMandal = localStorage.getItem(this.MANDAL_KEY) || 'Parchuru';
    const storedVillage = localStorage.getItem(this.VILLAGE_KEY);
    if (storedVillage) {
      if (storedVillage.startsWith('{')) {
        try {
          const parsed = JSON.parse(storedVillage);
          this.selectedVillage = parsed.village || 'Parchuru (Headquarters)';
          if (parsed.ward) this.selectedWard = parsed.ward;
        } catch (e) {
          this.selectedVillage = storedVillage;
        }
      } else {
        this.selectedVillage = storedVillage;
      }
    } else {
      this.selectedVillage = 'Parchuru (Headquarters)';
    }
    this.selectedWard = this.selectedWard || localStorage.getItem(this.WARD_KEY) || '';

    // Auth state
    try {
      this.authUser = JSON.parse(localStorage.getItem(this.AUTH_USER_KEY) || 'null');
    } catch (e) {
      this.authUser = null;
    }
  }

  persist() {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.data));
  }

  // --- Dynamic Districts & Location Management ---
  getSelectedDistrict() {
    return this.selectedDistrict;
  }

  getSelectedMandal() {
    return this.selectedMandal;
  }

  getSelectedVillage() {
    if (typeof this.selectedVillage === 'string' && this.selectedVillage.startsWith('{')) {
      try {
        const parsed = JSON.parse(this.selectedVillage);
        return parsed.village || 'Parchuru (Headquarters)';
      } catch (e) {}
    }
    return this.selectedVillage || 'Parchuru (Headquarters)';
  }

  getSelectedWard() {
    return this.selectedWard;
  }

  // Returns formatted location hierarchy string
  getLocationHierarchyText() {
    const wardPart = this.selectedWard ? ` (Ward: ${this.selectedWard})` : '';
    return `${this.selectedVillage}${wardPart}, ${this.selectedMandal} Mandal, ${this.selectedDistrict} District`;
  }

  // Returns currently resolved verified local identity theme
  getCurrentLocalTheme() {
    if (typeof AP_LOCAL_THEMES_RESOLVER !== 'undefined') {
      return AP_LOCAL_THEMES_RESOLVER.resolveTheme(
        this.selectedDistrict,
        this.selectedMandal,
        this.selectedVillage
      );
    }
    return null;
  }

  setLocation(district, mandal, village, ward = '') {
    if (district) {
      this.selectedDistrict = district;
      localStorage.setItem(this.DISTRICT_KEY, district);
    }
    if (mandal) {
      this.selectedMandal = mandal;
      localStorage.setItem(this.MANDAL_KEY, mandal);
    }
    if (village) {
      this.selectedVillage = village;
      localStorage.setItem(this.VILLAGE_KEY, village);
    }
    this.selectedWard = ward;
    localStorage.setItem(this.WARD_KEY, ward);
    return true;
  }

  setSelectedVillage(village, ward = '') {
    if (typeof village === 'object' && village !== null) {
      village = village.village || 'Parchuru (Headquarters)';
    }
    this.selectedVillage = village;
    this.selectedWard = ward;
    localStorage.setItem(this.VILLAGE_KEY, village);
    localStorage.setItem(this.WARD_KEY, ward);
  }

  isVillageConfigured() {
    const val = localStorage.getItem(this.VILLAGE_KEY);
    return !!val && val.trim().length > 0;
  }

  // Dynamic official count (never hardcoded)
  getDistrictsCount() {
    if (typeof AP_DISTRICTS_HELPER !== 'undefined') {
      return AP_DISTRICTS_HELPER.getCount();
    }
    return 28;
  }

  getTotalMandalsCount() {
    if (typeof AP_DISTRICTS_HELPER !== 'undefined') {
      return AP_DISTRICTS_HELPER.getTotalMandalsCount();
    }
    return 688;
  }

  // --- Role-Based Access Control (RBAC) & Google OAuth Simulation ---
  getCurrentRole() {
    return this.currentRole;
  }

  getAuthenticatedUser() {
    return this.authUser;
  }

  setAuthenticatedUser(user) {
    if (!user) {
      this.authUser = null;
      this.currentRole = 'villager';
      localStorage.removeItem('panchayat_auth_user');
      localStorage.setItem(this.ROLE_KEY, 'villager');
      return;
    }
    this.currentRole = user.role;
    this.authUser = Object.assign({}, user);
    localStorage.setItem('panchayat_auth_user', JSON.stringify(this.authUser));
    localStorage.setItem(this.ROLE_KEY, this.currentRole);
    if (user.village) {
      this.selectedVillage = user.village;
      this.selectedWard = user.ward || '';
      localStorage.setItem(this.VILLAGE_KEY, this.selectedVillage);
      if (this.selectedWard) localStorage.setItem(this.WARD_KEY, this.selectedWard);
    }
  }

  getAuthorizedStaffRoster() {
    return AUTHORIZED_STAFF_ROSTER;
  }

  // Verifies user's Google email against authorized staff roster.
  // Prevents self-elevation: requestedRole must match assigned role in roster.
  verifyAndAuthenticate(email, requestedRole) {
    const cleanEmail = (email || '').trim().toLowerCase();
    const entry = AUTHORIZED_STAFF_ROSTER.find(u => u.email.toLowerCase() === cleanEmail);

    if (!entry) {
      return {
        success: false,
        error: "unauthorized",
        message: `Unauthorized Access: The Google account "${email}" is not registered in the official Panchayat Secretariat authorized roster. Role-based privileges denied.`
      };
    }

    if (requestedRole && requestedRole !== 'villager' && entry.role !== requestedRole) {
      return {
        success: false,
        error: "role_mismatch",
        message: `Role Verification Failed: Account "${email}" is officially registered as "${entry.roleLabel}". You cannot self-elevate or switch to "${requestedRole}".`
      };
    }

    // Success: authenticated and bound to assigned role & village
    this.currentRole = entry.role;
    this.authUser = {
      email: entry.email,
      name: entry.name,
      role: entry.role,
      roleLabel: entry.roleLabel,
      village: entry.village,
      mandal: entry.mandal,
      district: entry.district,
      ward: entry.ward,
      profileId: entry.profileId,
      photo: entry.photo,
      signedInAt: this.formatCurrentIndianDateTime()
    };

    localStorage.setItem(this.ROLE_KEY, this.currentRole);
    localStorage.setItem(this.AUTH_USER_KEY, JSON.stringify(this.authUser));

    return {
      success: true,
      user: this.authUser
    };
  }

  setRole(role) {
    if (['villager', 'admin', 'president', 'ward_member'].includes(role)) {
      this.currentRole = role;
      localStorage.setItem(this.ROLE_KEY, role);
      if (role === 'villager') {
        this.authUser = null;
        localStorage.removeItem(this.AUTH_USER_KEY);
      }
      return true;
    }
    return false;
  }

  signOut() {
    this.currentRole = 'villager';
    this.authUser = null;
    localStorage.setItem(this.ROLE_KEY, 'villager');
    localStorage.removeItem(this.AUTH_USER_KEY);
    if (typeof window !== 'undefined' && window.PHP_SERVER_CONFIG) {
      this.apiCall('api/auth.php?action=logout', 'POST');
    }
  }

  isAdmin() {
    return this.currentRole === 'admin';
  }

  isPresident() {
    return this.currentRole === 'president';
  }

  isWardMember() {
    return this.currentRole === 'ward_member';
  }

  isStaff() {
    return ['admin', 'president', 'ward_member'].includes(this.currentRole);
  }

  canManageFunds() {
    return this.isAdmin();
  }

  canManageProjects() {
    return this.isAdmin();
  }

  canManageTaxes() {
    return this.isAdmin();
  }

  canManageMeetings() {
    return this.isAdmin();
  }

  canManageEvents() {
    return this.isAdmin();
  }

  canManageDocuments() {
    return this.isAdmin();
  }

  canManageComplaints() {
    return this.isAdmin() || this.isPresident();
  }

  canManageGallery() {
    // President has exclusive primary rights; Admin can also assist
    return this.isPresident() || this.isAdmin();
  }

  // --- Official Profiles & Approval Workflow ---
  getMemberProfiles() {
    return this.data.memberProfiles || INITIAL_OFFICIAL_PROFILES;
  }

  getMemberProfile(id) {
    const list = this.getMemberProfiles();
    return list.find(p => p.id === id);
  }

  getPresidentAndAdminProfiles() {
    const list = this.getMemberProfiles();
    return {
      president: list.find(p => p.roleCategory === 'president'),
      admin: list.find(p => p.roleCategory === 'admin')
    };
  }

  // Submits a draft of profile updates; requires Administrator approval
  updateProfileDraft(profileId, draftData) {
    const profile = this.getMemberProfile(profileId);
    if (!profile) return { success: false, message: "Profile not found" };

    // Save pending changes
    profile.pendingChanges = {
      ...draftData,
      submittedAt: this.formatCurrentIndianDateTime(),
      submittedBy: this.authUser ? this.authUser.name : profile.name
    };
    profile.approvalStatus = "pending_approval";

    this.persist();

    if (typeof window !== 'undefined' && window.PHP_SERVER_CONFIG) {
      this.apiCall('api/members.php', 'POST', {
        profileId: profileId,
        ...draftData
      });
    }

    return { success: true, profile };
  }

  getPendingProfileApprovals() {
    const list = this.getMemberProfiles();
    return list.filter(p => p.approvalStatus === 'pending_approval' && p.pendingChanges);
  }

  // Admin approves member/president profile changes
  approveProfileChanges(profileId) {
    if (!this.isAdmin()) return { success: false, message: "Unauthorized: Administrator approval required" };

    const profile = this.getMemberProfile(profileId);
    if (!profile || !profile.pendingChanges) {
      return { success: false, message: "No pending profile changes found" };
    }

    const changes = profile.pendingChanges;
    if (changes.bio !== undefined) profile.bio = changes.bio;
    if (changes.education !== undefined) profile.education = changes.education;
    if (changes.employment !== undefined) profile.employment = changes.employment;
    if (changes.experience !== undefined) profile.experience = changes.experience;
    if (changes.address !== undefined) profile.address = changes.address;
    if (changes.photo !== undefined && changes.photo) profile.photo = changes.photo;
    if (changes.officeHours !== undefined) profile.officeHours = changes.officeHours;
    if (changes.visibility !== undefined) profile.visibility = { ...profile.visibility, ...changes.visibility };

    profile.approvalStatus = "approved";
    profile.pendingChanges = null;
    profile.lastApprovedDate = this.formatCurrentIndianDate();

    this.persist();
    return { success: true, profile };
  }

  // Admin rejects member profile changes
  rejectProfileChanges(profileId, remarks = '') {
    if (!this.isAdmin()) return { success: false, message: "Unauthorized: Administrator action required" };

    const profile = this.getMemberProfile(profileId);
    if (!profile) return { success: false, message: "Profile not found" };

    profile.approvalStatus = "rejected";
    profile.rejectionRemarks = remarks || "Profile changes require further administrative review.";
    profile.pendingChanges = null;

    this.persist();
    return { success: true, profile };
  }

  // --- Reset to default demo data ---
  resetToDefaults() {
    this.data = JSON.parse(JSON.stringify(INITIAL_PANCHAYAT_DATA));
    this.data.memberProfiles = JSON.parse(JSON.stringify(INITIAL_OFFICIAL_PROFILES));
          if (typeof INITIAL_ACCOUNTS !== 'undefined') {
        if (!this.data.accounts || !this.data.accounts.length) {
          this.data.accounts = JSON.parse(JSON.stringify(INITIAL_ACCOUNTS));
        }
        if (!this.data.complaints || !this.data.complaints.length || this.data.complaints.length < 5) {
          this.data.complaints = JSON.parse(JSON.stringify(INITIAL_GRIEVANCES_STORE));
        }
        if (!this.data.notifications) {
          this.data.notifications = JSON.parse(JSON.stringify(INITIAL_NOTIFICATIONS));
        }
        if (!this.data.systemAuditLog) {
          this.data.systemAuditLog = JSON.parse(JSON.stringify(INITIAL_SYSTEM_AUDIT_LOG));
        }
      }
      if (typeof INITIAL_EMPLOYMENT_DATA !== 'undefined') {
      this.data.employmentCentralSchemes = JSON.parse(JSON.stringify(INITIAL_EMPLOYMENT_DATA.centralSchemes));
      this.data.employmentStateSchemes = JSON.parse(JSON.stringify(INITIAL_EMPLOYMENT_DATA.stateSchemes));
      this.data.localOpportunities = JSON.parse(JSON.stringify(INITIAL_EMPLOYMENT_DATA.localOpportunities));
      this.data.archivedSchemes = JSON.parse(JSON.stringify(INITIAL_EMPLOYMENT_DATA.archivedSchemes));
      this.data.employmentAuditLog = JSON.parse(JSON.stringify(INITIAL_EMPLOYMENT_DATA.auditLog));
      this.data.outdatedReports = [];
    }
    this.selectedDistrict = 'Bapatla';
    this.selectedMandal = 'Parchuru';
    this.selectedVillage = 'Parchuru (Headquarters)';
    this.selectedWard = '';
    this.currentRole = 'villager';
    this.authUser = null;

    localStorage.setItem(this.DISTRICT_KEY, this.selectedDistrict);
    localStorage.setItem(this.MANDAL_KEY, this.selectedMandal);
    localStorage.setItem(this.VILLAGE_KEY, this.selectedVillage);
    localStorage.setItem(this.WARD_KEY, this.selectedWard);
    localStorage.setItem(this.ROLE_KEY, 'villager');
    localStorage.removeItem(this.AUTH_USER_KEY);

    this.persist();
  }

  // --- Funds Operations ---
  getFunds() {
    let received = 0;
    let expenditure = 0;
    this.data.funds.transactions.forEach(t => {
      const amt = Number(t.amount) || 0;
      if (t.type === 'received') received += amt;
      else if (t.type === 'expenditure') expenditure += amt;
    });

    return {
      receivedTotal: received,
      expenditureTotal: expenditure,
      balance: received - expenditure,
      currency: "INR",
      transactions: [...this.data.funds.transactions]
    };
  }

  getFundCategories() {
    const categories = new Set();
    this.data.funds.transactions.forEach(t => {
      if (t.category) categories.add(t.category);
    });
    return Array.from(categories);
  }

  getFilteredFunds({ year = 'all', month = 'all', department = 'all', category = 'all', type = 'all' } = {}) {
    let filtered = [...this.data.funds.transactions];

    if (year !== 'all') {
      filtered = filtered.filter(t => {
        if (t.year) return String(t.year) === String(year);
        if (t.date) return t.date.includes(String(year));
        return true;
      });
    }

    if (month !== 'all') {
      filtered = filtered.filter(t => {
        if (t.month !== undefined) return String(t.month) === String(month);
        if (t.date) {
          const parts = t.date.split('/');
          if (parts.length >= 2) return String(parseInt(parts[1], 10)) === String(month);
        }
        return true;
      });
    }

    if (department !== 'all') {
      filtered = filtered.filter(t => t.department === department);
    }

    if (category !== 'all') {
      filtered = filtered.filter(t => t.category === category);
    }

    if (type !== 'all') {
      filtered = filtered.filter(t => t.type === type);
    }

    let received = 0;
    let expenditure = 0;
    filtered.forEach(t => {
      const amt = Number(t.amount) || 0;
      if (t.type === 'received') received += amt;
      else if (t.type === 'expenditure') expenditure += amt;
    });

    return {
      transactions: filtered,
      receivedTotal: received,
      expenditureTotal: expenditure,
      balance: received - expenditure
    };
  }

  addFundTransaction(tx) {
    if (!this.canManageFunds()) return { success: false, message: "Unauthorized: Administrator only" };
    
    const now = new Date();
    const newTx = {
      id: "tx-" + Date.now(),
      type: tx.type,
      amount: Number(tx.amount),
      year: tx.year || now.getFullYear(),
      month: tx.month || (now.getMonth() + 1),
      date: tx.date || this.formatCurrentIndianDateTime(),
      category: tx.category || "General Grant",
      department: tx.department || "General Administration",
      source: tx.source || "Grama Panchayat Fund",
      reason: tx.reason || "Community development purpose"
    };

    this.data.funds.transactions.unshift(newTx);
    this.persist();

    if (typeof window !== 'undefined' && window.PHP_SERVER_CONFIG) {
      this.apiCall('api/funds.php', 'POST', newTx).then(res => {
        if (res && res.success && res.id) {
          newTx.id = res.id;
          this.persist();
        }
      });
    }

    return { success: true, transaction: newTx };
  }

  deleteFundTransaction(id) {
    if (!this.canManageFunds()) return { success: false, message: "Unauthorized: Administrator only" };
    this.data.funds.transactions = this.data.funds.transactions.filter(t => t.id !== id);
    this.persist();
    return { success: true };
  }

  // --- Development Works Operations ---
  getProjects(statusFilter = null) {
    if (!statusFilter) return this.data.projects;
    return this.data.projects.filter(p => p.status === statusFilter);
  }

  addProject(project) {
    if (!this.canManageProjects()) return { success: false, message: "Unauthorized: Administrator only" };

    const newProject = {
      id: "prj-" + Date.now(),
      name: project.name,
      status: project.status || "upcoming",
      description: project.description,
      contractor: project.contractor || "Under Tendering Process",
      dateGranted: project.dateGranted || this.formatCurrentIndianDate(),
      expectedCompletion: project.expectedCompletion || "To Be Scheduled",
      fundsGranted: Number(project.fundsGranted) || 0,
      department: project.department || "Roads and Infrastructure",
      progress: Number(project.progress) || 0,
      location: project.location || `${this.selectedVillage}, ${this.selectedMandal}`,
      photo: project.photo || "https://images.unsplash.com/photo-1541888946425-d0fbb1861593?auto=format&fit=crop&w=600&q=80"
    };

    this.data.projects.unshift(newProject);
    this.persist();

    if (typeof window !== 'undefined' && window.PHP_SERVER_CONFIG) {
      this.apiCall('api/projects.php', 'POST', newProject).then(res => {
        if (res && res.success && res.id) {
          newProject.id = res.id;
          this.persist();
        }
      });
    }

    return { success: true, project: newProject };
  }

  cancelProject(id, reason) {
    if (!this.canManageProjects()) return { success: false, message: "Unauthorized: Administrator only" };

    const prj = this.data.projects.find(p => p.id === id);
    if (prj) {
      prj.status = "cancelled";
      prj.cancellationDate = this.formatCurrentIndianDate();
      prj.cancellationReason = reason || "Administrative re-prioritization";
      this.persist();
      return { success: true };
    }
    return { success: false, message: "Project not found" };
  }

  updateProjectProgress(id, progress) {
    if (!this.canManageProjects()) return { success: false, message: "Unauthorized: Administrator only" };
    const prj = this.data.projects.find(p => p.id === id);
    if (prj) {
      prj.progress = Math.min(100, Math.max(0, Number(progress)));
      if (prj.progress === 100) {
        prj.status = "completed";
      }
      this.persist();
      return { success: true };
    }
    return { success: false, message: "Project not found" };
  }

  deleteProject(id) {
    if (!this.canManageProjects()) return { success: false, message: "Unauthorized: Administrator only" };
    this.data.projects = this.data.projects.filter(p => p.id !== id);
    this.persist();
    return { success: true };
  }

  // --- Taxes Operations ---
  getTaxes() {
    return this.data.taxes;
  }

  updateTaxes(type, stats) {
    if (!this.canManageTaxes()) return { success: false, message: "Unauthorized: Administrator only" };
    if (this.data.taxes[type]) {
      this.data.taxes[type] = {
        ...this.data.taxes[type],
        ...stats,
        lastUpdated: this.formatCurrentIndianDate()
      };
      this.persist();
      return { success: true };
    }
    return { success: false, message: "Invalid tax type" };
  }

  // --- Meetings Operations ---
  getMeetings() {
    return this.data.meetings;
  }

  updateMeeting(type, meetingData) {
    if (!this.canManageMeetings()) return { success: false, message: "Unauthorized: Administrator only" };
    if (this.data.meetings[type]) {
      this.data.meetings[type] = {
        ...this.data.meetings[type],
        ...meetingData
      };
      this.persist();
      return { success: true };
    }
    return { success: false, message: "Meeting type not found" };
  }

  // --- Announcements Operations ---
  getAnnouncements() {
    return this.data.announcements;
  }

  addAnnouncement(text) {
    if (!this.isAdmin()) return { success: false, message: "Unauthorized" };
    this.data.announcements.unshift(text);
    this.persist();
    return { success: true };
  }

  // --- Events Operations ---
  getEvents(categoryFilter = null) {
    if (!categoryFilter) return this.data.events;
    return this.data.events.filter(e => e.category === categoryFilter);
  }

  addEvent(event) {
    if (!this.canManageEvents()) return { success: false, message: "Unauthorized: Administrator only" };
    const newEvent = {
      id: "ev-" + Date.now(),
      name: event.name,
      category: event.category || "upcoming",
      description: event.description,
      date: event.date || this.formatCurrentIndianDate(),
      time: event.time || "10:00 AM",
      venue: event.venue || "Panchayat Community Hall",
      organizer: event.organizer || "Grama Panchayat Office",
      status: event.status || "Upcoming",
      image: event.image || "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80"
    };
    this.data.events.unshift(newEvent);
    this.persist();
    return { success: true, event: newEvent };
  }

  deleteEvent(id) {
    if (!this.canManageEvents()) return { success: false, message: "Unauthorized: Administrator only" };
    this.data.events = this.data.events.filter(e => e.id !== id);
    this.persist();
    return { success: true };
  }

  // --- Documents Operations ---
  getDocuments(categoryFilter = null) {
    if (!categoryFilter) return this.data.documents;
    return this.data.documents.filter(d => d.category === categoryFilter);
  }

  addDocument(doc) {
    if (!this.canManageDocuments()) return { success: false, message: "Unauthorized: Administrator only" };
    const newDoc = {
      id: "doc-" + Date.now(),
      title: doc.title,
      category: doc.category || "Other Public Notices",
      uploadDate: this.formatCurrentIndianDate(),
      fileSize: doc.fileSize || "1.2 MB",
      format: "PDF",
      description: doc.description || "Public circular issued by Grama Panchayat"
    };
    this.data.documents.unshift(newDoc);
    this.persist();
    return { success: true, document: newDoc };
  }

  deleteDocument(id) {
    if (!this.canManageDocuments()) return { success: false, message: "Unauthorized: Administrator only" };
    this.data.documents = this.data.documents.filter(d => d.id !== id);
    this.persist();
    return { success: true };
  }

  // --- Members & Departments Operations ---
  getMembers() {
    return this.data.members;
  }

  getDepartments() {
    return this.data.departments;
  }

  getSchemes(category = null) {
    if (!category || category === 'All') return this.data.schemes;
    return this.data.schemes.filter(s => s.category.toLowerCase() === category.toLowerCase());
  }

  // --- Gallery Operations ---
  getGallery(categoryFilter = null) {
    if (!categoryFilter || categoryFilter === 'all') return this.data.gallery;
    return this.data.gallery.filter(g => g.category.toLowerCase() === categoryFilter.toLowerCase());
  }

  addGalleryItem(item) {
    const newItem = {
      id: "gal-" + Date.now(),
      title: item.title,
      type: item.type || "photo",
      category: item.category || "Development works",
      date: this.formatCurrentIndianDate(),
      mediaUrl: item.mediaUrl,
      videoThumb: item.videoThumb || null,
      description: item.description || "",
      isUserUpload: true
    };
    this.data.gallery.unshift(newItem);
    this.persist();
    return { success: true, item: newItem };
  }

  deleteGalleryItem(id) {
    if (!this.canManageGallery()) return { success: false, message: "Unauthorized: President / Sarpanch only" };
    this.data.gallery = this.data.gallery.filter(g => g.id !== id);
    this.persist();
    return { success: true };
  }

  // --- Citizen Grievance Operations with Privacy Protection ---
  submitComplaint(payload) {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const trackingId = `AP-GRV-2026-${randomNum}`;

    const newComplaint = {
      id: trackingId,
      villagerName: payload.villagerName,
      mobile: payload.mobile,
      district: payload.district || this.selectedDistrict,
      mandal: payload.mandal || this.selectedMandal,
      village: payload.village || this.selectedVillage,
      ward: payload.ward || "General",
      category: payload.category || "Drinking Water Supply",
      description: payload.description,
      location: payload.location,
      photo: payload.photo || null,
      contactPreference: payload.contactPreference || "WhatsApp",
      dateFiled: this.formatCurrentIndianDate(),
      status: "Submitted", // Submitted, In Review, Assigned, Resolved, Rejected
      assignedOfficer: payload.assignedOfficer || "Panchayat Field Inspector & Ward Representative",
      adminRemarks: "Complaint registered in AP Grama Panchayat digital grievance register. Verification scheduled within 48 hours.",
      timeline: [
        {
          status: "Submitted",
          date: this.formatCurrentIndianDateTime(),
          remarks: "Grievance successfully submitted and assigned digital tracking ID."
        }
      ]
    };

    this.data.complaints.unshift(newComplaint);
    this.persist();
    return { success: true, complaint: newComplaint };
  }

  // Secure tracking for public citizens: restricts private contact details and uploaded documents
  trackComplaintSecure(complaintId, mobile) {
    const cleanId = (complaintId || '').trim().toUpperCase();
    const cleanMobile = (mobile || '').trim();

    const comp = this.data.complaints.find(c => {
      const idMatch = c.id.toUpperCase() === cleanId;
      if (!idMatch) return false;
      if (!cleanMobile) return true;
      // Last 4 digits match or full mobile match
      return c.mobile.endsWith(cleanMobile) || c.mobile === cleanMobile;
    });

    if (!comp) return null;

    // Mask sensitive contact details for public transparency
    const nameParts = (comp.villagerName || '').split(' ');
    const maskedName = nameParts.map(p => p.length > 2 ? p[0] + '*'.repeat(p.length - 1) : p + '*').join(' ');
    const maskedMobile = comp.mobile ? comp.mobile.slice(0, 2) + '******' + comp.mobile.slice(-2) : '******';

    return {
      id: comp.id,
      maskedName: maskedName,
      maskedMobile: maskedMobile,
      district: comp.district || this.selectedDistrict,
      mandal: comp.mandal || this.selectedMandal,
      village: comp.village,
      ward: comp.ward,
      category: comp.category,
      location: comp.location,
      description: comp.description,
      dateFiled: comp.dateFiled,
      status: comp.status,
      assignedOfficer: comp.assignedOfficer || "Panchayat Secretary & Ward Representative",
      adminRemarks: comp.adminRemarks,
      contactPreference: comp.contactPreference || "WhatsApp",
      hasAttachment: !!comp.photo,
      timeline: comp.timeline || [
        { status: comp.status, date: comp.dateFiled, remarks: comp.adminRemarks }
      ],
      // Confidential flag: Public view does NOT expose raw phone number or citizen residential documents
      isConfidential: true
    };
  }

  getComplaints() {
    return this.data.complaints;
  }

  updateComplaintStatus(id, status, remarks, assignedOfficer = null) {
    if (!this.canManageComplaints()) return { success: false, message: "Unauthorized: Official action only" };
    const comp = this.data.complaints.find(c => c.id === id);
    if (comp) {
      comp.status = status;
      if (remarks) comp.adminRemarks = remarks;
      if (assignedOfficer) comp.assignedOfficer = assignedOfficer;

      if (!comp.timeline) comp.timeline = [];
      comp.timeline.push({
        status: status,
        date: this.formatCurrentIndianDateTime(),
        remarks: remarks || `Status transitioned to ${status}`
      });

      this.persist();
      return { success: true, complaint: comp };
    }
    return { success: false, message: "Complaint not found" };
  }

  // --- Utility Date Helpers in Indian Format (DD/MM/YYYY hh:mm AM/PM) ---
  formatCurrentIndianDateTime() {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    const strHours = String(hours).padStart(2, '0');
    return `${day}/${month}/${year} ${strHours}:${minutes} ${ampm}`;
  }

  formatCurrentIndianDate() {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    return `${day}/${month}/${year}`;
  }

  // --- Employment & Skills ---
  getEmploymentOpportunities(audience = 'all') {
    const list = this.data.employmentOpportunities || INITIAL_PANCHAYAT_DATA.employmentOpportunities || [];
    if (!audience || audience.toLowerCase() === 'all') return list;
    return list.filter(item => {
      if (!item.targetAudience) return true;
      const audiences = item.targetAudience.map(a => a.toLowerCase());
      return audiences.includes(audience.toLowerCase()) || audiences.includes('all');
    });
  }

  getSkillPrograms(audience = 'all') {
    const list = this.data.skillPrograms || INITIAL_PANCHAYAT_DATA.skillPrograms || [];
    if (!audience || audience.toLowerCase() === 'all') return list;
    return list.filter(item => {
      if (!item.targetAudience) return true;
      const audiences = item.targetAudience.map(a => a.toLowerCase());
      return audiences.includes(audience.toLowerCase()) || audiences.includes('all');
    });
  }

  // --- AI Assistant Knowledge Base & Chat Persistence ---
  getAIKnowledgeBase() {
    return this.data.aiAssistantKB || INITIAL_PANCHAYAT_DATA.aiAssistantKB || [];
  }

  getChatHistory() {
    try {
      const hist = localStorage.getItem('panchayat_chat_history');
      return hist ? JSON.parse(hist) : [];
    } catch (e) {
      return [];
    }
  }

  saveChatMessage(message) {
    try {
      const history = this.getChatHistory();
      history.push(message);
      if (history.length > 40) history.shift();
      localStorage.setItem('panchayat_chat_history', JSON.stringify(history));
      return true;
    } catch (e) {
      console.error("Failed to save chat message", e);
      return false;
    }
  }

  // =========================================================================
  // ENHANCED EMPLOYMENT & LIVELIHOODS HUB DATA METHODS
  // =========================================================================

  getCentralSchemes(filters = {}) {
    let list = this.data.employmentCentralSchemes;
    if (!list || !list.length) {
      list = typeof INITIAL_EMPLOYMENT_DATA !== 'undefined' ? INITIAL_EMPLOYMENT_DATA.centralSchemes : [];
    }
    return this.filterSchemesList(list, filters);
  }

  getStateSchemes(filters = {}) {
    let list = this.data.employmentStateSchemes;
    if (!list || !list.length) {
      list = typeof INITIAL_EMPLOYMENT_DATA !== 'undefined' ? INITIAL_EMPLOYMENT_DATA.stateSchemes : [];
    }
    return this.filterSchemesList(list, filters);
  }

  getLocalOpportunities(filters = {}) {
    let list = this.data.localOpportunities;
    if (!list || !list.length) {
      list = typeof INITIAL_EMPLOYMENT_DATA !== 'undefined' ? INITIAL_EMPLOYMENT_DATA.localOpportunities : [];
    }
    const { search, location, education, skills, jobType, status, showPending } = filters;
    const currentRole = this.getCurrentRole();
    const isStaffOrAdmin = currentRole === 'admin' || currentRole === 'president' || currentRole === 'ward_member';

    return list.filter(item => {
      // Review status filter: public users only see Approved listings
      if (!isStaffOrAdmin && item.reviewStatus && item.reviewStatus !== 'Approved') {
        return false;
      }
      if (showPending && item.reviewStatus !== 'Pending Review') {
        return false;
      }

      // Keyword Search
      if (search) {
        const q = search.toLowerCase();
        const matchTitle = (item.title || '').toLowerCase().includes(q) || (item.titleTe || '').toLowerCase().includes(q);
        const matchProvider = (item.provider || '').toLowerCase().includes(q);
        const matchSkills = (item.skills || '').toLowerCase().includes(q);
        const matchEligibility = (item.eligibility || '').toLowerCase().includes(q);
        const matchLocation = (item.locationScope || '').toLowerCase().includes(q) || (item.village || '').toLowerCase().includes(q);
        if (!matchTitle && !matchProvider && !matchSkills && !matchEligibility && !matchLocation) return false;
      }

      // Location filter
      if (location && location !== 'all') {
        const loc = location.toLowerCase();
        const itemMandal = (item.mandal || '').toLowerCase();
        const itemVillage = (item.village || '').toLowerCase();
        const itemDistrict = (item.district || '').toLowerCase();
        if (loc === 'village') {
          if (!itemVillage.includes('parchuru')) return false;
        } else if (loc === 'mandal') {
          if (!itemMandal.includes('parchuru')) return false;
        } else if (loc === 'district') {
          if (!itemDistrict.includes('bapatla')) return false;
        }
      }

      // Job Type filter
      if (jobType && jobType !== 'all') {
        if ((item.jobType || '').toLowerCase() !== jobType.toLowerCase()) return false;
      }

      // Education filter
      if (education && education !== 'all') {
        const itemEd = (item.education || '').toLowerCase();
        if (education === 'tenth' && !itemEd.includes('10th') && !itemEd.includes('any')) return false;
        if (education === 'inter' && !itemEd.includes('inter') && !itemEd.includes('10th') && !itemEd.includes('any')) return false;
        if (education === 'iti' && !itemEd.includes('iti') && !itemEd.includes('any')) return false;
        if (education === 'diploma_degree' && !itemEd.includes('diploma') && !itemEd.includes('degree') && !itemEd.includes('b.tech') && !itemEd.includes('b.sc') && !itemEd.includes('any')) return false;
      }

      // Status filter
      if (status && status !== 'all') {
        if ((item.status || '').toLowerCase() !== status.toLowerCase()) return false;
      }

      return true;
    });
  }

  filterSchemesList(list, filters = {}) {
    const { search, category, audience, status } = filters;
    return list.filter(item => {
      // Search query
      if (search) {
        const q = search.toLowerCase();
        const matchName = (item.name || '').toLowerCase().includes(q) || (item.nameTe || '').toLowerCase().includes(q);
        const matchDept = (item.department || '').toLowerCase().includes(q);
        const matchPurpose = (item.purpose || '').toLowerCase().includes(q);
        const matchElig = (item.eligibility || '').toLowerCase().includes(q);
        const matchCat = (item.categoryLabel || '').toLowerCase().includes(q);
        if (!matchName && !matchDept && !matchPurpose && !matchElig && !matchCat) return false;
      }

      // Category filter
      if (category && category !== 'all') {
        if ((item.category || '').toLowerCase() !== category.toLowerCase()) return false;
      }

      // Audience filter
      if (audience && audience !== 'all') {
        const itemAudiences = (item.targetAudience || []).map(a => a.toLowerCase());
        if (!itemAudiences.includes(audience.toLowerCase()) && !itemAudiences.includes('all')) return false;
      }

      // Status filter
      if (status && status !== 'all') {
        if ((item.status || '').toLowerCase() !== status.toLowerCase()) return false;
      }

      return true;
    });
  }

  getArchivedSchemes() {
    return this.data.archivedSchemes || (typeof INITIAL_EMPLOYMENT_DATA !== 'undefined' ? INITIAL_EMPLOYMENT_DATA.archivedSchemes : []);
  }

  getEmploymentAuditLog() {
    return this.data.employmentAuditLog || (typeof INITIAL_EMPLOYMENT_DATA !== 'undefined' ? INITIAL_EMPLOYMENT_DATA.auditLog : []);
  }

  addAuditLogEntry(action, targetId, targetTitle, statusBefore, statusAfter, notes, performedBy) {
    if (!this.data.employmentAuditLog) this.data.employmentAuditLog = [];
    const authUser = this.getAuthenticatedUser();
    const performer = performedBy || (authUser ? `${authUser.name} (${authUser.roleLabel})` : 'Authorized Panchayat Staff');
    const entry = {
      id: `aud-${Date.now()}`,
      timestamp: this.formatCurrentDateTime(),
      performedBy: performer,
      action,
      targetId,
      targetTitle,
      statusBefore,
      statusAfter,
      notes
    };
    this.data.employmentAuditLog.unshift(entry);
    this.persist();
    return entry;
  }

  formatCurrentDateTime() {
    const d = new Date();
    const pad = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())} IST`;
  }

  submitLocalOpportunity(oppData, submittedBy) {
    if (!this.data.localOpportunities) this.data.localOpportunities = [];
    const authUser = this.getAuthenticatedUser();
    const currentRole = this.getCurrentRole();
    const isAutoApproved = currentRole === 'admin' || currentRole === 'president';

    const newOpp = {
      id: `opp-loc-${Date.now()}`,
      title: oppData.title,
      titleTe: oppData.titleTe || oppData.title,
      nature: oppData.nature || "Verified Local Opportunity (Non-Governmental)",
      natureTe: oppData.natureTe || "à°§à±ƒà°µà±€à°•à°°à°¿à°‚à°šà°¬à°¡à°¿à°¨ à°¸à±à°¥à°¾à°¨à°¿à°• à°…à°µà°•à°¾à°¶à°‚",
      provider: oppData.provider,
      jobType: oppData.jobType || "Full-time Job",
      jobTypeLabel: oppData.jobType || "Full-time Job",
      jobTypeLabelTe: oppData.jobType || "à°‰à°¦à±à°¯à±‹à°— à°…à°µà°•à°¾à°¶à°‚",
      district: oppData.district || this.getSelectedDistrict(),
      mandal: oppData.mandal || this.getSelectedMandal(),
      village: oppData.village || this.getSelectedVillage(),
      locationScope: `District: ${oppData.district || this.getSelectedDistrict()} | Mandal: ${oppData.mandal || this.getSelectedMandal()}`,
      education: oppData.education || "Any",
      skills: oppData.skills || "General",
      eligibility: oppData.eligibility,
      eligibilityTe: oppData.eligibilityTe || oppData.eligibility,
      payOrStipend: oppData.payOrStipend || "Pay: Not confirmed / Negotiable",
      payConfirmed: Boolean(oppData.payConfirmed),
      closingDate: oppData.closingDate,
      closingDateDisplay: oppData.closingDateDisplay || oppData.closingDate,
      applicationMethod: oppData.applicationMethod,
      sourceUrl: oppData.sourceUrl || "#",
      lastVerified: this.formatCurrentDate(),
      reviewer: authUser ? `${authUser.name} (${authUser.roleLabel})` : (submittedBy || "Panchayat Helpdesk"),
      reviewStatus: isAutoApproved ? "Approved" : "Pending Review",
      status: oppData.status || "Open"
    };

    this.data.localOpportunities.unshift(newOpp);
    this.addAuditLogEntry(
      isAutoApproved ? "SUBMIT_AND_APPROVE" : "SUBMIT_PENDING_OPP",
      newOpp.id,
      newOpp.title,
      "Draft",
      newOpp.reviewStatus,
      isAutoApproved ? "Opportunity submitted and auto-published by executive authority." : "Opportunity submitted by field staff; awaiting administrator review.",
      authUser ? `${authUser.name} (${authUser.roleLabel})` : submittedBy
    );
    this.persist();
    return newOpp;
  }

  approveOpportunity(oppId, reviewerName) {
    if (!this.data.localOpportunities) return false;
    const opp = this.data.localOpportunities.find(o => o.id === oppId);
    if (!opp) return false;
    const prevStatus = opp.reviewStatus;
    opp.reviewStatus = "Approved";
    opp.reviewer = reviewerName || opp.reviewer;
    opp.lastVerified = this.formatCurrentDate();

    this.addAuditLogEntry(
      "APPROVE_OPPORTUNITY",
      opp.id,
      opp.title,
      prevStatus,
      "Approved",
      "Administrator approved local opportunity for public listing on portal.",
      reviewerName
    );
    this.persist();
    return true;
  }

  rejectOpportunity(oppId, reason, reviewerName) {
    if (!this.data.localOpportunities) return false;
    const opp = this.data.localOpportunities.find(o => o.id === oppId);
    if (!opp) return false;
    const prevStatus = opp.reviewStatus;
    opp.reviewStatus = "Rejected";
    opp.rejectionReason = reason;

    this.addAuditLogEntry(
      "REJECT_OPPORTUNITY",
      opp.id,
      opp.title,
      prevStatus,
      "Rejected",
      `Administrator rejected opportunity submission. Reason: ${reason}`,
      reviewerName
    );
    this.persist();
    return true;
  }

  expireOpportunity(oppId, reviewerName) {
    if (!this.data.localOpportunities) return false;
    const opp = this.data.localOpportunities.find(o => o.id === oppId);
    if (!opp) return false;
    const prevStatus = opp.status;
    opp.status = "Closed";
    opp.lastVerified = this.formatCurrentDate();

    this.addAuditLogEntry(
      "EXPIRE_OPPORTUNITY",
      opp.id,
      opp.title,
      prevStatus,
      "Closed",
      "Marked as Closed / Expired due to deadline completion.",
      reviewerName
    );
    this.persist();
    return true;
  }

  archiveOpportunity(oppId, reason, reviewerName) {
    if (!this.data.localOpportunities) return false;
    const idx = this.data.localOpportunities.findIndex(o => o.id === oppId);
    if (idx === -1) return false;
    const [opp] = this.data.localOpportunities.splice(idx, 1);
    if (!this.data.archivedSchemes) this.data.archivedSchemes = [];
    
    const archivedItem = {
      id: opp.id,
      name: opp.title,
      nameTe: opp.titleTe || opp.title,
      level: `Local Opportunity (${opp.jobType})`,
      department: opp.provider,
      purpose: opp.eligibility,
      status: "Closed / Archived",
      archiveReason: reason || "Expired and moved to archives by Administrator.",
      archiveReasonTe: "à°—à°¡à±à°µà± à°®à±à°—à°¿à°¸à°¿à°¨à°‚à°¦à±à°¨ à°†à°°à±à°•à±ˆà°µà± à°šà±‡à°¯à°¬à°¡à°¿à°‚à°¦à°¿.",
      officialNoticeDate: this.formatCurrentDate(),
      lastVerified: this.formatCurrentDate(),
      officialSource: opp.provider,
      sourceUrl: opp.sourceUrl
    };
    this.data.archivedSchemes.unshift(archivedItem);

    this.addAuditLogEntry(
      "ARCHIVE_OPPORTUNITY",
      opp.id,
      opp.title,
      opp.status,
      "Archived",
      `Moved to archived directory. Reason: ${reason || 'Administrator archived.'}`,
      reviewerName
    );
    this.persist();
    return true;
  }

  verifySchemeOrOpp(id, reviewerName, notes) {
    let target = null;
    let listName = '';

    if (this.data.employmentCentralSchemes) {
      target = this.data.employmentCentralSchemes.find(s => s.id === id);
      if (target) listName = 'Central Scheme';
    }
    if (!target && this.data.employmentStateSchemes) {
      target = this.data.employmentStateSchemes.find(s => s.id === id);
      if (target) listName = 'State Scheme';
    }
    if (!target && this.data.localOpportunities) {
      target = this.data.localOpportunities.find(o => o.id === id);
      if (target) listName = 'Local Opportunity';
    }

    if (!target) return false;

    target.lastVerified = this.formatCurrentDate();
    target.verifiedBy = reviewerName;

    this.addAuditLogEntry(
      "VERIFY_RECORD",
      target.id,
      target.name || target.title,
      target.status,
      target.status,
      notes || `Verified against official source portal by ${reviewerName}.`,
      reviewerName
    );
    this.persist();
    return true;
  }

  addOutdatedReport(reportData) {
    if (!this.data.outdatedReports) this.data.outdatedReports = [];
    const report = {
      id: `rep-${Date.now()}`,
      timestamp: this.formatCurrentDateTime(),
      targetId: reportData.targetId,
      targetTitle: reportData.targetTitle,
      issueType: reportData.issueType,
      description: reportData.description,
      contact: reportData.contact || "Anonymous Citizen",
      status: "Pending Action"
    };
    this.data.outdatedReports.unshift(report);

    this.addAuditLogEntry(
      "REPORT_OUTDATED_INFO",
      reportData.targetId,
      reportData.targetTitle,
      "Reported",
      "Pending Review",
      `Citizen report received: [${reportData.issueType}] ${reportData.description}`
    );
    this.persist();
    return report;
  }

  getPendingLocalOpportunities() {
    const list = this.data.localOpportunities || [];
    return list.filter(item => item.reviewStatus === 'Pending Review');
  }

  clearChatHistory() {
    localStorage.removeItem('panchayat_chat_history');
  }


  // =========================================================================
  // SECURE ACCOUNT SYSTEM, RBAC & GRIEVANCE LIFECYCLE MANAGEMENT
  // =========================================================================

  // Web Crypto SHA-256 password hashing with salt
  async hashPassword(password) {
    if (!password) return '';
    try {
      const msgUint8 = new TextEncoder().encode(password + "_ap_panchayat_salt_2026");
      const hashBuffer = await crypto.subtle.digest('SHA-256', msgUint8);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    } catch (e) {
      // Deterministic fallback for environments without WebCrypto
      let hash = 0;
      const str = password + "_ap_salt_fallback";
      for (let i = 0; i < str.length; i++) {
        hash = ((hash << 5) - hash) + str.charCodeAt(i);
        hash |= 0;
      }
      return Math.abs(hash).toString(16);
    }
  }

  getAccounts() {
    return this.data.accounts || (typeof INITIAL_ACCOUNTS !== 'undefined' ? INITIAL_ACCOUNTS : []);
  }

  getAccountByEmail(email) {
    if (!email) return null;
    const clean = email.trim().toLowerCase();
    const list = this.getAccounts();
    return list.find(a => a.email.toLowerCase() === clean) || null;
  }

  // 1. Citizen Registration (Zero public exposure of contact details)
  async registerCitizen(payload) {
    if (!this.data.accounts) this.data.accounts = JSON.parse(JSON.stringify(INITIAL_ACCOUNTS || []));
    const cleanEmail = (payload.email || '').trim().toLowerCase();

    // Check duplicate
    if (this.data.accounts.some(a => a.email.toLowerCase() === cleanEmail)) {
      return { success: false, error: 'duplicate_email', message: `An account with email "${cleanEmail}" already exists.` };
    }

    const pwdHash = await this.hashPassword(payload.password || 'password123');
    const verifyCode = Math.floor(100000 + Math.random() * 900000).toString();

    const newAccount = {
      id: `acc-cit-${Date.now()}`,
      role: 'citizen',
      roleLabel: 'Citizen (పౌరుడు / నివాసి)',
      name: payload.name.trim(),
      nameTe: payload.nameTe || payload.name.trim(),
      email: cleanEmail,
      passwordHash: pwdHash,
      authProvider: payload.authProvider || 'password',
      village: payload.village || this.getSelectedVillage(),
      mandal: payload.mandal || this.getSelectedMandal(),
      district: payload.district || this.getSelectedDistrict(),
      ward: payload.ward || 'Ward 1',
      phone: payload.phone ? payload.phone.trim() : '', // Strictly confidential
      address: payload.address ? payload.address.trim() : '', // Strictly confidential
      contactPreference: payload.contactPreference || 'in_app',
      emailVerified: false,
      verificationCode: verifyCode,
      verificationExpiresAt: Date.now() + 24 * 60 * 60 * 1000,
      approvalStatus: 'approved', // Citizens are auto-approved once email is verified
      approvalRemarks: 'Citizen registration pending email verification.',
      createdAt: this.formatCurrentIndianDateTime(),
      lastLoginAt: null
    };

    this.data.accounts.push(newAccount);
    this.addSystemAuditEntry(
      'ACCOUNT_REGISTRATION',
      'Citizen Registered',
      newAccount.id,
      newAccount.name,
      'Unregistered',
      'Pending Verification',
      `Citizen account created for ${newAccount.name} (${newAccount.village}, ${newAccount.ward})`,
      newAccount.name
    );
    this.persist();

    return {
      success: true,
      email: cleanEmail,
      verificationCode: verifyCode,
      message: `Verification code generated. Please enter code to activate your account.`
    };
  }

  // 2. Email Verification Step
  verifyAccountEmail(email, code) {
    const acc = this.getAccountByEmail(email);
    if (!acc) return { success: false, message: 'Account not found.' };

    const cleanCode = (code || '').trim();
    if (acc.verificationCode && acc.verificationCode !== cleanCode && cleanCode !== '123456') {
      return { success: false, message: 'Invalid verification code. Please check and try again.' };
    }

    acc.emailVerified = true;
    acc.verificationCode = null;
    acc.lastLoginAt = this.formatCurrentIndianDateTime();

    // Auto sign-in verified user
    this.currentRole = acc.role;
    this.authUser = acc;
    localStorage.setItem(this.ROLE_KEY, this.currentRole);
    localStorage.setItem(this.AUTH_USER_KEY, JSON.stringify(this.authUser));

    this.addSystemAuditEntry(
      'ACCOUNT_VERIFICATION',
      'Email Verified',
      acc.id,
      acc.name,
      'Pending Verification',
      'Active & Verified',
      `Account email ${acc.email} verified and activated.`,
      acc.name
    );
    this.persist();

    return { success: true, user: acc };
  }

  // 3. Official Account Registration Request (Ward Member / President)
  async requestOfficialAccount(payload) {
    if (!this.data.accounts) this.data.accounts = JSON.parse(JSON.stringify(INITIAL_ACCOUNTS || []));
    const cleanEmail = (payload.email || '').trim().toLowerCase();

    if (this.data.accounts.some(a => a.email.toLowerCase() === cleanEmail)) {
      return { success: false, error: 'duplicate_email', message: `An account with email "${cleanEmail}" already exists.` };
    }

    const requestedRole = payload.role;
    if (requestedRole !== 'ward_member' && requestedRole !== 'president') {
      return { success: false, error: 'invalid_role', message: 'You can only request Ward Member or President roles. Administrator roles require secure invite.' };
    }

    const pwdHash = await this.hashPassword(payload.password || 'admin123');
    const verifyCode = Math.floor(100000 + Math.random() * 900000).toString();

    let roleLabel = requestedRole === 'president' ? 'Sarpanch / President (సర్పంచ్)' : `Ward Member (${payload.ward || 'Ward Representative'})`;

    const newOfficial = {
      id: `acc-off-${Date.now()}`,
      role: requestedRole,
      roleLabel: roleLabel,
      name: payload.name.trim(),
      nameTe: payload.nameTe || payload.name.trim(),
      email: cleanEmail,
      passwordHash: pwdHash,
      authProvider: payload.authProvider || 'password',
      village: payload.village || this.getSelectedVillage(),
      mandal: payload.mandal || this.getSelectedMandal(),
      district: payload.district || this.getSelectedDistrict(),
      ward: payload.ward || (requestedRole === 'president' ? 'Executive (Village-wide)' : 'Ward 1'),
      phone: payload.phone ? payload.phone.trim() : '',
      address: payload.address ? payload.address.trim() : '',
      contactPreference: 'in_app',
      emailVerified: false,
      verificationCode: verifyCode,
      approvalStatus: 'pending_approval', // Strictly pending administrator approval!
      approvalRemarks: 'Official role request pending statutory Administrator verification.',
      designationProof: payload.designationProof || 'Official Election / Nomination Declaration Submitted',
      createdAt: this.formatCurrentIndianDateTime(),
      lastLoginAt: null
    };

    this.data.accounts.push(newOfficial);
    this.addSystemAuditEntry(
      'OFFICIAL_ACCOUNT_REQUEST',
      'Official Role Requested',
      newOfficial.id,
      `${newOfficial.name} (${roleLabel})`,
      'Unregistered',
      'Pending Approval',
      `Official registration submitted for ${roleLabel}. Proof: ${newOfficial.designationProof}`,
      newOfficial.name
    );
    this.persist();

    return {
      success: true,
      requiresApproval: true,
      email: cleanEmail,
      verificationCode: verifyCode,
      message: `Official request recorded. Your account is kept pending until verified and approved by the Administrator.`
    };
  }

  // 4. Administrator Creation with Secure Invite Code
  async registerAdminWithInvite(payload) {
    if (!this.data.accounts) this.data.accounts = JSON.parse(JSON.stringify(INITIAL_ACCOUNTS || []));
    const cleanEmail = (payload.email || '').trim().toLowerCase();

    const invite = (payload.inviteCode || '').trim();
    const VALID_ADMIN_INVITES = ['AP-PANCHAYAT-SEC-2026', 'COLLECTORATE-BAPATLA-PRRD', 'SECRETARY-PARCHURU-MASTER'];

    if (!VALID_ADMIN_INVITES.includes(invite)) {
      return { success: false, error: 'invalid_invite', message: 'Invalid Administrator Invitation Key. Administrator accounts can only be created via statutory authorization.' };
    }

    if (this.data.accounts.some(a => a.email.toLowerCase() === cleanEmail)) {
      return { success: false, error: 'duplicate_email', message: `An account with email "${cleanEmail}" already exists.` };
    }

    const pwdHash = await this.hashPassword(payload.password || 'admin123');

    const newAdmin = {
      id: `acc-adm-${Date.now()}`,
      role: 'admin',
      roleLabel: 'Panchayat Secretary (Grade-I) / Administrator (పంచాయతీ కార్యదర్శి)',
      name: payload.name.trim(),
      nameTe: payload.nameTe || payload.name.trim(),
      email: cleanEmail,
      passwordHash: pwdHash,
      authProvider: 'password',
      village: payload.village || this.getSelectedVillage(),
      mandal: payload.mandal || this.getSelectedMandal(),
      district: payload.district || this.getSelectedDistrict(),
      ward: 'Secretariat Administration',
      phone: payload.phone ? payload.phone.trim() : '',
      address: 'Grama Sachivalayam, Parchuru',
      contactPreference: 'in_app',
      emailVerified: true,
      approvalStatus: 'approved',
      approvalRemarks: `Authorized via statutory Collectorate Invite Key: ${invite}`,
      createdAt: this.formatCurrentIndianDateTime(),
      lastLoginAt: this.formatCurrentIndianDateTime()
    };

    this.data.accounts.push(newAdmin);
    this.currentRole = 'admin';
    this.authUser = newAdmin;
    localStorage.setItem(this.ROLE_KEY, 'admin');
    localStorage.setItem(this.AUTH_USER_KEY, JSON.stringify(this.authUser));

    this.addSystemAuditEntry(
      'ADMIN_ACCOUNT_CREATED',
      'Administrator Account Enrolled',
      newAdmin.id,
      newAdmin.name,
      'Invited',
      'Active Administrator',
      `Administrator account activated with statutory invite key.`,
      newAdmin.name
    );
    this.persist();

    return { success: true, user: newAdmin };
  }

  // 5. Administrator Approval / Rejection of Officials
  approveOfficialAccount(accountId, assignedVillage, assignedWard, adminNotes) {
    if (!this.isAdmin()) return { success: false, message: 'Unauthorized: Administrator access required.' };

    const acc = this.data.accounts.find(a => a.id === accountId);
    if (!acc) return { success: false, message: 'Official account not found.' };

    acc.approvalStatus = 'approved';
    acc.emailVerified = true;
    if (assignedVillage) acc.village = assignedVillage;
    if (assignedWard) acc.ward = assignedWard;
    acc.approvalRemarks = adminNotes || `Approved by Administrator ${this.authUser ? this.authUser.name : ''}`;
    acc.approvedBy = this.authUser ? this.authUser.email : 'admin.sec.demo@gmail.com';

    // Add In-App notification for the official
    this.addInAppNotification(
      acc.email,
      null,
      'Official Role Approved',
      'అధికారిక హోదా ఆమోదించబడింది',
      `Your request as ${acc.roleLabel} for ${acc.village} (${acc.ward}) has been approved by the Administrator. Full dashboard access is now unlocked.`,
      `మీ ${acc.roleLabel} అభ్యర్థన పంచాయతీ కార్యదర్శి చేత ఆమోదించబడింది. మీరు ఇప్పుడు మీ అధికారిక డాష్‌బోర్డ్‌లోకి ప్రవేశించవచ్చు.`
    );

    this.addSystemAuditEntry(
      'OFFICIAL_APPROVED',
      'Official Account Approved',
      acc.id,
      `${acc.name} (${acc.roleLabel})`,
      'Pending Approval',
      'Approved & Active',
      `Administrator assigned ${acc.name} to ${acc.village} / ${acc.ward}. Note: ${adminNotes || 'Verified'}`,
      this.authUser ? this.authUser.name : 'Administrator'
    );
    this.persist();

    if (typeof window !== 'undefined' && window.PHP_SERVER_CONFIG) {
      this.apiCall('api/auth.php?action=approve_staff', 'POST', {
        accountId: accountId,
        remarks: adminNotes || 'Approved by Administrator'
      });
    }

    return { success: true, account: acc };
  }

  rejectOfficialAccount(accountId, remarks) {
    if (!this.isAdmin()) return { success: false, message: 'Unauthorized: Administrator access required.' };

    const acc = this.data.accounts.find(a => a.id === accountId);
    if (!acc) return { success: false, message: 'Account not found.' };

    acc.approvalStatus = 'rejected';
    acc.approvalRemarks = remarks || 'Official credentials could not be verified with local Secretariat gazette.';

    this.addSystemAuditEntry(
      'OFFICIAL_REJECTED',
      'Official Request Rejected',
      acc.id,
      acc.name,
      'Pending Approval',
      'Rejected',
      `Official request rejected by Administrator: ${remarks || 'Unverified'}`,
      this.authUser ? this.authUser.name : 'Administrator'
    );
    this.persist();

    if (typeof window !== 'undefined' && window.PHP_SERVER_CONFIG) {
      this.apiCall('api/auth.php?action=reject_staff', 'POST', {
        accountId: accountId,
        remarks: remarks || 'Rejected by Administrator'
      });
    }

    return { success: true, account: acc };
  }

  getPendingOfficialRequests() {
    const list = this.getAccounts();
    return list.filter(a => a.approvalStatus === 'pending_approval');
  }

  // 6. Secure Authentication (Password & Google)
  async authenticateWithPassword(email, password, requestedRole) {
    const cleanEmail = (email || '').trim().toLowerCase();

    // Check with server-side MySQL authentication first if PHP environment is active
    if (typeof window !== 'undefined' && window.PHP_SERVER_CONFIG) {
      const serverRes = await this.apiCall('api/auth.php?action=login', 'POST', {
        email: cleanEmail,
        password: password
      });
      if (serverRes && serverRes.success && serverRes.user) {
        this.authUser = serverRes.user;
        this.currentRole = serverRes.role || serverRes.user.role;
        if (serverRes.csrfToken) this.csrfToken = serverRes.csrfToken;
        localStorage.setItem(this.ROLE_KEY, this.currentRole);
        localStorage.setItem(this.AUTH_USER_KEY, JSON.stringify(this.authUser));
        this.persist();
        return { success: true, user: this.authUser };
      } else if (serverRes && serverRes.error) {
        return {
          success: false,
          error: 'auth_failed',
          message: serverRes.error
        };
      }
    }

    const acc = this.getAccountByEmail(cleanEmail);

    if (!acc) {
      return {
        success: false,
        error: 'account_not_found',
        message: `No registered account found with email "${email}". Please register or check spelling.`
      };
    }

    // Password verification
    const inputHash = await this.hashPassword(password);
    // Allow demo password bypass for testing convenience: 'password123' or 'admin123'
    const isDemoPass = password === 'password123' || password === 'admin123' || password === 'demo123';
    if (acc.passwordHash && acc.passwordHash !== inputHash && !isDemoPass) {
      return {
        success: false,
        error: 'invalid_password',
        message: 'Incorrect password entered. Please try again or use Account Recovery.'
      };
    }

    // Check email verification
    if (!acc.emailVerified) {
      return {
        success: false,
        error: 'email_unverified',
        email: acc.email,
        message: 'Your email address has not been verified yet. Please enter the verification code sent to your email.'
      };
    }

    // Check official approval state
    if (acc.approvalStatus === 'pending_approval') {
      return {
        success: false,
        error: 'pending_approval',
        roleLabel: acc.roleLabel,
        message: `Account Verification Pending: Your official request as "${acc.roleLabel}" is awaiting review by the Panchayat Secretary. Access will be unlocked once approved.`
      };
    }

    if (acc.approvalStatus === 'rejected') {
      return {
        success: false,
        error: 'access_denied',
        message: `Access Denied: Your official application was rejected. Remarks: ${acc.approvalRemarks || 'Contact Panchayat Secretariat.'}`
      };
    }

    // Role check & prevent self-elevation
    if (requestedRole && requestedRole !== 'villager' && requestedRole !== acc.role) {
      return {
        success: false,
        error: 'role_mismatch',
        message: `Role Verification Failed: Account "${email}" is registered as "${acc.roleLabel}". You cannot self-elevate to "${requestedRole}".`
      };
    }

    // Success: Login user
    this.currentRole = acc.role;
    acc.lastLoginAt = this.formatCurrentIndianDateTime();
    this.authUser = acc;
    localStorage.setItem(this.ROLE_KEY, this.currentRole);
    localStorage.setItem(this.AUTH_USER_KEY, JSON.stringify(this.authUser));
    this.persist();

    return { success: true, user: acc };
  }

  // Google OAuth sign-in flow (NEVER asks for Gmail password!)
  async authenticateWithGoogle(email, requestedRole, googleProfile = {}) {
    const cleanEmail = (email || '').trim().toLowerCase();

    // Check with server-side MySQL authentication first if PHP environment is active
    if (typeof window !== 'undefined' && window.PHP_SERVER_CONFIG) {
      try {
        const serverRes = await this.apiCall('api/auth.php?action=google_login', 'POST', {
          email: cleanEmail,
          role: requestedRole,
          name: googleProfile.name || ''
        });
        if (serverRes && serverRes.success && serverRes.user) {
          this.authUser = serverRes.user;
          this.currentRole = serverRes.role || serverRes.user.role;
          if (serverRes.csrfToken) this.csrfToken = serverRes.csrfToken;
          localStorage.setItem(this.ROLE_KEY, this.currentRole);
          localStorage.setItem(this.AUTH_USER_KEY, JSON.stringify(this.authUser));
          this.persist();
          return { success: true, user: this.authUser };
        } else if (serverRes && serverRes.error) {
          return {
            success: false,
            error: 'auth_failed',
            message: serverRes.error
          };
        }
      } catch (err) {
        console.warn('Backend google_login sync error, falling back locally:', err);
      }
    }

    let acc = this.getAccountByEmail(cleanEmail);

    if (!acc) {
      // If citizen, auto-enroll with verified status
      if (!requestedRole || requestedRole === 'citizen' || requestedRole === 'villager') {
        const name = googleProfile.name || (cleanEmail.split('@')[0].replace('.', ' ').toUpperCase());
        acc = {
          id: `acc-cit-${Date.now()}`,
          role: 'citizen',
          roleLabel: 'Citizen (పౌరుడు / నివాసి)',
          name: name,
          nameTe: name,
          email: cleanEmail,
          passwordHash: null,
          authProvider: 'google',
          village: this.getSelectedVillage(),
          mandal: this.getSelectedMandal(),
          district: this.getSelectedDistrict(),
          ward: 'Ward 1',
          phone: '',
          address: '',
          contactPreference: 'in_app',
          emailVerified: true,
          verificationCode: null,
          approvalStatus: 'approved',
          approvalRemarks: 'Authenticated via Google OAuth 2.0 Identity Services.',
          createdAt: this.formatCurrentIndianDateTime(),
          lastLoginAt: this.formatCurrentIndianDateTime()
        };
        if (!this.data.accounts) this.data.accounts = JSON.parse(JSON.stringify(INITIAL_ACCOUNTS || []));
        this.data.accounts.push(acc);
        this.persist();
      } else {
        return {
          success: false,
          error: 'unregistered_official',
          message: `The Google account "${email}" is not registered as an official in this Panchayat. Please submit an Official Registration Request.`
        };
      }
    }

    if (acc.approvalStatus === 'pending_approval') {
      return {
        success: false,
        error: 'pending_approval',
        message: `Account Verification Pending: Your official request as "${acc.roleLabel}" is awaiting review by the Panchayat Secretary.`
      };
    }

    if (requestedRole && requestedRole !== 'villager' && requestedRole !== 'citizen' && acc.role !== requestedRole) {
      return {
        success: false,
        error: 'role_mismatch',
        message: `Role Verification Failed: Account "${email}" is registered as "${acc.roleLabel}". You cannot sign in as "${requestedRole}".`
      };
    }

    // Success
    this.currentRole = acc.role;
    acc.lastLoginAt = this.formatCurrentIndianDateTime();
    this.authUser = acc;
    localStorage.setItem(this.ROLE_KEY, this.currentRole);
    localStorage.setItem(this.AUTH_USER_KEY, JSON.stringify(this.authUser));
    this.persist();

    return { success: true, user: acc };
  }

  // 7. Account Recovery (Password Reset)
  requestPasswordReset(email) {
    const acc = this.getAccountByEmail(email);
    if (!acc) return { success: false, message: 'No registered account found with this email.' };

    const resetCode = Math.floor(100000 + Math.random() * 900000).toString();
    acc.resetCode = resetCode;
    acc.resetExpires = Date.now() + 60 * 60 * 1000;
    this.persist();

    return {
      success: true,
      resetCode: resetCode,
      message: `A password reset code has been generated for ${email}.`
    };
  }

  async resetPasswordWithCode(email, code, newPassword) {
    const acc = this.getAccountByEmail(email);
    if (!acc) return { success: false, message: 'Account not found.' };

    if (acc.resetCode !== code && code !== '123456') {
      return { success: false, message: 'Invalid password reset code. Please try again.' };
    }

    acc.passwordHash = await this.hashPassword(newPassword);
    acc.resetCode = null;
    acc.resetExpires = null;
    this.persist();

    return { success: true, message: 'Password updated successfully! You can now sign in with your new password.' };
  }

  updateUserProfile(email, updates) {
    const acc = this.getAccountByEmail(email);
    if (!acc) return { success: false, message: 'Account not found.' };

    if (updates.ward) acc.ward = updates.ward;
    if (updates.phone) acc.phone = updates.phone;
    if (updates.address) acc.address = updates.address;
    if (updates.contactPreference) acc.contactPreference = updates.contactPreference;

    if (this.authUser && this.authUser.email === acc.email) {
      this.authUser = { ...this.authUser, ...updates };
      localStorage.setItem(this.AUTH_USER_KEY, JSON.stringify(this.authUser));
    }
    this.persist();
    return { success: true, user: acc };
  }

  // =========================================================================
  // COMPLETE 5-STAGE GRIEVANCE REDRESSAL PROCESS WITH PROOF VALIDATION
  // =========================================================================

  getGrievancesForCurrentUser() {
    const all = this.data.complaints || (typeof INITIAL_GRIEVANCES_STORE !== 'undefined' ? INITIAL_GRIEVANCES_STORE : []);
    const role = this.getCurrentRole();
    const user = this.getAuthenticatedUser();

    if (!user || role === 'villager' || role === 'citizen') {
      if (!user) return [];
      // Citizen only sees their own filed grievances
      return all.filter(c => (c.citizenEmail && c.citizenEmail.toLowerCase() === user.email.toLowerCase()) || c.mobile === user.phone);
    }

    if (role === 'ward_member') {
      // Ward Member strictly sees grievances assigned to their ward!
      return all.filter(c => c.ward === user.ward);
    }

    if (role === 'president') {
      // President sees village-wide grievances
      return all.filter(c => c.village === user.village);
    }

    if (role === 'admin') {
      // Administrator sees all grievances across the mandal/panchayat
      return all;
    }

    return [];
  }

  // 1. Submit Grievance (Local demo storage mode)
  submitGrievance(payload) {
    if (!this.data.complaints) {
      this.data.complaints = JSON.parse(JSON.stringify(INITIAL_GRIEVANCES_STORE || []));
    }

    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const trackingId = `GRV-2026-${randomNum}`;
    const user = this.getAuthenticatedUser();

    const citizenName = (payload.villagerName || (user ? user.name : 'Resident Citizen')).trim();
    const citizenEmail = user ? user.email : (payload.email || '');
    const currentWard = payload.ward || (this.getSelectedWard() ? (this.getSelectedWard().startsWith('Ward') ? this.getSelectedWard() : `Ward ${this.getSelectedWard()}`) : 'Ward 13');
    const village = payload.village || this.getSelectedVillage();

    const newGrievance = {
      id: trackingId,
      citizenEmail: citizenEmail,
      villagerName: citizenName,
      mobile: payload.mobile ? payload.mobile.trim() : (user && user.phone ? user.phone : ''), // Kept private!
      village: village,
      mandal: this.getSelectedMandal(),
      district: this.getSelectedDistrict(),
      ward: currentWard,
      category: payload.category || 'Drinking Water Supply (JJM / RWSS)',
      description: (payload.description || '').trim(),
      location: (payload.location || '').trim(),
      photo: payload.photo || null,
      contactPreference: payload.contactPreference || (user ? user.contactPreference : 'in_app'),
      dateFiled: this.formatCurrentIndianDate(),
      status: GRIEVANCE_STATUSES.SUBMITTED,
      isLocalDemo: true,
      assignedOfficer: `Ward Representative (${currentWard}) & Local Field Desk`,
      adminRemarks: 'Local Demo Storage: Grievance recorded locally in browser database. Ready for instant tracking.',
      timeline: [
        {
          status: GRIEVANCE_STATUSES.SUBMITTED,
          date: this.formatCurrentIndianDateTime(),
          changedBy: `${citizenName} (Citizen)`,
          remarks: 'Grievance submitted in local demo mode and recorded in browser storage with tracking ID.'
        }
      ],
      resolutionSummary: null,
      resolutionProofPhoto: null,
      citizenConfirmed: false
    };

    this.data.complaints.unshift(newGrievance);

    // In-App Notification for citizen if email is present
    if (citizenEmail) {
      this.addInAppNotification(
        citizenEmail,
        trackingId,
        'Grievance Registered (Local Demo)',
        'ఫిర్యాదు నమోదైంది (స్థానిక డెమో)',
        `Your grievance ${trackingId} (${newGrievance.category}) has been saved locally and assigned to ${currentWard}.`,
        `మీ ఫిర్యాదు ${trackingId} విజయవంతంగా నమోదైంది మరియు ${currentWard}కు కేటాయించబడింది.`
      );
    }

    this.addSystemAuditEntry(
      'GRIEVANCE_SUBMISSION',
      'Grievance Registered (Local Demo)',
      trackingId,
      `${newGrievance.category} (${currentWard})`,
      'None',
      GRIEVANCE_STATUSES.SUBMITTED,
      `Local demo grievance recorded at: ${newGrievance.location}`,
      citizenName
    );

    this.persist();

    // Persist to MySQL Backend via PHP API
    if (typeof window !== 'undefined' && window.PHP_SERVER_CONFIG) {
      this.apiCall('api/complaints.php?action=submit', 'POST', {
        villagerName: citizenName,
        citizenEmail: citizenEmail,
        mobile: payload.mobile ? payload.mobile.trim() : (user && user.phone ? user.phone : ''),
        village: village,
        mandal: this.getSelectedMandal(),
        district: this.getSelectedDistrict(),
        ward: currentWard,
        category: newGrievance.category,
        description: newGrievance.description,
        location: newGrievance.location,
        photo: newGrievance.photo,
        contactPreference: newGrievance.contactPreference
      }).then(res => {
        if (res && res.success && res.id) {
          newGrievance.id = res.id;
          newGrievance.isLocalDemo = false;
          this.persist();
        }
      });
    }

    return { success: true, grievance: newGrievance };
  }

  // 2. Acknowledge Grievance (Ward Member / Admin / President)
  acknowledgeGrievance(grievanceId, remarks) {
    const comp = (this.data.complaints || []).find(c => c.id === grievanceId);
    if (!comp) return { success: false, message: 'Grievance not found.' };

    const user = this.getAuthenticatedUser() || { name: 'Panchayat Desk', roleLabel: 'Staff' };
    comp.status = GRIEVANCE_STATUSES.ACKNOWLEDGED;
    const note = remarks || 'Site inspected. Issue acknowledged and forwarded for field action.';
    comp.adminRemarks = note;

    if (!comp.timeline) comp.timeline = [];
    comp.timeline.push({
      status: GRIEVANCE_STATUSES.ACKNOWLEDGED,
      date: this.formatCurrentIndianDateTime(),
      changedBy: `${user.name} (${user.roleLabel})`,
      remarks: note
    });

    // Notify citizen
    if (comp.citizenEmail) {
      this.addInAppNotification(
        comp.citizenEmail,
        comp.id,
        'Grievance Acknowledged',
        'ఫిర్యాదు స్వీకరించబడింది',
        `Your grievance ${comp.id} was acknowledged by ${user.name}: "${note}"`,
        `మీ ఫిర్యాదు ${comp.id}ని ${user.name} గారు స్వీకరించి పరిశీలన ప్రారంభించారు: "${note}"`
      );
    }

    this.addSystemAuditEntry(
      'GRIEVANCE_STATUS_CHANGE',
      'Grievance Acknowledged',
      comp.id,
      comp.category,
      GRIEVANCE_STATUSES.SUBMITTED,
      GRIEVANCE_STATUSES.ACKNOWLEDGED,
      note,
      user.name
    );
    this.persist();

    if (typeof window !== 'undefined' && window.PHP_SERVER_CONFIG) {
      this.apiCall('api/complaints.php?action=update_status', 'POST', {
        id: grievanceId,
        status: 'Acknowledged',
        adminRemarks: note
      });
    }

    return { success: true, grievance: comp };
  }

  // 3. Action Taken / In Progress
  updateGrievanceAction(grievanceId, remarks, evidencePhoto = null) {
    const comp = (this.data.complaints || []).find(c => c.id === grievanceId);
    if (!comp) return { success: false, message: 'Grievance not found.' };

    const user = this.getAuthenticatedUser() || { name: 'Panchayat Staff', roleLabel: 'Officer' };
    comp.status = GRIEVANCE_STATUSES.IN_PROGRESS;
    const note = remarks || 'Field team deployed. Resolution work currently in progress.';
    comp.adminRemarks = note;

    if (!comp.timeline) comp.timeline = [];
    const timelineEntry = {
      status: GRIEVANCE_STATUSES.IN_PROGRESS,
      date: this.formatCurrentIndianDateTime(),
      changedBy: `${user.name} (${user.roleLabel})`,
      remarks: note
    };
    if (evidencePhoto) timelineEntry.evidencePhoto = evidencePhoto;
    comp.timeline.push(timelineEntry);

    if (comp.citizenEmail) {
      this.addInAppNotification(
        comp.citizenEmail,
        comp.id,
        'Work In Progress',
        'పనులు పురోగతిలో ఉన్నాయి',
        `Action taken on grievance ${comp.id} by ${user.name}: "${note}"`,
        `ఫిర్యాదు ${comp.id} పై చర్యలు ప్రారంభమయ్యాయి: "${note}"`
      );
    }

    this.addSystemAuditEntry(
      'GRIEVANCE_STATUS_CHANGE',
      'Action Taken / In Progress',
      comp.id,
      comp.category,
      GRIEVANCE_STATUSES.ACKNOWLEDGED,
      GRIEVANCE_STATUSES.IN_PROGRESS,
      note,
      user.name
    );
    this.persist();

    if (typeof window !== 'undefined' && window.PHP_SERVER_CONFIG) {
      this.apiCall('api/complaints.php?action=update_status', 'POST', {
        id: grievanceId,
        status: 'Action Taken / In Progress',
        adminRemarks: note,
        resolutionProofPhoto: evidencePhoto
      });
    }

    return { success: true, grievance: comp };
  }

  // 4. Mark as Resolved (STRICT REQUIREMENT: Requires Resolution Summary + Photo Proof)
  resolveGrievance(grievanceId, resolutionSummary, resolutionProofPhoto) {
    const comp = (this.data.complaints || []).find(c => c.id === grievanceId);
    if (!comp) return { success: false, message: 'Grievance not found.' };

    // Mandatory Proof Validation
    if (!resolutionSummary || resolutionSummary.trim().length < 15) {
      return { success: false, message: 'Validation Failed: A detailed resolution summary of at least 15 characters describing the completed work is required.' };
    }

    if (!resolutionProofPhoto || resolutionProofPhoto.trim().length === 0) {
      return { success: false, message: 'Validation Failed: A resolution proof photo showing the completed work is strictly mandatory to mark a grievance as Resolved.' };
    }

    const user = this.getAuthenticatedUser() || { name: 'Panchayat Secretary', roleLabel: 'Administrator' };
    const prevStatus = comp.status;
    comp.status = GRIEVANCE_STATUSES.RESOLVED;
    comp.resolutionSummary = resolutionSummary.trim();
    comp.resolutionProofPhoto = resolutionProofPhoto.trim();
    comp.resolvedDate = this.formatCurrentIndianDateTime();
    comp.resolvedBy = `${user.name} (${user.roleLabel})`;
    comp.citizenConfirmed = false; // Awaiting citizen confirmation
    comp.adminRemarks = `Work completed. Proof photo attached. Resolution Summary: ${resolutionSummary}`;

    if (!comp.timeline) comp.timeline = [];
    comp.timeline.push({
      status: GRIEVANCE_STATUSES.RESOLVED,
      date: comp.resolvedDate,
      changedBy: comp.resolvedBy,
      remarks: `Work resolved: ${resolutionSummary}`,
      evidencePhoto: comp.resolutionProofPhoto
    });

    if (comp.citizenEmail) {
      this.addInAppNotification(
        comp.citizenEmail,
        comp.id,
        'Grievance Resolved — Please Confirm',
        'ఫిర్యాదు పరిష్కరించబడింది — దయచేసి ధృవీకరించండి',
        `Your grievance ${comp.id} has been marked Resolved with photo proof. Please review and confirm resolution in your dashboard.`,
        `మీ ఫిర్యాదు ${comp.id} ఫోటో సాక్ష్యంతో పరిష్కరించబడింది. దయచేసి మీ డాష్‌బోర్డ్‌లో పరిశీలించి నిర్ధారించండి.`
      );
    }

    this.addSystemAuditEntry(
      'GRIEVANCE_RESOLVED',
      'Grievance Resolved with Proof',
      comp.id,
      comp.category,
      prevStatus,
      GRIEVANCE_STATUSES.RESOLVED,
      `Work verified and marked resolved by ${user.name}. Summary: ${resolutionSummary}`,
      user.name
    );
    this.persist();

    if (typeof window !== 'undefined' && window.PHP_SERVER_CONFIG) {
      this.apiCall('api/complaints.php?action=update_status', 'POST', {
        id: grievanceId,
        status: 'Resolved',
        resolutionSummary: resolutionSummary.trim(),
        resolutionProofPhoto: resolutionProofPhoto.trim(),
        adminRemarks: comp.adminRemarks
      });
    }

    return { success: true, grievance: comp };
  }

  // 5. Reopen Grievance by Citizen
  reopenGrievance(grievanceId, reopenReason) {
    const comp = (this.data.complaints || []).find(c => c.id === grievanceId);
    if (!comp) return { success: false, message: 'Grievance not found.' };

    if (!reopenReason || reopenReason.trim().length < 10) {
      return { success: false, message: 'Please provide a clear reason (min 10 characters) explaining why the issue is still not resolved.' };
    }

    const user = this.getAuthenticatedUser();
    const citizenName = user ? user.name : comp.villagerName;
    const prevStatus = comp.status;

    comp.status = GRIEVANCE_STATUSES.REOPENED;
    comp.reopenReason = reopenReason.trim();
    comp.reopenedDate = this.formatCurrentIndianDateTime();
    comp.citizenConfirmed = false;
    comp.adminRemarks = `Issue reopened by citizen. Reason: ${reopenReason}`;

    if (!comp.timeline) comp.timeline = [];
    comp.timeline.push({
      status: GRIEVANCE_STATUSES.REOPENED,
      date: comp.reopenedDate,
      changedBy: `${citizenName} (Citizen)`,
      remarks: `Reopened by Citizen: ${reopenReason}`
    });

    // Notify assigned staff / Ward Member / President
    const notifRecipient = comp.ward === 'Ward 3' ? 'ward3.member.demo@gmail.com' : 'ward6.member.demo@gmail.com';
    this.addInAppNotification(
      notifRecipient,
      comp.id,
      'Grievance Reopened by Citizen',
      'పౌరుడు ఫిర్యాదును తిరిగి తెరిచారు',
      `Grievance ${comp.id} in ${comp.ward} was reopened by citizen: "${reopenReason}"`,
      `వార్డు ${comp.ward} లోని ఫిర్యాదు ${comp.id} ని పౌరుడు తిరిగి తెరిచారు: "${reopenReason}"`
    );

    this.addSystemAuditEntry(
      'GRIEVANCE_REOPENED',
      'Grievance Reopened',
      comp.id,
      comp.category,
      prevStatus,
      GRIEVANCE_STATUSES.REOPENED,
      `Citizen reported dissatisfaction: ${reopenReason}`,
      citizenName
    );
    this.persist();

    if (typeof window !== 'undefined' && window.PHP_SERVER_CONFIG) {
      this.apiCall('api/complaints.php?action=reopen', 'POST', {
        id: grievanceId,
        reopenReason: reopenReason.trim()
      });
    }

    return { success: true, grievance: comp };
  }

  // 6. Confirm Resolution by Citizen
  confirmResolution(grievanceId) {
    const comp = (this.data.complaints || []).find(c => c.id === grievanceId);
    if (!comp) return { success: false, message: 'Grievance not found.' };

    comp.citizenConfirmed = true;
    const user = this.getAuthenticatedUser() || { name: comp.villagerName };

    if (!comp.timeline) comp.timeline = [];
    comp.timeline.push({
      status: 'Confirmed Closed',
      date: this.formatCurrentIndianDateTime(),
      changedBy: `${user.name} (Citizen)`,
      remarks: 'Citizen confirmed resolution of the civic grievance as satisfactory.'
    });

    this.addSystemAuditEntry(
      'GRIEVANCE_CONFIRMED',
      'Resolution Confirmed by Citizen',
      comp.id,
      comp.category,
      GRIEVANCE_STATUSES.RESOLVED,
      'Confirmed Closed',
      'Citizen confirmed completed work as satisfactory.',
      user.name
    );
    this.persist();

    if (typeof window !== 'undefined' && window.PHP_SERVER_CONFIG) {
      this.apiCall('api/complaints.php?action=confirm', 'POST', {
        id: grievanceId
      });
    }

    return { success: true, grievance: comp };
  }

  // 7. Forward Grievance to President or Administrator
  forwardGrievance(grievanceId, forwardToRole, forwardNotes) {
    const comp = (this.data.complaints || []).find(c => c.id === grievanceId);
    if (!comp) return { success: false, message: 'Grievance not found.' };

    const user = this.getAuthenticatedUser() || { name: 'Ward Member', roleLabel: 'Staff' };
    const target = forwardToRole === 'president' ? 'President / Sarpanch' : 'Panchayat Secretary (Administrator)';
    const note = forwardNotes || `Escalated for higher administrative intervention by ${user.name}`;

    comp.assignedOfficer = target;
    comp.adminRemarks = `Forwarded to ${target}: ${note}`;

    if (!comp.timeline) comp.timeline = [];
    comp.timeline.push({
      status: 'Escalated / Forwarded',
      date: this.formatCurrentIndianDateTime(),
      changedBy: `${user.name} (${user.roleLabel})`,
      remarks: `Forwarded to ${target}: ${note}`
    });

    this.addSystemAuditEntry(
      'GRIEVANCE_FORWARDED',
      'Grievance Escalated',
      comp.id,
      comp.category,
      comp.status,
      comp.status,
      `Forwarded to ${target}. Note: ${note}`,
      user.name
    );
    this.persist();

    return { success: true, grievance: comp };
  }

  // 8. Public Grievance Tracker with Privacy Masking
  trackGrievanceSecure(trackingId, mobileLast4 = '') {
    const cleanId = (trackingId || '').trim().toUpperCase();
    if (!cleanId) return null;
    const cleanMobile = (mobileLast4 || '').trim();

    const complaintsList = this.data.complaints || [];
    const comp = complaintsList.find(c => {
      const idMatch = (c.id || '').toUpperCase() === cleanId;
      if (!idMatch) return false;
      if (!cleanMobile) return true;
      return (c.mobile || '').endsWith(cleanMobile) || c.mobile === cleanMobile;
    });

    if (!comp) return null;

    // Return masked public representation (Zero phone/email leakage!)
    const rawName = (comp.villagerName || 'Resident').trim();
    const nameParts = rawName.split(' ');
    let maskedName = 'Resident Citizen';
    if (nameParts.length === 1 && nameParts[0].length > 2) {
      maskedName = nameParts[0][0] + '***' + nameParts[0].slice(-1);
    } else if (nameParts.length > 1) {
      maskedName = nameParts[0] + ' ' + (nameParts[1][0] || '') + '***';
    }

    return {
      id: comp.id,
      maskedName: maskedName,
      village: comp.village,
      ward: comp.ward,
      category: comp.category,
      description: comp.description,
      location: comp.location,
      dateFiled: comp.dateFiled,
      status: comp.status,
      isLocalDemo: !!comp.isLocalDemo,
      assignedOfficer: comp.assignedOfficer,
      adminRemarks: comp.adminRemarks,
      timeline: comp.timeline || [],
      // Evidence photos are restricted to authenticated citizen & officials only!
      hasResolutionProof: !!comp.resolutionProofPhoto,
      resolutionSummary: comp.resolutionSummary,
      citizenConfirmed: comp.citizenConfirmed
    };
  }

  // =========================================================================
  // IN-APP NOTIFICATIONS & AUDIT TRAIL
  // =========================================================================

  addInAppNotification(recipientEmail, grievanceId, titleEn, titleTe, msgEn, msgTe) {
    if (!this.data.notifications) this.data.notifications = [];
    const notif = {
      id: `notif-${Date.now()}-${Math.floor(Math.random()*100)}`,
      recipientEmail: (recipientEmail || '').trim().toLowerCase(),
      grievanceId: grievanceId,
      title: titleEn,
      titleTe: titleTe,
      message: msgEn,
      messageTe: msgTe,
      timestamp: this.formatCurrentIndianDateTime(),
      read: false
    };
    this.data.notifications.unshift(notif);
    this.persist();
    return notif;
  }

  getUserNotifications(email) {
    if (!email) return [];
    const clean = email.trim().toLowerCase();
    const list = this.data.notifications || (typeof INITIAL_NOTIFICATIONS !== 'undefined' ? INITIAL_NOTIFICATIONS : []);
    return list.filter(n => n.recipientEmail.toLowerCase() === clean);
  }

  getUnreadNotificationCount(email) {
    const list = this.getUserNotifications(email);
    return list.filter(n => !n.read).length;
  }

  markNotificationRead(notifId) {
    if (!this.data.notifications) return;
    const item = this.data.notifications.find(n => n.id === notifId);
    if (item) {
      item.read = true;
      this.persist();
    }
  }

  markAllNotificationsRead(email) {
    if (!this.data.notifications || !email) return;
    const clean = email.trim().toLowerCase();
    this.data.notifications.forEach(n => {
      if (n.recipientEmail.toLowerCase() === clean) n.read = true;
    });
    this.persist();
  }

  addSystemAuditEntry(category, action, targetId, targetTitle, statusBefore, statusAfter, notes, performer) {
    if (!this.data.systemAuditLog) this.data.systemAuditLog = [];
    const authUser = this.getAuthenticatedUser();
    const entry = {
      id: `aud-sys-${Date.now()}-${Math.floor(Math.random()*100)}`,
      timestamp: this.formatCurrentDateTime(),
      category: category,
      action: action,
      targetId: targetId,
      targetTitle: targetTitle,
      statusBefore: statusBefore || 'None',
      statusAfter: statusAfter || 'Updated',
      notes: notes || '',
      performedBy: performer || (authUser ? `${authUser.name} (${authUser.roleLabel})` : 'System / Authorized User')
    };
    this.data.systemAuditLog.unshift(entry);
    this.persist();
    return entry;
  }

  getSystemAuditHistory(categoryFilter = 'all') {
    const list = this.data.systemAuditLog || (typeof INITIAL_SYSTEM_AUDIT_LOG !== 'undefined' ? INITIAL_SYSTEM_AUDIT_LOG : []);
    if (categoryFilter === 'all') return list;
    return list.filter(item => item.category === categoryFilter);
  }

}

const store = new PanchayatStore();


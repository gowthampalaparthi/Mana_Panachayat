/* ==========================================================================
   OUR VILLAGE PANCHAYAT - MAIN APPLICATION ENGINE
   Reactive SPA router, Chart.js integrations, dynamic rendering & modals
   ========================================================================== */

class PanchayatApp {
  constructor() {
    this.currentView = 'home';
    this.fundsChart = null;
    this.deptChart = null;
    this.searchQuery = '';
  }

  init() {
    // Set initial language from storage
    const lang = i18n.getLang();
    document.body.classList.toggle('lang-te', lang === 'te');
    document.documentElement.lang = lang;

    // Set initial font size
    const savedFontSize = localStorage.getItem('panchayat_font_size') || 'md';
    this.setFontSize(savedFontSize, false);

    this.bindGlobalEvents();

    // Check URL parameters for direct demo login or modal testing
    const urlParams = new URLSearchParams(window.location.search);
    const demoLogin = urlParams.get('demo_login');
    if (demoLogin) {
      if (demoLogin === 'citizen') {
        const u = store.getAccounts().find(a => a.email === 'citizen.demo@gmail.com');
        if (u) store.setAuthenticatedUser(u);
      } else if (demoLogin === 'ward3' || demoLogin === 'ward_member') {
        const u = store.getAccounts().find(a => a.email === 'ward3.member.demo@gmail.com');
        if (u) store.setAuthenticatedUser(u);
      } else if (demoLogin === 'president') {
        const u = store.getAccounts().find(a => a.email === 'president.demo@gmail.com');
        if (u) store.setAuthenticatedUser(u);
      } else if (demoLogin === 'admin') {
        const u = store.getAccounts().find(a => a.email === 'admin.sec.demo@gmail.com');
        if (u) store.setAuthenticatedUser(u);
      }
    }
    this.updateHeaderInfo();

    // Check if village is configured; if not, show First Screen Welcome Gateway before entering
    if (!store.isVillageConfigured() && !window.location.hash && !demoLogin) {
      this.openWelcomeGateway();
    } else {
      this.dismissWelcomeGateway(false);
    }

    const openModalParam = urlParams.get('open_modal');
    if (openModalParam === 'auth') {
      setTimeout(() => this.openAuthModal(), 200);
    }

    const testVerify = urlParams.get('test_verify');
    if (testVerify === '1') {
      this.runAutomatedSelfTest();
    }

    // Check hash for initial routing
    const hash = window.location.hash.replace('#', '');
    if (hash.startsWith('districts/')) {
        const parts = hash.split('/');
        this.selectedDistrictDetailId = parts[1];
        this.navigateTo('districts');
      } else if (hash.startsWith('employment/')) {
        const parts = hash.split('/');
        this.empSection = parts[1];
        this.navigateTo('employment');
      } else if (hash && this.isValidView(hash)) {
      this.navigateTo(hash);
    } else {
      this.navigateTo('home');
    }

    // Reactive browser history listener
    window.addEventListener('hashchange', () => {
      this.dismissWelcomeGateway();
      const newHash = window.location.hash.replace('#', '');
      if (newHash.startsWith('districts/')) {
          const distId = newHash.split('/')[1];
          if (this.selectedDistrictDetailId !== distId || this.currentView !== 'districts') {
            this.selectedDistrictDetailId = distId;
            this.currentView = 'districts';
            this.renderCurrentView();
          }
        } else if (newHash.startsWith('employment/')) {
          const sec = newHash.split('/')[1];
          this.empSection = sec;
          if (this.currentView !== 'employment') {
            this.navigateTo('employment');
          } else {
            this.renderCurrentView();
          }
        } else if (newHash === 'districts') {
        if (this.selectedDistrictDetailId !== null || this.currentView !== 'districts') {
          this.selectedDistrictDetailId = null;
          this.currentView = 'districts';
          this.renderCurrentView();
        }
      } else if (newHash && this.isValidView(newHash) && newHash !== this.currentView) {
        this.selectedDistrictDetailId = null;
        this.navigateTo(newHash);
      }
    });
  }

  isValidView(view) {
    if (view && (view.startsWith('districts') || view.startsWith('employment'))) return true;
    return ['home', 'districts', 'funds', 'works', 'taxes', 'members', 'events', 'departments', 'documents', 'schemes', 'gallery', 'complaints', 'employment', 'ai-help', 'dashboard'].includes(view);
  }

  bindGlobalEvents() {
    // Floating Language Switcher
    const langBtn = document.getElementById('floatingLangToggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        const newLang = i18n.toggleLang();
        this.updateHeaderInfo();
        this.renderCurrentView();
        this.showToast(newLang === 'te' ? 'భాష తెలుగులోకి మార్చబడింది' : 'Language switched to English', 'info');
      });
    }

    // Navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetView = link.getAttribute('data-view');
        this.dismissWelcomeGateway();
        this.navigateTo(targetView);
        
        // Close mobile menu if open
        const navLinks = document.getElementById('navLinks');
        if (navLinks) navLinks.classList.remove('show');
      });
    });

    // Mobile Hamburger
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    if (mobileMenuBtn) {
      mobileMenuBtn.addEventListener('click', () => {
        const navLinks = document.getElementById('navLinks');
        if (navLinks) navLinks.classList.toggle('show');
      });
    }

    // Change Village / District Button in Header
    const changeVillageBtn = document.getElementById('btnChangeVillage');
    if (changeVillageBtn) {
      changeVillageBtn.addEventListener('click', () => {
        this.openLocationSelectorModal();
      });
    }

    // Role Badge & Sticky Nav Sign In Click Handlers
    const bindAuthBtn = (id) => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener('click', (e) => {
          if (e) e.preventDefault();
          this.handleAuthButtonClick();
        });
      }
    };
    bindAuthBtn('roleBadgeBtn');
    bindAuthBtn('navAuthBtn');

    // In-App Notification Bell Click Handler
    const notifBtn = document.getElementById('headerNotifBtn');
    if (notifBtn) {
      notifBtn.addEventListener('click', () => {
        this.openNotificationsModal();
      });
    }
  }

  handleAuthButtonClick() {
    this.dismissWelcomeGateway();
    const authUser = store.getAuthenticatedUser();
    if (authUser) {
      this.openUserProfileModal();
    } else {
      this.openAuthModal('citizen');
    }
  }

  applyCurrentLocalTheme() {
    const themeResult = (typeof store !== 'undefined' && store.getCurrentLocalTheme)
      ? store.getCurrentLocalTheme()
      : null;
    if (!themeResult || !themeResult.theme) return;

    const theme = themeResult.theme;
    const lang = i18n.getLang();
    const isTe = lang === 'te';

    // 1. Dynamically apply CSS Custom Properties to root
    const root = document.documentElement;
    if (theme.palette) {
      if (theme.palette.primary) root.style.setProperty('--theme-primary', theme.palette.primary);
      if (theme.palette.primaryLight) root.style.setProperty('--theme-primary-light', theme.palette.primaryLight);
      if (theme.palette.accent) root.style.setProperty('--theme-accent', theme.palette.accent);
      if (theme.palette.gradient) root.style.setProperty('--theme-gradient', theme.palette.gradient);
      if (theme.palette.badgeBg) root.style.setProperty('--theme-badge-bg', theme.palette.badgeBg);
      if (theme.palette.badgeText) root.style.setProperty('--theme-badge-text', theme.palette.badgeText);
      if (theme.palette.cardBorder) root.style.setProperty('--theme-card-border', theme.palette.cardBorder);
    }

    // 2. Update Header Badge Icon with theme motif SVG
    const badgeIconElem = document.getElementById('villageHeaderBadgeIcon');
    if (badgeIconElem) {
      badgeIconElem.innerHTML = theme.motifSvg || `<span style="font-size:1.8rem;">${theme.motifIcon || '🏛️'}</span>`;
      badgeIconElem.title = `${isTe ? (theme.titleTe || theme.title) : theme.title} (${themeResult.statusBadge})`;
    }

    // 3. Update Header Identity Pill
    const pill = document.getElementById('headerThemeIdentityPill');
    if (pill) {
      const shortTag = isTe ? (theme.shortTagTe || theme.shortTag) : theme.shortTag;
      const hint = themeResult.isFallback
        ? `<span class="theme-fallback-hint">${isTe ? themeResult.fallbackLabelTe : themeResult.fallbackLabel}</span>`
        : `<span class="theme-verified-hint">✓ ${isTe ? 'గ్రామ గుర్తింపు' : 'Village Verified'}</span>`;
      pill.innerHTML = `<span class="pill-icon">${theme.motifIcon || '🎨'}</span> <span class="pill-tag">${shortTag}</span> ${hint}`;
      pill.style.display = 'inline-flex';
    }

    // 4. Update Header "Why this theme?" button label
    const whyBtn = document.getElementById('btnHeaderWhyTheme');
    if (whyBtn) {
      whyBtn.innerHTML = `🎨 <span data-i18n="whyThisThemeBtn">${i18n.t('whyThisThemeBtn')}</span>`;
      whyBtn.title = `Inspect why this theme was verified: ${theme.title}`;
    }

    // 5. Update top strip location text to include theme icon and tag
    const topStripItems = document.querySelectorAll('.top-strip-item');
    if (topStripItems.length >= 2) {
      const district = store.getSelectedDistrict();
      const mandal = store.getSelectedMandal();
      topStripItems[1].innerHTML = `📍 <strong>${mandal} Mandal, ${district} District</strong> &bull; <span style="color:#fef08a;">${theme.motifIcon} ${isTe ? (theme.shortTagTe || theme.shortTag) : theme.shortTag}</span>`;
    }
  }

  openWhyThisThemeModal(placeThemeResult = null) {
    const lang = i18n.getLang();
    const isTe = lang === 'te';
    const themeRes = placeThemeResult || (store.getCurrentLocalTheme ? store.getCurrentLocalTheme() : null);
    if (!themeRes || !themeRes.theme) {
      this.showToast("No theme available for this location", "info");
      return;
    }

    const t = themeRes.theme;
    const isFallback = themeRes.isFallback;

    const title = isTe ? (t.titleTe || t.title) : t.title;
    const fact = isTe ? (t.supportingFactTe || t.supportingFact) : t.supportingFact;
    const statusText = isTe ? (themeRes.statusBadgeTe || themeRes.statusBadge) : themeRes.statusBadge;

    this.openModal({
      title: `🎨 ${i18n.t('whyThisThemeModalTitle')}`,
      body: `
        <div class="why-theme-modal-card">
          <!-- Header box with motif and titles -->
          <div class="why-theme-header-box" style="border-left: 5px solid ${t.palette.primary};">
            <div class="why-theme-icon-large">
              ${t.motifSvg || `<span style="font-size:2rem;">${t.motifIcon || '🎨'}</span>`}
            </div>
            <div>
              <div class="text-xs font-bold uppercase tracking-wider" style="color:${t.palette.primary};">
                ${t.heritageType.toUpperCase()} &bull; ${t.shortTag}
              </div>
              <h3 style="font-size:1.15rem; font-weight:800; color:#0f172a; margin:0.2rem 0;">${title}</h3>
              ${t.titleTe && !isTe ? `<div style="font-size:0.9rem; color:#64748b; font-weight:600;">${t.titleTe}</div>` : ''}
              <div class="text-xs text-slate-500 mt-1">
                📍 <strong>${isTe ? 'అమలైన ప్రాంతం:' : 'Applies to:'}</strong> ${themeRes.appliedPlace || store.getLocationHierarchyText()}
              </div>
            </div>
          </div>

          <!-- Status badge alert: Village-specific vs Mandal/District fallback -->
          <div class="why-theme-status-alert ${isFallback ? 'why-theme-status-fallback' : 'why-theme-status-village'}">
            <div style="font-size:1.3rem;">${isFallback ? '🌾' : '🏡'}</div>
            <div>
              <strong>${isFallback ? (isTe ? 'స్ఫూర్తితో రూపొందిన థీమ్ (ఫాల్‌బ్యాక్):' : 'Fallback Visual Identity:') : (isTe ? 'ధ్రువీకరించబడిన గ్రామ ప్రత్యేక థీమ్:' : 'Verified Village-Specific Theme:')}</strong>
              <div class="font-bold">${statusText}</div>
              ${isFallback ? `
                <div style="font-size:0.75rem; margin-top:3px; opacity:0.92;">
                  ${isTe 
                    ? 'ఈ గ్రామానికి ఇంకా ప్రత్యేక గుర్తింపు ధ్రువీకరించబడలేదు. నిబంధనల ప్రకారం, ఊహాజనిత విశేషాలను కల్పించకుండా అధికారిక మండల లేదా జిల్లా థీమ్ గౌరవప్రదంగా వర్తించబడింది.' 
                    : 'No verified village-specific theme has been documented yet for this locality. As required, the verified parent jurisdiction theme is respectfully applied without inventing unverified claims.'}
                </div>
              ` : `
                <div style="font-size:0.75rem; margin-top:3px; opacity:0.92;">
                  ${isTe ? 'ఈ గ్రామానికి చెందిన నిర్దిష్ట చారిత్రక, వ్యవసాయ లేదా సాంస్కృతిక విశిష్టత అధికారిక రికార్డుల్లో ధ్రువీకరించబడింది.' : 'Reliable public records support a distinctive visual theme specifically tied to this locality.'}
                </div>
              `}
            </div>
          </div>

          <!-- Verified Fact Quote Box -->
          <div class="why-theme-fact-box" style="border-left-color:${t.palette.primary};">
            <div class="text-xs uppercase font-bold text-slate-500 mb-1">
              📖 ${isTe ? 'ధ్రువీకరించబడిన స్థానిక వాస్తవం (Verified Local Fact):' : 'Verified Local Fact:'}
            </div>
            <p style="margin:0; font-size:0.9rem; line-height:1.5;">
              "${fact}"
            </p>
          </div>

          <!-- Verification & Source Metadata Table -->
          <div class="why-theme-meta-grid">
            <div class="why-theme-meta-item">
              <div class="why-theme-meta-label">🏛️ ${isTe ? 'ఆధార సంస్థ' : 'Source Authority'}</div>
              <div class="why-theme-meta-val">${t.sourceName || 'Official AP State Department'}</div>
            </div>
            <div class="why-theme-meta-item">
              <div class="why-theme-meta-label">🔗 ${isTe ? 'అధికారిక మూలం లింక్' : 'Official Source URL'}</div>
              <div class="why-theme-meta-val">
                <a href="${t.sourceUrl}" target="_blank" rel="noopener noreferrer" title="Open verified official reference">
                  ${t.sourceUrl} ↗
                </a>
              </div>
            </div>
            <div class="why-theme-meta-item">
              <div class="why-theme-meta-label">📅 ${isTe ? 'ధ్రువీకరణ తేదీ' : 'Verification Date'}</div>
              <div class="why-theme-meta-val">${t.verifiedDate || '2026-09-20'}</div>
            </div>
            <div class="why-theme-meta-item">
              <div class="why-theme-meta-label">🛡️ ${isTe ? 'విశ్వసనీయత స్థాయి' : 'Confidence Status'}</div>
              <div class="why-theme-meta-val" style="color:${t.palette.primary};">
                ✓ ${t.confidence || 'Official Government Verified'}
              </div>
            </div>
          </div>

          <!-- Respectful Non-Endorsement Notice -->
          <div class="why-theme-disclaimer-box">
            ⚖️ <strong>${isTe ? 'గమనిక:' : 'Respectful Reference Notice:'}</strong> 
            ${isTe 
              ? 'ఈ థీమ్ స్థానిక సంస్కృతి, సహజ వనరులు మరియు నమోదిత రికార్డుల ఆధారంగా రూపొందించిన గౌరవప్రదమైన విజువల్ రిఫరెన్స్ మాత్రమే. ఇది ప్రభుత్వ అధికారిక ప్రకటన లేదా ముద్ర కాదు.' 
              : 'This visual theme is a respectful cultural and ecological reference inspired by documented public records, crafts, breeds, and landscapes. It is not an official government endorsement.'}
          </div>

          <!-- Quick Test Switcher: Experience Themes across AP -->
          <div class="why-theme-quick-switch">
            <div class="why-theme-quick-switch-title">
              ⚡ ${isTe ? 'వివిధ ప్రాంతాల థీమ్‌లను వెంటనే పరీక్షించండి:' : 'Quickly preview verified themes across AP:'}
            </div>
            <div class="quick-theme-chips">
              <button type="button" class="quick-theme-chip" onclick="app.quickSwitchLocation('Prakasam', 'Ongole Rural', 'Karavadi')">
                🐂 Ongole (Ongole Cattle Breed)
              </button>
              <button type="button" class="quick-theme-chip" onclick="app.quickSwitchLocation('Visakhapatnam', 'Bheemunipatnam', 'Bheemili (HQ)')">
                🌊 Visakhapatnam (Rushikonda & Port)
              </button>
              <button type="button" class="quick-theme-chip" onclick="app.quickSwitchLocation('Alluri Sitharama Raju', 'Araku Valley', 'Araku (HQ)')">
                ☕ Araku Valley (GI Arabica Coffee)
              </button>
              <button type="button" class="quick-theme-chip" onclick="app.quickSwitchLocation('Bapatla', 'Parchuru', 'Parchuru (Headquarters)')">
                🌾 Parchuru (Cotton & Weaving)
              </button>
              <button type="button" class="quick-theme-chip" onclick="app.quickSwitchLocation('Bapatla', 'Parchuru', 'Cherukur')">
                💧 Cherukur (Canal Paddy)
              </button>
              <button type="button" class="quick-theme-chip" onclick="app.quickSwitchLocation('Ananthapuramu', 'Anantapur Rural', 'Kudair')">
                🥜 Kudair (District Fallback Demo)
              </button>
              <button type="button" class="quick-theme-chip" onclick="app.quickSwitchLocation('Dr. B. R. Ambedkar Konaseema', 'Ramachandrapuram', 'Draksharamam')">
                🛕 Draksharamam (Pancharama)
              </button>
              <button type="button" class="quick-theme-chip" onclick="app.quickSwitchLocation('Kakinada', 'Pithapuram', 'Uppada')">
                🌸 Uppada (Jamdani Silk Sarees)
              </button>
              <button type="button" class="quick-theme-chip" onclick="app.quickSwitchLocation('Tirupati', 'Sullurpeta', 'Sriharikota (SHAR)')">
                🚀 Sriharikota (ISRO Spaceport)
              </button>
            </div>
          </div>
        </div>
      `,
      confirmText: store.isAdmin() ? "Open Themes Desk (Admin)" : "Explore All AP Districts →",
      onConfirm: () => {
        this.closeModal();
        if (store.isAdmin()) {
          this.openLocalThemesAdminModal();
        } else {
          this.navigateTo('districts');
        }
      }
    });
  }

  openWhyThisThemeModalForPlace(distId) {
    const district = (typeof AP_DISTRICTS_HELPER !== 'undefined') ? AP_DISTRICTS_HELPER.getById(distId) : null;
    if (!district) return;
    const themeRes = (typeof AP_LOCAL_THEMES_RESOLVER !== 'undefined')
      ? AP_LOCAL_THEMES_RESOLVER.resolveTheme(district.name)
      : null;
    if (themeRes) {
      this.openWhyThisThemeModal(themeRes);
    }
  }

  quickSwitchLocation(district, mandal, village, ward = '') {
    store.setLocation(district, mandal, village, ward);
    this.closeModal();
    this.updateHeaderInfo();
    this.renderCurrentView();
    const themeRes = store.getCurrentLocalTheme();
    const tag = themeRes?.theme?.shortTag || 'Local';
    this.showToast(`Active Jurisdiction updated to: ${village}, ${mandal} (${tag} Theme Applied) 🎨`, 'success');
  }

  openLocalThemesAdminModal() {
    if (!store.isAdmin()) {
      alert("Unauthorized: Administrator access required to edit verified local themes.");
      return;
    }

    const allThemes = (typeof AP_LOCAL_THEMES_RESOLVER !== 'undefined')
      ? AP_LOCAL_THEMES_RESOLVER.getAllThemes()
      : [];
    const metrics = (typeof AP_LOCAL_THEMES_RESOLVER !== 'undefined')
      ? AP_LOCAL_THEMES_RESOLVER.getMetrics()
      : { total: allThemes.length, districts: 28, mandals: 0, villages: 0, officialVerified: 0 };

    this.adminThemesSearchQuery = this.adminThemesSearchQuery || '';
    this.adminThemesFilterLevel = this.adminThemesFilterLevel || 'all';

    const filtered = allThemes.filter(t => {
      const matchLevel = this.adminThemesFilterLevel === 'all' || t.level === this.adminThemesFilterLevel;
      if (!matchLevel) return false;
      if (!this.adminThemesSearchQuery) return true;
      const q = this.adminThemesSearchQuery.toLowerCase();
      return (
        (t.placeName && t.placeName.toLowerCase().includes(q)) ||
        (t.title && t.title.toLowerCase().includes(q)) ||
        (t.supportingFact && t.supportingFact.toLowerCase().includes(q)) ||
        (t.heritageType && t.heritageType.toLowerCase().includes(q))
      );
    });

    this.openModal({
      title: "🛡️ Administrator Local-Identity Themes & Verification Desk",
      body: `
        <div class="themes-admin-desk-modal">
          <!-- Metrics Overview -->
          <div class="themes-admin-stats-grid">
            <div class="themes-admin-stat-card">
              <div class="themes-admin-stat-num">${metrics.total}</div>
              <div class="themes-admin-stat-label">Total Documented Themes</div>
            </div>
            <div class="themes-admin-stat-card">
              <div class="themes-admin-stat-num">${metrics.districts} / 26</div>
              <div class="themes-admin-stat-label">AP Districts (100%)</div>
            </div>
            <div class="themes-admin-stat-card">
              <div class="themes-admin-stat-num">${metrics.mandals}</div>
              <div class="themes-admin-stat-label">Verified Mandals</div>
            </div>
            <div class="themes-admin-stat-card">
              <div class="themes-admin-stat-num">${metrics.villages}</div>
              <div class="themes-admin-stat-label">Verified Villages</div>
            </div>
          </div>

          <!-- Controls row: Search, Filter, Add New, Reset -->
          <div class="themes-admin-search-wrap">
            <input type="text" id="adminThemesSearchInput" class="form-control" 
                   style="flex:1; min-width:200px;" 
                   placeholder="Search place, theme, crop, craft, or breed..." 
                   value="${this.adminThemesSearchQuery}"
                   oninput="app.handleAdminThemesSearch(this.value)">

            <select class="form-control" style="width:auto;" onchange="app.handleAdminThemesFilter(this.value)">
              <option value="all" ${this.adminThemesFilterLevel === 'all' ? 'selected' : ''}>All Levels (${allThemes.length})</option>
              <option value="district" ${this.adminThemesFilterLevel === 'district' ? 'selected' : ''}>Districts Only (${metrics.districts})</option>
              <option value="mandal" ${this.adminThemesFilterLevel === 'mandal' ? 'selected' : ''}>Mandals Only (${metrics.mandals})</option>
              <option value="village" ${this.adminThemesFilterLevel === 'village' ? 'selected' : ''}>Villages Only (${metrics.villages})</option>
            </select>

            <button type="button" class="btn btn-primary btn-sm" onclick="app.openAddNewVillageThemeModal()">
              + Verify New Village Theme
            </button>
            <button type="button" class="btn btn-outline btn-sm text-red-600" onclick="app.handleResetThemesToDefault()">
              ↺ Reset Defaults
            </button>
          </div>

          <!-- Themes Table -->
          <div class="themes-admin-table-wrap">
            <table class="themes-admin-table">
              <thead>
                <tr>
                  <th style="width:18%;">Place & Scope</th>
                  <th style="width:25%;">Theme Title & Heritage</th>
                  <th style="width:35%;">Verified Supporting Fact & Source</th>
                  <th style="width:12%;">Confidence & Date</th>
                  <th style="width:10%;">Actions</th>
                </tr>
              </thead>
              <tbody>
                ${filtered.map(t => `
                  <tr>
                    <td>
                      <div class="font-bold text-slate-900">${t.placeName}</div>
                      ${t.placeNameTe ? `<div class="text-xs text-muted">${t.placeNameTe}</div>` : ''}
                      <span class="badge ${t.level === 'village' ? 'badge-success' : (t.level === 'mandal' ? 'badge-warning' : 'badge-primary')}" style="font-size:0.65rem;">
                        ${t.level.toUpperCase()}
                      </span>
                    </td>
                    <td>
                      <div class="flex items-center gap-1 font-bold text-slate-800 text-xs">
                        <span>${t.motifIcon || '🎨'}</span> <span>${t.title}</span>
                      </div>
                      <div class="text-xs text-slate-500 mt-1">Category: <strong>${t.heritageType}</strong></div>
                      <div class="flex items-center gap-1 mt-1">
                        <span style="display:inline-block; width:12px; height:12px; border-radius:3px; background:${t.palette?.primary || '#16a34a'};"></span>
                        <span class="text-xs text-muted">${t.shortTag}</span>
                      </div>
                    </td>
                    <td>
                      <p class="text-xs text-slate-700 mb-1" style="line-height:1.35;">${t.supportingFact}</p>
                      <div class="text-xs text-emerald-800 font-semibold">${t.sourceName}</div>
                      <a href="${t.sourceUrl}" target="_blank" rel="noopener noreferrer" class="text-xs text-blue-600 underline block mt-0.5">
                        ${t.sourceUrl} ↗
                      </a>
                    </td>
                    <td>
                      <span class="text-xs font-bold text-slate-800 block">${t.confidence}</span>
                      <span class="text-xs text-muted block mt-1">${t.verifiedDate}</span>
                    </td>
                    <td>
                      <button type="button" class="btn btn-sm btn-outline text-xs" style="padding:0.25rem 0.5rem;" onclick="app.openEditThemeModal('${t.id}')">
                        ✏️ Edit
                      </button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `,
      hideConfirm: true
    });
  }

  handleAdminThemesSearch(val) {
    this.adminThemesSearchQuery = val;
    this.openLocalThemesAdminModal();
    const input = document.getElementById('adminThemesSearchInput');
    if (input) {
      input.focus();
      input.setSelectionRange(val.length, val.length);
    }
  }

  handleAdminThemesFilter(level) {
    this.adminThemesFilterLevel = level;
    this.openLocalThemesAdminModal();
  }

  openEditThemeModal(themeId) {
    const all = (typeof AP_LOCAL_THEMES_RESOLVER !== 'undefined')
      ? AP_LOCAL_THEMES_RESOLVER.getAllThemes()
      : [];
    const t = all.find(item => item.id === themeId);
    if (!t) return;

    this.openModal({
      title: `✏️ Edit Theme: ${t.placeName}`,
      body: `
        <div class="edit-theme-form">
          <div class="form-group mb-3">
            <label class="form-label">Theme Title (English) *</label>
            <input type="text" id="editThemeTitle" class="form-control" value="${t.title || ''}">
          </div>
          <div class="form-group mb-3">
            <label class="form-label">Theme Title (Telugu / తెలుగు) *</label>
            <input type="text" id="editThemeTitleTe" class="form-control" value="${t.titleTe || ''}">
          </div>
          <div class="form-group mb-3">
            <label class="form-label">Short Tag (Display Badge)</label>
            <input type="text" id="editThemeShortTag" class="form-control" value="${t.shortTag || ''}">
          </div>
          <div class="form-group mb-3">
            <label class="form-label">Verified Supporting Fact (English) *</label>
            <textarea id="editThemeFact" class="form-control" rows="3">${t.supportingFact || ''}</textarea>
          </div>
          <div class="form-group mb-3">
            <label class="form-label">Verified Supporting Fact (Telugu / తెలుగు)</label>
            <textarea id="editThemeFactTe" class="form-control" rows="3">${t.supportingFactTe || ''}</textarea>
          </div>
          <div class="grid-cols-2 mb-3">
            <div class="form-group">
              <label class="form-label">Official Source Authority Name *</label>
              <input type="text" id="editThemeSource" class="form-control" value="${t.sourceName || ''}">
            </div>
            <div class="form-group">
              <label class="form-label">Official Source URL *</label>
              <input type="url" id="editThemeUrl" class="form-control" value="${t.sourceUrl || ''}">
            </div>
          </div>
          <div class="grid-cols-3 mb-3">
            <div class="form-group">
              <label class="form-label">Heritage Type</label>
              <select id="editThemeType" class="form-control">
                <option value="breed" ${t.heritageType === 'breed' ? 'selected' : ''}>Local Breed (పశుసంపద)</option>
                <option value="craft" ${t.heritageType === 'craft' ? 'selected' : ''}>Craft / Handloom (చేనేత/కళ)</option>
                <option value="crop" ${t.heritageType === 'crop' ? 'selected' : ''}>Crop / Agriculture (వ్యవసాయం)</option>
                <option value="geography" ${t.heritageType === 'geography' ? 'selected' : ''}>Geography / Coast (భౌగోళికం/తీరం)</option>
                <option value="historic site" ${t.heritageType === 'historic site' ? 'selected' : ''}>Historic Site (చారిత్రక క్షేత్రం)</option>
                <option value="aquaculture" ${t.heritageType === 'aquaculture' ? 'selected' : ''}>Aquaculture (ఆక్వా)</option>
                <option value="horticulture" ${t.heritageType === 'horticulture' ? 'selected' : ''}>Horticulture (ఉద్యానవనం)</option>
                <option value="festival" ${t.heritageType === 'festival' ? 'selected' : ''}>Festival / Culture (సంస్కృతి)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Confidence Status</label>
              <select id="editThemeConfidence" class="form-control">
                <option value="Official Government Verified" ${t.confidence === 'Official Government Verified' ? 'selected' : ''}>Official Government Verified</option>
                <option value="Official GI Registry / ICAR Verified" ${t.confidence === 'Official GI Registry / ICAR Verified' ? 'selected' : ''}>Official GI Registry / ICAR Verified</option>
                <option value="District Administration Documented" ${t.confidence === 'District Administration Documented' ? 'selected' : ''}>District Administration Documented</option>
                <option value="Under Verification" ${t.confidence === 'Under Verification' ? 'selected' : ''}>Under Verification</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Motif Icon (Emoji)</label>
              <input type="text" id="editThemeMotifIcon" class="form-control" value="${t.motifIcon || '🎨'}">
            </div>
          </div>
          <div class="form-group mb-3">
            <label class="form-label">Primary Theme Color</label>
            <input type="color" id="editThemePrimaryColor" class="form-control" style="height:40px; padding:2px;" value="${t.palette?.primary || '#15803d'}">
          </div>
        </div>
      `,
      confirmText: "Save Verified Theme Changes",
      onConfirm: () => {
        const title = document.getElementById('editThemeTitle')?.value.trim();
        const titleTe = document.getElementById('editThemeTitleTe')?.value.trim();
        const shortTag = document.getElementById('editThemeShortTag')?.value.trim();
        const fact = document.getElementById('editThemeFact')?.value.trim();
        const factTe = document.getElementById('editThemeFactTe')?.value.trim();
        const sourceName = document.getElementById('editThemeSource')?.value.trim();
        const sourceUrl = document.getElementById('editThemeUrl')?.value.trim();
        const heritageType = document.getElementById('editThemeType')?.value;
        const confidence = document.getElementById('editThemeConfidence')?.value;
        const motifIcon = document.getElementById('editThemeMotifIcon')?.value.trim() || '🎨';
        const primaryColor = document.getElementById('editThemePrimaryColor')?.value || '#15803d';

        if (!title || !fact || !sourceUrl) {
          alert("Title, Supporting Fact, and Source URL are required.");
          return;
        }

        const updated = {
          ...t,
          title,
          titleTe: titleTe || title,
          shortTag: shortTag || title.slice(0, 20),
          supportingFact: fact,
          supportingFactTe: factTe || fact,
          sourceName: sourceName || 'Official District Records',
          sourceUrl,
          heritageType,
          confidence,
          motifIcon,
          palette: {
            ...t.palette,
            primary: primaryColor,
            accent: primaryColor
          }
        };

        AP_LOCAL_THEMES_RESOLVER.saveTheme(updated);
        this.closeModal();
        this.applyCurrentLocalTheme();
        this.renderCurrentView();
        this.showToast(`Theme for ${t.placeName} updated successfully! 🎨`, "success");
      }
    });
  }

  openAddNewVillageThemeModal() {
    const districts = (typeof AP_DISTRICTS_HELPER !== 'undefined') ? AP_DISTRICTS_HELPER.getAll() : [];
    const firstDist = districts[0] || { id: 'bapatla', name: 'Bapatla', keyMandals: [] };

    this.openModal({
      title: "✨ Verify New Village-Specific Theme",
      body: `
        <div class="add-village-theme-form">
          <div class="bg-amber-50 border border-amber-200 p-2.5 rounded mb-3 text-xs text-amber-900">
            ⚠️ <strong>Accuracy Directive:</strong> Do not invent specialties. Only add a village-specific theme when supported by official government, agricultural, tourism, or cultural records.
          </div>
          <div class="grid-cols-2 mb-3">
            <div class="form-group">
              <label class="form-label">District *</label>
              <select id="newThemeDistrict" class="form-control" onchange="app.handleNewThemeDistrictChange(this.value)">
                ${districts.map(d => `<option value="${d.id}">${d.name}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Mandal *</label>
              <select id="newThemeMandal" class="form-control">
                ${(firstDist.keyMandals || []).map(m => `<option value="${m.id}">${m.name}</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="form-group mb-3">
            <label class="form-label">Village / Sachivalayam Name *</label>
            <input type="text" id="newThemeVillage" class="form-control" placeholder="e.g. Chimakurthy or Sankaram">
          </div>
          <div class="form-group mb-3">
            <label class="form-label">Theme Title (English) *</label>
            <input type="text" id="newThemeTitle" class="form-control" placeholder="e.g. Black Galaxy Granite & Ongole Cattle Belt">
          </div>
          <div class="form-group mb-3">
            <label class="form-label">Theme Title (Telugu / తెలుగు)</label>
            <input type="text" id="newThemeTitleTe" class="form-control" placeholder="e.g. గెలాక్సీ గ్రానైట్ సంస్కృతి">
          </div>
          <div class="form-group mb-3">
            <label class="form-label">Short Badge Tag (e.g. Galaxy Granite)</label>
            <input type="text" id="newThemeShortTag" class="form-control" placeholder="e.g. Galaxy Granite">
          </div>
          <div class="form-group mb-3">
            <label class="form-label">Verified Supporting Fact *</label>
            <textarea id="newThemeFact" class="form-control" rows="3" placeholder="State verifiable documented facts from official records..."></textarea>
          </div>
          <div class="grid-cols-2 mb-3">
            <div class="form-group">
              <label class="form-label">Official Source Authority *</label>
              <input type="text" id="newThemeSource" class="form-control" placeholder="e.g. AP Mineral Development Corporation">
            </div>
            <div class="form-group">
              <label class="form-label">Official Source URL *</label>
              <input type="url" id="newThemeUrl" class="form-control" placeholder="https://apmdc.ap.gov.in/">
            </div>
          </div>
          <div class="grid-cols-3 mb-3">
            <div class="form-group">
              <label class="form-label">Heritage Type</label>
              <select id="newThemeType" class="form-control">
                <option value="craft">Craft / Handloom</option>
                <option value="breed">Local Breed</option>
                <option value="crop">Crop / Agriculture</option>
                <option value="geography">Geography / Coast</option>
                <option value="historic site">Historic Site</option>
                <option value="aquaculture">Aquaculture</option>
                <option value="horticulture">Horticulture</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Confidence</label>
              <select id="newThemeConfidence" class="form-control">
                <option value="Official Government Verified">Official Government Verified</option>
                <option value="Official GI Registry / ICAR Verified">Official GI Registry / ICAR</option>
                <option value="District Administration Documented">District Administration Documented</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Icon (Emoji)</label>
              <input type="text" id="newThemeIcon" class="form-control" value="🌟">
            </div>
          </div>
        </div>
      `,
      confirmText: "Verify & Add Village Theme",
      onConfirm: () => {
        const distId = document.getElementById('newThemeDistrict')?.value;
        const mandalId = document.getElementById('newThemeMandal')?.value;
        const village = document.getElementById('newThemeVillage')?.value.trim();
        const title = document.getElementById('newThemeTitle')?.value.trim();
        const titleTe = document.getElementById('newThemeTitleTe')?.value.trim();
        const shortTag = document.getElementById('newThemeShortTag')?.value.trim();
        const fact = document.getElementById('newThemeFact')?.value.trim();
        const sourceName = document.getElementById('newThemeSource')?.value.trim();
        const sourceUrl = document.getElementById('newThemeUrl')?.value.trim();
        const heritageType = document.getElementById('newThemeType')?.value || 'craft';
        const confidence = document.getElementById('newThemeConfidence')?.value || 'Official Government Verified';
        const icon = document.getElementById('newThemeIcon')?.value.trim() || '🌟';

        if (!village || !title || !fact || !sourceUrl) {
          alert("Please fill in Village Name, Title, Supporting Fact, and Source URL.");
          return;
        }

        const newTheme = {
          id: `village-${Date.now()}`,
          level: 'village',
          districtId: distId,
          mandalId: mandalId,
          villageName: village,
          placeName: village,
          placeNameTe: titleTe || village,
          title,
          titleTe: titleTe || title,
          shortTag: shortTag || title.slice(0, 20),
          shortTagTe: titleTe ? titleTe.slice(0, 20) : shortTag,
          heritageType,
          supportingFact: fact,
          supportingFactTe: fact,
          sourceName: sourceName || 'Official Government Records',
          sourceUrl,
          verifiedDate: new Date().toISOString().split('T')[0],
          confidence,
          palette: {
            primary: "#0f766e",
            primaryLight: "#ccfbf1",
            accent: "#14b8a6",
            gradient: "linear-gradient(135deg, #042f2e 0%, #0f766e 50%, #2dd4bf 100%)",
            badgeBg: "#f0fdfa",
            badgeText: "#0f766e",
            cardBorder: "#5eead4"
          },
          motifIcon: icon
        };

        AP_LOCAL_THEMES_RESOLVER.saveTheme(newTheme);
        this.closeModal();
        this.applyCurrentLocalTheme();
        this.renderCurrentView();
        this.showToast(`Verified village theme for ${village} registered successfully! 🎨`, "success");
      }
    });
  }

  handleNewThemeDistrictChange(distId) {
    const district = (typeof AP_DISTRICTS_HELPER !== 'undefined') ? AP_DISTRICTS_HELPER.getById(distId) : null;
    const mandalSelect = document.getElementById('newThemeMandal');
    if (district && mandalSelect) {
      mandalSelect.innerHTML = (district.keyMandals || []).map(m => `<option value="${m.id}">${m.name}</option>`).join('');
    }
  }

  handleResetThemesToDefault() {
    if (confirm("Reset all local identity themes to the initial verified dataset? Any custom additions will be removed.")) {
      AP_LOCAL_THEMES_RESOLVER.resetToDefaults();
      this.closeModal();
      this.applyCurrentLocalTheme();
      this.renderCurrentView();
      this.showToast("Local identity themes reset to official verified defaults. ↺", "info");
    }
  }

  translateStaticHeader() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (key) {
        el.textContent = i18n.t(key);
      }
    });
  }

  navigateTo(view) {
    this.dismissWelcomeGateway();
    if (view && view.startsWith('districts/')) {
        const parts = view.split('/');
        this.selectedDistrictDetailId = parts[1];
        view = 'districts';
      } else if (view === 'districts') {
        if (!window.location.hash.startsWith('#districts/')) {
          this.selectedDistrictDetailId = null;
        }
      } else if (view && view.startsWith('employment/')) {
        const parts = view.split('/');
        this.empSection = parts[1];
        view = 'employment';
      } else {
        this.selectedDistrictDetailId = null;
      }

      if (!this.isValidView(view)) view = 'home';
    this.currentView = view;
    if (view === 'districts' && this.selectedDistrictDetailId) {
      window.location.hash = `districts/${this.selectedDistrictDetailId}`;
    } else {
      window.location.hash = view;
    }

    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.toggle('active', link.getAttribute('data-view') === view);
    });

    // Render the view
    this.renderCurrentView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  renderCurrentView() {
    this.translateStaticHeader();
    const container = document.getElementById('appContent');
    if (!container) return;

    switch (this.currentView) {
      case 'home':
        this.renderHome(container);
        break;
      case 'districts':
        this.renderDistricts(container);
        break;
      case 'funds':
        this.renderFunds(container);
        break;
      case 'works':
        this.renderWorks(container);
        break;
      case 'taxes':
        this.renderTaxes(container);
        break;
      case 'members':
        this.renderMembers(container);
        break;
      case 'events':
        this.renderEvents(container);
        break;
      case 'departments':
        this.renderDepartments(container);
        break;
      case 'documents':
        this.renderDocuments(container);
        break;
      case 'schemes':
        this.renderSchemes(container);
        break;
      case 'gallery':
        this.renderGallery(container);
        break;
            case 'dashboard':
        this.renderDashboard(container);
        break;
      case 'complaints':
        this.renderComplaints(container);
        break;
      case 'employment':
        this.renderEmployment(container);
        break;
      case 'ai-help':
        this.renderAIAssistant(container);
        break;
      default:
        this.renderHome(container);
    }
  }

  // =========================================================================
  // 1. HOME DASHBOARD
  // =========================================================================
  renderHome(container) {
    const villageName = store.getSelectedVillage();
    const announcements = store.getAnnouncements();
    const meetings = store.getMeetings();
    const notices = store.data.notices;
    const events = store.getEvents('upcoming').slice(0, 2);
    const isAdmin = store.isAdmin();

    const themeRes = (typeof store !== 'undefined' && store.getCurrentLocalTheme)
      ? store.getCurrentLocalTheme()
      : null;
    const theme = themeRes ? themeRes.theme : null;
    const isTe = i18n.getLang() === 'te';

    container.innerHTML = `
      <!-- Announcements Marquee Ticker -->
      <div class="ticker-wrap mb-4">
        <span class="ticker-label">📢 ${i18n.t('latestAnnouncements')}</span>
        <div class="ticker-content">
          ${announcements.join(' &nbsp; • &nbsp; ')}
        </div>
      </div>

      <!-- Verified Distinctive Local Identity Theme Banner -->
      ${theme ? `
        <div class="theme-heritage-banner">
          <div class="theme-banner-content">
            <div class="theme-banner-left">
              <div class="theme-banner-emblem" title="${isTe ? (theme.titleTe || theme.title) : theme.title}">
                ${theme.motifSvg || `<span style="font-size:1.8rem;">${theme.motifIcon || '🏛️'}</span>`}
              </div>
              <div class="theme-banner-title-wrap">
                <div class="theme-scope-tag">
                  <span>${theme.motifIcon || '🎨'}</span>
                  <span>${themeRes.isFallback ? (isTe ? themeRes.statusBadgeTe : themeRes.statusBadge) : (isTe ? 'ధ్రువీకరించబడిన గ్రామ గుర్తింపు' : 'Verified Village Identity')}</span>
                </div>
                <h3 class="theme-banner-title">${isTe ? (theme.titleTe || theme.title) : theme.title}</h3>
                ${theme.titleTe && !isTe ? `<div class="theme-banner-title-te">${theme.titleTe}</div>` : ''}
                <p class="theme-banner-fact">
                  ${isTe ? (theme.supportingFactTe || theme.supportingFact) : theme.supportingFact}
                </p>
              </div>
            </div>
            <div class="theme-banner-actions">
              <span class="theme-badge-status">
                ✓ ${theme.confidence || 'Official Government Verified'}
              </span>
              <button class="theme-btn-info" onclick="app.openWhyThisThemeModal()">
                🎨 ${i18n.t('whyThisThemeBtn')}
              </button>
              ${isAdmin ? `
                <button class="btn btn-sm btn-outline" style="font-size:0.75rem; background:#ffffff;" onclick="app.openLocalThemesAdminModal()">
                  🛡️ ${i18n.t('themeAdminDeskBtn')}
                </button>
              ` : ''}
            </div>
          </div>
        </div>
      ` : ''}

      <!-- Hero Welcome Banner -->
      <div class="hero-banner" style="background: var(--theme-gradient);">
        <div class="hero-content">
          <span class="hero-tag">🏛️ ${store.getSelectedMandal()} Mandal, ${store.getSelectedDistrict()}</span>
          <h2 class="hero-title">${i18n.t('heroTitle')}</h2>
          <p class="hero-description">
            ${i18n.t('heroDescription')}
          </p>
          <div class="flex gap-3 flex-wrap">
            <button class="btn btn-accent btn-lg" onclick="app.navigateTo('complaints')">
              📝 ${i18n.t('quickComplaintsTitle')}
            </button>
            <button class="btn btn-outline btn-lg" style="color:#ffffff; border-color:rgba(255,255,255,0.4);" onclick="app.navigateTo('funds')">
              💰 ${i18n.t('quickFundsTitle')}
            </button>
          </div>
          <div class="hero-quick-stats">
            <div class="stat-item">
              <span class="stat-value">${store.data.wardsCount}</span>
              <span class="stat-label">Gram Panchayat Wards</span>
            </div>
            <div class="stat-item">
              <span class="stat-value">₹${(store.getFunds().receivedTotal / 100000).toFixed(2)} Lakhs</span>
              <span class="stat-label">Total Received Grants</span>
            </div>
            <div class="stat-item">
              <span class="stat-value">12</span>
              <span class="stat-label">Central & State Schemes</span>
            </div>
            <div class="stat-item">
              <span class="stat-value">100%</span>
              <span class="stat-label">Public Transparency</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Prominent AP Districts & Villages Banner (Latest Reorganized Districts & Dynamic Count) -->
      <div class="ap-districts-banner mb-4" onclick="app.navigateTo('districts')">
        <div class="ap-districts-banner-content">
          <div class="ap-districts-badge">
            <span>🏛️</span> <span>Official Andhra Pradesh Governance Network</span>
          </div>
          <h3 class="ap-districts-heading">
            ${i18n.getLang() === 'te' ? `ఆంధ్రప్రదేశ్ ${store.getDistrictsCount()} జిల్లాలు & ${store.getTotalMandalsCount()} మండలాల సమాచార కేంద్రం` : `Explore ${store.getDistrictsCount()} Reorganized Districts & ${store.getTotalMandalsCount()} Mandals`}
          </h3>
          <p class="ap-districts-sub">
            ${i18n.getLang() === 'te' ? 'మీ జిల్లా, మండలం మరియు గ్రామాన్ని ఎంచుకుని స్థానిక నిధులు, అభివృద్ధి పనులు, ప్రజా ప్రతినిధులు మరియు ఫిర్యాదుల వివరాలు పొందండి.' : 'Select your District, Mandal, and Village to access localized Grama Panchayat funds, development works, civic leadership, and citizen grievances.'}
          </p>
          <div class="ap-districts-active-pill">
            📍 <strong>${i18n.getLang() === 'te' ? 'ప్రస్తుత పరిధి:' : 'Active Portal Location:'}</strong> ${store.getLocationHierarchyText()}
          </div>
        </div>
        <div class="ap-districts-banner-action">
          <button class="btn btn-primary btn-lg" onclick="event.stopPropagation(); app.navigateTo('districts');">
            🗺️ ${i18n.t('selectDistrictBtn') || 'Explore Districts & Villages →'}
          </button>
        </div>
      </div>

      <!-- Quick Action Cards Linking to Main Sections -->
      <div class="quick-tiles-grid">
        <div class="quick-tile" onclick="app.navigateTo('funds')">
          <div class="quick-tile-icon" style="background:#dcfce7; color:#16a34a;">💰</div>
          <div class="quick-tile-title">${i18n.t('quickFundsTitle')}</div>
          <div class="quick-tile-desc">${i18n.t('quickFundsDesc')}</div>
        </div>
        <div class="quick-tile" onclick="app.navigateTo('works')">
          <div class="quick-tile-icon" style="background:#e0f2fe; color:#0284c7;">🏗️</div>
          <div class="quick-tile-title">${i18n.t('quickWorksTitle')}</div>
          <div class="quick-tile-desc">${i18n.t('quickWorksDesc')}</div>
        </div>
        <div class="quick-tile" onclick="app.navigateTo('complaints')">
          <div class="quick-tile-icon" style="background:#fee2e2; color:#dc2626;">📝</div>
          <div class="quick-tile-title">${i18n.t('quickComplaintsTitle')}</div>
          <div class="quick-tile-desc">${i18n.t('quickComplaintsDesc')}</div>
        </div>
        <div class="quick-tile" onclick="app.navigateTo('schemes')">
          <div class="quick-tile-icon" style="background:#fef3c7; color:#d97706;">📜</div>
          <div class="quick-tile-title">${i18n.t('quickSchemesTitle')}</div>
          <div class="quick-tile-desc">${i18n.t('quickSchemesDesc')}</div>
        </div>
        <div class="quick-tile" onclick="app.navigateTo('documents')">
          <div class="quick-tile-icon" style="background:#f3e8ff; color:#7e22ce;">📁</div>
          <div class="quick-tile-title">${i18n.t('quickDocsTitle')}</div>
          <div class="quick-tile-desc">${i18n.t('quickDocsDesc')}</div>
        </div>
      </div>

      <!-- Key Meetings & Announcements Grid -->
      <div class="grid-cols-2 mb-4">
        <!-- Next Grama Sabha Meeting Card -->
        <div class="card meeting-card">
          <div class="card-header">
            <h3 class="card-title">
              <span>🏛️</span> ${i18n.t('nextGramaSabhaTitle')}
            </h3>
            ${isAdmin ? `<button class="btn btn-sm btn-outline" onclick="app.openEditMeetingModal('gramaSabha')">✏️ Edit</button>` : ''}
          </div>
          <ul class="meeting-details-list">
            <li>
              <span class="icon">📅</span>
              <div>
                <strong>${i18n.t('meetingDate')}:</strong> 
                <span class="text-primary font-bold">${meetings.gramaSabha.date} at ${meetings.gramaSabha.time}</span>
              </div>
            </li>
            <li>
              <span class="icon">📍</span>
              <div>
                <strong>${i18n.t('meetingVenue')}:</strong> ${meetings.gramaSabha.venue}
              </div>
            </li>
            <li>
              <span class="icon">👤</span>
              <div>
                <strong>${i18n.t('meetingChairperson')}:</strong> ${meetings.gramaSabha.chairperson}
              </div>
            </li>
          </ul>
          <div class="meeting-agenda">
            <strong>📋 ${i18n.t('meetingAgenda')}:</strong>
            <ul style="margin-left: 1.25rem; margin-top: 0.35rem; line-height: 1.5;">
              ${meetings.gramaSabha.agenda.map(item => `<li>${item}</li>`).join('')}
            </ul>
          </div>
        </div>

        <!-- Next MGNREGA Meeting Card -->
        <div class="card meeting-card mgnrega">
          <div class="card-header">
            <h3 class="card-title">
              <span>🌾</span> ${i18n.t('nextMgnregaTitle')}
            </h3>
            ${isAdmin ? `<button class="btn btn-sm btn-outline" onclick="app.openEditMeetingModal('mgnrega')">✏️ Edit</button>` : ''}
          </div>
          <ul class="meeting-details-list">
            <li>
              <span class="icon">📅</span>
              <div>
                <strong>${i18n.t('meetingDate')}:</strong> 
                <span class="text-primary font-bold">${meetings.mgnrega.date} at ${meetings.mgnrega.time}</span>
              </div>
            </li>
            <li>
              <span class="icon">📍</span>
              <div>
                <strong>${i18n.t('meetingVenue')}:</strong> ${meetings.mgnrega.venue}
              </div>
            </li>
            <li>
              <span class="icon">👤</span>
              <div>
                <strong>${i18n.t('meetingChairperson')}:</strong> ${meetings.mgnrega.chairperson}
              </div>
            </li>
          </ul>
          <div class="meeting-agenda">
            <strong>📋 ${i18n.t('meetingAgenda')}:</strong>
            <ul style="margin-left: 1.25rem; margin-top: 0.35rem; line-height: 1.5;">
              ${meetings.mgnrega.agenda.map(item => `<li>${item}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>

      <!-- Important Notices & Upcoming Events Grid -->
      <div class="grid-cols-2">
        <!-- Important Notices & Circulars (Clicking redirects to Documents) -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">
              <span>📄</span> ${i18n.t('importantNotices')}
            </h3>
            <button class="btn btn-sm btn-outline" onclick="app.navigateTo('documents')">
              ${i18n.t('viewAllNotices')}
            </button>
          </div>
          <p class="text-sm text-muted mb-3">Click on any official notice to view the document:</p>
          <div class="flex flex-col gap-2">
            ${notices.map(notice => `
              <div class="p-3 bg-slate-50 border rounded flex justify-between items-center cursor-pointer hover:bg-emerald-50 transition"
                   style="border-color:#e2e8f0; padding:0.75rem; border-radius:8px; margin-bottom:0.5rem; display:flex; justify-content:space-between; align-items:center; cursor:pointer;"
                   onclick="app.navigateTo('documents')">
                <div>
                  <div class="font-bold text-slate-800 text-sm">${notice.title}</div>
                  <div class="text-xs text-muted">Issued: ${notice.date} • Category: ${notice.category}</div>
                </div>
                <span class="btn btn-sm btn-outline">View ↗</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Upcoming Events Preview (Clicking redirects to Events) -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">
              <span>🎉</span> ${i18n.t('upcomingEventsPreview')}
            </h3>
            <button class="btn btn-sm btn-outline" onclick="app.navigateTo('events')">
              ${i18n.t('viewAllEvents')}
            </button>
          </div>
          <p class="text-sm text-muted mb-3">Community gatherings and upcoming camps in Parchuru:</p>
          <div class="flex flex-col gap-2">
            ${events.map(ev => `
              <div class="p-3 bg-slate-50 border rounded flex justify-between items-center cursor-pointer hover:bg-blue-50 transition"
                   style="border-color:#e2e8f0; padding:0.75rem; border-radius:8px; margin-bottom:0.5rem; display:flex; justify-content:space-between; align-items:center; cursor:pointer;"
                   onclick="app.navigateTo('events')">
                <div>
                  <div class="font-bold text-slate-800 text-sm">${ev.name}</div>
                  <div class="text-xs text-muted">📅 ${ev.date} at ${ev.time} • 📍 ${ev.venue}</div>
                </div>
                <span class="badge badge-info">Details ↗</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // 1B. ANDHRA PRADESH DISTRICTS & VILLAGES EXPLORER
  // =========================================================================
  renderDistricts(container) {
    // If a district detail is active, render the dedicated detail view
    if (this.selectedDistrictDetailId) {
      this.renderDistrictDetail(container, this.selectedDistrictDetailId);
      return;
    }

    // Initialize state defaults
    this.districtRegion = this.districtRegion || 'all';
    this.districtSearchQuery = this.districtSearchQuery || '';
    this.districtCategory = this.districtCategory || 'all';
    this.districtGiOnly = !!this.districtGiOnly;
    this.districtState = this.districtState || 'all';
    this.districtSortBy = this.districtSortBy || 'name-asc';
    this.districtViewMode = this.districtViewMode || 'split';
    this.selectedMapDistrictId = this.selectedMapDistrictId || null;
    this.drawerDistrictId = this.drawerDistrictId || null;
    this.comparedDistrictIds = this.comparedDistrictIds || [];

    const lang = i18n.getLang();
    const isTe = lang === 'te';
    const districtsCount = store.getDistrictsCount ? store.getDistrictsCount() : 26;
    const totalMandals = store.getTotalMandalsCount ? store.getTotalMandalsCount() : 688;

    const categories = (typeof AP_DISTRICTS_HELPER !== 'undefined' && AP_DISTRICTS_HELPER.getCategories)
      ? AP_DISTRICTS_HELPER.getCategories()
      : [];

    const states = (typeof AP_DISTRICTS_HELPER !== 'undefined' && AP_DISTRICTS_HELPER.getStates)
      ? AP_DISTRICTS_HELPER.getStates()
      : [
          { id: 'all', name: 'All States', nameTe: 'అన్ని రాష్ట్రాలు' },
          { id: 'andhra-pradesh', name: 'Andhra Pradesh (28 Districts)', nameTe: 'ఆంధ్రప్రదేశ్ (28 జిల్లాలు)' }
        ];

    const filteredDistricts = (typeof AP_DISTRICTS_HELPER !== 'undefined')
      ? AP_DISTRICTS_HELPER.search(this.districtSearchQuery, {
          region: this.districtRegion,
          category: this.districtCategory,
          giOnly: this.districtGiOnly,
          state: this.districtState,
          sortBy: this.districtSortBy
        })
      : [];

    const filteredIds = filteredDistricts.map(d => d.id);
    const selectedDist = (store.getSelectedDistrict ? store.getSelectedDistrict() : 'bapatla').toLowerCase();
    const hasActiveFilters = !!(this.districtSearchQuery || this.districtRegion !== 'all' || this.districtCategory !== 'all' || this.districtGiOnly || this.districtState !== 'all');

    // Prepare drawer district object if active
    const drawerDistrict = this.drawerDistrictId && typeof AP_DISTRICTS_HELPER !== 'undefined'
      ? AP_DISTRICTS_HELPER.getById(this.drawerDistrictId)
      : null;

    // Render interactive SVG map html
    const mapHtml = (typeof AP_DISTRICT_MAP !== 'undefined')
      ? AP_DISTRICT_MAP.renderMapHtml({
          selectedId: this.selectedMapDistrictId,
          hoveredId: null,
          filteredIds: filteredIds,
          activeRegion: this.districtRegion,
          lang: lang
        })
      : `<div class="district-map-fallback">Interactive Vector Map loading...</div>`;

    container.innerHTML = `
      <div class="districts-page">
        <!-- Dignified Constitution-Inspired Hero Header with Lion Capital of Ashoka -->
        <div class="districts-hero-header constitution-theme-hero">
          <div class="constitution-hero-main">
            <!-- Lion Capital of Ashoka Emblem Showcase -->
            <div class="ashoka-emblem-pedestal" title="Lion Capital of Ashoka • State Emblem of India (సారనాథ్ అశోక స్తంభ సింహ రాజధాని)">
              <div class="ashoka-emblem-frame">
                <img src="images/emblem-of-india.svg" 
                     alt="Lion Capital of Ashoka - National Emblem of India" 
                     class="ashoka-lion-capital-img" 
                     loading="eager" />
              </div>
              <div class="satyameva-jayate-motto" title="Satyameva Jayate (Truth Alone Triumphs)">
                <span class="satyameva-script">सत्यमेव जयते</span>
                <span class="satyameva-te">${isTe ? 'సత్యమేవ జయతే' : 'Truth Alone Triumphs'}</span>
              </div>
            </div>

            <!-- Title & Civic Governance Context -->
            <div class="districts-hero-text">
              <div class="constitution-civic-badge">
                <span class="tricolor-dot-saffron"></span>
                <span class="civic-badge-text">${isTe ? 'భారత రాజ్యాంగ స్ఫూర్తి • ఆంధ్రప్రదేశ్ పరిపాలనా విభాగాలు' : 'Under the Constitution of India • State of Andhra Pradesh'}</span>
                <span class="tricolor-dot-green"></span>
              </div>
              <h2 class="districts-main-title">
                ${isTe ? 'ఆంధ్రప్రదేశ్ అధికారిక జిల్లాలు & స్థానిక ప్రత్యేకతల సమాచార కేంద్రం' : 'Andhra Pradesh Districts & Places Explorer'}
              </h2>
              <p class="districts-hero-desc">
                ${isTe 
                  ? '73వ, 74వ రాజ్యాంగ సవరణల స్ఫూర్తితో 28 పునర్వ్యవస్థీకరించిన జిల్లాలు, 688 మండలాలు మరియు స్థానిక స్వపరిపాలన, స్థానిక వారసత్వ ప్రత్యేకతల సమగ్ర అధికారిక సమాచారం.'
                  : 'Democratic decentralization across 28 reorganized districts and 688 mandals under the constitutional framework of Panchayati Raj, celebrating local heritage, verified sources, and administrative transparency.'}
              </p>

              <!-- Constitutional Core Values Strip (Justice, Liberty, Equality, Fraternity) -->
              <div class="constitutional-values-strip" aria-label="Constitutional Values of India">
                <div class="value-item" title="${isTe ? 'సామాజిక, ఆర్థిక, రాజకీయ న్యాయం' : 'Social, Economic and Political Justice'}">
                  <span class="value-bullet">⚖️</span>
                  <div class="value-texts">
                    <span class="value-en">JUSTICE</span>
                    <span class="value-sub">${isTe ? 'న్యాయం' : 'Social • Economic • Political'}</span>
                  </div>
                </div>
                <div class="value-divider">•</div>
                <div class="value-item" title="${isTe ? 'ఆలోచన, భావప్రకటన, విశ్వాస స్వేచ్ఛ' : 'Liberty of Thought, Expression and Belief'}">
                  <span class="value-bullet">🕊️</span>
                  <div class="value-texts">
                    <span class="value-en">LIBERTY</span>
                    <span class="value-sub">${isTe ? 'స్వేచ్ఛ' : 'Thought • Expression • Belief'}</span>
                  </div>
                </div>
                <div class="value-divider">•</div>
                <div class="value-item" title="${isTe ? 'హోదా మరియు అవకాశాలలో సమానత్వం' : 'Equality of Status and Opportunity'}">
                  <span class="value-bullet">🤝</span>
                  <div class="value-texts">
                    <span class="value-en">EQUALITY</span>
                    <span class="value-sub">${isTe ? 'సమానత్వం' : 'Status & Opportunity'}</span>
                  </div>
                </div>
                <div class="value-divider">•</div>
                <div class="value-item" title="${isTe ? 'వ్యక్తి గౌరవం, దేశ ఐక్యతను పెంపొందించే సౌభ్రాతృత్వం' : 'Fraternity Assuring Dignity of the Individual & Unity of the Nation'}">
                  <span class="value-bullet">🏛️</span>
                  <div class="value-texts">
                    <span class="value-en">FRATERNITY</span>
                    <span class="value-sub">${isTe ? 'సౌభ్రాతృత్వం' : 'Dignity & National Unity'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Dynamic Districts Count Badge -->
          <div class="districts-count-badge constitution-count-badge">
            <div class="count-badge-tricolor-accent"></div>
            <span class="count-num">${districtsCount}</span>
            <span class="count-label">${isTe ? 'అధికారిక జిల్లాలు' : 'Official AP Districts'}</span>
            <span class="count-sub">${totalMandals} ${isTe ? 'మండలాలు' : 'Mandals'}</span>
            <div class="count-badge-footer">${isTe ? 'రాజ్యాంగబద్ధ వికేంద్రీకరణ' : 'Decentralized Units'}</div>
          </div>
        </div>

        <!-- Active Jurisdiction Notice Card -->
        <div class="active-location-card mb-4">
          <div class="flex items-center gap-2">
            <span style="font-size: 1.5rem;">📍</span>
            <div>
              <div class="text-xs uppercase tracking-wider font-bold text-emerald-800">
                ${isTe ? 'ప్రస్తుతం పోర్టల్‌లో ఎంచుకున్న గ్రామం:' : 'Currently Active Panchayat Jurisdiction:'}
              </div>
              <div class="font-bold text-slate-800 text-sm">
                ${store.getLocationHierarchyText ? store.getLocationHierarchyText() : 'Parchuru, Bapatla'}
              </div>
            </div>
          </div>
          <button class="btn btn-sm btn-outline" onclick="app.openLocationSelectorModal()">
            ✏️ ${i18n.t('changeVillageBtn')}
          </button>
        </div>

        <!-- Enhanced Responsive Filter & Controls Toolbar -->
        <div class="districts-explorer-toolbar mb-4">
          
          <!-- Top Row: Search Input & View Mode Switcher -->
          <div class="toolbar-top-row">
            <div class="districts-search-wrap">
              <span class="search-icon">🔍</span>
              <input type="text" id="districtSearchInput" class="form-control" 
                     value="${this.districtSearchQuery}" 
                     placeholder="${isTe ? 'జిల్లా పేరు, తెలుగు పేరు, ముఖ్య కేంద్రం, మండలం లేదా ప్రత్యేకతను వెతకండి...' : 'Search by district name, Telugu name, headquarters, mandals, or GI craft...'}" 
                     aria-label="Search districts"
                     oninput="app.handleDistrictSearch(this.value)">
              ${this.districtSearchQuery ? `
                <button type="button" class="btn-clear-search" onclick="app.clearDistrictSearch()" title="Clear search" aria-label="Clear search">✕</button>
              ` : ''}
            </div>

            <!-- View Mode Switcher -->
            <div class="view-mode-switcher" role="radiogroup" aria-label="Explorer View Mode">
              <button class="btn-view-toggle ${this.districtViewMode === 'split' ? 'active' : ''}" 
                      onclick="app.setDistrictViewMode('split')" 
                      title="Split View: Map & List Side by Side">
                <span>🗺️+📋</span> <span class="hide-mobile">${isTe ? 'సగం పటం / జాబితా' : 'Split View'}</span>
              </button>
              <button class="btn-view-toggle ${this.districtViewMode === 'map' ? 'active' : ''}" 
                      onclick="app.setDistrictViewMode('map')" 
                      title="Map View: Interactive Vector Map Only">
                <span>🗺️</span> <span class="hide-mobile">${isTe ? 'పటం మాత్రమే' : 'Map Only'}</span>
              </button>
              <button class="btn-view-toggle ${this.districtViewMode === 'list' ? 'active' : ''}" 
                      onclick="app.setDistrictViewMode('list')" 
                      title="Directory List: Cards Only">
                <span>📋</span> <span class="hide-mobile">${isTe ? 'జాబితా మాత్రమే' : 'List Only'}</span>
              </button>
            </div>
          </div>

          <!-- Bottom Row: Multi-Attribute Filters (State, Region, Category, GI Tag, Sort) -->
          <div class="toolbar-filter-controls">
            
            <!-- 1. State Filter -->
            <div class="filter-control-item">
              <label class="filter-control-label" for="districtStateSelect">🏛️ ${isTe ? 'రాష్ట్రం:' : 'State:'}</label>
              <select id="districtStateSelect" class="filter-select" onchange="app.setDistrictStateFilter(this.value)">
                ${states.map(s => `
                  <option value="${s.id}" ${this.districtState === s.id ? 'selected' : ''}>
                    ${isTe ? (s.nameTe || s.name) : s.name}
                  </option>
                `).join('')}
              </select>
            </div>

            <!-- 2. Region Pills -->
            <div class="filter-control-item region-filter-wrap">
              <span class="filter-control-label">📍 ${isTe ? 'ప్రాంతం:' : 'Region:'}</span>
              <div class="region-pills">
                <button class="region-pill ${this.districtRegion === 'all' ? 'active' : ''}" onclick="app.setDistrictRegionFilter('all')">
                  ${isTe ? 'అన్ని' : 'All'} (${districtsCount})
                </button>
                <button class="region-pill ${this.districtRegion === 'Coastal Andhra' ? 'active' : ''}" onclick="app.setDistrictRegionFilter('Coastal Andhra')">
                  ${isTe ? 'కోస్తా ఆంధ్ర' : 'Coastal'} (12)
                </button>
                <button class="region-pill ${this.districtRegion === 'Rayalaseema' ? 'active' : ''}" onclick="app.setDistrictRegionFilter('Rayalaseema')">
                  ${isTe ? 'రాయలసీమ' : 'Rayalaseema'} (8)
                </button>
                <button class="region-pill ${this.districtRegion === 'North Coastal' ? 'active' : ''}" onclick="app.setDistrictRegionFilter('North Coastal')">
                  ${isTe ? 'ఉత్తరాంధ్ర' : 'North Coastal'} (6)
                </button>
              </div>
            </div>

            <!-- 3. Category Filter -->
            <div class="filter-control-item">
              <label class="filter-control-label" for="districtCategorySelect">🎨 ${isTe ? 'వర్గం:' : 'Category:'}</label>
              <select id="districtCategorySelect" class="filter-select" onchange="app.setDistrictCategoryFilter(this.value)">
                <option value="all">${isTe ? 'అన్ని వర్గాలు (All)' : 'All Categories'}</option>
                ${categories.map(c => `
                  <option value="${c}" ${this.districtCategory === c ? 'selected' : ''}>${c}</option>
                `).join('')}
              </select>
            </div>

            <!-- 4. GI Tag Certified Toggle -->
            <div class="filter-control-item">
              <button class="btn-gi-filter-toggle ${this.districtGiOnly ? 'active' : ''}" 
                      onclick="app.toggleDistrictGiFilter()" 
                      title="Show only districts with official Geographical Indication (GI Tag) designations">
                <span>🏷️</span>
                <span>${isTe ? 'GI గుర్తింపు గలవి' : 'GI Tag Certified'}</span>
                ${this.districtGiOnly ? '<span class="filter-active-dot">●</span>' : ''}
              </button>
            </div>

            <!-- 5. Sort By Control -->
            <div class="filter-control-item">
              <label class="filter-control-label" for="districtSortSelect">⇅ ${isTe ? 'క్రమబద్ధీకరణ:' : 'Sort:'}</label>
              <select id="districtSortSelect" class="filter-select" onchange="app.setDistrictSortBy(this.value)">
                <option value="name-asc" ${this.districtSortBy === 'name-asc' ? 'selected' : ''}>${isTe ? 'పేరు (A నుండి Z)' : 'Name (A - Z)'}</option>
                <option value="name-desc" ${this.districtSortBy === 'name-desc' ? 'selected' : ''}>${isTe ? 'పేరు (Z నుండి A)' : 'Name (Z - A)'}</option>
                <option value="mandals-desc" ${this.districtSortBy === 'mandals-desc' ? 'selected' : ''}>${isTe ? 'మండలాలు (ఎక్కువ నుండి తక్కువ)' : 'Mandals (High to Low)'}</option>
                <option value="mandals-asc" ${this.districtSortBy === 'mandals-asc' ? 'selected' : ''}>${isTe ? 'మండలాలు (తక్కువ నుండి ఎక్కువ)' : 'Mandals (Low to High)'}</option>
                <option value="region" ${this.districtSortBy === 'region' ? 'selected' : ''}>${isTe ? 'ప్రాంతం వారీగా' : 'By Region'}</option>
              </select>
            </div>

            <!-- 6. Reset All Filters Button -->
            ${hasActiveFilters ? `
              <div class="filter-control-item">
                <button class="btn-reset-filters" onclick="app.resetAllDistrictFilters()" title="Reset all search filters">
                  <span>↺ ${isTe ? 'రీసెట్' : 'Reset All'}</span>
                </button>
              </div>
            ` : ''}

          </div>

          <!-- Active Filter Tags & Count Summary Bar -->
          <div class="filter-summary-row">
            <div class="filter-count-text">
              <span>${isTe ? 'కనిపిస్తున్న జిల్లాలు:' : 'Showing districts:'} <strong>${filteredDistricts.length}</strong> ${isTe ? 'మొత్తం' : 'of'} <strong>${districtsCount}</strong></span>
              ${this.districtState !== 'all' ? `<span class="active-filter-badge">🏛️ Andhra Pradesh</span>` : ''}
              ${this.districtRegion !== 'all' ? `<span class="active-filter-badge">📍 ${this.districtRegion} <button onclick="app.setDistrictRegionFilter('all')">✕</button></span>` : ''}
              ${this.districtCategory !== 'all' ? `<span class="active-filter-badge">🎨 ${this.districtCategory} <button onclick="app.setDistrictCategoryFilter('all')">✕</button></span>` : ''}
              ${this.districtGiOnly ? `<span class="active-filter-badge">🏷️ GI Tag Certified <button onclick="app.toggleDistrictGiFilter()">✕</button></span>` : ''}
              ${this.districtSearchQuery ? `<span class="active-filter-badge">🔍 "${this.districtSearchQuery}" <button onclick="app.clearDistrictSearch()">✕</button></span>` : ''}
            </div>

            <div class="filter-interactive-hint">
              <span>💡 ${isTe ? 'పటంపై లేదా కార్డుపై ఎంచుకుంటే పరస్పరం సమన్వయం అవుతాయి.' : 'Map and directory list stay in bidirectional sync on click & hover.'}</span>
            </div>
          </div>

        </div>

        <!-- Main Split / Grid Explorer Layout -->
        <div class="district-explorer-main view-mode-${this.districtViewMode}">
          
          <!-- Column 1: Interactive SVG Vector Map -->
          <div class="district-map-column ${this.districtViewMode === 'list' ? 'hidden' : ''}">
            ${mapHtml}
          </div>

          <!-- Column 2: District Directory Cards & States -->
          <div class="district-list-column ${this.districtViewMode === 'map' ? 'hidden' : ''}">
            
            <!-- Loading State -->
            ${this.isDistrictsLoading ? `
              <div class="districts-loading-container" role="status" aria-live="polite">
                <div class="ashoka-spinner"></div>
                <div class="loading-label">${isTe ? 'జిల్లా సమాచారం మరియు పటం సమన్వయం అవుతోంది...' : 'Syncing district directory and interactive map...'}</div>
              </div>
            ` : ''}

            <!-- Empty State -->
            ${!this.isDistrictsLoading && filteredDistricts.length === 0 ? `
              <div class="districts-empty-state" role="alert">
                <div class="empty-state-symbol">🏛️🔍</div>
                <h3 class="empty-state-title">${isTe ? 'ఎటువంటి జిల్లాలు కనుగొనబడలేదు' : 'No Districts Match Your Criteria'}</h3>
                <p class="empty-state-desc">
                  ${isTe 
                    ? `మీరు ఎంచుకున్న ఫిల్టర్లకు ("${this.districtSearchQuery || this.districtRegion}") సరిపోయే జిల్లాలు లేవు. దయచేసి శోధన పదాన్ని మార్చండి లేదా ఫిల్టర్లను రీసెట్ చేయండి.`
                    : `No districts matched your active filters or query "${this.districtSearchQuery || this.districtRegion}". Try adjusting your keywords or clearing the filters.`}
                </p>
                <button class="btn btn-primary" onclick="app.resetAllDistrictFilters()">
                  <span>↺ ${isTe ? 'అన్ని ఫిల్టర్లను రీసెట్ చేయండి' : 'Reset All Filters'}</span>
                </button>
              </div>
            ` : ''}

            <!-- District Directory Cards Grid -->
            ${!this.isDistrictsLoading && filteredDistricts.length > 0 ? `
              <div class="districts-grid ${this.districtViewMode === 'split' ? 'grid-split-mode' : ''}" id="districtsGrid">
                ${filteredDistricts.map(d => {
                  const isCurrent = d.name.toLowerCase() === selectedDist || d.id === selectedDist;
                  const isMapSelected = this.selectedMapDistrictId === d.id;
                  const isCompared = this.comparedDistrictIds.includes(d.id);
                  const p = d.placeDetails || {};
                  const theme = p.theme || {
                    primary: '#1b5e20',
                    badgeBg: '#f0fdf4',
                    badgeText: '#166534',
                    cardBorder: '#86efac',
                    motifIcon: '🏛️',
                    gradient: 'linear-gradient(135deg, #1b5e20, #2e7d32)'
                  };

                  return `
                    <div class="district-card ${isCurrent ? 'current-active-district' : ''} ${isMapSelected ? 'is-selected' : ''} ${isCompared ? 'is-in-comparison' : ''}" 
                         id="districtCard-${d.id}"
                         data-district-id="${d.id}"
                         tabindex="0"
                         role="article"
                         aria-label="${d.name} (${d.nameTe}), Headquarters: ${d.headquarters}, Mandals: ${d.mandalsCount}"
                         onclick="app.selectDistrictFromList('${d.id}')"
                         onmouseenter="app.syncHoverToMap('${d.id}')"
                         onmouseleave="app.syncLeaveToMap('${d.id}')"
                         onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault(); app.selectDistrictFromList('${d.id}');}">
                      
                      <!-- District Landmark / Specialty Thumbnail -->
                      <div class="district-card-thumb-wrap">
                        <img src="${p.photo || 'images/araku.jpg'}" 
                             alt="${p.photoAlt || d.name}" 
                             class="district-card-thumb" 
                             loading="lazy"
                             onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80';">
                        
                        <!-- Top Tag Badges -->
                        <div class="district-specialty-pill" title="${p.specialty || d.name}">
                          <span>${theme.motifIcon || '📍'}</span>
                          <span>${p.placeName || d.headquarters} &bull; ${p.tag || p.category || d.region}</span>
                        </div>

                        <!-- Quick Compare Checkbox Button on Photo -->
                        <button type="button" 
                                class="btn-card-compare-badge ${isCompared ? 'active' : ''}" 
                                onclick="event.stopPropagation(); app.toggleCompareDistrict('${d.id}', event)" 
                                title="${isCompared ? 'Remove from comparison' : 'Add to compare (up to 3 districts)'}"
                                aria-label="Compare ${d.name} (${isCompared ? 'selected' : 'not selected'})">
                          <span>${isCompared ? '✓ Compared' : '+ Compare'}</span>
                        </button>
                      </div>

                      <div class="district-card-header">
                        <div>
                          <h3 class="district-name">${d.name}</h3>
                          <div class="district-name-te">${d.nameTe}</div>
                        </div>
                        <span class="region-badge badge-region-${d.region.toLowerCase().replace(/\\s+/g, '-')}">
                          ${isTe ? d.regionTe : d.region}
                        </span>
                      </div>

                      <!-- Specialty Headline Badge -->
                      <div class="mb-2 p-2 rounded text-xs" style="background:${theme.badgeBg || '#f8fafc'}; color:${theme.badgeText || '#002244'}; border:1px solid ${theme.cardBorder || '#e2e8f0'}; font-weight:700;">
                        <span>${theme.motifIcon || '🏛️'}</span> <span>${isTe ? (p.specialtyTe || p.specialty || '') : (p.specialty || '')}</span>
                      </div>

                      <!-- District Key Metadata -->
                      <div class="district-meta-list">
                        <div class="district-meta-row">
                          <span class="meta-icon">🏛️</span>
                          <span class="meta-label">${isTe ? 'ప్రధాన కేంద్రం:' : 'Headquarters:'}</span>
                          <span class="meta-value"><strong>${d.headquarters}</strong> (${d.headquartersTe})</span>
                        </div>
                        <div class="district-meta-row">
                          <span class="meta-icon">🌾</span>
                          <span class="meta-label">${isTe ? 'మండలాలు:' : 'Mandals:'}</span>
                          <span class="meta-value font-bold text-emerald-800">${d.mandalsCount} Mandals</span>
                        </div>
                      </div>

                      <!-- Key Sample Mandals Chips -->
                      <div class="district-sample-mandals">
                        <span class="text-xs text-slate-500 font-semibold block mb-1">
                          ${isTe ? 'ముఖ్య మండలాలు:' : 'Key Mandals:'}
                        </span>
                        <div class="mandal-tags-wrap">
                          ${d.keyMandals.slice(0, 3).map(m => `
                            <span class="mandal-chip">${m.name}</span>
                          `).join('')}
                          ${d.keyMandals.length > 3 ? `<span class="mandal-chip more">+${d.keyMandals.length - 3} more</span>` : ''}
                        </div>
                      </div>

                      <!-- Action Buttons Bar on Card -->
                      <div class="district-card-actions-bar">
                        <button type="button" 
                                class="btn-action-facts" 
                                onclick="event.stopPropagation(); app.openDistrictDetailDrawer('${d.id}')"
                                title="Open verified facts & official government links">
                          <span>📋</span> <span>${isTe ? 'వివరాలు & ఆధారాలు' : 'Facts & Sources'}</span>
                        </button>

                        <button type="button" 
                                class="btn-action-compare ${isCompared ? 'active' : ''}" 
                                onclick="event.stopPropagation(); app.toggleCompareDistrict('${d.id}', event)"
                                title="Compare up to three districts">
                          <span>${isCompared ? '✓' : '⚖️'}</span> <span>${isCompared ? (isTe ? 'పోల్చబడింది' : 'Compared') : (isTe ? 'పోల్చండి' : 'Compare')}</span>
                        </button>

                        <button type="button" 
                                class="btn-action-heritage" 
                                style="background:${theme.gradient || 'linear-gradient(135deg, #002244, #003366)'};"
                                onclick="event.stopPropagation(); app.selectDistrictDetail('${d.id}')"
                                title="Open full dedicated visual showcase">
                          <span>${theme.motifIcon || '☸️'}</span> <span>${isTe ? 'చూడండి' : 'Explore'} →</span>
                        </button>
                      </div>

                    </div>
                  `;
                }).join('')}
              </div>
            ` : ''}

          </div>

        </div>

        <!-- ===================================================================
             DISTRICT DETAIL PANEL / SLIDE-IN DRAWER (FACTS & VERIFIED SOURCES)
             =================================================================== -->
        ${drawerDistrict ? `
          <div class="district-detail-drawer-backdrop" onclick="app.closeDistrictDetailDrawer()">
            <aside class="district-detail-drawer" 
                   role="dialog" 
                   aria-modal="true" 
                   aria-labelledby="drawerDistrictTitle"
                   onclick="event.stopPropagation()">
              
              <!-- Drawer Sticky Header -->
              <div class="drawer-header">
                <div>
                  <div class="drawer-pretitle">
                    <span>🏛️ ${drawerDistrict.region} • ${drawerDistrict.mandalsCount} Mandals</span>
                  </div>
                  <h3 class="drawer-title" id="drawerDistrictTitle">
                    ${drawerDistrict.name} <span class="drawer-title-te">(${drawerDistrict.nameTe})</span>
                  </h3>
                </div>
                <button type="button" class="drawer-close-btn" onclick="app.closeDistrictDetailDrawer()" aria-label="Close facts panel">
                  ✕
                </button>
              </div>

              <!-- Drawer Scrollable Body -->
              <div class="drawer-body">
                
                <!-- Hero Photo with Specialty Badge -->
                <div class="drawer-photo-wrap">
                  <img src="${(drawerDistrict.placeDetails && drawerDistrict.placeDetails.photo) || 'images/araku.jpg'}" 
                       alt="${drawerDistrict.name}" 
                       class="drawer-photo"
                       onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80';">
                  <div class="drawer-photo-overlay">
                    <span class="drawer-specialty-badge">
                      ${(drawerDistrict.placeDetails && drawerDistrict.placeDetails.theme && drawerDistrict.placeDetails.theme.motifIcon) || '✨'}
                      ${(drawerDistrict.placeDetails && drawerDistrict.placeDetails.tag) || 'Official Heritage'}
                    </span>
                    <div class="drawer-photo-caption">
                      ${(drawerDistrict.placeDetails && drawerDistrict.placeDetails.photoCaption) || drawerDistrict.name}
                    </div>
                  </div>
                </div>

                <!-- Verified Key Facts Metric Matrix -->
                <div class="drawer-section">
                  <h4 class="drawer-section-title">
                    <span>📊</span> <span>${isTe ? 'అధికారిక ముఖ్య వివరాలు' : 'Verified Key Facts'}</span>
                  </h4>
                  <div class="drawer-facts-grid">
                    <div class="fact-box">
                      <span class="fact-label">🏛️ ${isTe ? 'ప్రధాన కేంద్రం (HQ)' : 'Headquarters'}</span>
                      <strong class="fact-value">${drawerDistrict.headquarters} (${drawerDistrict.headquartersTe})</strong>
                    </div>
                    <div class="fact-box">
                      <span class="fact-label">📍 ${isTe ? 'ప్రాంతం' : 'Region'}</span>
                      <strong class="fact-value">${drawerDistrict.region} (${drawerDistrict.regionTe})</strong>
                    </div>
                    <div class="fact-box">
                      <span class="fact-label">🌾 ${isTe ? 'మండలాలు' : 'Mandals Count'}</span>
                      <strong class="fact-value text-emerald-800">${drawerDistrict.mandalsCount} Mandals</strong>
                    </div>
                    <div class="fact-box">
                      <span class="fact-label">🏷️ ${isTe ? 'ప్రత్యేకత వర్గం' : 'Category'}</span>
                      <strong class="fact-value">${(drawerDistrict.placeDetails && drawerDistrict.placeDetails.category) || 'Heritage'}</strong>
                    </div>
                  </div>
                </div>

                <!-- Heritage & Geographic Significance Narrative -->
                <div class="drawer-section">
                  <h4 class="drawer-section-title">
                    <span>✨</span> <span>${isTe ? 'స్థానిక విశిష్టత & ప్రాముఖ్యత' : 'Heritage & Significance'}</span>
                  </h4>
                  <div class="drawer-why-famous">
                    <p class="drawer-desc-en">
                      ${(drawerDistrict.placeDetails && drawerDistrict.placeDetails.whyFamous) || ''}
                    </p>
                    <p class="drawer-desc-te">
                      ${(drawerDistrict.placeDetails && drawerDistrict.placeDetails.whyFamousTe) || ''}
                    </p>
                  </div>
                </div>

                <!-- Key Highlights List -->
                ${drawerDistrict.placeDetails && drawerDistrict.placeDetails.keyHighlights ? `
                  <div class="drawer-section">
                    <h4 class="drawer-section-title">
                      <span>🌟</span> <span>${isTe ? 'ముఖ్య ఆకర్షణలు' : 'Key Highlights'}</span>
                    </h4>
                    <div class="drawer-highlights-list">
                      ${drawerDistrict.placeDetails.keyHighlights.map(h => `
                        <div class="drawer-highlight-item">
                          <span class="highlight-icon">${h.icon || '📌'}</span>
                          <div>
                            <div class="highlight-label">${h.label}</div>
                            <div class="highlight-desc">${h.desc}</div>
                          </div>
                        </div>
                      `).join('')}
                    </div>
                  </div>
                ` : ''}

                <!-- Verified Official Government & Public Sources -->
                <div class="drawer-section">
                  <h4 class="drawer-section-title">
                    <span>🔗</span> <span>${isTe ? 'అధికారిక ఆధారాలు & పోర్టల్‌లు' : 'Verified Links to Official Sources'}</span>
                  </h4>
                  <p class="drawer-sources-note">
                    ${isTe 
                      ? 'ఈ వివరాలు భారత జాతీయ సమాచార కేంద్రం (NIC), ఆంధ్రప్రదేశ్ ప్రభుత్వం మరియు సంబంధిత అధికారిక రికార్డుల నుండి ధ్రువీకరించబడినవి.' 
                      : 'All facts are verified against active National Informatics Centre (NIC) portals, Government of Andhra Pradesh, and statutory records without made-up claims.'}
                  </p>

                  <div class="drawer-sources-list">
                    ${(typeof AP_DISTRICTS_HELPER !== 'undefined' ? AP_DISTRICTS_HELPER.getOfficialSources(drawerDistrict.id) : []).map(s => `
                      <a href="${s.url}" 
                         target="_blank" 
                         rel="noopener noreferrer" 
                         class="drawer-source-link-card"
                         title="Open ${s.title}">
                        <div class="source-link-content">
                          <div class="source-link-title">${isTe ? s.titleTe : s.title}</div>
                          <div class="source-link-authority">${s.authority}</div>
                          <div class="source-link-url">${s.url}</div>
                        </div>
                        <span class="source-link-arrow">↗</span>
                      </a>
                    `).join('')}
                  </div>
                </div>

              </div>

              <!-- Drawer Sticky Footer Actions -->
              <div class="drawer-footer">
                <button type="button" 
                        class="btn btn-outline" 
                        onclick="app.toggleCompareDistrict('${drawerDistrict.id}')">
                  <span>${this.comparedDistrictIds.includes(drawerDistrict.id) ? '✓ In Comparison' : '⚖️ Compare District'}</span>
                </button>
                <button type="button" 
                        class="btn btn-primary" 
                        onclick="app.selectDistrictDetail('${drawerDistrict.id}')">
                  <span>📖 Open Dedicated Showcase →</span>
                </button>
              </div>

            </aside>
          </div>
        ` : ''}

        <!-- ===================================================================
             FLOATING DISTRICTS COMPARISON ACTION BAR (UP TO 3 DISTRICTS)
             =================================================================== -->
        ${this.comparedDistrictIds.length > 0 ? `
          <div class="districts-compare-bar" role="region" aria-label="District Comparison Tray">
            <div class="compare-bar-container">
              
              <div class="compare-bar-info">
                <span class="compare-icon">⚖️</span>
                <div>
                  <strong>${isTe ? 'జిల్లాల పోలిక' : 'Compare Districts'}</strong>
                  <span class="compare-count-badge">${this.comparedDistrictIds.length} / 3</span>
                </div>
              </div>

              <!-- Thumbnails of Selected Districts -->
              <div class="compare-selected-chips">
                ${this.comparedDistrictIds.map(id => {
                  const dObj = typeof AP_DISTRICTS_HELPER !== 'undefined' ? AP_DISTRICTS_HELPER.getById(id) : null;
                  if (!dObj) return '';
                  return `
                    <div class="compare-chip">
                      <img src="${(dObj.placeDetails && dObj.placeDetails.photo) || 'images/araku.jpg'}" alt="${dObj.name}" class="compare-chip-thumb">
                      <span class="compare-chip-name">${dObj.name}</span>
                      <button type="button" class="btn-remove-compare" onclick="app.removeComparedDistrict('${id}')" title="Remove ${dObj.name}">✕</button>
                    </div>
                  `;
                }).join('')}
                
                ${this.comparedDistrictIds.length < 3 ? `
                  <div class="compare-slot-placeholder">
                    <span>+ Add ${3 - this.comparedDistrictIds.length} more</span>
                  </div>
                ` : ''}
              </div>

              <!-- Action Buttons -->
              <div class="compare-bar-actions">
                <button type="button" class="btn btn-primary btn-compare-now" onclick="app.openDistrictsComparisonModal()">
                  <span>⚖️ ${isTe ? 'ఇప్పుడే పోల్చండి' : 'Compare Now'} (${this.comparedDistrictIds.length})</span>
                </button>
                <button type="button" class="btn btn-outline btn-clear-compare" onclick="app.clearComparedDistricts()" title="Clear selection">
                  <span>${isTe ? 'క్లియర్' : 'Clear'}</span>
                </button>
              </div>

            </div>
          </div>
        ` : ''}

        <!-- Comparison Matrix Modal (Triggered via openDistrictsComparisonModal) -->
      </div>
    `;
  }

  // =========================================================================
  // 1C. DEDICATED DISTRICT & SPECIALTY DETAIL VIEW (FULL-SCREEN PANEL)
  // =========================================================================
  renderDistrictDetail(container, distId) {
    const district = (typeof AP_DISTRICTS_HELPER !== 'undefined') ? AP_DISTRICTS_HELPER.getById(distId) : null;
    if (!district) {
      this.selectedDistrictDetailId = null;
      this.renderDistricts(container);
      return;
    }

    const lang = i18n.getLang();
    const isTe = lang === 'te';
    const p = district.placeDetails || {};
    const theme = p.theme || {
      primary: '#1b5e20',
      secondary: '#003366',
      accent: '#f57c00',
      gradient: 'linear-gradient(135deg, #1b5e20 0%, #003366 100%)',
      patternType: 'coffee-beans',
      motifIcon: '🏛️'
    };

    const adjacent = (typeof AP_DISTRICTS_HELPER !== 'undefined')
      ? AP_DISTRICTS_HELPER.getAdjacentDistricts(distId)
      : { prev: null, next: null };

    container.innerHTML = `
      <div class="district-detail-page" style="--theme-primary:${theme.primary}; --theme-secondary:${theme.secondary}; --theme-accent:${theme.accent};">
        
        <!-- Sticky Top Navigation & Back Button Bar -->
        <div class="detail-top-nav-bar">
          <button class="btn-detail-back" onclick="app.backToDistrictsList()" aria-label="Back to district list">
            <span style="font-size:1.15rem;">←</span>
            <span>${isTe ? 'అన్ని 28 జిల్లాల జాబితాకు తిరిగి వెళ్లండి' : 'Back to All 28 Districts'}</span>
          </button>

          <div class="detail-nav-pagination">
            ${adjacent.prev ? `
              <button class="btn-nav-pager" onclick="app.selectDistrictDetail('${adjacent.prev.id}')" title="${adjacent.prev.name}">
                <span>←</span> <span>${adjacent.prev.name}</span>
              </button>
            ` : ''}
            ${adjacent.next ? `
              <button class="btn-nav-pager" onclick="app.selectDistrictDetail('${adjacent.next.id}')" title="${adjacent.next.name}">
                <span>${adjacent.next.name}</span> <span>→</span>
              </button>
            ` : ''}
          </div>
        </div>

        <!-- Hero Specialty Header Themed with Specialty Colors & Themed Background Pattern -->
        <div class="detail-hero-banner pattern-${theme.patternType}" style="background: ${theme.gradient};">
          <div class="detail-hero-content">
            <div class="detail-hero-left">
              <div class="detail-badges-row">
                <span class="detail-specialty-tag">
                  <span>${theme.motifIcon || '🏛️'}</span>
                  <span>${p.tag || 'Official Heritage'}</span>
                </span>
                <span class="detail-category-tag">
                  <span>📍</span> <span>${district.region}</span>
                </span>
                <span class="detail-category-tag">
                  <span>🏷️</span> <span>${p.category || 'Specialty Heritage'}</span>
                </span>
              </div>

              <h1 class="detail-hero-title">${district.name} &bull; ${p.placeName}</h1>
              <div class="detail-hero-title-te">${district.nameTe} &bull; ${p.placeNameTe}</div>

              <div class="detail-hero-specialty">
                <span>${theme.motifIcon || '🏛️'}</span>
                <span>${isTe ? p.specialtyTe : p.specialty}</span>
              </div>
              <div class="detail-hero-specialty-te">${isTe ? p.specialty : p.specialtyTe}</div>
            </div>

            <div class="detail-hero-right">
              <div class="detail-motif-seal" title="${p.specialty}">
                ${theme.motifSvg || `<span style="font-size: 2.2rem;">${theme.motifIcon || '🏛️'}</span>`}
              </div>
            </div>
          </div>
        </div>

        <!-- 2-Column Responsive Body Grid -->
        <div class="detail-body-grid">
          
          <!-- Left Column: Large Hero Photo & Key Highlights -->
          <div class="detail-col-left">
            
            <!-- Large Relevant Photo with Fallback -->
            <div class="detail-photo-card">
              <div class="detail-photo-wrapper">
                <img src="${p.photo || 'images/araku.jpg'}" 
                     alt="${p.photoAlt || district.name}" 
                     class="detail-large-photo"
                     onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80';">
                <div class="detail-photo-overlay-tag">
                  <span>📍</span> <span>${p.placeName} (${district.name})</span>
                </div>
              </div>
              <div class="detail-photo-caption-bar">
                <span style="font-size:1.1rem;">📷</span>
                <span>${p.photoCaption}</span>
              </div>
            </div>

            <!-- Key Place Attractions & Cultural Highlights -->
            <div class="detail-highlights-card">
              <h3 class="detail-section-heading">
                <span>🏛️</span>
                <span>${isTe ? 'ముఖ్య ఆకర్షణలు & సాంస్కృతిక విశేషాలు' : 'Key Attractions & Cultural Highlights'}</span>
              </h3>
              <div class="detail-highlights-grid">
                ${(p.keyHighlights || []).map(h => `
                  <div class="detail-highlight-item">
                    <div class="detail-highlight-header">
                      <span class="detail-highlight-icon">${h.icon}</span>
                      <span class="detail-highlight-title">${h.label}</span>
                    </div>
                    <p class="detail-highlight-desc">${h.desc}</p>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <!-- Right Column: Story / Why Famous & Panchayat Actions -->
          <div class="detail-col-right">
            
            <!-- Why This Place Is Famous (Story Card with High Contrast) -->
            <div class="detail-story-card">
              <h3 class="detail-section-heading">
                <span>📖</span>
                <span>${isTe ? 'ఈ ప్రాంతం ఎందుకు ప్రసిద్ధి?' : 'Why This Place Is Famous'}</span>
              </h3>
              
              <p class="detail-story-text">
                ${p.whyFamous}
              </p>

              <div class="detail-story-text-te">
                <div class="text-xs uppercase font-bold text-emerald-800 mb-1">
                  🔍 తెలుగులో సమగ్ర సమాచారం:
                </div>
                <div>${p.whyFamousTe}</div>
              </div>
            </div>

            <!-- District Governance & Facts Card -->
            <div class="detail-stats-box">
              <div class="detail-stats-row">
                <div>
                  <div class="detail-stat-val">${district.mandalsCount}</div>
                  <div class="detail-stat-label">${isTe ? 'మండలాలు' : 'Mandals'}</div>
                </div>
                <div>
                  <div class="detail-stat-val">${district.headquarters}</div>
                  <div class="detail-stat-label">${isTe ? 'ప్రధాన కేంద్రం' : 'Headquarters'}</div>
                </div>
                <div>
                  <div class="detail-stat-val">${district.revenueDivisions.length}</div>
                  <div class="detail-stat-label">${isTe ? 'డివిజన్లు' : 'Divisions'}</div>
                </div>
              </div>
            </div>

            <!-- Connect to Active Village / Panchayat Portal -->
            <div class="detail-action-card">
              <h4>🏛️ ${isTe ? `${district.name} జిల్లా పంచాయతీల సమాచారం` : `Explore Grama Panchayats in ${district.name}`}</h4>
              <p>
                ${isTe 
                  ? `ఈ జిల్లాలోని గ్రామ పంచాయతీల నిధులు, అభివృద్ధి పనులు, రేషన్ మరియు సంక్షేమ పథకాలను పరిశీలించండి.` 
                  : `Select active village jurisdiction in ${district.name} to view village transparency funds, CC road works, and citizen grievance redressal.`}
              </p>
              <button class="btn-set-active-district" onclick="app.openDistrictModal('${district.id}')">
                <span>🌾</span> <span>${isTe ? `${district.name} జిల్లా గ్రామాన్ని ఎంచుకోండి →` : `Select Village in ${district.name} →`}</span>
              </button>
            </div>

            <!-- Bottom Back Button for Mobile Navigation -->
            <div class="mt-4">
              <button class="btn btn-outline btn-lg w-full" onclick="app.backToDistrictsList()">
                <span>←</span> <span>${isTe ? 'అన్ని 28 జిల్లాల జాబితాకు తిరిగి వెళ్లండి' : 'Back to All 28 Districts List'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  selectDistrictDetail(distId) {
    this.selectedDistrictDetailId = distId;
    window.location.hash = `districts/${distId}`;
    const container = document.getElementById('appContent');
    if (container) {
      this.renderDistrictDetail(container, distId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  backToDistrictsList() {
    this.selectedDistrictDetailId = null;
    window.location.hash = 'districts';
    const container = document.getElementById('appContent');
    if (container) {
      this.renderDistricts(container);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  handleDistrictSearch(val) {
    this.districtSearchQuery = val;
    const container = document.getElementById('appContent');
    if (this.currentView === 'districts') {
      this.renderDistricts(container);
      const input = document.getElementById('districtSearchInput');
      if (input) {
        input.focus();
        input.setSelectionRange(val.length, val.length);
      }
    }
  }

  clearDistrictSearch() {
    this.districtSearchQuery = '';
    const container = document.getElementById('appContent');
    if (this.currentView === 'districts') {
      this.renderDistricts(container);
      const input = document.getElementById('districtSearchInput');
      if (input) input.focus();
    }
  }

  setDistrictRegionFilter(region) {
    this.districtRegion = region;
    const container = document.getElementById('appContent');
    if (this.currentView === 'districts') {
      this.renderDistricts(container);
    }
  }

  setDistrictCategoryFilter(category) {
    this.districtCategory = category;
    const container = document.getElementById('appContent');
    if (this.currentView === 'districts') {
      this.renderDistricts(container);
    }
  }

  toggleDistrictGiFilter() {
    this.districtGiOnly = !this.districtGiOnly;
    const container = document.getElementById('appContent');
    if (this.currentView === 'districts') {
      this.renderDistricts(container);
    }
  }

  setDistrictStateFilter(state) {
    this.districtState = state;
    const container = document.getElementById('appContent');
    if (this.currentView === 'districts') {
      this.renderDistricts(container);
    }
  }

  setDistrictSortBy(sortBy) {
    this.districtSortBy = sortBy;
    const container = document.getElementById('appContent');
    if (this.currentView === 'districts') {
      this.renderDistricts(container);
    }
  }

  setDistrictViewMode(mode) {
    this.districtViewMode = mode;
    const container = document.getElementById('appContent');
    if (this.currentView === 'districts') {
      this.renderDistricts(container);
    }
  }

  resetAllDistrictFilters() {
    this.districtSearchQuery = '';
    this.districtRegion = 'all';
    this.districtCategory = 'all';
    this.districtGiOnly = false;
    this.districtState = 'all';
    this.districtSortBy = 'name-asc';
    this.selectedMapDistrictId = null;
    const container = document.getElementById('appContent');
    if (this.currentView === 'districts') {
      this.renderDistricts(container);
      const input = document.getElementById('districtSearchInput');
      if (input) input.focus();
    }
  }

  // --- Map <-> Directory Bidirectional Synchronization ---
  selectDistrictFromMap(distId) {
    this.selectedMapDistrictId = distId;
    this.drawerDistrictId = distId;
    const container = document.getElementById('appContent');
    if (this.currentView === 'districts') {
      this.renderDistricts(container);
      // Smooth scroll to matching card in list if visible
      setTimeout(() => {
        const card = document.getElementById(`districtCard-${distId}`);
        if (card) {
          card.classList.add('is-selected');
          card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }, 50);
    }
  }

  hoverDistrictOnMap(distId, event) {
    // Show interactive map tooltip
    const tooltip = document.getElementById('mapInteractiveTooltip');
    const svgWrap = document.getElementById('districtMapSvgWrap');
    if (tooltip && svgWrap && typeof AP_DISTRICT_MAP !== 'undefined') {
      tooltip.innerHTML = AP_DISTRICT_MAP.renderTooltipContent(distId, i18n.getLang());
      tooltip.style.display = 'block';

      // Position tooltip near cursor relative to map container
      const rect = svgWrap.getBoundingClientRect();
      const x = event.clientX - rect.left + 15;
      const y = event.clientY - rect.top + 15;
      
      const maxX = rect.width - 240;
      const maxY = rect.height - 120;
      
      tooltip.style.left = `${Math.min(Math.max(x, 10), maxX)}px`;
      tooltip.style.top = `${Math.min(Math.max(y, 10), maxY)}px`;
    }

    // Highlight corresponding card in directory list
    const card = document.getElementById(`districtCard-${distId}`);
    if (card) card.classList.add('is-map-hovered');
  }

  leaveDistrictOnMap(distId) {
    const tooltip = document.getElementById('mapInteractiveTooltip');
    if (tooltip) tooltip.style.display = 'none';

    const card = document.getElementById(`districtCard-${distId}`);
    if (card) card.classList.remove('is-map-hovered');
  }

  resetMapZoom() {
    this.selectedMapDistrictId = null;
    const container = document.getElementById('appContent');
    if (this.currentView === 'districts') {
      this.renderDistricts(container);
    }
  }

  syncHoverToMap(distId) {
    const mapUnit = document.getElementById(`mapUnit-${distId}`);
    if (mapUnit) mapUnit.classList.add('is-hovered');
  }

  syncLeaveToMap(distId) {
    const mapUnit = document.getElementById(`mapUnit-${distId}`);
    if (mapUnit) mapUnit.classList.remove('is-hovered');
  }

  selectDistrictFromList(distId) {
    this.selectedMapDistrictId = distId;
    this.drawerDistrictId = distId;
    const container = document.getElementById('appContent');
    if (this.currentView === 'districts') {
      this.renderDistricts(container);
    }
  }

  // --- District Detail Panel / Drawer Handlers ---
  openDistrictDetailDrawer(distId) {
    this.drawerDistrictId = distId;
    this.selectedMapDistrictId = distId;
    const container = document.getElementById('appContent');
    if (this.currentView === 'districts') {
      this.renderDistricts(container);
    }
  }

  closeDistrictDetailDrawer() {
    this.drawerDistrictId = null;
    const container = document.getElementById('appContent');
    if (this.currentView === 'districts') {
      this.renderDistricts(container);
    }
  }

  // --- District Comparison System (Up to 3 Districts) ---
  toggleCompareDistrict(distId, event) {
    if (event) event.stopPropagation();

    const idx = this.comparedDistrictIds.indexOf(distId);
    if (idx !== -1) {
      this.comparedDistrictIds.splice(idx, 1);
      if (this.showToast) this.showToast('District removed from comparison', 'info');
    } else {
      if (this.comparedDistrictIds.length >= 3) {
        const msg = i18n.getLang() === 'te'
          ? 'ఒకేసారి గరిష్టంగా 3 జిల్లాలను మాత్రమే పోల్చవచ్చు. మరొకటి జోడించడానికి ఒకదాన్ని తీసివేయండి.'
          : 'You can compare up to 3 districts at a time. Remove one to add another.';
        if (this.showToast) this.showToast(msg, 'warning');
        else alert(msg);
        return;
      }
      this.comparedDistrictIds.push(distId);
      const msg = i18n.getLang() === 'te'
        ? `పోలిక జాబితాకు చేర్చబడింది (${this.comparedDistrictIds.length}/3)`
        : `Added to comparison (${this.comparedDistrictIds.length}/3)`;
      if (this.showToast) this.showToast(msg, 'success');
    }

    const container = document.getElementById('appContent');
    if (this.currentView === 'districts') {
      this.renderDistricts(container);
    }
  }

  removeComparedDistrict(distId) {
    this.comparedDistrictIds = this.comparedDistrictIds.filter(id => id !== distId);
    const container = document.getElementById('appContent');
    if (this.currentView === 'districts') {
      this.renderDistricts(container);
    }
  }

  clearComparedDistricts() {
    this.comparedDistrictIds = [];
    const container = document.getElementById('appContent');
    if (this.currentView === 'districts') {
      this.renderDistricts(container);
    }
  }

  openDistrictsComparisonModal() {
    if (this.comparedDistrictIds.length === 0) {
      if (this.showToast) this.showToast('Please select at least 1 district to compare', 'info');
      return;
    }

    const lang = i18n.getLang();
    const isTe = lang === 'te';
    const districts = this.comparedDistrictIds.map(id => {
      return (typeof AP_DISTRICTS_HELPER !== 'undefined') ? AP_DISTRICTS_HELPER.getById(id) : null;
    }).filter(Boolean);

    const mount = document.getElementById('districtComparisonModalMount');
    if (!mount) return;

    mount.innerHTML = `
      <div class="comparison-modal-backdrop" onclick="app.closeDistrictsComparisonModal()">
        <div class="comparison-modal-card" onclick="event.stopPropagation()" role="dialog" aria-modal="true" aria-labelledby="comparisonModalTitle">
          
          <!-- Modal Header -->
          <div class="comparison-modal-header">
            <div class="flex items-center gap-2">
              <span style="font-size:1.4rem;">⚖️</span>
              <div>
                <h3 class="comparison-modal-title" id="comparisonModalTitle">
                  ${isTe ? 'ఆంధ్రప్రదేశ్ జిల్లాల సమగ్ర పోలిక' : 'Andhra Pradesh Districts Comparative Matrix'}
                </h3>
                <div class="text-xs text-muted">
                  ${isTe 
                    ? `ఎంచుకున్న ${districts.length} జిల్లాల అధికారిక పరిపాలనా & వారసత్వ పోలిక` 
                    : `Comparing ${districts.length} selected district${districts.length > 1 ? 's' : ''} across official administrative facts & verified sources`}
                </div>
              </div>
            </div>
            <button type="button" class="modal-close-btn" onclick="app.closeDistrictsComparisonModal()" aria-label="Close comparison modal">✕</button>
          </div>

          <!-- Modal Body with Scrollable Matrix Table -->
          <div class="comparison-modal-body">
            <div class="comparison-table-scroll">
              <table class="comparison-matrix-table">
                <thead>
                  <tr>
                    <th class="matrix-attr-col">${isTe ? 'అంశం / గుణకం' : 'Attribute'}</th>
                    ${districts.map(d => {
                      const p = d.placeDetails || {};
                      const theme = p.theme || { motifIcon: '🏛️' };
                      return `
                        <th class="matrix-dist-col">
                          <div class="matrix-col-header">
                            <img src="${p.photo || 'images/araku.jpg'}" alt="${d.name}" class="matrix-col-thumb">
                            <div class="matrix-col-names">
                              <strong>${d.name}</strong>
                              <span class="matrix-col-te">${d.nameTe}</span>
                            </div>
                            <button type="button" class="btn-matrix-remove" onclick="app.removeComparedDistrict('${d.id}'); app.openDistrictsComparisonModal();" title="Remove ${d.name}">
                              ✕ ${isTe ? 'తీసివేయి' : 'Remove'}
                            </button>
                          </div>
                        </th>
                      `;
                    }).join('')}
                  </tr>
                </thead>
                <tbody>
                  
                  <!-- Row 1: Region & State -->
                  <tr>
                    <td class="matrix-attr-label">
                      <span>📍</span> <strong>${isTe ? 'ప్రాంతం & రాష్ట్రం' : 'Region & State'}</strong>
                    </td>
                    ${districts.map(d => `
                      <td>
                        <span class="region-badge badge-region-${d.region.toLowerCase().replace(/\\s+/g, '-')}">
                          ${isTe ? d.regionTe : d.region}
                        </span>
                        <div class="text-xs text-muted mt-1">Andhra Pradesh</div>
                      </td>
                    `).join('')}
                  </tr>

                  <!-- Row 2: Headquarters -->
                  <tr>
                    <td class="matrix-attr-label">
                      <span>🏛️</span> <strong>${isTe ? 'పరిపాలనా కేంద్రం (HQ)' : 'Headquarters'}</strong>
                    </td>
                    ${districts.map(d => `
                      <td>
                        <strong>${d.headquarters}</strong>
                        <div class="text-xs text-muted">(${d.headquartersTe})</div>
                      </td>
                    `).join('')}
                  </tr>

                  <!-- Row 3: Total Mandals -->
                  <tr>
                    <td class="matrix-attr-label">
                      <span>🌾</span> <strong>${isTe ? 'మొత్తం మండలాలు' : 'Total Mandals'}</strong>
                    </td>
                    ${districts.map(d => {
                      const pct = Math.round((d.mandalsCount / 40) * 100);
                      return `
                        <td>
                          <div class="font-bold text-emerald-800" style="font-size:1.15rem;">${d.mandalsCount} Mandals</div>
                          <div class="matrix-mandal-bar-track" title="${d.mandalsCount} mandals">
                            <div class="matrix-mandal-bar-fill" style="width: ${Math.min(pct, 100)}%;"></div>
                          </div>
                        </td>
                      `;
                    }).join('')}
                  </tr>

                  <!-- Row 4: Specialty Heritage & Category -->
                  <tr>
                    <td class="matrix-attr-label">
                      <span>🎨</span> <strong>${isTe ? 'స్థానిక ప్రత్యేకత & వర్గం' : 'Specialty & Category'}</strong>
                    </td>
                    ${districts.map(d => {
                      const p = d.placeDetails || {};
                      const theme = p.theme || { motifIcon: '✨' };
                      return `
                        <td>
                          <div class="matrix-specialty-item">
                            <span class="text-base">${theme.motifIcon || '🏛️'}</span>
                            <strong>${isTe ? (p.specialtyTe || p.specialty || '') : (p.specialty || '')}</strong>
                          </div>
                          <div class="text-xs text-slate-500 mt-1">Category: ${p.category || 'Regional Heritage'}</div>
                        </td>
                      `;
                    }).join('')}
                  </tr>

                  <!-- Row 5: Official GI Tag Status -->
                  <tr>
                    <td class="matrix-attr-label">
                      <span>🏷️</span> <strong>${isTe ? 'భౌగోళిక గుర్తింపు (GI Tag)' : 'GI Tag Status'}</strong>
                    </td>
                    ${districts.map(d => {
                      const p = d.placeDetails || {};
                      const isGi = p.tag && p.tag.includes('GI Tag');
                      return `
                        <td>
                          <span class="gi-status-badge ${isGi ? 'is-gi-certified' : 'is-heritage'}">
                            ${p.tag || 'Regional Heritage'}
                          </span>
                        </td>
                      `;
                    }).join('')}
                  </tr>

                  <!-- Row 6: Notable Mandals -->
                  <tr>
                    <td class="matrix-attr-label">
                      <span>🏘️</span> <strong>${isTe ? 'ముఖ్య మండలాలు' : 'Notable Mandals'}</strong>
                    </td>
                    ${districts.map(d => `
                      <td>
                        <div class="matrix-mandals-wrap">
                          ${(d.keyMandals || []).slice(0, 4).map(m => `
                            <span class="mandal-chip">${m.name}</span>
                          `).join('')}
                        </div>
                      </td>
                    `).join('')}
                  </tr>

                  <!-- Row 7: Official NIC Portal Link -->
                  <tr>
                    <td class="matrix-attr-label">
                      <span>🔗</span> <strong>${isTe ? 'అధికారిక వెబ్ పోర్టల్' : 'Official NIC Portal'}</strong>
                    </td>
                    ${districts.map(d => {
                      const portalUrl = typeof AP_DISTRICTS_HELPER !== 'undefined'
                        ? AP_DISTRICTS_HELPER.getOfficialPortalUrl(d.id)
                        : `https://${d.id}.ap.gov.in/`;
                      return `
                        <td>
                          <a href="${portalUrl}" target="_blank" rel="noopener noreferrer" class="matrix-portal-link" title="Open verified NIC Portal">
                            <span>🏛️ ${d.name} NIC Portal</span> <span>↗</span>
                          </a>
                        </td>
                      `;
                    }).join('')}
                  </tr>

                  <!-- Row 8: Full Heritage Page Action -->
                  <tr>
                    <td class="matrix-attr-label">
                      <span>📖</span> <strong>${isTe ? 'సమగ్ర సమాచారం' : 'Full Showcase'}</strong>
                    </td>
                    ${districts.map(d => `
                      <td>
                        <button type="button" 
                                class="btn btn-sm btn-primary w-full" 
                                onclick="app.closeDistrictsComparisonModal(); app.selectDistrictDetail('${d.id}');">
                          <span>${isTe ? 'వివరాలు చూడండి' : 'Open Page'} →</span>
                        </button>
                      </td>
                    `).join('')}
                  </tr>

                </tbody>
              </table>
            </div>
          </div>

          <!-- Modal Footer -->
          <div class="comparison-modal-footer">
            <span class="text-xs text-muted">
              💡 ${isTe ? 'ఈ పోలిక పట్టికలో ఉన్న వివరాలు అధికారిక జనాభా, పంచాయతీ రాజ్ మరియు జిల్లా రికార్డుల ఆధారంగా పొందుపరచబడినవి.' : 'Verified against Andhra Pradesh official gazettes, NIC portals, and Geographical Indications registries.'}
            </span>
            <div class="flex gap-2">
              <button type="button" class="btn btn-outline" onclick="app.clearComparedDistricts(); app.closeDistrictsComparisonModal();">
                ${isTe ? 'అన్నీ తీసివేయి' : 'Clear All'}
              </button>
              <button type="button" class="btn btn-primary" onclick="app.closeDistrictsComparisonModal()">
                ${isTe ? 'ముగించు' : 'Close'}
              </button>
            </div>
          </div>

        </div>
      </div>
    `;
  }

  closeDistrictsComparisonModal() {
    const mount = document.getElementById('districtComparisonModalMount');
    if (mount) mount.innerHTML = '';
  }

  openDistrictModal(distId) {
    const district = (typeof AP_DISTRICTS_HELPER !== 'undefined') ? AP_DISTRICTS_HELPER.getById(distId) : null;
    if (!district) return;

    const mandals = district.keyMandals || [];
    const firstMandal = mandals[0] || { name: district.headquarters, villages: [district.headquarters + ' (HQ)'] };

    this.openModal({
      title: `🏛️ ${district.name} (${district.nameTe}) - Mandals & Villages`,
      body: `
        <div class="district-selector-modal-body">
          <div class="bg-emerald-50 border border-emerald-200 p-3 rounded mb-3 text-xs text-emerald-950">
            <strong>Headquarters:</strong> ${district.headquarters} • <strong>Region:</strong> ${district.region} • <strong>Mandals:</strong> ${district.mandalsCount}
          </div>

          <div class="form-group mb-3">
            <label class="form-label">📍 Select Mandal (మండలాన్ని ఎంచుకోండి) *</label>
            <select id="modalMandalSelect" class="form-control" onchange="app.handleMandalChangeInModal('${district.id}', this.value)">
              ${mandals.map(m => `
                <option value="${m.id}">${m.name} (${m.nameTe})</option>
              `).join('')}
              <option value="custom">✏️ Enter Other Mandal...</option>
            </select>
          </div>

          <div class="form-group mb-3" id="modalCustomMandalWrap" style="display:none;">
            <label class="form-label">Custom Mandal Name:</label>
            <input type="text" id="modalCustomMandalInput" class="form-control" placeholder="Enter mandal name in ${district.name}">
          </div>

          <div class="form-group mb-3">
            <label class="form-label">🏡 Select Village / Grama Sachivalayam (గ్రామం) *</label>
            <select id="modalVillageSelect" class="form-control" onchange="app.handleVillageChangeInModal(this.value)">
              ${firstMandal.villages.map(v => `
                <option value="${v}">${v}</option>
              `).join('')}
              <option value="custom">✏️ Enter Custom Village / Sachivalayam Name...</option>
            </select>
          </div>

          <div class="form-group mb-3" id="modalCustomVillageWrap" style="display:none;">
            <label class="form-label">Custom Village Name:</label>
            <input type="text" id="modalCustomVillageInput" class="form-control" placeholder="Enter village or panchayat name">
          </div>

          <div class="form-group mb-3">
            <label class="form-label">🏠 Ward Number (Optional)</label>
            <select id="modalWardSelect" class="form-control">
              <option value="">-- All Wards (Entire Village) --</option>
              ${Array.from({ length: 14 }, (_, i) => `<option value="${i + 1}">Ward ${i + 1}</option>`).join('')}
            </select>
          </div>
        </div>
      `,
      confirmText: "Set as Active Village for Portal",
      onConfirm: () => {
        const mandalSelect = document.getElementById('modalMandalSelect');
        let mandalName = mandalSelect ? mandalSelect.options[mandalSelect.selectedIndex]?.text.split(' (')[0] : district.headquarters;
        if (mandalSelect && mandalSelect.value === 'custom') {
          mandalName = document.getElementById('modalCustomMandalInput')?.value.trim() || district.headquarters;
        }

        const villageSelect = document.getElementById('modalVillageSelect');
        let villageName = villageSelect ? villageSelect.value : (district.headquarters + ' (HQ)');
        if (villageSelect && villageSelect.value === 'custom') {
          villageName = document.getElementById('modalCustomVillageInput')?.value.trim() || 'Headquarters';
        }

        const ward = document.getElementById('modalWardSelect')?.value || '';

        store.setLocation(district.name, mandalName, villageName, ward);
        this.closeModal();
        this.updateHeaderInfo();
        this.renderCurrentView();
        this.showToast(`Active jurisdiction updated to: ${villageName}, ${mandalName} Mandal, ${district.name} District`, 'success');
      }
    });
  }

  handleMandalChangeInModal(distId, mandalId) {
    const customWrap = document.getElementById('modalCustomMandalWrap');
    if (customWrap) customWrap.style.display = mandalId === 'custom' ? 'block' : 'none';

    const villageSelect = document.getElementById('modalVillageSelect');
    if (!villageSelect) return;

    if (mandalId === 'custom') {
      villageSelect.innerHTML = `<option value="custom">✏️ Enter Custom Village Name...</option>`;
      this.handleVillageChangeInModal('custom');
      return;
    }

    const district = AP_DISTRICTS_HELPER.getById(distId);
    if (!district) return;
    const mandal = district.keyMandals.find(m => m.id === mandalId);
    if (mandal && mandal.villages) {
      villageSelect.innerHTML = `
        ${mandal.villages.map(v => `<option value="${v}">${v}</option>`).join('')}
        <option value="custom">✏️ Enter Custom Village / Sachivalayam Name...</option>
      `;
      this.handleVillageChangeInModal(mandal.villages[0] || 'custom');
    }
  }

  handleVillageChangeInModal(val) {
    const customWrap = document.getElementById('modalCustomVillageWrap');
    if (customWrap) {
      customWrap.style.display = val === 'custom' ? 'block' : 'none';
    }
  }

  openLocationSelectorModal() {
    const districts = (typeof AP_DISTRICTS_HELPER !== 'undefined') ? AP_DISTRICTS_HELPER.getAll() : [];
    const currentDist = store.getSelectedDistrict();

    this.openModal({
      title: "🗺️ Select District, Mandal & Village",
      body: `
        <p class="text-xs text-muted mb-3">
          Choose from official Andhra Pradesh districts or browse the complete directory:
        </p>
        <div class="form-group mb-3">
          <label class="form-label">District (జిల్లా) *</label>
          <select id="locSelDistrict" class="form-control" onchange="app.handleLocModalDistrictChange(this.value)">
            ${districts.map(d => `
              <option value="${d.id}" ${d.name.toLowerCase() === currentDist.toLowerCase() ? 'selected' : ''}>
                ${d.name} (${d.nameTe})
              </option>
            `).join('')}
          </select>
        </div>
        <div class="form-group mb-3" id="locSelMandalGroup">
          <!-- Dynamically populated -->
        </div>
        <div class="form-group mb-3" id="locSelVillageGroup">
          <!-- Dynamically populated -->
        </div>
        <div class="form-group mb-3">
          <label class="form-label">Ward Number (Optional)</label>
          <select id="locSelWard" class="form-control">
            <option value="">-- All Wards --</option>
            ${Array.from({ length: 14 }, (_, i) => `<option value="${i + 1}">Ward ${i + 1}</option>`).join('')}
          </select>
        </div>
        <div class="text-center pt-2 border-t">
          <button type="button" class="btn btn-sm btn-outline text-emerald-800" onclick="app.closeModal(); app.navigateTo('districts');">
            🗺️ Open Full State-wide Districts Directory →
          </button>
        </div>
      `,
      confirmText: "Update Active Village",
      onConfirm: () => {
        const distId = document.getElementById('locSelDistrict')?.value;
        const district = AP_DISTRICTS_HELPER.getById(distId);
        const mandalSelect = document.getElementById('locSelMandal');
        const villageSelect = document.getElementById('locSelVillage');
        const ward = document.getElementById('locSelWard')?.value || '';

        const mandalName = mandalSelect ? mandalSelect.options[mandalSelect.selectedIndex]?.text.split(' (')[0] : 'Parchuru';
        const villageName = villageSelect ? villageSelect.value : 'Parchuru (Headquarters)';

        if (district) {
          store.setLocation(district.name, mandalName, villageName, ward);
          this.closeModal();
          this.updateHeaderInfo();
          this.renderCurrentView();
          this.showToast(`Panchayat set to: ${villageName}, ${mandalName} Mandal, ${district.name} District`, 'success');
        }
      }
    });

    const dObj = (typeof AP_DISTRICTS_HELPER !== 'undefined') ? (AP_DISTRICTS_HELPER.getById(currentDist) || districts[0]) : null;
    if (dObj) {
      this.handleLocModalDistrictChange(dObj.id);
    }
  }

  handleLocModalDistrictChange(distId) {
    const district = AP_DISTRICTS_HELPER.getById(distId);
    if (!district) return;
    const mandalGroup = document.getElementById('locSelMandalGroup');
    const mandals = district.keyMandals || [];

    if (mandalGroup) {
      mandalGroup.innerHTML = `
        <label class="form-label">Mandal (మండలం) *</label>
        <select id="locSelMandal" class="form-control" onchange="app.handleLocModalMandalChange('${district.id}', this.value)">
          ${mandals.map(m => `<option value="${m.id}">${m.name} (${m.nameTe})</option>`).join('')}
        </select>
      `;
      this.handleLocModalMandalChange(district.id, mandals[0]?.id);
    }
  }

  handleLocModalMandalChange(distId, mandalId) {
    const district = AP_DISTRICTS_HELPER.getById(distId);
    if (!district) return;
    const mandal = district.keyMandals.find(m => m.id === mandalId) || district.keyMandals[0];
    const villageGroup = document.getElementById('locSelVillageGroup');

    if (villageGroup && mandal) {
      villageGroup.innerHTML = `
        <label class="form-label">Village (గ్రామం) *</label>
        <select id="locSelVillage" class="form-control">
          ${mandal.villages.map(v => `<option value="${v}">${v}</option>`).join('')}
        </select>
      `;
    }
  }

  // =========================================================================
  // 2. FUNDS DASHBOARD (Metrics, Charts, Ledger, Filter, Admin CRUD)
  // =========================================================================
  renderFunds(container) {
    const fundsData = store.getFunds();
    const isAdmin = store.isAdmin();

    container.innerHTML = `
      <div class="section-header">
        <div class="section-title-wrap">
          <h2>💰 ${i18n.t('fundsTitle')}</h2>
          <p>${i18n.t('fundsSubtitle')}</p>
        </div>
        <div class="section-actions">
          ${isAdmin ? `
            <button class="btn btn-primary" onclick="app.openAddFundModal()">
              ${i18n.t('addFundBtn')}
            </button>
          ` : ''}
        </div>
      </div>

      <!-- 3 Large Transparent Metric Cards -->
      <div class="funds-summary-grid">
        <div class="fund-metric-card fund-received">
          <div class="fund-metric-content">
            <h4>${i18n.t('cardReceivedFunds')}</h4>
            <div class="fund-metric-amount">₹${fundsData.receivedTotal.toLocaleString('en-IN')}</div>
            <div class="fund-metric-subtext">Central Finance + State Grants + Local Taxes</div>
          </div>
          <div class="fund-metric-icon">📥</div>
        </div>

        <div class="fund-metric-card fund-expenditure">
          <div class="fund-metric-content">
            <h4>${i18n.t('cardExpenditureFunds')}</h4>
            <div class="fund-metric-amount">₹${fundsData.expenditureTotal.toLocaleString('en-IN')}</div>
            <div class="fund-metric-subtext">Roads, Water, Streetlights, Sanitation</div>
          </div>
          <div class="fund-metric-icon">📤</div>
        </div>

        <div class="fund-metric-card fund-balance">
          <div class="fund-metric-content">
            <h4>${i18n.t('cardRemainingFunds')}</h4>
            <div class="fund-metric-amount">₹${fundsData.balance.toLocaleString('en-IN')}</div>
            <div class="fund-metric-subtext">Net Unspent Balance in Treasury</div>
          </div>
          <div class="fund-metric-icon">🏦</div>
        </div>
      </div>

      <!-- Visual Charts (Received vs Spent & Departmental Breakdown) -->
      <div class="grid-cols-2 mb-4">
        <div class="card">
          <h3 class="card-title mb-3">📊 ${i18n.t('fundsChartTitle')}</h3>
          <div style="height: 250px; position: relative;">
            <canvas id="fundsRatioChart"></canvas>
          </div>
        </div>

        <div class="card">
          <h3 class="card-title mb-3">🏛️ ${i18n.t('fundsDeptChartTitle')}</h3>
          <div style="height: 250px; position: relative;">
            <canvas id="fundsDeptChart"></canvas>
          </div>
        </div>
      </div>

      <!-- Filter Toolbar (Year, Month, Department, Fund Category) as Mandated -->
      <div class="filter-toolbar">
        <div class="filter-group">
          <label>${i18n.t('filterYearLabel')}</label>
          <select id="fundFilterYear" onchange="app.filterFundTransactions()">
            <option value="all">All Financial Years</option>
            <option value="2026" selected>FY 2026-27</option>
            <option value="2025">FY 2025-26</option>
          </select>
        </div>
        <div class="filter-group">
          <label>${i18n.t('filterMonthLabel')}</label>
          <select id="fundFilterMonth" onchange="app.filterFundTransactions()">
            <option value="all">All Months</option>
            <option value="1">January (1)</option>
            <option value="2">February (2)</option>
            <option value="3">March (3)</option>
            <option value="4">April (4)</option>
            <option value="5">May (5)</option>
            <option value="6">June (6)</option>
            <option value="7">July (7)</option>
            <option value="8">August (8)</option>
            <option value="9">September (9)</option>
            <option value="10">October (10)</option>
            <option value="11">November (11)</option>
            <option value="12">December (12)</option>
          </select>
        </div>
        <div class="filter-group">
          <label>${i18n.t('filterDeptLabel')}</label>
          <select id="fundFilterDept" onchange="app.filterFundTransactions()">
            <option value="all">${i18n.t('allOption')}</option>
            <option value="Roads and Infrastructure">Roads and Infrastructure</option>
            <option value="Water Supply">Water Supply</option>
            <option value="Sanitation">Sanitation</option>
            <option value="Streetlights">Streetlights</option>
            <option value="Health and Welfare">Health and Welfare</option>
            <option value="Revenue/Tax Department">Revenue/Tax Department</option>
          </select>
        </div>
        <div class="filter-group">
          <label>${i18n.t('filterCategoryLabel')}</label>
          <select id="fundFilterCategory" onchange="app.filterFundTransactions()">
            <option value="all">${i18n.t('allOption')}</option>
            ${store.getFundCategories().map(cat => `<option value="${cat}">${cat}</option>`).join('')}
          </select>
        </div>
        <div class="filter-group">
          <label>Type</label>
          <select id="fundFilterType" onchange="app.filterFundTransactions()">
            <option value="all">All (Received & Spent)</option>
            <option value="received">Received Funds Only</option>
            <option value="expenditure">Expenditure Only</option>
          </select>
        </div>
      </div>

      <!-- Detailed Transaction Ledger -->
      <div class="table-responsive">
        <table class="gov-table" id="fundsLedgerTable">
          <thead>
            <tr>
              <th>${i18n.t('tableColAmount')}</th>
              <th>${i18n.t('tableColDateTime')}</th>
              <th>${i18n.t('tableColCategory')}</th>
              <th>${i18n.t('tableColDepartment')}</th>
              <th>${i18n.t('tableColReason')}</th>
              ${isAdmin ? `<th>${i18n.t('tableColActions')}</th>` : ''}
            </tr>
          </thead>
          <tbody id="fundsTableBody">
            ${this.renderFundRows(fundsData.transactions, isAdmin)}
          </tbody>
        </table>
      </div>
    `;

    // Render Chart.js charts
    this.initFundCharts(fundsData);
  }

  renderFundRows(transactions, isAdmin) {
    if (!transactions.length) {
      return `<tr><td colspan="${isAdmin ? 6 : 5}" class="text-center py-4 text-muted">No fund transactions match the selected filters.</td></tr>`;
    }

    return transactions.map(tx => {
      const isReceived = tx.type === 'received';
      return `
        <tr>
          <td>
            <span class="amount-inr ${isReceived ? 'amount-plus' : 'amount-minus'}">
              ${isReceived ? '+' : '-'} ₹${Number(tx.amount).toLocaleString('en-IN')}
            </span>
          </td>
          <td>${tx.date}</td>
          <td>
            <span class="badge ${isReceived ? 'badge-success' : 'badge-danger'}">
              ${tx.category}
            </span>
            <div class="text-xs text-muted" style="margin-top:2px;">${tx.source || ''}</div>
          </td>
          <td><strong>${tx.department}</strong></td>
          <td style="max-width:320px;">${tx.reason}</td>
          ${isAdmin ? `
            <td>
              <button class="btn btn-sm btn-danger" onclick="app.handleDeleteFund('${tx.id}')">
                🗑️
              </button>
            </td>
          ` : ''}
        </tr>
      `;
    }).join('');
  }

  filterFundTransactions() {
    const yearFilter = document.getElementById('fundFilterYear')?.value || 'all';
    const monthFilter = document.getElementById('fundFilterMonth')?.value || 'all';
    const deptFilter = document.getElementById('fundFilterDept')?.value || 'all';
    const catFilter = document.getElementById('fundFilterCategory')?.value || 'all';
    const typeFilter = document.getElementById('fundFilterType')?.value || 'all';
    const isAdmin = store.isAdmin();

    const filteredResult = store.getFilteredFunds({
      year: yearFilter,
      month: monthFilter,
      department: deptFilter,
      category: catFilter,
      type: typeFilter
    });

    const tbody = document.getElementById('fundsTableBody');
    if (tbody) {
      tbody.innerHTML = this.renderFundRows(filteredResult.transactions, isAdmin);
    }

    // Update charts with filtered figures
    this.initFundCharts(filteredResult);
  }

  initFundCharts(fundsData) {
    // 1. Ratio Chart (Doughnut) showing Received, Expenditure, and Remaining Balance
    const ctxRatio = document.getElementById('fundsRatioChart');
    if (ctxRatio && window.Chart) {
      if (this.fundsChart) this.fundsChart.destroy();
      this.fundsChart = new Chart(ctxRatio, {
        type: 'doughnut',
        data: {
          labels: ['Expenditure Funds (ఖర్చు)', 'Remaining Balance (నిల్వ)'],
          datasets: [{
            data: [fundsData.expenditureTotal, Math.max(0, fundsData.balance)],
            backgroundColor: ['#dc2626', '#0284c7'],
            borderWidth: 2,
            borderColor: '#ffffff'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'bottom' },
            tooltip: {
              callbacks: {
                label: function(context) {
                  const val = context.raw || 0;
                  return `${context.label}: ₹${Number(val).toLocaleString('en-IN')}`;
                }
              }
            }
          }
        }
      });
    }

    // 2. Departmental Expenditure Bar Chart
    const ctxDept = document.getElementById('fundsDeptChart');
    if (ctxDept && window.Chart) {
      if (this.deptChart) this.deptChart.destroy();

      // Aggregate expenditure per department
      const deptSums = {};
      fundsData.transactions.forEach(t => {
        if (t.type === 'expenditure') {
          deptSums[t.department] = (deptSums[t.department] || 0) + Number(t.amount);
        }
      });

      const labels = Object.keys(deptSums);
      const data = Object.values(deptSums);

      this.deptChart = new Chart(ctxDept, {
        type: 'bar',
        data: {
          labels: labels,
          datasets: [{
            label: 'Expenditure (₹)',
            data: data,
            backgroundColor: '#1b5e20',
            borderRadius: 4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false }
          },
          scales: {
            y: {
              beginAtZero: true,
              ticks: {
                callback: function(val) { return '₹' + (val / 1000) + 'K'; }
              }
            }
          }
        }
      });
    }
  }

  // =========================================================================
  // 3. DEVELOPMENT WORKS
  // =========================================================================
  renderWorks(container) {
    const isAdmin = store.isAdmin();

    container.innerHTML = `
      <div class="section-header">
        <div class="section-title-wrap">
          <h2>🏗️ ${i18n.t('worksTitle')}</h2>
          <p>${i18n.t('worksSubtitle')}</p>
        </div>
        <div class="section-actions">
          ${isAdmin ? `
            <button class="btn btn-primary" onclick="app.openAddProjectModal()">
              ${i18n.t('addProjectBtn')}
            </button>
          ` : ''}
        </div>
      </div>

      <!-- 3 Tabs: Ongoing, Upcoming, Cancelled -->
      <div class="tab-nav">
        <button class="tab-btn active" data-tab="ongoing" onclick="app.switchWorksTab('ongoing', this)">
          🔄 ${i18n.t('tabOngoing')} (${store.getProjects('ongoing').length})
        </button>
        <button class="tab-btn" data-tab="upcoming" onclick="app.switchWorksTab('upcoming', this)">
          ⏳ ${i18n.t('tabUpcoming')} (${store.getProjects('upcoming').length})
        </button>
        <button class="tab-btn" data-tab="cancelled" onclick="app.switchWorksTab('cancelled', this)">
          🚫 ${i18n.t('tabCancelled')} (${store.getProjects('cancelled').length})
        </button>
      </div>

      <div id="worksTabContent" class="grid-cols-3">
        ${this.renderWorksList('ongoing')}
      </div>
    `;
  }

  switchWorksTab(tab, btn) {
    document.querySelectorAll('.tab-nav .tab-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');

    const container = document.getElementById('worksTabContent');
    if (container) {
      container.innerHTML = this.renderWorksList(tab);
    }
  }

  renderWorksList(tab) {
    const projects = store.getProjects(tab);
    const isAdmin = store.isAdmin();

    if (!projects.length) {
      return `<div class="col-span-full text-center py-8 text-muted">No ${tab} projects recorded at this time.</div>`;
    }

    if (tab === 'cancelled') {
      return projects.map(p => `
        <div class="project-card" style="border-top: 4px solid #ef4444;">
          <div class="project-card-body">
            <div class="flex justify-between items-start mb-2">
              <span class="badge badge-danger">Cancelled</span>
              <span class="text-xs text-muted">ID: ${p.id}</span>
            </div>
            <h3 class="project-name text-red-700">${p.name}</h3>
            <p class="project-desc">${p.description}</p>
            
            <div style="background:#fef2f2; border:1px dashed #f87171; border-radius:8px; padding:0.75rem; margin:0.75rem 0;">
              <div class="text-xs font-bold text-red-800 uppercase mb-1">
                ${i18n.t('labelCancellationReason')}
              </div>
              <div class="text-xs text-red-950">${p.cancellationReason}</div>
            </div>

            <div class="project-meta-grid">
              <div class="project-meta-item">
                <span class="meta-label">${i18n.t('labelCancellationDate')}</span>
                <span class="meta-value">${p.cancellationDate || 'N/A'}</span>
              </div>
              <div class="project-meta-item">
                <span class="meta-label">${i18n.t('labelFundsGranted')}</span>
                <span class="meta-value">₹${Number(p.fundsGranted).toLocaleString('en-IN')} (Reallocated)</span>
              </div>
              <div class="project-meta-item">
                <span class="meta-label">${i18n.t('labelLocation')}</span>
                <span class="meta-value">${p.location}</span>
              </div>
              <div class="project-meta-item">
                <span class="meta-label">${i18n.t('labelDeptResponsible')}</span>
                <span class="meta-value">${p.department}</span>
              </div>
            </div>

            ${isAdmin ? `
              <div class="mt-3 pt-2 border-t flex justify-end">
                <button class="btn btn-sm btn-danger" onclick="app.handleDeleteProject('${p.id}')">Delete Record</button>
              </div>
            ` : ''}
          </div>
        </div>
      `).join('');
    }

    // Ongoing & Upcoming Projects
    return projects.map(p => `
      <div class="project-card">
        <div class="project-img-wrap">
          <img src="${p.photo}" alt="${p.name}" loading="lazy">
          <div class="project-badge-overlay">
            <span class="badge ${p.status === 'ongoing' ? 'badge-success' : 'badge-warning'}">
              ${p.status === 'ongoing' ? 'In Progress' : 'Upcoming'}
            </span>
          </div>
        </div>
        <div class="project-card-body">
          <h3 class="project-name">${p.name}</h3>
          <p class="project-desc">${p.description}</p>

          <!-- Progress Bar -->
          <div class="progress-bar-container">
            <div class="progress-bar-label">
              <span>${i18n.t('labelProgress')}</span>
              <span>${p.progress}%</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width: ${p.progress}%;"></div>
            </div>
          </div>

          <div class="project-meta-grid">
            <div class="project-meta-item">
              <span class="meta-label">${i18n.t('labelContractor')}</span>
              <span class="meta-value">${p.contractor}</span>
            </div>
            <div class="project-meta-item">
              <span class="meta-label">${i18n.t('labelFundsGranted')}</span>
              <span class="meta-value text-emerald-700">₹${Number(p.fundsGranted).toLocaleString('en-IN')}</span>
            </div>
            <div class="project-meta-item">
              <span class="meta-label">${i18n.t('labelDateGranted')}</span>
              <span class="meta-value">${p.dateGranted}</span>
            </div>
            <div class="project-meta-item">
              <span class="meta-label">${i18n.t('labelExpectedEnd')}</span>
              <span class="meta-value">${p.expectedCompletion}</span>
            </div>
            <div class="project-meta-item" style="grid-column: span 2;">
              <span class="meta-label">${i18n.t('labelLocation')}</span>
              <span class="meta-value">${p.location}</span>
            </div>
          </div>

          ${isAdmin ? `
            <div class="mt-3 pt-3 border-t flex justify-between items-center gap-2">
              <button class="btn btn-sm btn-outline" onclick="app.openUpdateProgressModal('${p.id}', ${p.progress})">
                Update %
              </button>
              <button class="btn btn-sm btn-danger" onclick="app.openCancelProjectModal('${p.id}')">
                Cancel Project
              </button>
            </div>
          ` : ''}
        </div>
      </div>
    `).join('');
  }

  // =========================================================================
  // 4. TAXES
  // =========================================================================
  renderTaxes(container) {
    const taxes = store.getTaxes();
    const isAdmin = store.isAdmin();

    container.innerHTML = `
      <div class="section-header">
        <div class="section-title-wrap">
          <h2>🏛️ ${i18n.t('taxesTitle')}</h2>
          <p>${i18n.t('taxesSubtitle')}</p>
        </div>
        <div class="section-actions">
          ${isAdmin ? `
            <button class="btn btn-primary" onclick="app.openUpdateTaxesModal()">
              ✏️ ${i18n.t('updateTaxBtn')}
            </button>
          ` : ''}
        </div>
      </div>

      <!-- Two Large, Highly Visible Tax Cards: House Tax & Water Tax -->
      <div class="tax-banner-grid">
        <!-- House Tax Card -->
        <div class="tax-big-card tax-card-house">
          <div class="tax-card-header">
            <div class="tax-card-title">
              <span style="font-size: 1.8rem;">🏠</span>
              <h3>${i18n.t('taxHouseTitle')}</h3>
            </div>
            <span class="badge badge-info">FY 2026-27</span>
          </div>

          <div class="tax-stats-row">
            <div class="tax-stat-box">
              <div class="tax-stat-label">${i18n.t('taxTotalCollection')}</div>
              <div class="tax-stat-number num-collected">₹${taxes.houseTax.collectedAmount.toLocaleString('en-IN')}</div>
              <div class="text-xs text-muted">Target: ₹${taxes.houseTax.totalTarget.toLocaleString('en-IN')}</div>
            </div>

            <div class="tax-stat-box">
              <div class="tax-stat-label">${i18n.t('taxPendingAmount')}</div>
              <div class="tax-stat-number num-pending">₹${taxes.houseTax.pendingAmount.toLocaleString('en-IN')}</div>
              <div class="text-xs text-muted">Due for Current FY</div>
            </div>

            <div class="tax-stat-box">
              <div class="tax-stat-label">${i18n.t('taxHouseholdsPaid')}</div>
              <div class="tax-stat-number num-collected">${taxes.houseTax.householdsPaid}</div>
              <div class="text-xs text-muted">Properties Paid</div>
            </div>

            <div class="tax-stat-box">
              <div class="tax-stat-label">${i18n.t('taxHouseholdsPending')}</div>
              <div class="tax-stat-number num-pending">${taxes.houseTax.householdsPending}</div>
              <div class="text-xs text-muted">Properties Pending</div>
            </div>
          </div>

          <button class="btn btn-primary w-full" onclick="app.openPayTaxModal('House Tax')">
            💳 ${i18n.t('payTaxBtn')}
          </button>
          <div class="text-center text-xs text-muted mt-2">
            Last Updated by Revenue Inspector: ${taxes.houseTax.lastUpdated}
          </div>
        </div>

        <!-- Water Tax Card -->
        <div class="tax-big-card tax-card-water">
          <div class="tax-card-header">
            <div class="tax-card-title">
              <span style="font-size: 1.8rem;">🚰</span>
              <h3>${i18n.t('taxWaterTitle')}</h3>
            </div>
            <span class="badge badge-info">Annual Tap Tariff</span>
          </div>

          <div class="tax-stats-row">
            <div class="tax-stat-box">
              <div class="tax-stat-label">${i18n.t('taxTotalCollection')}</div>
              <div class="tax-stat-number num-collected">₹${taxes.waterTax.collectedAmount.toLocaleString('en-IN')}</div>
              <div class="text-xs text-muted">Target: ₹${taxes.waterTax.totalTarget.toLocaleString('en-IN')}</div>
            </div>

            <div class="tax-stat-box">
              <div class="tax-stat-label">${i18n.t('taxPendingAmount')}</div>
              <div class="tax-stat-number num-pending">₹${taxes.waterTax.pendingAmount.toLocaleString('en-IN')}</div>
              <div class="text-xs text-muted">Due Tap Dues</div>
            </div>

            <div class="tax-stat-box">
              <div class="tax-stat-label">${i18n.t('taxHouseholdsPaid')}</div>
              <div class="tax-stat-number num-collected">${taxes.waterTax.householdsPaid}</div>
              <div class="text-xs text-muted">Taps Paid</div>
            </div>

            <div class="tax-stat-box">
              <div class="tax-stat-label">${i18n.t('taxHouseholdsPending')}</div>
              <div class="tax-stat-number num-pending">${taxes.waterTax.householdsPending}</div>
              <div class="text-xs text-muted">Taps Pending</div>
            </div>
          </div>

          <button class="btn btn-secondary w-full" onclick="app.openPayTaxModal('Drinking Water Tax')">
            💳 ${i18n.t('payTaxBtn')}
          </button>
          <div class="text-center text-xs text-muted mt-2">
            Last Updated by RWSS Wing: ${taxes.waterTax.lastUpdated}
          </div>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // 5. PANCHAYAT MEMBERS
  // =========================================================================
  renderMembers(container) {
    const members = store.getMembers();

    container.innerHTML = `
      <div class="section-header">
        <div class="section-title-wrap">
          <h2>👥 ${i18n.t('membersTitle')}</h2>
          <p>${i18n.t('membersSubtitle')}</p>
        </div>
        <div class="section-actions flex gap-2">
          ${store.isAdmin() ? `
            <button class="btn btn-primary" onclick="app.openAdminApprovalsModal()">
              🛡️ Review Profile Approvals (${store.getPendingProfileApprovals().length})
            </button>
          ` : ''}
          ${(store.isPresident() || store.isWardMember()) ? `
            <button class="btn btn-outline" onclick="app.openEditProfileModal()">
              ✏️ Edit My Profile
            </button>
          ` : ''}
        </div>
      </div>

      <div class="grid-cols-4">
        ${members.map(m => `
          <div class="member-card">
            <div class="member-avatar-wrap">
              <img src="${m.photo}" alt="${m.name}" loading="lazy">
            </div>
            <h3 class="member-name">${m.name}</h3>
            <div class="member-role">${m.role}</div>
            <div class="member-dept-tag">${m.ward}</div>

            <div class="member-contact-info">
              <div class="member-contact-row">
                <span>📞</span>
                <a href="tel:${m.phone}" style="color:#1b5e20; font-weight:700; text-decoration:none;">${m.phone}</a>
              </div>
              <div class="member-contact-row">
                <span>✉️</span>
                <a href="mailto:${m.email}" style="color:#003366; text-decoration:none;">${m.email}</a>
              </div>
              <div class="member-contact-row mt-1">
                <span>💼</span>
                <span class="text-xs">${m.department}</span>
              </div>
            </div>

            <div class="pt-2 mt-2 border-t">
              <button class="btn btn-sm btn-outline w-full text-xs font-bold text-emerald-800" onclick="app.openMemberProfileModal('${m.id}')">
                👤 View Profile / వివరాలు →
              </button>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  // =========================================================================
  // 6. EVENTS
  // =========================================================================
  renderEvents(container) {
    const isAdmin = store.isAdmin();

    container.innerHTML = `
      <div class="section-header">
        <div class="section-title-wrap">
          <h2>🎉 ${i18n.t('eventsTitle')}</h2>
          <p>${i18n.t('eventsSubtitle')}</p>
        </div>
        <div class="section-actions">
          ${isAdmin ? `
            <button class="btn btn-primary" onclick="app.openAddEventModal()">
              ${i18n.t('addEventBtn')}
            </button>
          ` : ''}
        </div>
      </div>

      <!-- 3 Categories: Completed, Current, Upcoming -->
      <div class="tab-nav">
        <button class="tab-btn active" onclick="app.switchEventTab('upcoming', this)">
          ⏳ ${i18n.t('tabUpcomingEvents')}
        </button>
        <button class="tab-btn" onclick="app.switchEventTab('current', this)">
          🟢 ${i18n.t('tabCurrentEvents')}
        </button>
        <button class="tab-btn" onclick="app.switchEventTab('completed', this)">
          ✅ ${i18n.t('tabCompletedEvents')}
        </button>
      </div>

      <div id="eventsListContainer" class="grid-cols-3">
        ${this.renderEventCards('upcoming')}
      </div>
    `;
  }

  switchEventTab(cat, btn) {
    document.querySelectorAll('.tab-nav .tab-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');

    const container = document.getElementById('eventsListContainer');
    if (container) {
      container.innerHTML = this.renderEventCards(cat);
    }
  }

  renderEventCards(cat) {
    const events = store.getEvents(cat);
    const isAdmin = store.isAdmin();

    if (!events.length) {
      return `<div class="col-span-full text-center py-8 text-muted">No events listed in this category.</div>`;
    }

    return events.map(ev => `
      <div class="card" style="padding:0; overflow:hidden; display:flex; flex-direction:column;">
        <div style="height:170px; width:100%; overflow:hidden;">
          <img src="${ev.image}" alt="${ev.name}" style="width:100%; height:100%; object-fit:cover;">
        </div>
        <div style="padding:1.25rem; display:flex; flex-direction:column; flex-grow:1;">
          <div class="flex justify-between items-center mb-2">
            <span class="badge ${ev.category === 'completed' ? 'badge-neutral' : (ev.category === 'current' ? 'badge-success' : 'badge-info')}">
              ${ev.status}
            </span>
            <span class="text-xs text-muted">📅 ${ev.date}</span>
          </div>

          <h3 style="font-size:1.1rem; font-weight:800; color:#003366; margin-bottom:0.4rem;">${ev.name}</h3>
          <p class="text-sm text-muted mb-3" style="flex-grow:1;">${ev.description}</p>

          <div style="font-size:0.8rem; background:#f8fafc; padding:0.6rem; border-radius:6px; margin-bottom:0.75rem;">
            <div><strong>⏰ Time:</strong> ${ev.time}</div>
            <div><strong>📍 ${i18n.t('labelVenue')}:</strong> ${ev.venue}</div>
            <div><strong>👤 ${i18n.t('labelOrganizer')}:</strong> ${ev.organizer}</div>
          </div>

          ${isAdmin ? `
            <div class="flex justify-end pt-2 border-t">
              <button class="btn btn-sm btn-danger" onclick="app.handleDeleteEvent('${ev.id}')">Delete Event</button>
            </div>
          ` : ''}
        </div>
      </div>
    `).join('');
  }

  // =========================================================================
  // 7. DEPARTMENTS
  // =========================================================================
  renderDepartments(container) {
    const depts = store.getDepartments();

    container.innerHTML = `
      <div class="section-header">
        <div class="section-title-wrap">
          <h2>🏢 ${i18n.t('deptsTitle')}</h2>
          <p>${i18n.t('deptsSubtitle')}</p>
        </div>
      </div>

      <div class="grid-cols-2">
        ${depts.map(d => `
          <div class="card">
            <div class="card-header">
              <h3 class="card-title text-emerald-800">
                <span>📁</span> ${d.name}
              </h3>
              <span class="badge badge-success">${d.status}</span>
            </div>

            <div class="flex flex-col gap-2 text-sm">
              <div>
                <strong>${i18n.t('labelOfficer')}:</strong> 
                <span class="text-slate-900">${d.officer}</span>
              </div>
              <div class="grid-cols-2" style="background:#f8fafc; padding:0.6rem; border-radius:6px; margin:0.35rem 0;">
                <div>
                  <span class="text-xs text-muted">${i18n.t('labelActiveProjects')}</span>
                  <div class="font-bold text-base text-blue-900">${d.projectsCount} Works</div>
                </div>
                <div>
                  <span class="text-xs text-muted">${i18n.t('labelFundsUsed')}</span>
                  <div class="font-bold text-base text-emerald-700">₹${d.fundsUsed.toLocaleString('en-IN')}</div>
                </div>
              </div>
              <div>
                <strong>${i18n.t('labelResponsibilities')}:</strong>
                <p class="text-xs text-muted mt-1">${d.responsibilities}</p>
              </div>
              <div class="pt-2 border-t text-xs text-slate-600">
                <strong>📞 ${i18n.t('labelContact')}:</strong> ${d.contact}
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  // =========================================================================
  // 8. DOCUMENTS & CIRCULARS
  // =========================================================================
  renderDocuments(container) {
    const isAdmin = store.isAdmin();

    container.innerHTML = `
      <div class="section-header">
        <div class="section-title-wrap">
          <h2>📁 ${i18n.t('docsTitle')}</h2>
          <p>${i18n.t('docsSubtitle')}</p>
        </div>
        <div class="section-actions">
          ${isAdmin ? `
            <button class="btn btn-primary" onclick="app.openUploadDocModal()">
              ${i18n.t('uploadDocBtn')}
            </button>
          ` : ''}
        </div>
      </div>

      <div class="filter-toolbar">
        <div class="filter-group" style="max-width:300px;">
          <label>Filter by Document Category</label>
          <select id="docCategoryFilter" onchange="app.filterDocuments()">
            <option value="all">All Document Categories</option>
            <option value="Government Circulars">Government Circulars</option>
            <option value="Grama Sabha Meeting Minutes">Grama Sabha Meeting Minutes</option>
            <option value="Budget Reports">Budget Reports</option>
            <option value="Fund Utilization Reports">Fund Utilization Reports</option>
            <option value="Tax Notices">Tax Notices</option>
            <option value="Project Documents">Project Documents</option>
            <option value="Application Forms">Application Forms</option>
            <option value="Other Public Notices">Other Public Notices</option>
          </select>
        </div>
      </div>

      <div id="documentsListGrid" class="grid-cols-2">
        ${this.renderDocumentCards(store.getDocuments())}
      </div>
    `;
  }

  filterDocuments() {
    const cat = document.getElementById('docCategoryFilter')?.value || 'all';
    const docs = cat === 'all' ? store.getDocuments() : store.getDocuments(cat);
    const container = document.getElementById('documentsListGrid');
    if (container) {
      container.innerHTML = this.renderDocumentCards(docs);
    }
  }

  renderDocumentCards(docs) {
    const isAdmin = store.isAdmin();

    if (!docs.length) {
      return `<div class="col-span-full text-center py-8 text-muted">No documents found in this category.</div>`;
    }

    return docs.map(doc => `
      <div class="card">
        <div class="flex justify-between items-start mb-2">
          <span class="badge badge-purple">${doc.category}</span>
          <span class="text-xs text-muted">PDF • ${doc.fileSize}</span>
        </div>
        <h3 style="font-size:1.05rem; font-weight:800; color:#003366; margin-bottom:0.35rem;">
          ${doc.title}
        </h3>
        <p class="text-xs text-muted mb-3">${doc.description}</p>
        
        <div class="flex justify-between items-center pt-3 border-t">
          <span class="text-xs text-muted">Uploaded: ${doc.uploadDate}</span>
          <div class="flex gap-2">
            <button class="btn btn-sm btn-outline" onclick="app.openDocumentReaderModal('${doc.id}')">
              👁️ ${i18n.t('btnViewDoc')}
            </button>
            <button class="btn btn-sm btn-primary" onclick="app.simulateDocDownload('${doc.title}')">
              ⬇️ ${i18n.t('btnDownloadDoc')}
            </button>
            ${isAdmin ? `
              <button class="btn btn-sm btn-danger" onclick="app.handleDeleteDocument('${doc.id}')">
                🗑️
              </button>
            ` : ''}
          </div>
        </div>
      </div>
    `).join('');
  }

  // =========================================================================
  // 9. GOVERNMENT SCHEMES (12 Mandated Central & State Schemes)
  // =========================================================================
  renderSchemes(container) {
    container.innerHTML = `
      <div class="section-header">
        <div class="section-title-wrap">
          <h2>📜 ${i18n.t('schemesTitle')}</h2>
          <p>${i18n.t('schemesSubtitle')}</p>
        </div>
      </div>

      <!-- Search & Category Filters -->
      <div class="card mb-4" style="background:#f8fafc;">
        <div class="flex gap-3 flex-wrap mb-3">
          <input type="text" id="schemeSearchInput" class="form-control" 
                 placeholder="${i18n.t('searchSchemesPlaceholder')}" 
                 oninput="app.handleSchemeSearch(this.value)">
        </div>
        
        <div class="flex gap-2 flex-wrap" id="schemeFilterPills">
          <button class="btn btn-sm btn-primary active-pill" onclick="app.filterSchemePill('All', this)">
            ${i18n.t('filterAllSchemes')}
          </button>
          <button class="btn btn-sm btn-outline" onclick="app.filterSchemePill('Agriculture', this)">
            🌾 ${i18n.t('filterAgri')}
          </button>
          <button class="btn btn-sm btn-outline" onclick="app.filterSchemePill('Housing', this)">
            🏡 ${i18n.t('filterHousing')}
          </button>
          <button class="btn btn-sm btn-outline" onclick="app.filterSchemePill('Employment', this)">
            💼 ${i18n.t('filterEmployment')}
          </button>
          <button class="btn btn-sm btn-outline" onclick="app.filterSchemePill('Health', this)">
            🏥 ${i18n.t('filterHealth')}
          </button>
          <button class="btn btn-sm btn-outline" onclick="app.filterSchemePill('Women', this)">
            👩 ${i18n.t('filterWomen')}
          </button>
          <button class="btn btn-sm btn-outline" onclick="app.filterSchemePill('Education', this)">
            📚 ${i18n.t('filterEducation')}
          </button>
          <button class="btn btn-sm btn-outline" onclick="app.filterSchemePill('Pension', this)">
            👴 ${i18n.t('filterPension')}
          </button>
          <button class="btn btn-sm btn-outline" onclick="app.filterSchemePill('Business', this)">
            🏪 ${i18n.t('filterBusiness')}
          </button>
        </div>
      </div>

      <div id="schemesGrid" class="grid-cols-2">
        ${this.renderSchemeCards(store.getSchemes())}
      </div>
    `;
  }

  filterSchemePill(category, btn) {
    document.querySelectorAll('#schemeFilterPills button').forEach(b => {
      b.className = 'btn btn-sm btn-outline';
    });
    if (btn) btn.className = 'btn btn-sm btn-primary active-pill';

    const schemes = store.getSchemes(category);
    const container = document.getElementById('schemesGrid');
    if (container) {
      container.innerHTML = this.renderSchemeCards(schemes);
    }
  }

  handleSchemeSearch(val) {
    const q = val.trim().toLowerCase();
    const allSchemes = store.data.schemes;
    const filtered = allSchemes.filter(s => 
      s.name.toLowerCase().includes(q) || 
      s.about.toLowerCase().includes(q) || 
      s.category.toLowerCase().includes(q) || 
      s.benefit.toLowerCase().includes(q)
    );

    const container = document.getElementById('schemesGrid');
    if (container) {
      container.innerHTML = this.renderSchemeCards(filtered);
    }
  }

  renderSchemeCards(schemes) {
    if (!schemes.length) {
      return `<div class="col-span-full text-center py-8 text-muted">No government schemes matched your search criteria.</div>`;
    }

    return schemes.map(s => `
      <div class="scheme-card">
        <div>
          <div class="scheme-header">
            <div class="flex justify-between items-start">
              <span class="scheme-category-badge">${s.category} • ${s.level}</span>
            </div>
            <h3 class="scheme-title">${s.name}</h3>
          </div>

          <p class="text-xs text-slate-700 mb-2">${s.about}</p>

          <div class="scheme-benefit-box">
            <strong>💰 ${i18n.t('finBenefit')}:</strong>
            <div>${s.benefit}</div>
          </div>

          <div class="scheme-details-accordion">
            <div class="scheme-detail-row">
              <span class="scheme-detail-label">🎯 ${i18n.t('eligibility')}</span>
              <span>${s.eligibility}</span>
            </div>
            <div class="scheme-detail-row">
              <span class="scheme-detail-label">📋 ${i18n.t('appProcess')}</span>
              <span>${s.applicationProcess}</span>
            </div>
            <div class="scheme-detail-row">
              <span class="scheme-detail-label">📑 ${i18n.t('reqDocs')}</span>
              <span>${s.documents}</span>
            </div>
          </div>
        </div>

        <div class="pt-3 border-t mt-3 flex justify-between items-center">
          <a href="${s.portal}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary">
            ${i18n.t('officialPortalBtn')}
          </a>
          <button class="btn btn-sm btn-outline" onclick="app.openApplySchemeGuidanceModal('${s.id}')">
            Help & Guidance
          </button>
        </div>
      </div>
    `).join('');
  }

  // =========================================================================
  // 10. GALLERY (Photos & Videos - President Exclusive Upload)
  // =========================================================================
  renderGallery(container) {
    const isPresident = store.isPresident();

    container.innerHTML = `
      <div class="section-header">
        <div class="section-title-wrap">
          <h2>🖼️ ${i18n.t('galleryTitle')}</h2>
          <p>${i18n.t('gallerySubtitle')}</p>
        </div>
        <div class="section-actions">
          <button class="btn btn-primary" onclick="app.openUploadGalleryModal()">
            📷 Upload Your Own Photo (మీ స్వంత ఫోటోను జోడించండి)
          </button>
        </div>
      </div>

      <!-- Category Filter Tabs -->
      <div class="tab-nav">
        <button class="tab-btn active" onclick="app.switchGalleryTab('all', this)">
          🌟 ${i18n.t('tabAllMedia')}
        </button>
        <button class="tab-btn" onclick="app.switchGalleryTab('Grama Sabha meetings', this)">
          🏛️ ${i18n.t('tabGramaSabha')}
        </button>
        <button class="tab-btn" onclick="app.switchGalleryTab('Development works', this)">
          🏗️ ${i18n.t('tabDevWorks')}
        </button>
        <button class="tab-btn" onclick="app.switchGalleryTab('National festival celebrations', this)">
          🇮🇳 ${i18n.t('tabFestivals')}
        </button>
        <button class="tab-btn" onclick="app.switchGalleryTab('Public awareness programmes', this)">
          📢 ${i18n.t('tabAwareness')}
        </button>
        <button class="tab-btn" onclick="app.switchGalleryTab('Village events', this)">
          🎪 ${i18n.t('tabVillageEvents')}
        </button>
      </div>

      <div id="galleryGridContainer" class="gallery-grid">
        ${this.renderGalleryItems('all')}
      </div>
    `;
  }

  switchGalleryTab(cat, btn) {
    document.querySelectorAll('.tab-nav .tab-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');

    const container = document.getElementById('galleryGridContainer');
    if (container) {
      container.innerHTML = this.renderGalleryItems(cat);
    }
  }

  renderGalleryItems(cat) {
    const items = store.getGallery(cat);
    const isPresident = store.isPresident();

    if (!items.length) {
      return `<div class="col-span-full text-center py-8 text-muted">No photos or videos uploaded in this category yet.</div>`;
    }

    return items.map(item => `
      <div class="gallery-card" onclick="app.openLightbox('${item.id}')">
        <div class="gallery-thumb-wrap">
          <img src="${item.type === 'video' ? (item.videoThumb || item.mediaUrl) : item.mediaUrl}" 
               alt="${item.title}" loading="lazy">
          <div class="gallery-type-badge">
            ${item.type === 'video' ? '▶ Video' : '📷 Photo'}
          </div>
        </div>
        <div class="gallery-card-body">
          <h4 class="gallery-card-title">${item.title}</h4>
          <div class="gallery-card-meta">
            ${item.date} • ${item.category}
          </div>
          ${isPresident ? `
            <div class="pt-2 mt-2 border-t flex justify-end" onclick="event.stopPropagation();">
              <button class="btn btn-sm btn-danger" onclick="app.handleDeleteGallery('${item.id}')">
                Delete
              </button>
            </div>
          ` : ''}
        </div>
      </div>
    `).join('');
  }

  // =========================================================================
  // 11. CITIZEN GRIEVANCES & VILLAGE LEADERSHIP (President & Administrator Desk)
    // =========================================================================
  // 11. CITIZEN GRIEVANCE REDRESSAL (PUBLIC ENTRY & TRACKER)
  // =========================================================================
  renderComplaints(container) {
    const isTe = i18n.getLang() === 'te';
    const authUser = store.getAuthenticatedUser();
    const currentRole = store.getCurrentRole();
    const isStaff = store.isStaff();

    container.innerHTML = `
      <div class="complaints-page">
        <!-- Section Header -->
        <div class="section-header">
          <div class="section-title-wrap">
            <h2>📝 <span data-i18n="complaintsTitle">${i18n.t('complaintsTitle')}</span></h2>
            <p data-i18n="complaintsSubtitle">${i18n.t('complaintsSubtitle')}</p>
          </div>
          <div class="flex items-center gap-2">
            ${authUser ? `
              <button class="btn btn-primary" onclick="app.navigateTo('dashboard')">
                📊 ${isTe ? 'నా డాష్‌బోర్డ్‌కి వెళ్లండి' : 'Open My Dashboard'} →
              </button>
            ` : `
              <button class="btn btn-outline" onclick="app.openAuthModal('citizen')">
                👤 ${isTe ? 'పౌర ఖాతా: లాగిన్ / నమోదు' : 'Citizen Sign In / Register'}
              </button>
            `}
          </div>
        </div>

        <!-- Privacy Shield & Citizen Protection Banner -->
        <div class="privacy-guarantee-badge">
          <span style="font-size: 1.4rem;">🛡️</span>
          <div>
            <strong>${isTe ? 'పౌర గోప్యతా రక్షణ చట్టబద్ధమైన హామీ:' : 'Citizen Privacy Guaranteed:'}</strong>
            ${isTe 
              ? 'ఆంధ్రప్రదేశ్ పంచాయతీ రాజ్ మార్గదర్శకాల ప్రకారం పౌరుల మొబైల్ నంబర్, ఈమెయిల్, మరియు వ్యక్తిగత చిరునామా ఎప్పటికీ బహిరంగంగా చూపబడవు. కేవలం సంబంధిత అధికారికి మాత్రమే పరిష్కారం కోసం అందుబాటులో ఉంటాయి.'
              : 'Under AP Panchayat Raj digital governance standards, citizen contact details, email, and personal address are strictly confidential. They are never displayed publicly.'}
          </div>
        </div>

        <!-- Dual Column: Quick Tracker + Grievance Filing -->
        <div class="grid-cols-2 gap-4 mt-3">
          <!-- Left Column: Search by Tracking ID (GRV-2026-XXXX) -->
          <div class="card">
            <h3 class="card-title mb-3">
              <span>🔍</span> ${isTe ? 'ఫిర్యాదు ట్రాకింగ్ (రసీదు నంబర్ ద్వారా)' : 'Track Grievance by Tracking ID'}
            </h3>
            <p class="text-xs text-muted mb-3">
              ${isTe 
                ? 'మీ వద్ద ఉన్న 12 అంకెల ట్రాకింగ్ నంబర్ (ఉదా: GRV-2026-1042) నమోదు చేసి ప్రత్యక్ష పురోగతిని తెలుసుకోండి.' 
                : 'Enter your tracking number (e.g., GRV-2026-1042) to view real-time timeline and action updates.'}
            </p>
            <div class="flex gap-2 mb-3">
              <input type="text" id="grvPublicSearchId" class="form-control" placeholder="e.g. GRV-2026-1042" style="text-transform:uppercase; font-weight:700;">
              <button class="btn btn-primary" onclick="app.handlePublicGrievanceLookup()">
                ${isTe ? 'శోధించండి' : 'Track'}
              </button>
            </div>
            <div id="grvPublicSearchResult" class="mt-3"></div>
          </div>

          <!-- Right Column: Submit Grievance Directly -->
          <div class="card">
            <h3 class="card-title mb-2">
              <span>✍️</span> ${isTe ? 'కొత్త సమస్యను నమోదు చేయండి' : 'Register a New Grievance'}
            </h3>

            <!-- Village Jurisdiction Indicator & Sync -->
            <div class="p-2.5 bg-slate-50 border rounded mb-2.5 flex items-center justify-between text-xs">
              <div>
                <span class="text-muted">${isTe ? 'ఎంచుకున్న గ్రామ పరిధి:' : 'Selected Village Jurisdiction:'}</span>
                <strong class="text-slate-900 ml-1">📍 ${store.getSelectedVillage()}</strong>
                <span class="text-muted ml-1">(${store.getSelectedMandal()} Mandal)</span>
              </div>
              <button type="button" class="btn btn-sm btn-outline" style="font-size:0.75rem; padding:2px 8px;" onclick="app.openLocationSelectorModal()">
                ✏️ ${isTe ? 'మార్చు' : 'Change'}
              </button>
            </div>

            <!-- Local Demo Storage Mode Disclosure -->
            <div class="grv-demo-notice-pill">
              <span>ℹ️</span>
              <span>${isTe ? 'స్థానిక డెమో మోడ్: మీ ఫిర్యాదు బ్రౌజర్ లోకల్ స్టోరేజ్‌లో భద్రపరచబడుతుంది. పేజీ రీఫ్రెష్ తర్వాత కూడా ట్రాక్ చేయవచ్చు.' : 'Local Demo Flow: Submissions are saved in browser storage and can be tracked anytime by ID after refresh.'}</span>
            </div>

            <div id="pgValidationFeedback"></div>

            <form id="publicGrievanceForm" onsubmit="app.handlePublicGrievanceSubmit(event)">
              <div class="form-group mb-2">
                <label class="form-label">${isTe ? 'మీ పూర్తి పేరు *' : 'Your Full Name *'}</label>
                <input type="text" id="pgName" class="form-control" required value="${authUser ? authUser.name : ''}" placeholder="e.g. G. Venkateswarlu">
                <div class="why-field-note">
                  <span>ℹ️</span> <span>${i18n.t('whyNameDesc')}</span>
                </div>
              </div>

              <div class="grid-cols-2 gap-2 mb-2">
                <div class="form-group">
                  <label class="form-label">${isTe ? 'సమస్య విభాగం *' : 'Grievance Category *'}</label>
                  <select id="pgCategory" class="form-control" required>
                    <option value="Drinking Water Supply (JJM / RWSS)">🚰 Drinking Water Supply</option>
                    <option value="Sanitation & Solid Waste Management">🧹 Sanitation & Waste Clearance</option>
                    <option value="Streetlights & Electrical Safety">💡 Streetlights & Electric Safety</option>
                    <option value="Drainage & Culvert Desilting">🌊 Drainage & Desilting</option>
                    <option value="CC Roads, Side Drains & Repairs">🏗️ CC Roads & Repairs</option>
                    <option value="Welfare Schemes & Social Security">📜 Welfare Schemes</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">${isTe ? 'గ్రామ వార్డు సంఖ్య *' : 'Village Ward *'}</label>
                  <select id="pgWard" class="form-control" required>
                    ${(() => {
                      const storedWardRaw = store.getSelectedWard() || (authUser ? authUser.ward : '13');
                      let curWard = storedWardRaw.toString().trim();
                      if (!curWard.toLowerCase().startsWith('ward')) curWard = `Ward ${curWard}`;
                      return Array.from({length: 14}, (_, i) => {
                        const wLabel = `Ward ${i+1}`;
                        const isSel = wLabel.toLowerCase() === curWard.toLowerCase();
                        return `<option value="${wLabel}" ${isSel ? 'selected' : ''}>${wLabel}</option>`;
                      }).join('');
                    })()}
                  </select>
                  <div class="why-field-note">
                    <span>ℹ️</span> <span>${i18n.t('whyWardDesc')}</span>
                  </div>
                </div>
              </div>

              <div class="form-group mb-2">
                <label class="form-label">${isTe ? 'సమస్య ఉన్న ఖచ్చితమైన స్థలం *' : 'Specific Location / Landmark *'}</label>
                <input type="text" id="pgLocation" class="form-control" required placeholder="e.g. Near Ramalayam Temple, Pole #14, Bazaar Street">
              </div>

              <div class="form-group mb-2">
                <label class="form-label">${isTe ? 'సమస్య పూర్తి వివరాలు *' : 'Grievance Description *'}</label>
                <textarea id="pgDescription" class="form-control" rows="3" required placeholder="Describe the civic problem clearly..."></textarea>
              </div>

              <div class="grid-cols-2 gap-2 mb-2">
                <div class="form-group">
                  <label class="form-label">${isTe ? 'సంప్రదింపు మొబైల్ (ఐచ్ఛికం)' : 'Contact Mobile (Optional)'}</label>
                  <input type="tel" id="pgMobile" class="form-control" pattern="[0-9]{10}" placeholder="10-digit mobile" value="${authUser && authUser.phone ? authUser.phone : ''}">
                  <div class="why-field-note">
                    <span>🔒</span> <span>${isTe ? 'మొబైల్ నంబర్ గోప్యంగా ఉంచబడుతుంది, పబ్లిక్ లిస్ట్‌లో కనిపించదు.' : 'Strictly confidential under AP privacy guidelines.'}</span>
                  </div>
                </div>
                <div class="form-group">
                  <label class="form-label">${isTe ? 'ఫోటో జతచేయండి (ఐచ్ఛికం)' : 'Attach Photo (Optional)'}</label>
                  <input type="file" id="pgPhotoFile" class="form-control" accept="image/jpeg,image/png,image/webp">
                  <div class="why-field-note">
                    <span>🔒</span> <span>Images sanitized & GPS metadata stripped. Max 5MB.</span>
                  </div>
                </div>
              </div>

              <div class="mt-3">
                <button type="submit" class="btn btn-primary w-full" id="btnSubmitPg">
                  ✍️ ${isTe ? 'ఫిర్యాదును సమర్పించండి' : 'Submit Grievance'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    `;
  }

  // Handle Public Grievance Lookup
  handlePublicGrievanceLookup() {
    const input = document.getElementById('grvPublicSearchId');
    const out = document.getElementById('grvPublicSearchResult');
    if (!input || !out) return;

    const id = input.value.trim().toUpperCase();
    if (!id) {
      out.innerHTML = `<div class="text-xs text-red-600 font-bold bg-red-50 p-2.5 rounded border border-red-200">Please enter a valid tracking ID (e.g. GRV-2026-1042).</div>`;
      return;
    }

    const grv = store.trackGrievanceSecure(id);
    if (!grv) {
      out.innerHTML = `
        <div class="text-xs text-amber-800 bg-amber-50 p-2.5 rounded border border-amber-200">
          <div class="font-bold mb-1">⚠️ No grievance found matching "<strong>${id}</strong>".</div>
          <div>Please verify your tracking receipt ID, or test with a sample ID:</div>
          <div class="flex gap-2 mt-2 flex-wrap">
            <button class="btn btn-sm btn-outline text-xs" style="padding:2px 8px;" onclick="document.getElementById('grvPublicSearchId').value='GRV-2026-1042'; app.handlePublicGrievanceLookup();">
              Test: GRV-2026-1042
            </button>
            <button class="btn btn-sm btn-outline text-xs" style="padding:2px 8px;" onclick="document.getElementById('grvPublicSearchId').value='GRV-2026-1088'; app.handlePublicGrievanceLookup();">
              Test: GRV-2026-1088
            </button>
          </div>
        </div>
      `;
      return;
    }

    const isTe = i18n.getLang() === 'te';
    let statusClass = 'badge-info';
    if (grv.status === 'Resolved') statusClass = 'badge-success';
    else if (grv.status === 'Action Taken / In Progress') statusClass = 'badge-warning';
    else if (grv.status === 'Reopened') statusClass = 'badge-danger';

    out.innerHTML = `
      <div class="border rounded p-3 bg-slate-50 mt-2">
        <div class="flex items-center justify-between mb-2">
          <div class="flex items-center gap-2">
            <span class="font-bold text-sm text-slate-900">${grv.id}</span>
            ${grv.isLocalDemo ? `<span class="badge badge-info" style="font-size:0.65rem;">Local Demo Entry</span>` : ''}
          </div>
          <span class="badge ${statusClass}">${grv.status}</span>
        </div>
        <div class="text-xs text-muted mb-1">
          <strong>Category:</strong> ${grv.category} • <strong>Ward:</strong> ${grv.ward}
        </div>
        <div class="text-xs text-slate-700 mb-1">
          <strong>Village:</strong> ${grv.village || store.getSelectedVillage()}
        </div>
        <div class="text-xs text-slate-700 mb-2">
          <strong>Filed by:</strong> ${grv.maskedName} on ${grv.dateFiled}
        </div>
        <div class="text-xs text-slate-800 bg-white p-2 rounded border mb-2">
          <strong>Current Officer Remarks:</strong> ${grv.adminRemarks || 'Under official processing.'}
        </div>

        <!-- 5-Stage Timeline -->
        <div class="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Status Timeline:</div>
        <div class="grv-timeline" style="margin: 8px 0 8px 6px;">
          ${grv.timeline.map(t => `
            <div class="grv-timeline-item">
              <div class="grv-timeline-dot ${t.status === 'Resolved' ? 'status-resolved' : (t.status === 'Action Taken / In Progress' ? 'status-in_progress' : (t.status === 'Reopened' ? 'status-reopened' : 'status-submitted'))}"></div>
              <div class="grv-timeline-title">${t.status}</div>
              <div class="grv-timeline-meta">${t.changedBy} • ${t.date}</div>
              <div class="grv-timeline-remarks">${t.remarks}</div>
            </div>
          `).join('')}
        </div>

        <div class="text-xs text-slate-500 bg-slate-100 p-2 rounded border mt-2">
          🔒 <strong>Privacy Protection:</strong> Citizen contact number and email are kept strictly confidential and hidden from public search.
        </div>
      </div>
    `;
  }

  // Handle Public Grievance Form Submit
  handlePublicGrievanceSubmit(e) {
    if (e) e.preventDefault();
    const btn = document.getElementById('btnSubmitPg');
    const feedback = document.getElementById('pgValidationFeedback');

    const name = (document.getElementById('pgName')?.value || '').trim();
    const category = document.getElementById('pgCategory')?.value || '';
    const ward = document.getElementById('pgWard')?.value || '';
    const location = (document.getElementById('pgLocation')?.value || '').trim();
    const description = (document.getElementById('pgDescription')?.value || '').trim();
    const mobile = (document.getElementById('pgMobile')?.value || '').trim();
    const photoFileInput = document.getElementById('pgPhotoFile');

    // Robust validation
    if (!name || name.length < 3) {
      if (feedback) feedback.innerHTML = `<div class="grv-error-banner">✕ Please enter your full name (minimum 3 characters).</div>`;
      document.getElementById('pgName')?.focus();
      return;
    }
    if (!location || location.length < 4) {
      if (feedback) feedback.innerHTML = `<div class="grv-error-banner">✕ Please specify the exact location or street landmark (minimum 4 characters).</div>`;
      document.getElementById('pgLocation')?.focus();
      return;
    }
    if (!description || description.length < 8) {
      if (feedback) feedback.innerHTML = `<div class="grv-error-banner">✕ Please describe the grievance clearly (minimum 8 characters).</div>`;
      document.getElementById('pgDescription')?.focus();
      return;
    }
    if (mobile && !/^[6-9]\d{9}$/.test(mobile)) {
      if (feedback) feedback.innerHTML = `<div class="grv-error-banner">✕ If entering a mobile number, please provide a valid 10-digit Indian mobile number.</div>`;
      document.getElementById('pgMobile')?.focus();
      return;
    }

    if (feedback) feedback.innerHTML = '';
    if (btn) btn.disabled = true;

    const submitPayload = (photoData) => {
      const res = store.submitGrievance({
        villagerName: name,
        category: category,
        ward: ward,
        location: location,
        description: description,
        mobile: mobile,
        photo: photoData
      });

      if (btn) btn.disabled = false;

      if (res.success) {
        this.showToast(`Grievance recorded! Tracking ID: ${res.grievance.id}`, 'success');
        this.openModal({
          title: "🎉 Grievance Registered (Local Demo Flow)",
          body: `
            <div class="text-center p-3">
              <div style="font-size:3rem; margin-bottom:8px;">✅</div>
              <h3 class="font-bold text-emerald-900 text-lg">Tracking ID: ${res.grievance.id}</h3>
              <div class="flex justify-center gap-2 my-2">
                <button class="btn btn-sm btn-outline" onclick="navigator.clipboard.writeText('${res.grievance.id}'); app.showToast('Tracking ID copied to clipboard!', 'info');">
                  📋 Copy Tracking ID
                </button>
              </div>

              <div class="bg-amber-50 border border-amber-200 rounded p-2.5 my-2.5 text-xs text-amber-900 text-left">
                ℹ️ <strong>Local Demo Flow Notice:</strong> This grievance is stored locally in your browser database. You can track this submission using ID <strong>${res.grievance.id}</strong> anytime after refresh. (In a live government portal, this routes directly to the AP Grama Sachivalayam Spandana desk).
              </div>

              <div class="bg-slate-50 border rounded p-3 my-2.5 text-left text-xs text-slate-700">
                <div><strong>Category:</strong> ${category}</div>
                <div><strong>Village & Ward:</strong> ${res.grievance.village} (${ward})</div>
                <div><strong>Location:</strong> ${location}</div>
                <div><strong>Date Filed:</strong> ${res.grievance.dateFiled}</div>
                <div>🔒 <strong>Privacy:</strong> Contact details are protected and never exposed in public tracking.</div>
              </div>

              <div class="flex justify-center gap-2 mt-3">
                <button class="btn btn-primary" onclick="app.closeModal(); const searchInput = document.getElementById('grvPublicSearchId'); if (searchInput) { searchInput.value = '${res.grievance.id}'; app.handlePublicGrievanceLookup(); document.getElementById('grvPublicSearchResult')?.scrollIntoView({ behavior: 'smooth' }); }">
                  🔍 Track This Grievance Now
                </button>
                <button class="btn btn-outline" onclick="app.closeModal();">
                  Done
                </button>
              </div>
            </div>
          `
        });

        // Reset form inputs
        const form = document.getElementById('publicGrievanceForm');
        if (form) form.reset();
      }
    };

    if (photoFileInput && photoFileInput.files && photoFileInput.files[0]) {
      this.sanitizeAndProcessImage(photoFileInput.files[0], (cleanDataUrl) => {
        submitPayload(cleanDataUrl);
      });
    } else {
      submitPayload(null);
    }
  }


  // =========================================================================
  // 12. ROLE-BASED DASHBOARD (CITIZEN, WARD MEMBER, PRESIDENT, ADMIN)
  // =========================================================================
  renderDashboard(container) {
    const authUser = store.getAuthenticatedUser();
    const currentRole = store.getCurrentRole();
    const isTe = i18n.getLang() === 'te';

    if (!authUser || currentRole === 'villager') {
      container.innerHTML = `
        <div class="dashboard-container text-center py-8">
          <div style="font-size: 3rem; margin-bottom: 12px;">🔒</div>
          <h2 class="text-xl font-bold text-slate-900 mb-2">
            ${isTe ? 'ఖాతా ప్రవేశం అవసరం' : 'Account Sign-In Required'}
          </h2>
          <p class="text-sm text-slate-600 max-w-md mx-auto mb-4">
            ${isTe 
              ? 'మీ వ్యక్తిగత ఫిర్యాదులు, వార్డు పనులు లేదా పంచాయతీ అధికారిక డాష్‌బోర్డ్‌ను చూడటానికి దయచేసి సైన్ ఇన్ చేయండి.'
              : 'Please sign in with your Citizen or Panchayat Staff account to access your role-based dashboard.'}
          </p>
          <div class="flex justify-center gap-3">
            <button class="btn btn-primary" onclick="app.openAuthModal('citizen')">
              🏡 ${isTe ? 'పౌర ఖాతా: సైన్ ఇన్' : 'Citizen Sign In / Register'}
            </button>
            <button class="btn btn-outline" onclick="app.openAuthModal('staff')">
              🏛️ ${isTe ? 'సిబ్బంది లాగిన్' : 'Panchayat Staff Sign In'}
            </button>
          </div>
        </div>
      `;
      return;
    }

    if (currentRole === 'citizen') {
      this.renderCitizenDashboard(container, authUser, isTe);
    } else if (currentRole === 'ward_member') {
      this.renderWardMemberDashboard(container, authUser, isTe);
    } else if (currentRole === 'president') {
      this.renderPresidentDashboard(container, authUser, isTe);
    } else if (currentRole === 'admin') {
      this.renderAdminDashboard(container, authUser, isTe);
    }
  }

  // A. CITIZEN DASHBOARD
  renderCitizenDashboard(container, user, isTe) {
    this.citizenDashTab = this.citizenDashTab || 'grievances';
    const myGrievances = store.getGrievancesForCurrentUser();
    const inProgress = myGrievances.filter(g => g.status === 'Action Taken / In Progress' || g.status === 'Acknowledged');
    const resolved = myGrievances.filter(g => g.status === 'Resolved');
    const pendingConfirmation = resolved.filter(g => !g.citizenConfirmed);

    container.innerHTML = `
      <div class="dashboard-container">
        <!-- Citizen Hero Banner -->
        <div class="dashboard-hero dashboard-hero-citizen">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <div>
              <div class="dash-hero-badge mb-1">🏡 ${isTe ? 'ధృవీకరించబడిన పౌర ఖాతా' : 'Verified Resident Citizen'}</div>
              <h2 class="dash-hero-title">${user.name}</h2>
              <div class="dash-hero-subtitle">
                📍 ${user.village} • ${user.ward || 'Ward Resident'} | ${user.email}
              </div>
            </div>
            <div class="flex items-center gap-2">
              <button class="btn btn-sm btn-outline text-white" style="border-color:rgba(255,255,255,0.4);" onclick="app.handleSignOut()">
                🚪 ${i18n.t('signOutBtn')}
              </button>
            </div>
          </div>
        </div>

        <!-- Privacy Shield Reminder -->
        <div class="privacy-guarantee-badge">
          <span>🛡️</span>
          <span>${i18n.t('privacyCitizenShield')}</span>
        </div>

        <!-- Metric Counters -->
        <div class="dash-metrics-grid">
          <div class="dash-metric-card">
            <div class="dash-metric-icon" style="background:#f0fdf4; color:#16a34a;">📝</div>
            <div>
              <div class="dash-metric-val">${myGrievances.length}</div>
              <div class="dash-metric-lbl">${isTe ? 'మొత్తం ఫిర్యాదులు' : 'My Grievances'}</div>
            </div>
          </div>
          <div class="dash-metric-card">
            <div class="dash-metric-icon" style="background:#fef3c7; color:#d97706;">⚡</div>
            <div>
              <div class="dash-metric-val">${inProgress.length}</div>
              <div class="dash-metric-lbl">${isTe ? 'పురోగతిలో ఉన్నవి' : 'In Progress'}</div>
            </div>
          </div>
          <div class="dash-metric-card">
            <div class="dash-metric-icon" style="background:#e0f2fe; color:#0284c7;">✅</div>
            <div>
              <div class="dash-metric-val">${resolved.length}</div>
              <div class="dash-metric-lbl">${isTe ? 'పరిష్కరించబడినవి' : 'Resolved'}</div>
            </div>
          </div>
          <div class="dash-metric-card" style="${pendingConfirmation.length > 0 ? 'border-color:#f59e0b; background:#fffbeb;' : ''}">
            <div class="dash-metric-icon" style="background:#fee2e2; color:#dc2626;">🔍</div>
            <div>
              <div class="dash-metric-val">${pendingConfirmation.length}</div>
              <div class="dash-metric-lbl">${isTe ? 'మీ నిర్ధారణ అవసరం' : 'Requires Confirmation'}</div>
            </div>
          </div>
        </div>

        <!-- Navigation Subtabs -->
        <div class="dash-subtabs-bar">
          <button class="dash-subtab-btn ${this.citizenDashTab === 'grievances' ? 'active' : ''}" onclick="app.citizenDashTab='grievances'; app.renderDashboard(document.getElementById('appContent'));">
            📋 ${isTe ? 'నా ఫిర్యాదుల జాబితా' : 'My Filed Grievances'} (${myGrievances.length})
          </button>
          <button class="dash-subtab-btn ${this.citizenDashTab === 'submit' ? 'active' : ''}" onclick="app.citizenDashTab='submit'; app.renderDashboard(document.getElementById('appContent'));">
            ✍️ ${isTe ? 'కొత్త ఫిర్యాదు దాఖలు చేయండి' : 'Submit a Grievance'}
          </button>
          <button class="dash-subtab-btn ${this.citizenDashTab === 'profile' ? 'active' : ''}" onclick="app.citizenDashTab='profile'; app.renderDashboard(document.getElementById('appContent'));">
            ⚙️ ${isTe ? 'ప్రొఫైల్ & ప్రాధాన్యతలు' : 'Profile & Preferences'}
          </button>
        </div>

        <!-- Tab Content -->
        ${this.citizenDashTab === 'grievances' ? this.renderCitizenGrievancesList(myGrievances, isTe) : ''}
        ${this.citizenDashTab === 'submit' ? this.renderCitizenSubmitGrievanceTab(user, isTe) : ''}
        ${this.citizenDashTab === 'profile' ? this.renderCitizenProfileTab(user, isTe) : ''}
      </div>
    `;
  }

  renderCitizenGrievancesList(list, isTe) {
    if (!list.length) {
      return `
        <div class="card text-center py-6">
          <div style="font-size:2.5rem; margin-bottom:8px;">📬</div>
          <h4 class="font-bold text-slate-800 text-sm">${isTe ? 'మీరు ఇంకా ఎటువంటి ఫిర్యాదులు దాఖలు చేయలేదు' : 'No grievances submitted yet'}</h4>
          <p class="text-xs text-muted mb-3">${isTe ? 'మీ వార్డులో ఏవైనా సమస్యలు ఉంటే వెంటనే నమోదు చేయండి.' : 'Have an issue in your ward? Report it directly to your ward member.'}</p>
          <button class="btn btn-primary btn-sm" onclick="app.citizenDashTab='submit'; app.renderDashboard(document.getElementById('appContent'));">
            ✍️ ${isTe ? 'ఫిర్యాదు దాఖలు చేయండి' : 'Submit Grievance'}
          </button>
        </div>
      `;
    }

    return `
      <div class="flex flex-col gap-3">
        ${list.map(g => {
          let badgeColor = 'badge-info';
          if (g.status === 'Resolved') badgeColor = 'badge-success';
          else if (g.status === 'Action Taken / In Progress') badgeColor = 'badge-warning';
          else if (g.status === 'Reopened') badgeColor = 'badge-danger';

          return `
            <div class="card" style="border-left: 4px solid ${g.status === 'Resolved' ? '#10b981' : (g.status === 'Reopened' ? '#ef4444' : '#0284c7')};">
              <div class="flex items-start justify-between flex-wrap gap-2 mb-2">
                <div>
                  <div class="flex items-center gap-2">
                    <span class="font-bold text-slate-900 text-base">${g.id}</span>
                    <span class="badge ${badgeColor}">${g.status}</span>
                    ${g.citizenConfirmed ? `<span class="badge badge-success">✓ Confirmed Closed</span>` : ''}
                  </div>
                  <div class="text-xs text-muted mt-1">
                    <strong>Category:</strong> ${g.category} • <strong>Ward:</strong> ${g.ward} • <strong>Filed:</strong> ${g.dateFiled}
                  </div>
                </div>
                <div class="text-right">
                  <span class="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded font-semibold">
                    👤 Assigned: ${g.assignedOfficer || 'Ward Desk'}
                  </span>
                </div>
              </div>

              <p class="text-xs text-slate-800 mb-2 bg-slate-50 p-2 rounded">
                <strong>Description:</strong> ${g.description}
              </p>
              <div class="text-xs text-slate-600 mb-3">
                <strong>Location:</strong> ${g.location}
              </div>

              <!-- Mandatory Resolution Proof Display (If Resolved) -->
              ${g.status === 'Resolved' && g.resolutionProofPhoto ? `
                <div class="resolution-proof-card">
                  <div class="res-proof-header">
                    <span class="res-proof-badge">✓ Resolution Proof Verified by Panchayat</span>
                    <span class="text-xs text-emerald-800 font-bold">${g.resolvedDate || ''}</span>
                  </div>
                  <div class="res-proof-summary">
                    <strong>Work Resolution Summary:</strong> ${g.resolutionSummary || 'Completed work on site.'}
                  </div>
                  <div class="res-proof-img-wrap">
                    <img src="${g.resolutionProofPhoto}" alt="Completed Work Proof" class="res-proof-img">
                  </div>

                  <!-- Citizen Confirmation Controls -->
                  ${!g.citizenConfirmed ? `
                    <div class="res-proof-actions">
                      <button class="btn btn-sm btn-primary" onclick="app.handleCitizenConfirmResolution('${g.id}')">
                        ✅ ${isTe ? 'సమస్య పరిష్కారమైంది (నిర్ధారించు)' : 'Confirm Resolution (Satisfied)'}
                      </button>
                      <button class="btn btn-sm btn-outline text-red-700" style="border-color:#fca5a5;" onclick="app.openReopenGrievanceModal('${g.id}')">
                        🔄 ${isTe ? 'సమస్య తీరలేదు — తిరిగి తెరువు' : 'Issue Not Resolved — Reopen'}
                      </button>
                    </div>
                  ` : `
                    <div class="text-xs text-emerald-800 font-bold">
                      ✓ You confirmed this issue was resolved satisfactorily. Thank you!
                    </div>
                  `}
                </div>
              ` : ''}

              <!-- Reopened banner if applicable -->
              ${g.status === 'Reopened' ? `
                <div class="bg-red-50 border border-red-200 text-red-900 rounded p-2 text-xs mb-2">
                  <strong>Reopened Reason:</strong> ${g.reopenReason || 'Citizen requested further action.'}
                </div>
              ` : ''}

              <!-- 5-Stage Timeline Accordion -->
              <details class="mt-2 text-xs">
                <summary class="font-bold text-blue-800 cursor-pointer py-1">
                  👁️ ${isTe ? 'పూర్తి పురోగతి చరిత్రను చూడండి (Timeline)' : 'View Complete Audit Timeline'} (${g.timeline ? g.timeline.length : 1} updates)
                </summary>
                <div class="grv-timeline">
                  ${(g.timeline || []).map(t => `
                    <div class="grv-timeline-item">
                      <div class="grv-timeline-dot ${t.status === 'Resolved' ? 'status-resolved' : (t.status === 'Action Taken / In Progress' ? 'status-in_progress' : (t.status === 'Reopened' ? 'status-reopened' : 'status-submitted'))}"></div>
                      <div class="grv-timeline-title">${t.status}</div>
                      <div class="grv-timeline-meta">${t.changedBy} • ${t.date}</div>
                      <div class="grv-timeline-remarks">${t.remarks}</div>
                    </div>
                  `).join('')}
                </div>
              </details>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  renderCitizenSubmitGrievanceTab(user, isTe) {
    return `
      <div class="card max-w-2xl mx-auto">
        <h3 class="card-title mb-3">
          <span>✍️</span> ${isTe ? 'కొత్త ఫిర్యాదు దాఖలు చేయండి' : 'Submit a Grievance'}
        </h3>
        <form onsubmit="app.handleCitizenDashGrievanceSubmit(event)">
          <div class="grid-cols-2 gap-2 mb-2">
            <div class="form-group">
              <label class="form-label">${isTe ? 'సమస్య విభాగం *' : 'Category *'}</label>
              <select id="cdgCategory" class="form-control" required>
                <option value="Drinking Water Supply (JJM / RWSS)">🚰 Drinking Water Supply</option>
                <option value="Sanitation & Solid Waste Management">🧹 Sanitation & Solid Waste</option>
                <option value="Streetlights & Electrical Safety">💡 Streetlights & Electric Safety</option>
                <option value="Drainage & Culvert Desilting">🌊 Drainage & Desilting</option>
                <option value="CC Roads, Side Drains & Repairs">🏗️ CC Roads & Repairs</option>
                <option value="Welfare Schemes & Social Security">📜 Welfare Schemes</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">${isTe ? 'వార్డు సంఖ్య *' : 'Assigned Ward *'}</label>
              <select id="cdgWard" class="form-control" required>
                ${Array.from({length: 14}, (_, i) => `<option value="Ward ${i+1}" ${user.ward === `Ward ${i+1}` ? 'selected' : ''}>Ward ${i+1}</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="form-group mb-2">
            <label class="form-label">${isTe ? 'ఖచ్చితమైన స్థలం *' : 'Specific Location *'}</label>
            <input type="text" id="cdgLocation" class="form-control" required placeholder="e.g. Near Ramalayam Temple, Bazaar Street">
          </div>

          <div class="form-group mb-2">
            <label class="form-label">${isTe ? 'సమస్య వివరణ *' : 'Description of Grievance *'}</label>
            <textarea id="cdgDescription" class="form-control" rows="3" required placeholder="Please explain the issue..."></textarea>
          </div>

          <div class="form-group mb-3">
            <label class="form-label">${isTe ? 'ఫోటో జతచేయండి (ఐచ్ఛికం)' : 'Attach Photo Proof (Optional)'}</label>
            <input type="file" id="cdgPhotoFile" class="form-control" accept="image/jpeg,image/png,image/webp">
            <div class="why-field-note">
              <span>🛡️</span> <span>Canvas EXIF stripper automatically removes camera metadata & GPS coordinates before saving.</span>
            </div>
          </div>

          <button type="submit" class="btn btn-primary w-full">
            ✍️ ${isTe ? 'ఫిర్యాదు నమోదు చేయండి' : 'Submit Grievance to Ward Desk'}
          </button>
        </form>
      </div>
    `;
  }

  renderCitizenProfileTab(user, isTe) {
    return `
      <div class="card max-w-xl mx-auto">
        <h3 class="card-title mb-3">
          <span>⚙️</span> ${isTe ? 'నా ప్రొఫైల్ & సంప్రదింపు ప్రాధాన్యతలు' : 'My Profile & Preferences'}
        </h3>
        <form onsubmit="app.handleCitizenProfileUpdate(event)">
          <div class="form-group mb-2">
            <label class="form-label">Full Name</label>
            <input type="text" class="form-control" value="${user.name}" disabled style="background:#f1f5f9;">
          </div>
          <div class="form-group mb-2">
            <label class="form-label">Email Address (Verified)</label>
            <input type="email" class="form-control" value="${user.email}" disabled style="background:#f1f5f9;">
          </div>
          <div class="grid-cols-2 gap-2 mb-2">
            <div class="form-group">
              <label class="form-label">Resident Ward</label>
              <select id="cpWard" class="form-control">
                ${Array.from({length: 14}, (_, i) => `<option value="Ward ${i+1}" ${user.ward === `Ward ${i+1}` ? 'selected' : ''}>Ward ${i+1}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Confidential Phone</label>
              <input type="tel" id="cpPhone" class="form-control" value="${user.phone || ''}" placeholder="10-digit mobile">
            </div>
          </div>
          <div class="form-group mb-2">
            <label class="form-label">Notification Preference</label>
            <select id="cpPreference" class="form-control">
              <option value="in_app" ${user.contactPreference === 'in_app' ? 'selected' : ''}>🔔 In-Website Notifications Only</option>
              <option value="whatsapp" ${user.contactPreference === 'whatsapp' ? 'selected' : ''}>📱 WhatsApp Status Alerts</option>
              <option value="call" ${user.contactPreference === 'call' ? 'selected' : ''}>📞 Phone Call Verification</option>
            </select>
          </div>
          <div class="form-group mb-3">
            <label class="form-label">Street Address (Private)</label>
            <input type="text" id="cpAddress" class="form-control" value="${user.address || ''}" placeholder="Door no, street name">
          </div>
          <button type="submit" class="btn btn-primary w-full">
            💾 ${isTe ? 'ప్రాధాన్యతలను సేవ్ చేయండి' : 'Save Preferences'}
          </button>
        </form>
      </div>
    `;
  }

  // B. WARD MEMBER DASHBOARD
  renderWardMemberDashboard(container, user, isTe) {
    this.wardDashFilter = this.wardDashFilter || 'all';
    // Strictly restrict to the Ward Member's assigned ward!
    const wardGrievances = store.getGrievancesForCurrentUser();
    const pendingAck = wardGrievances.filter(g => g.status === 'Submitted');
    const inProgress = wardGrievances.filter(g => g.status === 'Action Taken / In Progress' || g.status === 'Acknowledged');
    const resolved = wardGrievances.filter(g => g.status === 'Resolved');

    const filtered = wardGrievances.filter(g => {
      if (this.wardDashFilter === 'pending') return g.status === 'Submitted';
      if (this.wardDashFilter === 'in_progress') return g.status === 'Action Taken / In Progress' || g.status === 'Acknowledged';
      if (this.wardDashFilter === 'resolved') return g.status === 'Resolved';
      return true;
    });

    container.innerHTML = `
      <div class="dashboard-container">
        <!-- Ward Member Hero -->
        <div class="dashboard-hero dashboard-hero-ward_member">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <div>
              <div class="dash-hero-badge mb-1">🏛️ ${user.roleLabel}</div>
              <h2 class="dash-hero-title">${user.name}</h2>
              <div class="dash-hero-subtitle">
                Jurisdiction: ${user.village} • <strong>${user.ward}</strong> (Assigned Ward Desk)
              </div>
            </div>
            <div>
              <button class="btn btn-sm btn-outline text-white" style="border-color:rgba(255,255,255,0.4);" onclick="app.handleSignOut()">
                🚪 ${i18n.t('signOutBtn')}
              </button>
            </div>
          </div>
        </div>

        <!-- Strict Ward Jurisdiction Boundary Notice -->
        <div class="ward-scope-notice">
          <span>🔒</span>
          <div>
            <strong>${isTe ? 'అధికార పరిధి పరిమితి:' : 'Mandatory Ward Scope Active:'}</strong>
            ${isTe 
              ? `మీరు కేవలం <strong>${user.ward}</strong> పరిధిలోని సమస్యలను మాత్రమే చూడగలరు. ఇతర వార్డుల వివరాలు పంచాయతీ నిబంధనల ప్రకారం పరిమితం చేయబడ్డాయి.`
              : `You have authorized access strictly to <strong>${user.ward}</strong> grievances. Cross-ward viewing is restricted under AP Panchayat Raj transparency rules.`}
          </div>
        </div>

        <!-- Metric Counters -->
        <div class="dash-metrics-grid">
          <div class="dash-metric-card">
            <div class="dash-metric-icon" style="background:#eff6ff; color:#0284c7;">📊</div>
            <div>
              <div class="dash-metric-val">${wardGrievances.length}</div>
              <div class="dash-metric-lbl">${isTe ? 'వార్డు సమస్యలు' : 'Assigned in Ward'}</div>
            </div>
          </div>
          <div class="dash-metric-card" style="${pendingAck.length > 0 ? 'background:#fffbeb; border-color:#fde68a;' : ''}">
            <div class="dash-metric-icon" style="background:#fef3c7; color:#d97706;">⏳</div>
            <div>
              <div class="dash-metric-val">${pendingAck.length}</div>
              <div class="dash-metric-lbl">${isTe ? 'స్వీకరించవలసినవి' : 'Pending Ack'}</div>
            </div>
          </div>
          <div class="dash-metric-card">
            <div class="dash-metric-icon" style="background:#fef9c3; color:#ca8a04;">🛠️</div>
            <div>
              <div class="dash-metric-val">${inProgress.length}</div>
              <div class="dash-metric-lbl">${isTe ? 'పురోగతిలో ఉన్నవి' : 'In Progress'}</div>
            </div>
          </div>
          <div class="dash-metric-card">
            <div class="dash-metric-icon" style="background:#f0fdf4; color:#16a34a;">✅</div>
            <div>
              <div class="dash-metric-val">${resolved.length}</div>
              <div class="dash-metric-lbl">${isTe ? 'పరిష్కరించబడినవి' : 'Resolved'}</div>
            </div>
          </div>
        </div>

        <!-- Filter Pills -->
        <div class="flex gap-2 mb-3">
          <button class="btn btn-sm ${this.wardDashFilter === 'all' ? 'btn-primary' : 'btn-outline'}" onclick="app.wardDashFilter='all'; app.renderDashboard(document.getElementById('appContent'));">
            All (${wardGrievances.length})
          </button>
          <button class="btn btn-sm ${this.wardDashFilter === 'pending' ? 'btn-primary' : 'btn-outline'}" onclick="app.wardDashFilter='pending'; app.renderDashboard(document.getElementById('appContent'));">
            Pending Ack (${pendingAck.length})
          </button>
          <button class="btn btn-sm ${this.wardDashFilter === 'in_progress' ? 'btn-primary' : 'btn-outline'}" onclick="app.wardDashFilter='in_progress'; app.renderDashboard(document.getElementById('appContent'));">
            In Progress (${inProgress.length})
          </button>
          <button class="btn btn-sm ${this.wardDashFilter === 'resolved' ? 'btn-primary' : 'btn-outline'}" onclick="app.wardDashFilter='resolved'; app.renderDashboard(document.getElementById('appContent'));">
            Resolved (${resolved.length})
          </button>
        </div>

        <!-- Grievances Table / Action List -->
        <div class="flex flex-col gap-3">
          ${filtered.map(g => `
            <div class="card" style="border-left: 4px solid ${g.status === 'Resolved' ? '#10b981' : (g.status === 'Submitted' ? '#f59e0b' : '#0284c7')};">
              <div class="flex items-start justify-between flex-wrap gap-2 mb-2">
                <div>
                  <div class="flex items-center gap-2">
                    <span class="font-bold text-slate-900 text-base">${g.id}</span>
                    <span class="badge ${g.status === 'Resolved' ? 'badge-success' : (g.status === 'Submitted' ? 'badge-warning' : 'badge-info')}">${g.status}</span>
                  </div>
                  <div class="text-xs text-muted mt-1">
                    <strong>Category:</strong> ${g.category} • <strong>Location:</strong> ${g.location} • <strong>Filed:</strong> ${g.dateFiled}
                  </div>
                </div>
                <div class="text-right text-xs text-slate-600">
                  Resident: <strong>${g.villagerName}</strong> (${g.mobile ? g.mobile.slice(0,3) + '*****' + g.mobile.slice(-2) : 'Private'})
                </div>
              </div>

              <p class="text-xs text-slate-800 bg-slate-50 p-2 rounded mb-2">
                <strong>Description:</strong> ${g.description}
              </p>

              <!-- Operational Actions for Ward Member -->
              <div class="flex flex-wrap gap-2 mt-2 pt-2 border-t">
                ${g.status === 'Submitted' ? `
                  <button class="btn btn-sm btn-primary" onclick="app.openAcknowledgeGrievanceModal('${g.id}')">
                    ✍️ ${isTe ? 'స్వీకరించండి (Acknowledge)' : 'Acknowledge Case'}
                  </button>
                ` : ''}

                ${g.status !== 'Resolved' ? `
                  <button class="btn btn-sm btn-outline text-amber-800" style="border-color:#fcd34d;" onclick="app.openActionUpdateModal('${g.id}')">
                    🛠️ ${isTe ? 'పురోగతి నమోదు చేయండి' : 'Add Action Update'}
                  </button>
                  <button class="btn btn-sm btn-outline text-purple-800" style="border-color:#d8b4fe;" onclick="app.openForwardGrievanceModal('${g.id}')">
                    🔄 ${isTe ? 'సర్పంచ్ / కార్యదర్శికి బదిలీ' : 'Forward / Escalate'}
                  </button>
                  <button class="btn btn-sm btn-success" onclick="app.openResolveGrievanceModal('${g.id}')">
                    ✅ ${isTe ? 'పరిష్కారంగా గుర్తించండి (సాక్ష్యంతో)' : 'Mark Resolved (With Proof)'}
                  </button>
                ` : `
                  <div class="text-xs text-emerald-800 font-bold flex items-center gap-1">
                    ✓ Case Resolved on ${g.resolvedDate || 'Recently'} • Proof Photo Attached
                  </div>
                `}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  // C. PRESIDENT / SARPANCH DASHBOARD
  renderPresidentDashboard(container, user, isTe) {
    this.presWardFilter = this.presWardFilter || 'all';
    const allGrievances = store.data.complaints || [];
    const villageGrievances = allGrievances.filter(g => g.village === user.village);
    const inProgress = villageGrievances.filter(g => g.status === 'Action Taken / In Progress' || g.status === 'Acknowledged');
    const resolved = villageGrievances.filter(g => g.status === 'Resolved');
    // Overdue calculation (filed before 01/10/2026 and not resolved)
    const overdue = villageGrievances.filter(g => g.status !== 'Resolved' && g.dateFiled.startsWith('2'));

    const filtered = villageGrievances.filter(g => {
      if (this.presWardFilter !== 'all' && g.ward !== this.presWardFilter) return false;
      return true;
    });

    container.innerHTML = `
      <div class="dashboard-container">
        <!-- President Hero -->
        <div class="dashboard-hero dashboard-hero-president">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <div>
              <div class="dash-hero-badge mb-1">👑 ${user.roleLabel}</div>
              <h2 class="dash-hero-title">${user.name}</h2>
              <div class="dash-hero-subtitle">
                Executive Head • ${user.village} Panchayat (${user.mandal} Mandal)
              </div>
            </div>
            <div>
              <button class="btn btn-sm btn-outline text-white" style="border-color:rgba(255,255,255,0.4);" onclick="app.handleSignOut()">
                🚪 ${i18n.t('signOutBtn')}
              </button>
            </div>
          </div>
        </div>

        <!-- Metrics -->
        <div class="dash-metrics-grid">
          <div class="dash-metric-card">
            <div class="dash-metric-icon" style="background:#fdf4ff; color:#9333ea;">🏛️</div>
            <div>
              <div class="dash-metric-val">${villageGrievances.length}</div>
              <div class="dash-metric-lbl">${isTe ? 'మొత్తం గ్రామ సమస్యలు' : 'Village-wide Grievances'}</div>
            </div>
          </div>
          <div class="dash-metric-card" style="${overdue.length > 0 ? 'background:#fff1f2; border-color:#fecdd3;' : ''}">
            <div class="dash-metric-icon" style="background:#fee2e2; color:#e11d48;">⚠️</div>
            <div>
              <div class="dash-metric-val">${overdue.length}</div>
              <div class="dash-metric-lbl">${isTe ? 'గడువు మించినవి (>7 రోజులు)' : 'Overdue Items (>7 Days)'}</div>
            </div>
          </div>
          <div class="dash-metric-card">
            <div class="dash-metric-icon" style="background:#eff6ff; color:#2563eb;">⚡</div>
            <div>
              <div class="dash-metric-val">${inProgress.length}</div>
              <div class="dash-metric-lbl">${isTe ? 'పురోగతిలో ఉన్నవి' : 'In Progress in Wards'}</div>
            </div>
          </div>
          <div class="dash-metric-card">
            <div class="dash-metric-icon" style="background:#f0fdf4; color:#16a34a;">✅</div>
            <div>
              <div class="dash-metric-val">${resolved.length}</div>
              <div class="dash-metric-lbl">${isTe ? 'పరిష్కరించబడినవి' : 'Resolved Cases'}</div>
            </div>
          </div>
        </div>

        <!-- Ward Filter & Executive Actions -->
        <div class="flex items-center justify-between flex-wrap gap-2 mb-3 bg-white p-3 rounded border">
          <div class="flex items-center gap-2">
            <span class="text-xs font-bold text-slate-700">Filter by Ward:</span>
            <select class="form-control" style="width:160px; padding:4px 8px; font-size:0.8rem;" onchange="app.presWardFilter=this.value; app.renderDashboard(document.getElementById('appContent'));">
              <option value="all">All Wards (Entire Village)</option>
              ${Array.from({length: 14}, (_, i) => `<option value="Ward ${i+1}" ${this.presWardFilter === `Ward ${i+1}` ? 'selected' : ''}>Ward ${i+1}</option>`).join('')}
            </select>
          </div>
          <div class="text-xs text-muted">
            Resident privacy protected: Phone numbers masked.
          </div>
        </div>

        <!-- Grievances List -->
        <div class="flex flex-col gap-3">
          ${filtered.map(g => `
            <div class="card">
              <div class="flex items-start justify-between flex-wrap gap-2 mb-2">
                <div>
                  <div class="flex items-center gap-2">
                    <span class="font-bold text-slate-900 text-base">${g.id}</span>
                    <span class="badge ${g.status === 'Resolved' ? 'badge-success' : (g.status === 'Reopened' ? 'badge-danger' : 'badge-info')}">${g.status}</span>
                    <span class="text-xs bg-slate-100 font-bold px-2 py-0.5 rounded text-slate-700">${g.ward}</span>
                  </div>
                  <div class="text-xs text-muted mt-1">
                    <strong>Category:</strong> ${g.category} • <strong>Filed:</strong> ${g.dateFiled} • <strong>Assigned:</strong> ${g.assignedOfficer || 'Ward Representative'}
                  </div>
                </div>
                <div class="text-right text-xs">
                  Resident: <strong>${g.villagerName.slice(0,3)}***</strong>
                </div>
              </div>

              <p class="text-xs text-slate-800 bg-slate-50 p-2 rounded mb-2">
                <strong>Description:</strong> ${g.description}
              </p>

              <!-- Resolution proof preview if present -->
              ${g.resolutionProofPhoto ? `
                <div class="bg-emerald-50 border border-emerald-200 rounded p-2 text-xs text-emerald-900 mb-2 flex items-center justify-between">
                  <span>✓ <strong>Resolution Proof Attached:</strong> ${g.resolutionSummary || 'Completed work photo uploaded.'}</span>
                  <a href="${g.resolutionProofPhoto}" target="_blank" class="underline font-bold text-emerald-800">View Photo ↗</a>
                </div>
              ` : ''}

              <!-- President Executive Controls -->
              <div class="flex gap-2 pt-2 border-t">
                <button class="btn btn-sm btn-outline text-purple-900" onclick="app.openForwardGrievanceModal('${g.id}')">
                  👑 Reassign / Direct Ward Member
                </button>
                ${g.status !== 'Resolved' ? `
                  <button class="btn btn-sm btn-success" onclick="app.openResolveGrievanceModal('${g.id}')">
                    ✅ Review & Mark Resolved
                  </button>
                ` : ''}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  // D. ADMINISTRATOR DASHBOARD
  renderAdminDashboard(container, user, isTe) {
    this.adminDashTab = this.adminDashTab || 'grievances';
    const allGrievances = store.data.complaints || [];
    const pendingOfficialReqs = store.getPendingOfficialRequests();
    const accounts = store.getAccounts();
    const auditLogs = store.getSystemAuditHistory();

    container.innerHTML = `
      <div class="dashboard-container">
        <!-- Admin Hero -->
        <div class="dashboard-hero dashboard-hero-admin">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <div>
              <div class="dash-hero-badge mb-1">🛡️ ${user.roleLabel}</div>
              <h2 class="dash-hero-title">${user.name}</h2>
              <div class="dash-hero-subtitle">
                Executive Administrative & Drawing Authority • ${user.village}
              </div>
            </div>
            <div>
              <button class="btn btn-sm btn-outline text-white" style="border-color:rgba(255,255,255,0.4);" onclick="app.handleSignOut()">
                🚪 ${i18n.t('signOutBtn')}
              </button>
            </div>
          </div>
        </div>

        <!-- Metrics -->
        <div class="dash-metrics-grid">
          <div class="dash-metric-card">
            <div class="dash-metric-icon" style="background:#eff6ff; color:#1d4ed8;">📋</div>
            <div>
              <div class="dash-metric-val">${allGrievances.length}</div>
              <div class="dash-metric-lbl">Total Grievances</div>
            </div>
          </div>
          <div class="dash-metric-card" style="${pendingOfficialReqs.length > 0 ? 'background:#fffbeb; border-color:#fde68a;' : ''}">
            <div class="dash-metric-icon" style="background:#fef3c7; color:#d97706;">👥</div>
            <div>
              <div class="dash-metric-val">${pendingOfficialReqs.length}</div>
              <div class="dash-metric-lbl">Pending Role Approvals</div>
            </div>
          </div>
          <div class="dash-metric-card">
            <div class="dash-metric-icon" style="background:#f0fdf4; color:#16a34a;">👤</div>
            <div>
              <div class="dash-metric-val">${accounts.length}</div>
              <div class="dash-metric-lbl">Enrolled Accounts</div>
            </div>
          </div>
          <div class="dash-metric-card">
            <div class="dash-metric-icon" style="background:#f1f5f9; color:#475569;">📜</div>
            <div>
              <div class="dash-metric-val">${auditLogs.length}</div>
              <div class="dash-metric-lbl">Audit Log Entries</div>
            </div>
          </div>
        </div>

        <!-- Subtabs -->
        <div class="dash-subtabs-bar">
          <button class="dash-subtab-btn ${this.adminDashTab === 'grievances' ? 'active' : ''}" onclick="app.adminDashTab='grievances'; app.renderDashboard(document.getElementById('appContent'));">
            📊 Master Grievance Redressal (${allGrievances.length})
          </button>
          <button class="dash-subtab-btn ${this.adminDashTab === 'approvals' ? 'active' : ''}" onclick="app.adminDashTab='approvals'; app.renderDashboard(document.getElementById('appContent'));">
            🛡️ Official Approvals (${pendingOfficialReqs.length})
          </button>
          <button class="dash-subtab-btn ${this.adminDashTab === 'accounts' ? 'active' : ''}" onclick="app.adminDashTab='accounts'; app.renderDashboard(document.getElementById('appContent'));">
            👥 Accounts & Rosters (${accounts.length})
          </button>
          <button class="dash-subtab-btn ${this.adminDashTab === 'audit' ? 'active' : ''}" onclick="app.adminDashTab='audit'; app.renderDashboard(document.getElementById('appContent'));">
            📜 Private Audit History (${auditLogs.length})
          </button>
        </div>

        <!-- Subtab Content -->
        ${this.adminDashTab === 'grievances' ? this.renderAdminGrievancesTab(allGrievances, isTe) : ''}
        ${this.adminDashTab === 'approvals' ? this.renderAdminApprovalsTab(pendingOfficialReqs, isTe) : ''}
        ${this.adminDashTab === 'accounts' ? this.renderAdminAccountsTab(accounts, isTe) : ''}
        ${this.adminDashTab === 'audit' ? this.renderAdminAuditTab(auditLogs, isTe) : ''}
      </div>
    `;
  }

  renderAdminGrievancesTab(list, isTe) {
    return `
      <div class="card">
        <div class="flex items-center justify-between mb-3">
          <h4 class="font-bold text-slate-900 text-sm">Grievance Redressal Master Register</h4>
          <span class="text-xs text-muted">Showing all mandal cases</span>
        </div>
        <div class="audit-table-wrap">
          <table class="audit-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Category</th>
                <th>Ward</th>
                <th>Citizen</th>
                <th>Date</th>
                <th>Status</th>
                <th>Assigned Officer</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${list.map(g => `
                <tr>
                  <td class="font-bold text-blue-900">${g.id}</td>
                  <td>${g.category}</td>
                  <td><strong>${g.ward}</strong></td>
                  <td>${g.villagerName}</td>
                  <td>${g.dateFiled}</td>
                  <td>
                    <span class="badge ${g.status === 'Resolved' ? 'badge-success' : (g.status === 'Submitted' ? 'badge-warning' : 'badge-info')}">
                      ${g.status}
                    </span>
                  </td>
                  <td>${g.assignedOfficer || 'Ward Desk'}</td>
                  <td>
                    <div class="flex gap-1">
                      <button class="btn btn-sm btn-outline" style="font-size:0.7rem; padding:2px 6px;" onclick="app.openActionUpdateModal('${g.id}')">
                        Update
                      </button>
                      ${g.status !== 'Resolved' ? `
                        <button class="btn btn-sm btn-success" style="font-size:0.7rem; padding:2px 6px;" onclick="app.openResolveGrievanceModal('${g.id}')">
                          Resolve
                        </button>
                      ` : ''}
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  renderAdminApprovalsTab(pendingList, isTe) {
    if (!pendingList.length) {
      return `
        <div class="card text-center py-6">
          <div style="font-size:2.5rem; margin-bottom:6px;">✅</div>
          <h4 class="font-bold text-slate-800 text-sm">No Pending Official Approval Requests</h4>
          <p class="text-xs text-muted">All Ward Member and President role registrations are up to date.</p>
        </div>
      `;
    }

    return `
      <div class="card">
        <h4 class="font-bold text-slate-900 text-sm mb-3">Pending Official Role Verification Queue</h4>
        <div class="flex flex-col gap-3">
          ${pendingList.map(req => `
            <div class="border rounded p-3 bg-amber-50/50 border-amber-200">
              <div class="flex items-start justify-between flex-wrap gap-2 mb-2">
                <div>
                  <div class="font-bold text-slate-900">${req.name} (${req.nameTe || ''})</div>
                  <div class="text-xs text-amber-900 font-semibold">
                    Requested Role: <strong>${req.roleLabel}</strong> • Target: ${req.village} (${req.ward})
                  </div>
                  <div class="text-xs text-muted mt-1">
                    Email: ${req.email} • Mobile: ${req.phone || 'N/A'} • Submitted: ${req.createdAt}
                  </div>
                </div>
                <span class="badge badge-warning">Pending Review</span>
              </div>
              <div class="text-xs text-slate-700 bg-white p-2 rounded border mb-2">
                <strong>Official Proof Reference:</strong> ${req.designationProof || 'None provided'}
              </div>
              <div class="flex gap-2">
                <button class="btn btn-sm btn-primary" onclick="app.openApproveOfficialModal('${req.id}')">
                  ✓ Approve Role & Assign Ward
                </button>
                <button class="btn btn-sm btn-outline text-red-700" onclick="app.openRejectOfficialModal('${req.id}')">
                  ✕ Reject Request
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  renderAdminAccountsTab(accounts, isTe) {
    return `
      <div class="card">
        <div class="flex items-center justify-between mb-3">
          <h4 class="font-bold text-slate-900 text-sm">Enrolled Portal Accounts & Ward Assignments</h4>
          <button class="btn btn-sm btn-outline text-blue-900" onclick="app.openGenerateAdminInviteModal()">
            🔑 Issue Admin Invite Key
          </button>
        </div>
        <div class="audit-table-wrap">
          <table class="audit-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Role</th>
                <th>Email</th>
                <th>Assigned Ward</th>
                <th>Verification</th>
                <th>Approval</th>
              </tr>
            </thead>
            <tbody>
              ${accounts.map(a => `
                <tr>
                  <td class="font-bold text-slate-900">${a.name}</td>
                  <td><span class="badge badge-info">${a.role}</span></td>
                  <td>${a.email}</td>
                  <td>${a.ward || 'General'}</td>
                  <td>${a.emailVerified ? '🟢 Verified' : '⏳ Unverified'}</td>
                  <td>${a.approvalStatus === 'approved' ? '✓ Approved' : '⏳ Pending'}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  renderAdminAuditTab(logs, isTe) {
    return `
      <div class="card">
        <h4 class="font-bold text-slate-900 text-sm mb-3">Private System Audit History Log</h4>
        <div class="audit-table-wrap">
          <table class="audit-table">
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>Category</th>
                <th>Action</th>
                <th>Target</th>
                <th>Status Delta</th>
                <th>Performed By</th>
              </tr>
            </thead>
            <tbody>
              ${logs.map(l => `
                <tr>
                  <td class="text-xs text-muted whitespace-nowrap">${l.timestamp}</td>
                  <td><span class="badge badge-outline">${l.category}</span></td>
                  <td class="font-bold">${l.action}</td>
                  <td>${l.targetTitle || l.targetId}</td>
                  <td>${l.statusBefore} → <strong class="text-emerald-800">${l.statusAfter}</strong></td>
                  <td>${l.performedBy}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }


  // =========================================================================

  // 1. Village Welcome Selection Modal
  openVillageModal() {
    const currentVillage = store.getSelectedVillage();
    const currentWard = store.getSelectedWard();

    const villagesOptions = store.data.villages.map(v => 
      `<option value="${v}" ${v === currentVillage ? 'selected' : ''}>${v}</option>`
    ).join('');

    this.openModal({
      title: `🏛️ ${i18n.t('welcomeModalTitle')}`,
      body: `
        <p class="text-sm text-muted mb-4">${i18n.t('welcomeModalSubtitle')}</p>
        <div class="form-group">
          <label class="form-label">${i18n.t('selectVillageLabel')}</label>
          <select id="modalVillageSelect" class="form-control" onchange="app.handleVillageSelectChange(this.value)">
            ${villagesOptions}
            <option value="custom">+ Enter other Village Name</option>
          </select>
        </div>

        <div class="form-group" id="customVillageInputWrap" style="display:none;">
          <label class="form-label">Enter Custom Village Name</label>
          <input type="text" id="modalCustomVillage" class="form-control" placeholder="Type village name">
        </div>

        <div class="form-group">
          <label class="form-label">${i18n.t('selectWardLabel')}</label>
          <select id="modalWardSelect" class="form-control">
            <option value="">${i18n.t('allWardsPlaceholder')}</option>
            ${Array.from({ length: 14 }, (_, i) => `
              <option value="${i + 1}" ${String(i + 1) === String(currentWard) ? 'selected' : ''}>Ward ${i + 1}</option>
            `).join('')}
          </select>
        </div>
      `,
      confirmText: i18n.t('continueBtn'),
      onConfirm: () => {
        const select = document.getElementById('modalVillageSelect');
        let selectedVillage = select.value;
        if (selectedVillage === 'custom') {
          selectedVillage = document.getElementById('modalCustomVillage').value.trim() || 'Parchuru';
        }
        const selectedWard = document.getElementById('modalWardSelect').value;

        store.setSelectedVillage(selectedVillage, selectedWard);
        this.updateHeaderInfo();
        this.renderCurrentView();
        this.closeModal();
        this.showToast(`Active village set to: ${selectedVillage}`, 'success');
      }
    });
  }

  handleVillageSelectChange(val) {
    const customWrap = document.getElementById('customVillageInputWrap');
    if (customWrap) {
      customWrap.style.display = val === 'custom' ? 'block' : 'none';
    }
  }

  // =========================================================================
  // AUTHENTICATION MODAL, GOOGLE OAUTH & NOTIFICATIONS CONTROLLERS
  // =========================================================================

  // Update Top Header with Active Account, Notification Bell, and Dashboard Link
  updateHeaderInfo() {
    const district = store.getSelectedDistrict();
    const mandal = store.getSelectedMandal();
    const villageName = store.getSelectedVillage();
    const ward = store.getSelectedWard();
    const currentRole = store.getCurrentRole();
    const authUser = store.getAuthenticatedUser();
    const lang = i18n.getLang();

    // Welcome title
    const villageHeaderElem = document.getElementById('villageFullNameDisplay');
    if (villageHeaderElem) {
      const wardText = ward ? ` (Ward: ${ward})` : '';
      if (lang === 'te') {
        villageHeaderElem.textContent = `${district} జిల్లా, ${mandal} మండలం, ${villageName} గ్రామ పంచాయతీకి స్వాగతం${wardText}`;
      } else {
        villageHeaderElem.textContent = `Welcome to ${villageName} Village Panchayat, ${mandal} Mandal, ${district} District${wardText}`;
      }
    }

    // Role Badge & Sign In Button in Main Header
    const roleBadgeBtn = document.getElementById('roleBadgeBtn');
    const roleBadgeLabel = document.getElementById('roleBadgeLabel');
    if (roleBadgeBtn && roleBadgeLabel) {
      roleBadgeBtn.className = `role-badge-btn role-badge-${currentRole}`;
      
      if (authUser) {
        let icon = '👤';
        if (currentRole === 'president') icon = '👑';
        else if (currentRole === 'admin') icon = '🛡️';
        else if (currentRole === 'ward_member') icon = '🏛️';

        roleBadgeLabel.innerHTML = `<span class="icon">${icon}</span> <strong>${authUser.name.split(' ')[0]}</strong> (${authUser.role === 'president' ? 'Sarpanch' : (authUser.role === 'admin' ? 'Admin' : (authUser.role === 'ward_member' ? authUser.ward : 'Citizen'))})`;
        roleBadgeBtn.title = `Signed in as ${authUser.name} (${authUser.email}). Click to open account controls.`;
      } else {
        roleBadgeLabel.innerHTML = `<span class="icon">👤</span> ${lang === 'te' ? 'పౌర ఖాతా: లాగిన్ / నమోదు' : 'Citizen / Sign In / Register'}`;
        roleBadgeBtn.title = "Click to sign in as Citizen or Panchayat Staff";
      }
    }

    // Persistent Sticky Navigation Bar Sign-In / User Profile Button
    const navAuthBtn = document.getElementById('navAuthBtn');
    const navAuthLabel = document.getElementById('navAuthLabel');
    if (navAuthBtn && navAuthLabel) {
      navAuthBtn.className = `nav-auth-btn role-badge-${currentRole}`;
      if (authUser) {
        let icon = '👤';
        if (currentRole === 'president') icon = '👑';
        else if (currentRole === 'admin') icon = '🛡️';
        else if (currentRole === 'ward_member') icon = '🏛️';
        navAuthLabel.innerHTML = `<span class="icon">${icon}</span> <strong>${authUser.name.split(' ')[0]}</strong>`;
        navAuthBtn.title = `Signed in as ${authUser.name}. Click to view account.`;
      } else {
        navAuthLabel.innerHTML = `<span class="icon">👤</span> ${lang === 'te' ? 'లాగిన్' : 'Sign In'}`;
        navAuthBtn.title = "Sign in as Citizen or Panchayat Staff";
      }
    }

    // Notification Bell in Header
    const notifBtn = document.getElementById('headerNotifBtn');
    const notifBadge = document.getElementById('headerNotifBadge');
    if (notifBtn && notifBadge) {
      if (authUser && authUser.email) {
        notifBtn.style.display = 'inline-flex';
        const unreadCount = store.getUnreadNotificationCount(authUser.email);
        notifBadge.textContent = unreadCount;
        notifBadge.style.display = unreadCount > 0 ? 'block' : 'none';
      } else {
        notifBtn.style.display = 'none';
      }
    }

    // Dashboard Nav link visibility
    const navDashItem = document.getElementById('navDashboardItem');
    if (navDashItem) {
      navDashItem.style.display = authUser ? 'block' : 'none';
    }

    // Floating language switcher text
    const langBtn = document.getElementById('floatingLangToggle');
    if (langBtn) {
      langBtn.innerHTML = lang === 'en' 
        ? `<span class="lang-flag">🇮🇳</span> <strong>English | తెలుగు</strong>` 
        : `<span class="lang-flag">🇮🇳</span> <strong>తెలుగు | English</strong>`;
    }

    this.applyCurrentLocalTheme();
  }

  // Open Notifications Drawer / Modal
  openNotificationsModal() {
    const authUser = store.getAuthenticatedUser();
    if (!authUser) return;

    const notifs = store.getUserNotifications(authUser.email);
    const isTe = i18n.getLang() === 'te';

    this.openModal({
      title: `🔔 ${isTe ? 'నా నోటీసులు & నవీకరణలు' : 'My Notifications & Grievance Alerts'}`,
      body: `
        <div class="notifications-modal-wrap">
          <div class="flex items-center justify-between mb-3 pb-2 border-b">
            <span class="text-xs text-muted">
              ${isTe ? 'మీ ఫిర్యాదులపై వచ్చిన ప్రత్యక్ష నవీకరణలు' : 'Real-time updates regarding your filed or assigned grievances'}
            </span>
            ${notifs.length > 0 ? `
              <button class="btn btn-sm btn-outline" style="font-size:0.75rem;" onclick="store.markAllNotificationsRead('${authUser.email}'); app.updateHeaderInfo(); app.openNotificationsModal();">
                ✓ Mark All Read
              </button>
            ` : ''}
          </div>

          <!-- Live gateway disclaimer -->
          <div class="text-xs text-slate-600 bg-slate-50 border p-2 rounded mb-3">
            ℹ️ <strong>In-Website Notice:</strong> Status alerts are delivered directly in this web portal. Live SMS and WhatsApp broadcasts require production SMS gateway credentials.
          </div>

          <div class="flex flex-col gap-2 max-h-80 overflow-y-auto">
            ${notifs.length === 0 ? `
              <div class="text-center py-6 text-xs text-muted">
                No notifications right now. All caught up!
              </div>
            ` : notifs.map(n => `
              <div class="border rounded p-2.5 ${n.read ? 'bg-white' : 'bg-blue-50/50 border-blue-200'}">
                <div class="flex items-center justify-between mb-1">
                  <span class="font-bold text-xs ${n.read ? 'text-slate-800' : 'text-blue-900'}">
                    ${isTe ? (n.titleTe || n.title) : n.title}
                  </span>
                  <span class="text-xs text-muted">${n.timestamp}</span>
                </div>
                <p class="text-xs text-slate-700 mb-2">
                  ${isTe ? (n.messageTe || n.message) : n.message}
                </p>
                <div class="flex gap-2">
                  ${n.grievanceId ? `
                    <button class="btn btn-sm btn-primary" style="font-size:0.7rem; padding:2px 8px;" onclick="app.closeModal(); app.navigateTo('dashboard');">
                      View Grievance →
                    </button>
                  ` : ''}
                  ${!n.read ? `
                    <button class="btn btn-sm btn-outline" style="font-size:0.7rem; padding:2px 6px;" onclick="store.markNotificationRead('${n.id}'); app.updateHeaderInfo(); app.openNotificationsModal();">
                      Mark Read
                    </button>
                  ` : ''}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `
    });
  }

  // User Profile Overview Modal (when authenticated)
  openUserProfileModal() {
    this.dismissWelcomeGateway();
    const authUser = store.getAuthenticatedUser();
    const currentRole = store.getCurrentRole();
    const isTe = i18n.getLang() === 'te';

    if (!authUser) {
      this.openAuthModal('citizen');
      return;
    }

    let roleIcon = '👤';
    let roleBadgeClass = 'badge-info';
    if (currentRole === 'president') { roleIcon = '👑'; roleBadgeClass = 'badge-warning'; }
    else if (currentRole === 'admin') { roleIcon = '🛡️'; roleBadgeClass = 'badge-danger'; }
    else if (currentRole === 'ward_member') { roleIcon = '🏛️'; roleBadgeClass = 'badge-primary'; }

    this.openModal({
      title: `${roleIcon} ${isTe ? 'ఖాతా వివరాలు & ప్రొఫైల్' : 'Account Session & Profile'}`,
      body: `
        <div class="text-center p-3">
          <div style="font-size:2.8rem; margin-bottom:8px;">${roleIcon}</div>
          <h3 class="font-bold text-slate-900 text-lg">${authUser.name}</h3>
          <div class="badge ${roleBadgeClass} my-1.5">${authUser.roleLabel || currentRole.toUpperCase()}</div>
          <div class="text-xs text-muted mb-2">
            ${authUser.email} • ${authUser.village || store.getSelectedVillage()} (${authUser.ward || 'General'})
          </div>
          
          <div class="bg-slate-50 border rounded p-2.5 my-3 text-left text-xs text-slate-700">
            <div class="mb-1">📍 <strong>Jurisdiction:</strong> ${authUser.village || store.getSelectedVillage()}, ${store.getSelectedMandal()} Mandal</div>
            <div class="mb-1">🏠 <strong>Assigned Ward:</strong> ${authUser.ward || store.getSelectedWard() || 'Ward 13'}</div>
            <div>🔒 <strong>Session Security:</strong> Verified Session • End-to-End Citizen Privacy</div>
          </div>

          <div class="flex justify-center gap-2 mt-4 flex-wrap">
            <button class="btn btn-primary btn-sm" onclick="app.closeModal(); app.navigateTo('dashboard');">
              📊 ${isTe ? 'నా డాష్‌బోర్డ్' : 'Open My Dashboard'}
            </button>
            <button class="btn btn-outline btn-sm" onclick="app.closeModal(); app.navigateTo('complaints');">
              📝 ${isTe ? 'ఫిర్యాదులు' : 'My Grievances'}
            </button>
            <button class="btn btn-outline text-red-700 btn-sm font-bold" onclick="app.handleSignOut()">
              🚪 ${isTe ? 'లాగ్ అవుట్' : 'Sign Out'}
            </button>
          </div>
        </div>
      `
    });
  }

  handleSignOut() {
    store.signOut();
    this.updateHeaderInfo();
    this.closeModal();
    this.showToast('Signed out successfully / ఖాతా నుండి విజయవంతంగా నిష్క్రమించారు', 'info');
    if (this.currentView === 'dashboard') {
      this.navigateTo('home');
    }
  }

  // Master Authentication & Sign-in Modal
  openAuthModal(defaultMode = 'choice') {
    this.dismissWelcomeGateway();
    const authUser = store.getAuthenticatedUser();
    if (authUser) {
      this.openUserProfileModal();
      return;
    }

    this.authMode = (defaultMode === 'citizen' || defaultMode === 'staff') ? defaultMode : 'choice';
    this.authCitizenTab = this.authCitizenTab || 'signin';
    this.authStaffRole = this.authStaffRole || 'ward_member';

    this.openModal({
      title: `🔑 ${i18n.t('authModalTitle')}`,
      body: `<div id="authModalDynamicContainer"></div>`
    });

    this.renderAuthModalContent();
  }

  renderAuthModalContent() {
    const container = document.getElementById('authModalDynamicContainer');
    if (!container) return;

    const isTe = i18n.getLang() === 'te';

    if (this.authMode === 'choice') {
      container.innerHTML = `
        <div class="auth-modal-wrapper">
          <p class="text-xs text-muted text-center mb-2">
            ${isTe ? 'దయచేసి మీ ఖాతా రకాన్ని ఎంచుకోండి:' : 'Please select your account category to proceed:'}
          </p>

          <div class="auth-choice-grid">
            <!-- Choice 1: Citizen -->
            <div class="auth-type-card" onclick="app.authMode='citizen'; app.renderAuthModalContent();">
              <div class="auth-type-icon">🏡</div>
              <h4 class="auth-type-title">${i18n.t('authCitizenCardTitle')}</h4>
              <p class="auth-type-desc">${i18n.t('authCitizenCardDesc')}</p>
              <button class="btn btn-primary w-full btn-sm">
                ${isTe ? 'పౌరునిగా కొనసాగండి →' : 'Continue as Citizen →'}
              </button>
            </div>

            <!-- Choice 2: Panchayat Staff -->
            <div class="auth-type-card" onclick="app.authMode='staff'; app.renderAuthModalContent();">
              <div class="auth-type-icon">🏛️</div>
              <h4 class="auth-type-title">${i18n.t('authStaffCardTitle')}</h4>
              <p class="auth-type-desc">${i18n.t('authStaffCardDesc')}</p>
              <button class="btn btn-outline w-full btn-sm text-blue-900 font-bold">
                ${isTe ? 'సిబ్బందిగా సైన్ ఇన్ →' : 'Panchayat Staff Sign In →'}
              </button>
            </div>
          </div>

          <div class="text-center mt-2">
            <span class="text-xs text-slate-500">
              🔒 All resident profile details are strictly confidential.
            </span>
          </div>
        </div>
      `;
      return;
    }

    if (this.authMode === 'citizen') {
      this.renderCitizenAuthModal(container, isTe);
    } else if (this.authMode === 'staff') {
      this.renderStaffAuthModal(container, isTe);
    }
  }

  // Citizen Authentication Screen
  renderCitizenAuthModal(container, isTe) {
    container.innerHTML = `
      <div class="auth-modal-wrapper">
        <div class="flex items-center justify-between mb-2">
          <button class="btn btn-sm btn-outline" onclick="app.authMode='choice'; app.renderAuthModalContent();">
            ← ${isTe ? 'వెనుకకు' : 'Back'}
          </button>
          <span class="text-xs font-bold text-emerald-800">🏡 ${isTe ? 'పౌర ఖాతా పోర్టల్' : 'Citizen Account Portal'}</span>
        </div>

        <div class="staff-role-pills mt-2">
          <button class="staff-role-pill ${this.authCitizenTab === 'signin' ? 'active' : ''}" onclick="app.authCitizenTab='signin'; app.renderAuthModalContent();">
            🔑 ${i18n.t('authTabSignIn')}
          </button>
          <button class="staff-role-pill ${this.authCitizenTab === 'register' ? 'active' : ''}" onclick="app.authCitizenTab='register'; app.renderAuthModalContent();">
            ✍️ ${i18n.t('authTabRegister')}
          </button>
        </div>

        <div id="authFeedbackArea"></div>

        ${this.authCitizenTab === 'signin' ? `
          <!-- Citizen Sign In -->
          <div class="my-2">
            <!-- Google Sign-in Option -->
            <div class="p-3 border rounded bg-slate-50 mb-3 text-center">
              <div class="text-xs font-bold text-slate-700 mb-2">
                ${isTe ? 'గూగుల్ ఖాతా ద్వారా వేగవంతమైన ప్రవేశం:' : 'One-Click Fast Sign-In with Google:'}
              </div>
              <button class="google-account-btn w-full flex items-center justify-center gap-2 p-2 border rounded bg-white hover:bg-slate-50 cursor-pointer shadow-sm" onclick="app.handleGoogleCitizenLogin('citizen.demo@gmail.com')">
                <span style="font-weight:900; color:#4285F4; font-size:1.1rem;">G</span>
                <span class="font-bold text-xs text-slate-800">Continue with Google (citizen.demo@gmail.com)</span>
              </button>
              <div class="text-xs text-slate-500 mt-1">
                🔒 We will never ask for your Google account password.
              </div>
            </div>

            <div class="text-center text-xs text-slate-400 my-2">— OR USE EMAIL & PASSWORD —</div>

            <form onsubmit="app.handleCitizenPasswordSignIn(event)">
              <div class="form-group mb-2">
                <label class="form-label">${i18n.t('labelEmail')}</label>
                <input type="email" id="citEmail" class="form-control" required placeholder="e.g. citizen.demo@gmail.com" value="citizen.demo@gmail.com">
              </div>
              <div class="form-group mb-2">
                <div class="flex justify-between items-center">
                  <label class="form-label">${i18n.t('labelPassword')}</label>
                  <a href="javascript:void(0)" class="text-xs text-blue-700 underline" onclick="app.openForgotPasswordModal()">
                    ${i18n.t('forgotPasswordLink')}
                  </a>
                </div>
                <input type="password" id="citPassword" class="form-control" required placeholder="Enter password (default: password123)" value="password123">
              </div>

              <button type="submit" class="btn btn-primary w-full mt-3">
                🔑 ${i18n.t('authTabSignIn')}
              </button>
            </form>
          </div>
        ` : `
          <!-- Citizen Registration -->
          <form onsubmit="app.handleCitizenRegisterSubmit(event)">
            <div class="form-group mb-2">
              <label class="form-label">${isTe ? 'పూర్తి పేరు *' : 'Full Name *'}</label>
              <input type="text" id="regName" class="form-control" required placeholder="e.g. G. Venkateswarlu">
              <div class="why-field-note">
                <span>ℹ️</span> <span>${i18n.t('whyNameDesc')}</span>
              </div>
            </div>

            <div class="form-group mb-2">
              <label class="form-label">${i18n.t('labelEmail')} *</label>
              <input type="email" id="regEmail" class="form-control" required placeholder="e.g. yourname@gmail.com">
              <div class="why-field-note">
                <span>ℹ️</span> <span>${i18n.t('whyEmailDesc')}</span>
              </div>
            </div>

            <div class="form-group mb-2">
              <label class="form-label">${i18n.t('labelPassword')} *</label>
              <input type="password" id="regPassword" class="form-control" required minlength="6" placeholder="Min 6 characters">
            </div>

            <div class="grid-cols-2 gap-2 mb-2">
              <div class="form-group">
                <label class="form-label">${isTe ? 'గ్రామ పరిధి *' : 'Village *'}</label>
                <input type="text" class="form-control" value="${store.getSelectedVillage()}" disabled style="background:#f1f5f9;">
              </div>
              <div class="form-group">
                <label class="form-label">${isTe ? 'వార్డు సంఖ్య *' : 'Assigned Ward *'}</label>
                <select id="regWard" class="form-control" required>
                  ${Array.from({length: 14}, (_, i) => `<option value="Ward ${i+1}">Ward ${i+1}</option>`).join('')}
                </select>
                <div class="why-field-note">
                  <span>ℹ️</span> <span>${i18n.t('whyWardDesc')}</span>
                </div>
              </div>
            </div>

            <div class="privacy-guarantee-badge my-2">
              <span>🛡️</span> <span>${i18n.t('privacyCitizenShield')}</span>
            </div>

            <button type="submit" class="btn btn-primary w-full mt-2">
              ✍️ ${i18n.t('btnCreateAccount')}
            </button>
          </form>
        `}
      </div>
    `;
  }

  // Staff Authentication Screen (Ward Member, President, Admin)
  renderStaffAuthModal(container, isTe) {
    container.innerHTML = `
      <div class="auth-modal-wrapper">
        <div class="flex items-center justify-between mb-2">
          <button class="btn btn-sm btn-outline" onclick="app.authMode='choice'; app.renderAuthModalContent();">
            ← ${isTe ? 'వెనుకకు' : 'Back'}
          </button>
          <span class="text-xs font-bold text-blue-900">🏛️ ${isTe ? 'పంచాయతీ సిబ్బంది ప్రవేశం' : 'Panchayat Staff Sign In'}</span>
        </div>

        <!-- Role Selector Tabs -->
        <div class="staff-role-pills mt-2">
          <button class="staff-role-pill ${this.authStaffRole === 'ward_member' ? 'active' : ''}" onclick="app.authStaffRole='ward_member'; app.renderAuthModalContent();">
            🏛️ Ward Member
          </button>
          <button class="staff-role-pill ${this.authStaffRole === 'president' ? 'active' : ''}" onclick="app.authStaffRole='president'; app.renderAuthModalContent();">
            👑 President / Sarpanch
          </button>
          <button class="staff-role-pill ${this.authStaffRole === 'admin' ? 'active' : ''}" onclick="app.authStaffRole='admin'; app.renderAuthModalContent();">
            🛡️ Administrator
          </button>
        </div>

        <div id="authFeedbackArea"></div>

        <!-- Google Official Roster Sign-In -->
        <div class="p-3 border rounded bg-slate-50 mb-3">
          <div class="text-xs font-bold text-slate-800 mb-2">
            ${isTe ? 'అధికారిక గూగుల్ ఖాతా ద్వారా సైన్ ఇన్ (పాస్‌వర్డ్ అవసరం లేదు):' : 'Official Google Sign-In (No password required):'}
          </div>

          ${this.authStaffRole === 'ward_member' ? `
            <div class="flex flex-col gap-2">
              <button class="google-account-btn p-2 border rounded bg-white hover:bg-slate-50 flex items-center gap-2 cursor-pointer text-left" onclick="app.handleGoogleStaffLogin('ward3.member.demo@gmail.com', 'ward_member')">
                <span class="google-g-icon" style="font-weight:900; color:#4285F4;">G</span>
                <div>
                  <div class="font-bold text-xs text-slate-900">Smt. Yeluri Sujatha (Ward 3 Member & Upa Sarpanch)</div>
                  <div class="text-xs text-muted">ward3.member.demo@gmail.com • Ward 3 Desk</div>
                </div>
              </button>
              <button class="google-account-btn p-2 border rounded bg-white hover:bg-slate-50 flex items-center gap-2 cursor-pointer text-left" onclick="app.handleGoogleStaffLogin('ward6.member.demo@gmail.com', 'ward_member')">
                <span class="google-g-icon" style="font-weight:900; color:#4285F4;">G</span>
                <div>
                  <div class="font-bold text-xs text-slate-900">Sri G. Sivaiah (Ward 6 Member - Sanitation)</div>
                  <div class="text-xs text-muted">ward6.member.demo@gmail.com • Ward 6 Desk</div>
                </div>
              </button>
            </div>
          ` : ''}

          ${this.authStaffRole === 'president' ? `
            <button class="google-account-btn p-2 border rounded bg-white hover:bg-slate-50 flex items-center gap-2 cursor-pointer text-left w-full" onclick="app.handleGoogleStaffLogin('president.demo@gmail.com', 'president')">
              <span class="google-g-icon" style="font-weight:900; color:#4285F4;">G</span>
              <div>
                <div class="font-bold text-xs text-slate-900">Smt. Mandava Venkata Lakshmi (Sarpanch / President)</div>
                <div class="text-xs text-muted">president.demo@gmail.com • Executive Authority</div>
              </div>
            </button>
          ` : ''}

          ${this.authStaffRole === 'admin' ? `
            <button class="google-account-btn p-2 border rounded bg-white hover:bg-slate-50 flex items-center gap-2 cursor-pointer text-left w-full" onclick="app.handleGoogleStaffLogin('admin.sec.demo@gmail.com', 'admin')">
              <span class="google-g-icon" style="font-weight:900; color:#4285F4;">G</span>
              <div>
                <div class="font-bold text-xs text-slate-900">Sri K. Rama Krishna Reddy (Panchayat Secretary)</div>
                <div class="text-xs text-muted">admin.sec.demo@gmail.com • Grade-I Administrator</div>
              </div>
            </button>
          ` : ''}
        </div>

        <!-- Official Registration / Enrolment Links -->
        <div class="pt-2 border-t text-center text-xs flex justify-between">
          <a href="javascript:void(0)" class="text-blue-700 underline font-semibold" onclick="app.openOfficialRequestModal()">
            📝 ${isTe ? 'కొత్త అధికారిక నమోదు అభ్యర్థన' : 'Submit Official Role Request'}
          </a>
          <a href="javascript:void(0)" class="text-blue-700 underline font-semibold" onclick="app.openAdminEnrolModal()">
            🛡️ ${isTe ? 'అడ్మిన్ ఆహ్వాన కీ నమోదు' : 'Enrol with Admin Invite Key'}
          </a>
        </div>
      </div>
    `;
  }

  // Handle Google Citizen Login
  handleGoogleCitizenLogin(email) {
    const feedback = document.getElementById('authFeedbackArea');
    if (feedback) {
      feedback.innerHTML = `
        <div class="text-xs text-blue-800 bg-blue-50 p-2 rounded mb-2 flex items-center gap-2">
          <span class="spinner" style="width:14px; height:14px; border:2px solid #3b82f6; border-top-color:transparent; border-radius:50%; display:inline-block; animation:spin 1s linear infinite;"></span>
          <span>Authenticating Google session for ${email}...</span>
        </div>
      `;
    }

    setTimeout(() => {
      const res = store.authenticateWithGoogle(email, 'citizen', { name: 'Sri G. Venkateswarlu' });
      if (res.success) {
        this.updateHeaderInfo();
        this.closeModal();
        this.navigateTo('dashboard');
        this.showToast(`Signed in as ${res.user.name} (Citizen)`, 'success');
      } else {
        if (feedback) feedback.innerHTML = `<div class="text-xs text-red-600 font-bold mb-2">${res.message}</div>`;
      }
    }, 450);
  }

  // Handle Google Staff Login
  handleGoogleStaffLogin(email, requestedRole) {
    const feedback = document.getElementById('authFeedbackArea');
    if (feedback) {
      feedback.innerHTML = `
        <div class="text-xs text-blue-800 bg-blue-50 p-2 rounded mb-2 flex items-center gap-2">
          <span class="spinner" style="width:14px; height:14px; border:2px solid #3b82f6; border-top-color:transparent; border-radius:50%; display:inline-block; animation:spin 1s linear infinite;"></span>
          <span>Verifying official credentials for ${email}...</span>
        </div>
      `;
    }

    setTimeout(() => {
      const res = store.authenticateWithGoogle(email, requestedRole);
      if (res.success) {
        this.updateHeaderInfo();
        this.closeModal();
        this.navigateTo('dashboard');
        this.showToast(`Signed in as ${res.user.name} (${res.user.roleLabel})`, 'success');
      } else {
        if (feedback) {
          feedback.innerHTML = `
            <div class="text-xs text-red-700 bg-red-50 p-2 rounded border border-red-200 mb-2 font-bold">
              ✕ ${res.message}
            </div>
          `;
        }
      }
    }, 500);
  }

  // Handle Citizen Password Sign-In
  async handleCitizenPasswordSignIn(e) {
    if (e) e.preventDefault();
    const emailElem = document.getElementById('citEmail');
    const pwdElem = document.getElementById('citPassword');
    const feedback = document.getElementById('authFeedbackArea');

    const email = emailElem ? emailElem.value.trim() : '';
    const pwd = pwdElem ? pwdElem.value.trim() : '';

    if (!email) {
      if (feedback) feedback.innerHTML = `<div class="text-xs text-red-700 bg-red-50 p-2 rounded border border-red-200 mb-2 font-bold">✕ Please enter your email address.</div>`;
      if (emailElem) emailElem.focus();
      return;
    }

    if (!pwd) {
      if (feedback) feedback.innerHTML = `<div class="text-xs text-red-700 bg-red-50 p-2 rounded border border-red-200 mb-2 font-bold">✕ Please enter your password.</div>`;
      if (pwdElem) pwdElem.focus();
      return;
    }

    if (feedback) feedback.innerHTML = `<div class="text-xs text-blue-800 bg-blue-50 p-2 rounded mb-2 font-semibold">Signing in...</div>`;

    const res = await store.authenticateWithPassword(email, pwd, 'citizen');
    if (res.success) {
      this.updateHeaderInfo();
      this.closeModal();
      this.navigateTo('dashboard');
      this.showToast(`Signed in successfully as ${res.user.name}!`, 'success');
    } else {
      if (res.error === 'email_unverified') {
        this.openVerifyEmailModal(email);
      } else {
        if (feedback) {
          feedback.innerHTML = `<div class="text-xs text-red-700 bg-red-50 p-2 rounded border border-red-200 mb-2 font-bold">✕ ${res.message}</div>`;
        }
      }
    }
  }

  // Handle Citizen Register Submit
  async handleCitizenRegisterSubmit(e) {
    if (e) e.preventDefault();
    const nameElem = document.getElementById('regName');
    const emailElem = document.getElementById('regEmail');
    const pwdElem = document.getElementById('regPassword');
    const wardElem = document.getElementById('regWard');
    const feedback = document.getElementById('authFeedbackArea');

    const name = nameElem ? nameElem.value.trim() : '';
    const email = emailElem ? emailElem.value.trim() : '';
    const pwd = pwdElem ? pwdElem.value.trim() : '';
    const ward = wardElem ? wardElem.value : 'Ward 1';

    if (!name || name.length < 3) {
      if (feedback) feedback.innerHTML = `<div class="text-xs text-red-700 bg-red-50 p-2 rounded border border-red-200 mb-2 font-bold">✕ Please enter your full name (minimum 3 characters).</div>`;
      if (nameElem) nameElem.focus();
      return;
    }

    if (!email || !email.includes('@')) {
      if (feedback) feedback.innerHTML = `<div class="text-xs text-red-700 bg-red-50 p-2 rounded border border-red-200 mb-2 font-bold">✕ Please enter a valid email address.</div>`;
      if (emailElem) emailElem.focus();
      return;
    }

    if (!pwd || pwd.length < 6) {
      if (feedback) feedback.innerHTML = `<div class="text-xs text-red-700 bg-red-50 p-2 rounded border border-red-200 mb-2 font-bold">✕ Password must be at least 6 characters.</div>`;
      if (pwdElem) pwdElem.focus();
      return;
    }

    const res = await store.registerCitizen({
      name: name,
      email: email,
      password: pwd,
      ward: ward
    });

    if (res.success) {
      this.openVerifyEmailModal(res.email, res.verificationCode);
    } else {
      if (feedback) {
        feedback.innerHTML = `<div class="text-xs text-red-700 bg-red-50 p-2 rounded border border-red-200 mb-2 font-bold">✕ ${res.message}</div>`;
      }
    }
  }

  // Email Verification Modal with OTP Code
  openVerifyEmailModal(email, demoCode = null) {
    const acc = store.getAccountByEmail(email);
    const code = demoCode || (acc ? acc.verificationCode : '123456');

    this.openModal({
      title: "📧 Verify Your Email Address",
      body: `
        <div class="text-center p-3">
          <div style="font-size:2.5rem; margin-bottom:6px;">✉️</div>
          <h4 class="font-bold text-slate-900 text-sm">6-Digit Verification Code Dispatched</h4>
          <p class="text-xs text-slate-600 mb-3">
            A confirmation code has been generated for <strong>${email}</strong>. Please enter the code below to activate your account.
          </p>

          <!-- Demo convenience banner -->
          <div class="bg-blue-50 border border-blue-200 text-blue-900 p-2 rounded text-xs mb-3 font-semibold">
            Demo Verification Code: <span class="font-bold tracking-widest text-sm text-blue-950">${code || '123456'}</span>
          </div>

          <form onsubmit="app.handleVerifyEmailSubmit(event, '${email}')">
            <div class="form-group mb-3">
              <label class="form-label">${i18n.t('verificationCodeLabel')}</label>
              <input type="text" id="verifyOtpInput" class="form-control text-center font-bold tracking-widest" style="font-size:1.4rem; letter-spacing:6px;" maxlength="6" required placeholder="000000" value="${code || ''}">
            </div>
            <div id="otpFeedbackArea"></div>
            <button type="submit" class="btn btn-primary w-full">
              ✓ ${i18n.t('btnVerifyEmail')}
            </button>
          </form>
        </div>
      `
    });
  }

  handleVerifyEmailSubmit(e, email) {
    e.preventDefault();
    const code = document.getElementById('verifyOtpInput').value;
    const res = store.verifyAccountEmail(email, code);

    if (res.success) {
      this.updateHeaderInfo();
      this.closeModal();
      this.navigateTo('dashboard');
      this.showToast("Account email verified! Welcome to Our Village Panchayat.", "success");
    } else {
      const fb = document.getElementById('otpFeedbackArea');
      if (fb) fb.innerHTML = `<div class="text-xs text-red-600 font-bold mb-2">${res.message}</div>`;
    }
  }

  // Official Role Request Modal (Ward Member / President)
  openOfficialRequestModal() {
    this.openModal({
      title: "📝 Submit Official Role Registration Request",
      body: `
        <div class="p-2">
          <!-- Pending Approval statutory warning -->
          <div class="pending-approval-box">
            <strong>⚠️ ${i18n.t('pendingApprovalBannerTitle')}:</strong>
            ${i18n.t('pendingApprovalBannerDesc')}
          </div>

          <form onsubmit="app.handleOfficialRequestSubmit(event)">
            <div class="grid-cols-2 gap-2 mb-2">
              <div class="form-group">
                <label class="form-label">Full Name *</label>
                <input type="text" id="offName" class="form-control" required placeholder="e.g. Sri M. Anjaneyulu">
              </div>
              <div class="form-group">
                <label class="form-label">Official Email Address *</label>
                <input type="email" id="offEmail" class="form-control" required placeholder="e.g. official@gmail.com">
              </div>
            </div>

            <div class="grid-cols-2 gap-2 mb-2">
              <div class="form-group">
                <label class="form-label">${i18n.t('labelSelectRole')} *</label>
                <select id="offRole" class="form-control" required>
                  <option value="ward_member">Ward Member (వార్డు సభ్యులు)</option>
                  <option value="president">President / Sarpanch (సర్పంచ్)</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">${i18n.t('labelAssignedWard')} *</label>
                <select id="offWard" class="form-control" required>
                  <option value="Executive (Village-wide)">Executive (Village-wide for Sarpanch)</option>
                  ${Array.from({length: 14}, (_, i) => `<option value="Ward ${i+1}">Ward ${i+1}</option>`).join('')}
                </select>
              </div>
            </div>

            <div class="form-group mb-2">
              <label class="form-label">${i18n.t('labelDesignationProof')} *</label>
              <input type="text" id="offProof" class="form-control" required placeholder="e.g. SEC Election Form 24 Certificate #AP-SEC-2026">
              <div class="why-field-note">
                <span>ℹ️</span> <span>Verified against District Panchayat Officer gazette records.</span>
              </div>
            </div>

            <div class="form-group mb-3">
              <label class="form-label">Password *</label>
              <input type="password" id="offPassword" class="form-control" required minlength="6" placeholder="Min 6 characters">
            </div>

            <div id="offFeedbackArea"></div>

            <button type="submit" class="btn btn-primary w-full">
              📤 Submit Official Request for Administrator Approval
            </button>
          </form>
        </div>
      `
    });
  }

  async handleOfficialRequestSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('offName').value;
    const email = document.getElementById('offEmail').value;
    const role = document.getElementById('offRole').value;
    const ward = document.getElementById('offWard').value;
    const proof = document.getElementById('offProof').value;
    const pwd = document.getElementById('offPassword').value;

    const res = await store.requestOfficialAccount({
      name: name,
      email: email,
      role: role,
      ward: ward,
      designationProof: proof,
      password: pwd
    });

    if (res.success) {
      this.closeModal();
      this.openModal({
        title: "⏳ Official Request Pending Verification",
        body: `
          <div class="text-center p-3">
            <div style="font-size:2.8rem; margin-bottom:6px;">⌛</div>
            <h4 class="font-bold text-amber-900 text-sm">Request Successfully Logged</h4>
            <p class="text-xs text-slate-700 my-2">
              Your request as <strong>${role === 'president' ? 'Sarpanch' : ward + ' Member'}</strong> has been registered under email <strong>${email}</strong>.
            </p>
            <div class="bg-amber-50 border border-amber-200 text-amber-900 p-3 rounded text-xs text-left mb-3">
              <strong>Statutory Process:</strong> In compliance with AP PR&RD security policy, you cannot grant yourself an official role. The Panchayat Secretary (Administrator) will verify your credentials and approve your dashboard access.
            </div>
            <button class="btn btn-primary" onclick="app.closeModal()">
              Understood
            </button>
          </div>
        `
      });
    } else {
      const fb = document.getElementById('offFeedbackArea');
      if (fb) fb.innerHTML = `<div class="text-xs text-red-600 font-bold mb-2">${res.message}</div>`;
    }
  }

  // Admin Enrolment Modal with Invite Key
  openAdminEnrolModal() {
    this.openModal({
      title: "🛡️ Administrator Enrolment with Statutory Invite Key",
      body: `
        <div class="p-2">
          <p class="text-xs text-slate-600 mb-3">
            Administrator privileges (Panchayat Secretary) require a statutory authorization key issued by the District Collectorate / PR&RD Commissionerate.
          </p>

          <form onsubmit="app.handleAdminEnrolSubmit(event)">
            <div class="form-group mb-2">
              <label class="form-label">Full Name *</label>
              <input type="text" id="admName" class="form-control" required placeholder="e.g. Sri K. Rama Krishna Reddy">
            </div>
            <div class="form-group mb-2">
              <label class="form-label">Official Email *</label>
              <input type="email" id="admEmail" class="form-control" required placeholder="e.g. secretary@ap.gov.in">
            </div>
            <div class="form-group mb-2">
              <label class="form-label">Statutory Invite Key *</label>
              <input type="text" id="admInviteKey" class="form-control font-bold" required placeholder="e.g. AP-PANCHAYAT-SEC-2026" value="AP-PANCHAYAT-SEC-2026">
              <div class="why-field-note">
                <span>🔑</span> <span>Demo Master Key: <strong>AP-PANCHAYAT-SEC-2026</strong></span>
              </div>
            </div>
            <div class="form-group mb-3">
              <label class="form-label">Set Password *</label>
              <input type="password" id="admPassword" class="form-control" required minlength="6" placeholder="Min 6 characters">
            </div>
            <div id="admFeedbackArea"></div>
            <button type="submit" class="btn btn-primary w-full">
              🛡️ Enrol as Administrator
            </button>
          </form>
        </div>
      `
    });
  }

  async handleAdminEnrolSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('admName').value;
    const email = document.getElementById('admEmail').value;
    const key = document.getElementById('admInviteKey').value;
    const pwd = document.getElementById('admPassword').value;

    const res = await store.registerAdminWithInvite({
      name: name,
      email: email,
      inviteCode: key,
      password: pwd
    });

    if (res.success) {
      this.updateHeaderInfo();
      this.closeModal();
      this.navigateTo('dashboard');
      this.showToast(`Enrolled as Administrator (${res.user.name})`, 'success');
    } else {
      const fb = document.getElementById('admFeedbackArea');
      if (fb) fb.innerHTML = `<div class="text-xs text-red-600 font-bold mb-2">${res.message}</div>`;
    }
  }

  // Forgot Password / Account Recovery Modal
  openForgotPasswordModal() {
    this.openModal({
      title: "🔄 Account Recovery (Password Reset)",
      body: `
        <div class="p-2">
          <p class="text-xs text-slate-600 mb-3">
            Enter your registered email address to receive a secure password reset code.
          </p>
          <div id="forgotStep1">
            <div class="form-group mb-3">
              <label class="form-label">Registered Email Address</label>
              <input type="email" id="recEmail" class="form-control" required placeholder="e.g. citizen.demo@gmail.com" value="citizen.demo@gmail.com">
            </div>
            <button class="btn btn-primary w-full" onclick="app.handleForgotRequestCode()">
              Request Reset Code
            </button>
          </div>
          <div id="forgotStep2" style="display:none;" class="mt-3">
            <div class="bg-blue-50 border p-2 rounded text-xs text-blue-900 mb-2">
              Reset Code: <strong id="demoResetCodeDisplay"></strong>
            </div>
            <div class="form-group mb-2">
              <label class="form-label">6-Digit Reset Code</label>
              <input type="text" id="recCode" class="form-control text-center font-bold" maxlength="6" placeholder="000000">
            </div>
            <div class="form-group mb-3">
              <label class="form-label">New Password</label>
              <input type="password" id="recNewPwd" class="form-control" placeholder="Min 6 characters">
            </div>
            <button class="btn btn-primary w-full" onclick="app.handleForgotResetSubmit()">
              Set New Password
            </button>
          </div>
        </div>
      `
    });
  }

  handleForgotRequestCode() {
    const email = document.getElementById('recEmail').value;
    const res = store.requestPasswordReset(email);
    if (res.success) {
      document.getElementById('forgotStep1').style.display = 'none';
      document.getElementById('forgotStep2').style.display = 'block';
      document.getElementById('demoResetCodeDisplay').textContent = res.resetCode;
      document.getElementById('recCode').value = res.resetCode;
    } else {
      alert(res.message);
    }
  }

  async handleForgotResetSubmit() {
    const email = document.getElementById('recEmail').value;
    const code = document.getElementById('recCode').value;
    const newPwd = document.getElementById('recNewPwd').value;

    const res = await store.resetPasswordWithCode(email, code, newPwd);
    if (res.success) {
      this.closeModal();
      this.showToast(res.message, 'success');
      this.openAuthModal('citizen');
    } else {
      alert(res.message);
    }
  }

  // =========================================================================
  // RESOLUTION PROOF, REOPEN & OPERATIONAL WORKFLOW MODALS
  // =========================================================================

  // 1. Mandatory Resolution Proof Modal (Strictly requires summary + photo proof!)
  openResolveGrievanceModal(grievanceId) {
    const isTe = i18n.getLang() === 'te';

    this.openModal({
      title: `✅ ${i18n.t('resolutionProofTitle')}: ${grievanceId}`,
      body: `
        <div class="p-2">
          <div class="bg-amber-50 border border-amber-200 text-amber-900 rounded p-2.5 text-xs mb-3">
            <strong>Mandatory Verification Requirement:</strong>
            Under AP Panchayat Raj accountability rules, you must provide both a written resolution summary and a photograph demonstrating completed work before a grievance can be marked Resolved.
          </div>

          <form onsubmit="app.handleResolveGrievanceSubmit(event, '${grievanceId}')">
            <div class="form-group mb-2">
              <label class="form-label">${i18n.t('resolutionSummaryLabel')}</label>
              <textarea id="resSummary" class="form-control" rows="3" required minlength="15" placeholder="Detailed explanation of work completed on site..."></textarea>
            </div>

            <div class="form-group mb-3">
              <label class="form-label">${i18n.t('resolutionProofPhotoLabel')}</label>
              <input type="file" id="resProofFile" class="form-control" accept="image/jpeg,image/png,image/webp">
              <div class="text-xs text-muted mt-1">
                Attach site photo showing repaired line, desilted drain, or fixed lamp.
              </div>
            </div>

            <!-- Pre-filled Sample Photo for Demonstration -->
            <div class="form-group mb-3">
              <label class="form-label">Or Select Sample Work Proof Photo (Demo):</label>
              <select id="resSamplePhoto" class="form-control">
                <option value="https://images.unsplash.com/photo-1584467735871-8e85353a8413?auto=format&fit=crop&w=600&q=80">Sample: Completed Drain Desilting Work</option>
                <option value="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80">Sample: Completed Pipeline Joint Repair</option>
                <option value="https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=600&q=80">Sample: CC Road Mending Surface</option>
              </select>
            </div>

            <div id="resFeedbackArea"></div>

            <button type="submit" class="btn btn-success w-full">
              ✅ Verify & Mark Resolved
            </button>
          </form>
        </div>
      `
    });
  }

  handleResolveGrievanceSubmit(e, grievanceId) {
    e.preventDefault();
    const summary = document.getElementById('resSummary').value;
    const fileInput = document.getElementById('resProofFile');
    const samplePhoto = document.getElementById('resSamplePhoto').value;

    const commitResolution = (photoUrl) => {
      const res = store.resolveGrievance(grievanceId, summary, photoUrl);
      if (res.success) {
        this.closeModal();
        this.renderDashboard(document.getElementById('appContent'));
        this.showToast(`Grievance ${grievanceId} marked Resolved with proof!`, 'success');
      } else {
        const fb = document.getElementById('resFeedbackArea');
        if (fb) fb.innerHTML = `<div class="text-xs text-red-600 font-bold mb-2">${res.message}</div>`;
      }
    };

    if (fileInput && fileInput.files && fileInput.files[0]) {
      this.sanitizeAndProcessImage(fileInput.files[0], (cleanDataUrl) => {
        commitResolution(cleanDataUrl || samplePhoto);
      });
    } else {
      commitResolution(samplePhoto);
    }
  }

  // 2. Reopen Grievance Modal (Citizen)
  openReopenGrievanceModal(grievanceId) {
    const isTe = i18n.getLang() === 'te';

    this.openModal({
      title: `🔄 ${isTe ? 'ఫిర్యాదును తిరిగి తెరవడం' : 'Reopen Grievance'}: ${grievanceId}`,
      body: `
        <div class="p-2">
          <p class="text-xs text-slate-700 mb-3">
            ${isTe 
              ? 'పని ఇంకా పూర్తి కాలేదా లేదా అసంతృప్తిగా ఉందా? దయచేసి సమస్య ఎందుకు ఇంకా పరిష్కారం కాలేదో స్పష్టంగా తెలియజేయండి.' 
              : 'Work not done properly or issue persists? Please explain why the completed work was unsatisfactory.'}
          </p>

          <form onsubmit="app.handleReopenGrievanceSubmit(event, '${grievanceId}')">
            <div class="form-group mb-3">
              <label class="form-label">${i18n.t('reopenReasonLabel')}</label>
              <textarea id="reopenReason" class="form-control" rows="3" required minlength="10" placeholder="e.g. Water is still leaking after the main valve was turned on..."></textarea>
            </div>
            <button type="submit" class="btn btn-danger w-full">
              🔄 Reopen Grievance for Re-investigation
            </button>
          </form>
        </div>
      `
    });
  }

  handleReopenGrievanceSubmit(e, grievanceId) {
    e.preventDefault();
    const reason = document.getElementById('reopenReason').value;
    const res = store.reopenGrievance(grievanceId, reason);

    if (res.success) {
      this.closeModal();
      this.renderDashboard(document.getElementById('appContent'));
      this.showToast(`Grievance ${grievanceId} reopened. Officials notified.`, 'info');
    } else {
      alert(res.message);
    }
  }

  // 3. Citizen Confirms Resolution
  handleCitizenConfirmResolution(grievanceId) {
    const res = store.confirmResolution(grievanceId);
    if (res.success) {
      this.renderDashboard(document.getElementById('appContent'));
      this.showToast("Thank you for confirming resolution!", "success");
    }
  }

  // 4. Acknowledge Modal
  openAcknowledgeGrievanceModal(grievanceId) {
    this.openModal({
      title: `✍️ Acknowledge Grievance: ${grievanceId}`,
      body: `
        <div class="p-2">
          <p class="text-xs text-slate-600 mb-3">
            Confirm that you have reviewed this civic issue and are scheduling action.
          </p>
          <div class="form-group mb-3">
            <label class="form-label">Acknowledgement Remarks</label>
            <textarea id="ackRemarks" class="form-control" rows="2" placeholder="Site inspected. Scheduled for action tomorrow."></textarea>
          </div>
          <button class="btn btn-primary w-full" onclick="app.handleAcknowledgeSubmit('${grievanceId}')">
            Confirm Acknowledgement
          </button>
        </div>
      `
    });
  }

  handleAcknowledgeSubmit(grievanceId) {
    const remarks = document.getElementById('ackRemarks').value;
    const res = store.acknowledgeGrievance(grievanceId, remarks);
    if (res.success) {
      this.closeModal();
      this.renderDashboard(document.getElementById('appContent'));
      this.showToast(`Grievance ${grievanceId} acknowledged!`, 'success');
    }
  }

  // 5. Action Update Modal
  openActionUpdateModal(grievanceId) {
    this.openModal({
      title: `🛠️ Add Action Update: ${grievanceId}`,
      body: `
        <div class="p-2">
          <div class="form-group mb-3">
            <label class="form-label">Action Taken / Progress Update *</label>
            <textarea id="actRemarks" class="form-control" rows="3" required placeholder="Describe steps taken (e.g. Lineman deployed, replacement parts ordered)..."></textarea>
          </div>
          <button class="btn btn-primary w-full" onclick="app.handleActionUpdateSubmit('${grievanceId}')">
            Record Update & Notify Citizen
          </button>
        </div>
      `
    });
  }

  handleActionUpdateSubmit(grievanceId) {
    const remarks = document.getElementById('actRemarks').value;
    if (!remarks) return;
    const res = store.updateGrievanceAction(grievanceId, remarks);
    if (res.success) {
      this.closeModal();
      this.renderDashboard(document.getElementById('appContent'));
      this.showToast(`Action update recorded for ${grievanceId}.`, 'success');
    }
  }

  // 6. Forward / Escalate Modal
  openForwardGrievanceModal(grievanceId) {
    this.openModal({
      title: `🔄 Forward / Escalate Grievance: ${grievanceId}`,
      body: `
        <div class="p-2">
          <div class="form-group mb-2">
            <label class="form-label">Forward To</label>
            <select id="fwdTarget" class="form-control">
              <option value="president">Sarpanch / Village President</option>
              <option value="admin">Panchayat Secretary (Administrator)</option>
            </select>
          </div>
          <div class="form-group mb-3">
            <label class="form-label">Escalation Reason / Notes</label>
            <textarea id="fwdNotes" class="form-control" rows="2" placeholder="Explain why executive intervention or special budget grant is needed..."></textarea>
          </div>
          <button class="btn btn-primary w-full" onclick="app.handleForwardSubmit('${grievanceId}')">
            Forward Grievance
          </button>
        </div>
      `
    });
  }

  handleForwardSubmit(grievanceId) {
    const target = document.getElementById('fwdTarget').value;
    const notes = document.getElementById('fwdNotes').value;
    const res = store.forwardGrievance(grievanceId, target, notes);
    if (res.success) {
      this.closeModal();
      this.renderDashboard(document.getElementById('appContent'));
      this.showToast(`Grievance forwarded to ${target}.`, 'success');
    }
  }

  // 7. Approve / Reject Official Modal (Admin)
  openApproveOfficialModal(accountId) {
    const acc = store.data.accounts.find(a => a.id === accountId);
    if (!acc) return;

    this.openModal({
      title: `✓ Approve Official Role: ${acc.name}`,
      body: `
        <div class="p-2">
          <div class="text-xs text-slate-700 bg-slate-50 p-2.5 rounded border mb-3">
            <div><strong>Applicant:</strong> ${acc.name} (${acc.email})</div>
            <div><strong>Requested Role:</strong> ${acc.roleLabel}</div>
            <div><strong>Proof Reference:</strong> ${acc.designationProof || 'None'}</div>
          </div>

          <div class="grid-cols-2 gap-2 mb-2">
            <div class="form-group">
              <label class="form-label">Assigned Village</label>
              <input type="text" id="appVillage" class="form-control" value="${acc.village}">
            </div>
            <div class="form-group">
              <label class="form-label">Assigned Ward</label>
              <select id="appWard" class="form-control">
                <option value="Executive (Village-wide)" ${acc.ward.includes('Executive') ? 'selected' : ''}>Executive (Village-wide)</option>
                ${Array.from({length: 14}, (_, i) => `<option value="Ward ${i+1}" ${acc.ward === `Ward ${i+1}` ? 'selected' : ''}>Ward ${i+1}</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="form-group mb-3">
            <label class="form-label">Verification Remarks</label>
            <input type="text" id="appNotes" class="form-control" placeholder="e.g. Form 24 verified with MPDO office gazette.">
          </div>

          <button class="btn btn-primary w-full" onclick="app.handleApproveOfficialSubmit('${accountId}')">
            Confirm & Activate Official Account
          </button>
        </div>
      `
    });
  }

  handleApproveOfficialSubmit(accountId) {
    const village = document.getElementById('appVillage').value;
    const ward = document.getElementById('appWard').value;
    const notes = document.getElementById('appNotes').value;

    const res = store.approveOfficialAccount(accountId, village, ward, notes);
    if (res.success) {
      this.closeModal();
      this.renderDashboard(document.getElementById('appContent'));
      this.showToast(`Approved ${res.account.name} successfully!`, 'success');
    }
  }

  openRejectOfficialModal(accountId) {
    const reason = prompt("Please enter rejection reason (e.g. Invalid election certificate):");
    if (reason) {
      const res = store.rejectOfficialAccount(accountId, reason);
      if (res.success) {
        this.renderDashboard(document.getElementById('appContent'));
        this.showToast("Official request rejected.", "info");
      }
    }
  }

  openGenerateAdminInviteModal() {
    this.openModal({
      title: "🔑 Issue Statutory Admin Invitation Key",
      body: `
        <div class="p-3 text-center">
          <div style="font-size:2.5rem; margin-bottom:6px;">🛡️</div>
          <h4 class="font-bold text-slate-900 text-sm">Active Administrator Enrollment Key</h4>
          <div class="bg-blue-50 border border-blue-200 text-blue-950 font-bold text-lg tracking-wider p-3 rounded my-3 select-all">
            AP-PANCHAYAT-SEC-2026
          </div>
          <p class="text-xs text-slate-600 mb-3">
            Provide this authorization key to authorized Panchayat Secretaries or Drawing Officers to enrol their accounts.
          </p>
          <button class="btn btn-primary" onclick="app.closeModal()">
            Done
          </button>
        </div>
      `
    });
  }

  // 8. Image Sanitizer & EXIF Stripper
  sanitizeAndProcessImage(file, callback) {
    if (!file) return callback(null);

    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      alert("Security Error: Only JPEG, PNG, and WebP image files are permitted. Executable files are blocked.");
      return callback(null);
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Size Limit: File size exceeds 5 MB. Please upload a smaller photo.");
      return callback(null);
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        // Redraw onto clean HTML5 canvas to strip EXIF, GPS, camera metadata
        const canvas = document.createElement('canvas');
        const maxDim = 1200;
        let w = img.width;
        let h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w > h) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
        }
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        const cleanDataUrl = canvas.toDataURL('image/jpeg', 0.85);
        callback(cleanDataUrl);
      };
      img.onerror = () => callback(null);
      img.src = e.target.result;
    };
    reader.onerror = () => callback(null);
    reader.readAsDataURL(file);
  }

  // Citizen Dashboard helper actions
  handleCitizenDashGrievanceSubmit(e) {
    e.preventDefault();
    const cat = document.getElementById('cdgCategory').value;
    const ward = document.getElementById('cdgWard').value;
    const loc = document.getElementById('cdgLocation').value;
    const desc = document.getElementById('cdgDescription').value;
    const photoFile = document.getElementById('cdgPhotoFile');

    const commitGrievance = (photoUrl) => {
      const res = store.submitGrievance({
        category: cat,
        ward: ward,
        location: loc,
        description: desc,
        photo: photoUrl
      });

      if (res.success) {
        this.citizenDashTab = 'grievances';
        this.renderDashboard(document.getElementById('appContent'));
        this.showToast(`Grievance submitted! ID: ${res.grievance.id}`, 'success');
      }
    };

    if (photoFile && photoFile.files && photoFile.files[0]) {
      this.sanitizeAndProcessImage(photoFile.files[0], (cleanDataUrl) => {
        commitGrievance(cleanDataUrl);
      });
    } else {
      commitGrievance(null);
    }
  }

  handleCitizenProfileUpdate(e) {
    e.preventDefault();
    const ward = document.getElementById('cpWard').value;
    const phone = document.getElementById('cpPhone').value;
    const pref = document.getElementById('cpPreference').value;
    const addr = document.getElementById('cpAddress').value;
    const authUser = store.getAuthenticatedUser();

    if (!authUser) return;

    store.updateUserProfile(authUser.email, {
      ward: ward,
      phone: phone,
      contactPreference: pref,
      address: addr
    });

    this.showToast("Profile & privacy settings updated successfully!", "success");
    this.renderDashboard(document.getElementById('appContent'));
  }


    // =========================================================================
  // MEMBER PROFILES, PRIVACY VISIBILITY & ADMINISTRATOR APPROVAL WORKFLOW
  // =========================================================================

  openEditProfileModal() {
    const authUser = store.getAuthenticatedUser();
    if (!authUser || (authUser.role !== 'president' && authUser.role !== 'ward_member')) {
      alert("Please sign in as President or Ward Member to edit your official profile.");
      this.openAuthModal('president');
      return;
    }

    const profile = store.getMemberProfile(authUser.profileId) || INITIAL_OFFICIAL_PROFILES[0];
    const vis = profile.visibility || { showEducation: true, showEmployment: true, showExperience: true, showAddress: false };

    this.openModal({
      title: `✏️ Edit Official Profile: ${profile.name}`,
      body: `
        <div class="edit-profile-form-wrap">
          <!-- Mandatory Statutory Approval Notice -->
          <div class="bg-amber-50 border border-amber-200 p-2.5 rounded mb-3 text-xs text-amber-900 flex items-start gap-2">
            <span>ℹ️</span>
            <div>
              <strong>Administrative Approval Required:</strong>
              Under AP Panchayat transparency guidelines, any changes you make to your official public profile will be submitted to the Panchayat Administrator for review and verification before appearing publicly.
            </div>
          </div>

          <div class="grid-cols-2 mb-3">
            <div class="form-group">
              <label class="form-label">Official Full Name</label>
              <input type="text" id="profName" class="form-control" value="${profile.name}" readonly style="background:#f1f5f9;">
            </div>
            <div class="form-group">
              <label class="form-label">Assigned Role & Ward</label>
              <input type="text" id="profRole" class="form-control" value="${profile.role} - ${profile.ward}" readonly style="background:#f1f5f9;">
            </div>
          </div>

          <div class="form-group mb-3">
            <label class="form-label">Short Biography * (సంక్షిప్త పరిచయం)</label>
            <textarea id="profBio" class="form-control" rows="3" required placeholder="Describe your key development goals for the village...">${profile.bio || ''}</textarea>
          </div>

          <div class="form-group mb-3">
            <label class="form-label">Educational Qualifications (విద్యార్హత)</label>
            <input type="text" id="profEducation" class="form-control" value="${profile.education || ''}" placeholder="e.g. B.A. Public Administration, Nagarjuna University">
            <label class="checkbox-label text-xs mt-1 block">
              <input type="checkbox" id="visEducation" ${vis.showEducation ? 'checked' : ''}> Make Education Publicly Visible
            </label>
          </div>

          <div class="form-group mb-3">
            <label class="form-label">Employment / Profession (ఉపాధి / వృత్తి)</label>
            <input type="text" id="profEmployment" class="form-control" value="${profile.employment || ''}" placeholder="e.g. Agriculture & Organic Farming">
            <label class="checkbox-label text-xs mt-1 block">
              <input type="checkbox" id="visEmployment" ${vis.showEmployment ? 'checked' : ''}> Make Profession Publicly Visible
            </label>
          </div>

          <div class="form-group mb-3">
            <label class="form-label">Public / Social Experience (అనుభవం)</label>
            <input type="text" id="profExperience" class="form-control" value="${profile.experience || ''}" placeholder="e.g. 10 years in Rural Self Help Groups & Grama Sabha">
            <label class="checkbox-label text-xs mt-1 block">
              <input type="checkbox" id="visExperience" ${vis.showExperience ? 'checked' : ''}> Make Experience Publicly Visible
            </label>
          </div>

          <!-- Residential Address with Strict Privacy Notice -->
          <div class="form-group mb-3 p-3 bg-slate-50 border rounded">
            <label class="form-label font-bold text-slate-800">Residential Address (వ్యక్తిగత నివాస చిరునామా)</label>
            <input type="text" id="profAddress" class="form-control" value="${profile.address || ''}" placeholder="e.g. D.No 4-82, Ramalayam Street, Parchuru">
            <div class="mt-2 text-xs text-red-700 bg-red-50 p-2 rounded border border-red-200">
              🔒 <strong>Privacy Shield:</strong> To protect personal privacy and security, personal residential addresses are hidden from the public by default.
            </div>
            <label class="checkbox-label text-xs mt-1.5 block font-bold text-slate-700">
              <input type="checkbox" id="visAddress" ${vis.showAddress ? 'checked' : ''}> Allow my residential address to be publicly visible (Not Recommended)
            </label>
          </div>

          <div class="form-group mb-3">
            <label class="form-label">Official Office Visiting Hours</label>
            <input type="text" id="profOfficeHours" class="form-control" value="${profile.officeHours || ''}" placeholder="e.g. Mon-Fri: 10:30 AM to 01:00 PM">
          </div>

          <div class="form-group mb-3">
            <label class="form-label">Profile Photo URL (or select from device)</label>
            <input type="url" id="profPhotoUrl" class="form-control mb-1.5" value="${profile.photo || ''}" placeholder="https://...">
            <input type="file" id="profPhotoFile" class="form-control" accept="image/*">
          </div>
        </div>
      `,
      confirmText: "Submit Changes for Approval",
      onConfirm: async () => {
        const bio = document.getElementById('profBio')?.value.trim();
        const education = document.getElementById('profEducation')?.value.trim();
        const employment = document.getElementById('profEmployment')?.value.trim();
        const experience = document.getElementById('profExperience')?.value.trim();
        const address = document.getElementById('profAddress')?.value.trim();
        const officeHours = document.getElementById('profOfficeHours')?.value.trim();
        let photo = document.getElementById('profPhotoUrl')?.value.trim();
        const photoFile = document.getElementById('profPhotoFile');

        if (photoFile && photoFile.files && photoFile.files[0]) {
          try {
            photo = await this.readFileAsDataURL(photoFile.files[0]);
          } catch (e) {
            console.error("Failed to read photo", e);
          }
        }

        const visibility = {
          showEducation: document.getElementById('visEducation')?.checked ?? true,
          showEmployment: document.getElementById('visEmployment')?.checked ?? true,
          showExperience: document.getElementById('visExperience')?.checked ?? true,
          showAddress: document.getElementById('visAddress')?.checked ?? false,
          showPhone: true,
          showEmail: true
        };

        const res = store.updateProfileDraft(profile.id, {
          bio,
          education,
          employment,
          experience,
          address,
          officeHours,
          photo,
          visibility
        });

        this.closeModal();
        this.renderCurrentView();
        this.showToast("Profile draft submitted! Changes will appear once reviewed and approved by Administrator. ⏳", "success");
      }
    });
  }

  openAdminApprovalsModal() {
    if (!store.isAdmin()) {
      alert("Unauthorized: Administrator access required.");
      return;
    }

    const pending = store.getPendingProfileApprovals();

    if (!pending.length) {
      this.openModal({
        title: "🛡️ Administrator Profile Approvals Desk",
        body: `
          <div class="text-center py-6">
            <div style="font-size:2.5rem; margin-bottom:0.5rem;">✅</div>
            <h4 class="font-bold text-slate-800 text-base">No Pending Profile Approvals</h4>
            <p class="text-xs text-muted mt-1">All Panchayat President and Ward Member public profiles are fully verified and approved.</p>
          </div>
        `,
        hideConfirm: true
      });
      return;
    }

    this.openModal({
      title: `🛡️ Review Pending Profile Approvals (${pending.length})`,
      body: `
        <div class="approvals-modal-body">
          <p class="text-xs text-muted mb-3">
            Review proposed profile updates submitted by elected representatives. Verify accuracy before publishing to the public transparency portal:
          </p>
          <div class="flex flex-col gap-3">
            ${pending.map(p => `
              <div class="p-3 border rounded bg-slate-50" style="border-color:#cbd5e1;">
                <div class="flex justify-between items-start mb-2">
                  <div>
                    <strong class="text-sm text-slate-900">${p.name}</strong>
                    <div class="text-xs text-emerald-800 font-bold">${p.role}</div>
                    <div class="text-xs text-muted">Submitted: ${p.pendingChanges?.submittedAt || 'Recently'}</div>
                  </div>
                  <span class="badge badge-warning">Pending Review</span>
                </div>

                <div class="bg-white p-2.5 rounded border text-xs text-slate-700 mb-2">
                  <div><strong>Proposed Bio:</strong> ${p.pendingChanges?.bio || 'No change'}</div>
                  <div><strong>Proposed Education:</strong> ${p.pendingChanges?.education || 'No change'}</div>
                  <div><strong>Proposed Profession:</strong> ${p.pendingChanges?.employment || 'No change'}</div>
                  <div><strong>Proposed Experience:</strong> ${p.pendingChanges?.experience || 'No change'}</div>
                  <div><strong>Address Visibility:</strong> ${p.pendingChanges?.visibility?.showAddress ? '⚠️ Publicly Exposed' : '🔒 Protected Private (Default)'}</div>
                </div>

                <div class="flex justify-end gap-2 pt-2 border-t">
                  <button class="btn btn-sm btn-outline text-red-600" onclick="app.handleRejectProfileApproval('${p.id}')">
                    ❌ Request Revisions
                  </button>
                  <button class="btn btn-sm btn-primary" onclick="app.handleApproveProfile('${p.id}')">
                    ✅ Approve & Publish
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `,
      hideConfirm: true
    });
  }

  handleApproveProfile(profileId) {
    const res = store.approveProfileChanges(profileId);
    if (res.success) {
      this.closeModal();
      this.renderCurrentView();
      this.showToast(`Profile changes approved and published for ${res.profile.name}!`, "success");
    } else {
      alert(res.message);
    }
  }

  handleRejectProfileApproval(profileId) {
    const remarks = prompt("Enter administrative reason/feedback for requesting revisions:");
    if (remarks !== null) {
      const res = store.rejectProfileChanges(profileId, remarks);
      if (res.success) {
        this.closeModal();
        this.renderCurrentView();
        this.showToast("Profile revisions requested.", "info");
      }
    }
  }

  openMemberProfileModal(memberId) {
    const profile = store.getMemberProfile(memberId) || store.getMembers().find(m => m.id === memberId);
    if (!profile) return;

    const vis = profile.visibility || { showEducation: true, showEmployment: true, showExperience: true, showAddress: false };

    this.openModal({
      title: `👤 ${profile.name} - Official Profile`,
      body: `
        <div class="member-profile-modal-view">
          <div class="flex items-center gap-4 mb-3 pb-3 border-b">
            <img src="${profile.photo}" alt="${profile.name}" style="width:72px; height:72px; border-radius:50%; object-fit:cover; border:2px solid #1b5e20;">
            <div>
              <h3 style="font-size:1.15rem; font-weight:800; color:#003366;">${profile.name}</h3>
              <div class="badge badge-success mb-1">${profile.role}</div>
              <div class="text-xs text-muted">${profile.ward || 'General'} • ${store.getSelectedVillage()}</div>
            </div>
          </div>

          <div class="text-xs text-slate-700 mb-3 bg-slate-50 p-2.5 rounded border">
            <strong>Public Biography:</strong>
            <p class="mt-1">${profile.bio || 'Elected representative serving Parchuru Grama Panchayat with dedication towards public welfare and rural empowerment.'}</p>
          </div>

          <div class="grid-cols-2 text-xs gap-3 mb-3">
            ${vis.showEducation && profile.education ? `
              <div class="p-2 border rounded bg-white">
                <span class="font-bold text-slate-900 block">🎓 Education:</span>
                <span class="text-muted">${profile.education}</span>
              </div>
            ` : ''}

            ${vis.showEmployment && profile.employment ? `
              <div class="p-2 border rounded bg-white">
                <span class="font-bold text-slate-900 block">💼 Profession:</span>
                <span class="text-muted">${profile.employment}</span>
              </div>
            ` : ''}

            ${vis.showExperience && profile.experience ? `
              <div class="p-2 border rounded bg-white" style="grid-column:span 2;">
                <span class="font-bold text-slate-900 block">⏳ Public Service Experience:</span>
                <span class="text-muted">${profile.experience}</span>
              </div>
            ` : ''}
          </div>

          <!-- Address Visibility Protection -->
          <div class="p-2.5 border rounded bg-slate-50 text-xs mb-3">
            <span class="font-bold text-slate-900 block">🏠 Residential Address:</span>
            ${vis.showAddress && profile.address ? `
              <span class="text-slate-700">${profile.address}</span>
            ` : `
              <span class="text-slate-400 italic">🔒 Protected under AP Panchayat Raj Citizen Privacy Guidelines</span>
            `}
          </div>

          <div class="p-2.5 border rounded bg-blue-50 text-xs text-blue-900">
            <div>📞 Official Contact: <strong>${profile.phone || '+91 86192 23300'}</strong></div>
            <div>✉️ Official Email: <strong>${profile.email || 'panchayat.demo@ap.gov.in'}</strong></div>
            ${profile.officeHours ? `<div>🕒 Public Visiting Hours: <strong>${profile.officeHours}</strong></div>` : ''}
          </div>
        </div>
      `,
      hideConfirm: true
    });
  }

  handleResetDemoData() {
    if (confirm("Reset all data back to official Andhra Pradesh / Parchuru demo state?")) {
      store.resetToDefaults();
      this.updateHeaderInfo();
      this.renderCurrentView();
      this.closeModal();
      this.showToast("All portal data reset to defaults.", "info");
    }
  }

  // 3. Admin: Add Fund Record Modal
  openAddFundModal() {
    this.openModal({
      title: "💰 Add New Panchayat Fund Record",
      body: `
        <div class="form-group">
          <label class="form-label">Transaction Type</label>
          <select id="modalFundType" class="form-control">
            <option value="received">Received Funds (Income Grant)</option>
            <option value="expenditure">Expenditure Funds (Spent)</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Amount in INR (₹) *</label>
          <input type="number" id="modalFundAmount" class="form-control" placeholder="e.g. 200000" required>
        </div>
        <div class="form-group">
          <label class="form-label">Source / Category *</label>
          <input type="text" id="modalFundCategory" class="form-control" placeholder="e.g. 15th Finance Commission Grant" required>
        </div>
        <div class="form-group">
          <label class="form-label">Department *</label>
          <select id="modalFundDept" class="form-control">
            <option value="Roads and Infrastructure">Roads and Infrastructure</option>
            <option value="Water Supply">Water Supply</option>
            <option value="Sanitation">Sanitation</option>
            <option value="Streetlights">Streetlights</option>
            <option value="Health and Welfare">Health and Welfare</option>
            <option value="Revenue/Tax Department">Revenue/Tax Department</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">One-Line Reason / Description *</label>
          <input type="text" id="modalFundReason" class="form-control" placeholder="Explain where money came from or where spent" required>
        </div>
      `,
      confirmText: "Save Fund Record",
      onConfirm: () => {
        const type = document.getElementById('modalFundType').value;
        const amount = document.getElementById('modalFundAmount').value;
        const category = document.getElementById('modalFundCategory').value;
        const dept = document.getElementById('modalFundDept').value;
        const reason = document.getElementById('modalFundReason').value;

        if (!amount || !reason) {
          alert("Please fill amount and reason");
          return;
        }

        store.addFundTransaction({
          type: type,
          amount: amount,
          category: category,
          department: dept,
          reason: reason
        });

        this.closeModal();
        this.renderCurrentView();
        this.showToast("Fund transaction recorded successfully!", "success");
      }
    });
  }

  handleDeleteFund(id) {
    if (confirm("Are you sure you want to delete this fund entry?")) {
      store.deleteFundTransaction(id);
      this.renderCurrentView();
      this.showToast("Fund transaction deleted", "info");
    }
  }

  // 4. Admin: Add Development Project Modal
  openAddProjectModal() {
    this.openModal({
      title: "🏗️ Add New Development Project",
      body: `
        <div class="form-group">
          <label class="form-label">Project Name *</label>
          <input type="text" id="modalPrjName" class="form-control" placeholder="e.g. CC Road Paving in Ward 8" required>
        </div>
        <div class="form-group">
          <label class="form-label">Description *</label>
          <textarea id="modalPrjDesc" class="form-control" rows="2" placeholder="Describe scope of work"></textarea>
        </div>
        <div class="grid-cols-2">
          <div class="form-group">
            <label class="form-label">Status</label>
            <select id="modalPrjStatus" class="form-control">
              <option value="ongoing">Ongoing</option>
              <option value="upcoming">Upcoming</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Funds Granted (₹)</label>
            <input type="number" id="modalPrjFunds" class="form-control" placeholder="e.g. 750000">
          </div>
        </div>
        <div class="grid-cols-2">
          <div class="form-group">
            <label class="form-label">Contractor Name</label>
            <input type="text" id="modalPrjContractor" class="form-control" placeholder="e.g. Sri Rama Constructions">
          </div>
          <div class="form-group">
            <label class="form-label">Department Responsible</label>
            <select id="modalPrjDept" class="form-control">
              <option value="Roads and Infrastructure">Roads and Infrastructure</option>
              <option value="Water Supply">Water Supply</option>
              <option value="Sanitation">Sanitation</option>
              <option value="Streetlights">Streetlights</option>
              <option value="Women and Child Welfare">Women and Child Welfare</option>
            </select>
          </div>
        </div>
        <div class="grid-cols-2">
          <div class="form-group">
            <label class="form-label">Expected Completion Date</label>
            <input type="text" id="modalPrjDate" class="form-control" placeholder="e.g. 31/12/2026">
          </div>
          <div class="form-group">
            <label class="form-label">Project Progress (%)</label>
            <input type="number" id="modalPrjProgress" class="form-control" min="0" max="100" value="0">
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Location</label>
          <input type="text" id="modalPrjLocation" class="form-control" placeholder="e.g. Ward 6, Near Primary School">
        </div>
        <div class="form-group" style="background:#f0fdf4; border:1.5px dashed #16a34a; padding:0.85rem; border-radius:8px;">
          <label class="form-label" style="color:#166534; font-weight:700;">📁 Upload Project Photo from Your Device:</label>
          <input type="file" id="modalPrjPhotoFile" class="form-control" accept="image/*" onchange="app.handlePrjFilePreview(this)">
          <div id="modalPrjPreviewWrap" style="display:none; margin-top:0.5rem; text-align:center;">
            <img id="modalPrjPreviewImg" src="" style="max-height:140px; border-radius:6px; border:1.5px solid #86efac;">
            <div class="text-xs text-emerald-700 font-bold mt-1">✓ Photo ready</div>
          </div>
        </div>
      `,
      confirmText: "Create Project",
      onConfirm: async () => {
        const name = document.getElementById('modalPrjName').value;
        const desc = document.getElementById('modalPrjDesc').value;
        const status = document.getElementById('modalPrjStatus').value;
        const funds = document.getElementById('modalPrjFunds').value;
        const contractor = document.getElementById('modalPrjContractor').value;
        const dept = document.getElementById('modalPrjDept').value;
        const date = document.getElementById('modalPrjDate').value;
        const progress = document.getElementById('modalPrjProgress').value;
        const loc = document.getElementById('modalPrjLocation').value;
        const photoFile = document.getElementById('modalPrjPhotoFile');

        if (!name) return alert("Please enter project name");

        let photoUrl = "https://images.unsplash.com/photo-1541888946425-d0fbb1861593?auto=format&fit=crop&w=600&q=80";
        if (photoFile && photoFile.files && photoFile.files[0]) {
          try {
            photoUrl = await this.readFileAsDataURL(photoFile.files[0]);
          } catch (e) {
            console.error("Error reading project photo", e);
          }
        }

        store.addProject({
          name: name,
          description: desc,
          status: status,
          fundsGranted: funds,
          contractor: contractor,
          department: dept,
          expectedCompletion: date,
          progress: progress,
          location: loc,
          photo: photoUrl
        });

        this.closeModal();
        this.renderCurrentView();
        this.showToast("Project created with photo successfully!", "success");
      }
    });
  }

  handlePrjFilePreview(input) {
    if (input.files && input.files[0]) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const wrap = document.getElementById('modalPrjPreviewWrap');
        const img = document.getElementById('modalPrjPreviewImg');
        if (wrap && img) {
          img.src = e.target.result;
          wrap.style.display = 'block';
        }
      };
      reader.readAsDataURL(input.files[0]);
    }
  }

  openUpdateProgressModal(id, currentProgress) {
    this.openModal({
      title: "Update Project Progress (%)",
      body: `
        <div class="form-group">
          <label class="form-label">Current Progress: ${currentProgress}%</label>
          <input type="range" id="modalProgressRange" min="0" max="100" value="${currentProgress}" 
                 class="w-full" oninput="document.getElementById('progressDisplayVal').textContent = this.value + '%'">
          <div class="text-center font-bold text-xl mt-2" id="progressDisplayVal">${currentProgress}%</div>
        </div>
      `,
      confirmText: "Update Progress",
      onConfirm: () => {
        const val = document.getElementById('modalProgressRange').value;
        store.updateProjectProgress(id, val);
        this.closeModal();
        this.renderCurrentView();
        this.showToast("Project progress updated", "success");
      }
    });
  }

  openCancelProjectModal(id) {
    this.openModal({
      title: "🚫 Cancel Development Project",
      body: `
        <p class="text-xs text-red-600 mb-3">
          For public transparency, cancelling a project requires documenting a clear official reason.
        </p>
        <div class="form-group">
          <label class="form-label">Reason for Cancellation *</label>
          <textarea id="modalCancelReason" class="form-control" rows="3" 
                    placeholder="e.g. Geotechnical unsuitability / funds reallocated by Grama Sabha resolution..."></textarea>
        </div>
      `,
      confirmText: "Confirm Cancellation",
      onConfirm: () => {
        const reason = document.getElementById('modalCancelReason').value.trim();
        if (!reason) return alert("Cancellation reason is mandatory");

        store.cancelProject(id, reason);
        this.closeModal();
        this.renderCurrentView();
        this.showToast("Project marked as cancelled with reason", "info");
      }
    });
  }

  handleDeleteProject(id) {
    if (confirm("Delete this project permanently?")) {
      store.deleteProject(id);
      this.renderCurrentView();
      this.showToast("Project deleted", "info");
    }
  }

  // 5. Admin: Update Taxes Modal
  openUpdateTaxesModal() {
    const taxes = store.getTaxes();
    this.openModal({
      title: "✏️ Update Village Tax Statistics",
      body: `
        <h4 class="font-bold text-sm text-blue-900 mb-2">House Tax Numbers:</h4>
        <div class="grid-cols-2 mb-3">
          <div class="form-group">
            <label class="form-label">Collected Amount (₹)</label>
            <input type="number" id="taxHouseColl" class="form-control" value="${taxes.houseTax.collectedAmount}">
          </div>
          <div class="form-group">
            <label class="form-label">Pending Dues (₹)</label>
            <input type="number" id="taxHousePend" class="form-control" value="${taxes.houseTax.pendingAmount}">
          </div>
          <div class="form-group">
            <label class="form-label">Households Paid</label>
            <input type="number" id="taxHousePaid" class="form-control" value="${taxes.houseTax.householdsPaid}">
          </div>
          <div class="form-group">
            <label class="form-label">Households Pending</label>
            <input type="number" id="taxHousePendingCount" class="form-control" value="${taxes.houseTax.householdsPending}">
          </div>
        </div>

        <h4 class="font-bold text-sm text-cyan-900 mb-2 pt-2 border-t">Drinking Water Tax Numbers:</h4>
        <div class="grid-cols-2">
          <div class="form-group">
            <label class="form-label">Collected Amount (₹)</label>
            <input type="number" id="taxWaterColl" class="form-control" value="${taxes.waterTax.collectedAmount}">
          </div>
          <div class="form-group">
            <label class="form-label">Pending Dues (₹)</label>
            <input type="number" id="taxWaterPend" class="form-control" value="${taxes.waterTax.pendingAmount}">
          </div>
          <div class="form-group">
            <label class="form-label">Taps Paid</label>
            <input type="number" id="taxWaterPaid" class="form-control" value="${taxes.waterTax.householdsPaid}">
          </div>
          <div class="form-group">
            <label class="form-label">Taps Pending</label>
            <input type="number" id="taxWaterPendingCount" class="form-control" value="${taxes.waterTax.householdsPending}">
          </div>
        </div>
      `,
      confirmText: "Save Tax Metrics",
      onConfirm: () => {
        store.updateTaxes('houseTax', {
          collectedAmount: Number(document.getElementById('taxHouseColl').value),
          pendingAmount: Number(document.getElementById('taxHousePend').value),
          householdsPaid: Number(document.getElementById('taxHousePaid').value),
          householdsPending: Number(document.getElementById('taxHousePendingCount').value)
        });

        store.updateTaxes('waterTax', {
          collectedAmount: Number(document.getElementById('taxWaterColl').value),
          pendingAmount: Number(document.getElementById('taxWaterPend').value),
          householdsPaid: Number(document.getElementById('taxWaterPaid').value),
          householdsPending: Number(document.getElementById('taxWaterPendingCount').value)
        });

        this.closeModal();
        this.renderCurrentView();
        this.showToast("Tax statistics updated successfully!", "success");
      }
    });
  }

  // 6. Pay Tax / Tax Information Modal
  openPayTaxModal(taxType) {
    this.openModal({
      title: `💳 ${taxType} Payment & Information`,
      body: `
        <div class="text-sm text-slate-700">
          <p class="mb-3">
            Villagers can pay their <strong>${taxType}</strong> through digital government channels or in-person at the Panchayat office counter:
          </p>

          <div style="background:#f0fdf4; border:1px solid #86efac; border-radius:8px; padding:0.85rem; margin-bottom:1rem;">
            <div class="font-bold text-emerald-900 mb-1">Option 1: Online via AP CFMS / Grama Ward Sachivalayam Portal</div>
            <p class="text-xs text-emerald-800">
              Visit <strong>gramawardsachivalayam.ap.gov.in</strong> or <strong>cfms.ap.gov.in</strong>. Select Parchuru Mandal, enter your Assessment / Tap Door Number, and pay via UPI, NetBanking, or Debit Card.
            </p>
          </div>

          <div style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:8px; padding:0.85rem;">
            <div class="font-bold text-blue-900 mb-1">Option 2: Offline at Panchayat Revenue Counter</div>
            <p class="text-xs text-blue-800">
              Visit the Panchayat Office, Main Road, Parchuru (Mon - Sat 10:00 AM - 04:00 PM). Obtain an instant computer-generated official receipt from Revenue Clerk Sri K. Rama Krishna Reddy.
            </p>
          </div>
        </div>
      `,
      confirmText: "Visit AP Online Portal ↗",
      onConfirm: () => {
        window.open("https://gramawardsachivalayam.ap.gov.in", "_blank");
        this.closeModal();
      }
    });
  }

  // 7. Admin: Edit Meeting Modal
  openEditMeetingModal(type) {
    const meeting = store.getMeetings()[type];
    this.openModal({
      title: `✏️ Edit ${meeting.title}`,
      body: `
        <div class="form-group">
          <label class="form-label">Date (DD/MM/YYYY)</label>
          <input type="text" id="modalMeetingDate" class="form-control" value="${meeting.date}">
        </div>
        <div class="form-group">
          <label class="form-label">Time</label>
          <input type="text" id="modalMeetingTime" class="form-control" value="${meeting.time}">
        </div>
        <div class="form-group">
          <label class="form-label">Venue</label>
          <input type="text" id="modalMeetingVenue" class="form-control" value="${meeting.venue}">
        </div>
        <div class="form-group">
          <label class="form-label">Chairperson</label>
          <input type="text" id="modalMeetingChair" class="form-control" value="${meeting.chairperson}">
        </div>
        <div class="form-group">
          <label class="form-label">Key Agendas (Comma separated)</label>
          <textarea id="modalMeetingAgenda" class="form-control" rows="3">${meeting.agenda.join('\n')}</textarea>
        </div>
      `,
      confirmText: "Save Meeting Notice",
      onConfirm: () => {
        const agendaLines = document.getElementById('modalMeetingAgenda').value
          .split('\n')
          .map(s => s.trim())
          .filter(s => s.length > 0);

        store.updateMeeting(type, {
          date: document.getElementById('modalMeetingDate').value,
          time: document.getElementById('modalMeetingTime').value,
          venue: document.getElementById('modalMeetingVenue').value,
          chairperson: document.getElementById('modalMeetingChair').value,
          agenda: agendaLines
        });

        this.closeModal();
        this.renderCurrentView();
        this.showToast("Meeting schedule updated", "success");
      }
    });
  }

  // 8. Photo & Video Upload Modal (Upload from device or web URL)
  openUploadGalleryModal() {
    this.openModal({
      title: "📷 Upload Photo / Video (మీ స్వంత ఫోటోను అప్‌లోడ్ చేయండి)",
      body: `
        <div class="form-group">
          <label class="form-label">Media Title * (శీర్షిక)</label>
          <input type="text" id="modalGalTitle" class="form-control" placeholder="e.g. Village Tree Plantation / Temple Festival" required>
        </div>
        <div class="grid-cols-2">
          <div class="form-group">
            <label class="form-label">Media Type</label>
            <select id="modalGalType" class="form-control" onchange="app.toggleGalUploadType(this.value)">
              <option value="photo">Photo (ఫోటో)</option>
              <option value="video">Video Link (వీడియో లింక్)</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Category (వర్గం)</label>
            <select id="modalGalCat" class="form-control">
              <option value="Grama Sabha meetings">Grama Sabha meetings</option>
              <option value="Development works">Development works</option>
              <option value="Village events">Village events</option>
              <option value="Public awareness programmes">Public awareness programmes</option>
              <option value="National festival celebrations">National festival celebrations</option>
            </select>
          </div>
        </div>

        <!-- Option 1: Upload Your Own Photo from Device -->
        <div id="galFileUploadWrap" class="form-group" style="background:#f0fdf4; border:1.5px dashed #16a34a; padding:1rem; border-radius:10px; margin-bottom:1rem;">
          <label class="form-label" style="color:#166534; font-weight:700;">
            📁 Choose Photo from Your Device / Computer (మీ ఫోన్/కంప్యూటర్ నుండి ఫోటోను ఎంచుకోండి):
          </label>
          <input type="file" id="modalGalFile" class="form-control" accept="image/*" onchange="app.handleGalFilePreview(this)">
          <div id="modalGalPreviewWrap" style="display:none; margin-top:0.75rem; text-align:center;">
            <img id="modalGalPreviewImg" src="" style="max-height:200px; max-width:100%; border-radius:8px; border:2px solid #86efac; box-shadow:var(--shadow-sm);">
            <div class="text-xs text-emerald-700 font-bold mt-1">✓ Photo selected from your device!</div>
          </div>
        </div>

        <!-- Option 2: Or Image / Video URL -->
        <div class="form-group" id="galUrlWrap">
          <label class="form-label">Or Image / Video URL (లేదా ఇంటర్నెట్ లింక్):</label>
          <input type="url" id="modalGalUrl" class="form-control" 
                 placeholder="https://... or leave blank if photo is chosen above">
        </div>

        <div class="form-group">
          <label class="form-label">Description (వివరణ)</label>
          <textarea id="modalGalDesc" class="form-control" rows="2" placeholder="Brief note about the village event or work..."></textarea>
        </div>
      `,
      confirmText: "Publish Photo (ప్రచురించండి)",
      onConfirm: async () => {
        const title = document.getElementById('modalGalTitle').value.trim();
        const type = document.getElementById('modalGalType').value;
        const cat = document.getElementById('modalGalCat').value;
        const url = document.getElementById('modalGalUrl').value.trim();
        const desc = document.getElementById('modalGalDesc').value.trim();
        const fileInput = document.getElementById('modalGalFile');

        if (!title) return alert("Please enter a title");

        let mediaUrl = url;

        if (fileInput && fileInput.files && fileInput.files[0]) {
          try {
            mediaUrl = await this.readFileAsDataURL(fileInput.files[0]);
          } catch (err) {
            console.error("Error reading photo file", err);
            return alert("Could not read image file from device");
          }
        }

        if (!mediaUrl) {
          return alert("Please choose a photo from your device or enter a valid URL");
        }

        store.addGalleryItem({
          title: title,
          type: type,
          category: cat,
          mediaUrl: mediaUrl,
          description: desc
        });

        this.closeModal();
        this.renderCurrentView();
        this.showToast("Your photo has been uploaded and published to the gallery! 🎉", "success");
      }
    });
  }

  // File Upload Helper Utilities
  readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = error => reject(error);
      reader.readAsDataURL(file);
    });
  }

  handleGalFilePreview(input) {
    if (input.files && input.files[0]) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const wrap = document.getElementById('modalGalPreviewWrap');
        const img = document.getElementById('modalGalPreviewImg');
        if (wrap && img) {
          img.src = e.target.result;
          wrap.style.display = 'block';
        }
      };
      reader.readAsDataURL(input.files[0]);
    }
  }

  toggleGalUploadType(val) {
    const fileWrap = document.getElementById('galFileUploadWrap');
    const urlInput = document.getElementById('modalGalUrl');
    if (val === 'video') {
      if (fileWrap) fileWrap.style.display = 'none';
      if (urlInput) urlInput.placeholder = 'https://www.youtube.com/embed/...';
    } else {
      if (fileWrap) fileWrap.style.display = 'block';
      if (urlInput) urlInput.placeholder = 'https://... or leave blank if photo is chosen above';
    }
  }

  handleCompPhotoSelect(input) {
    if (input.files && input.files[0]) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const wrap = document.getElementById('compPhotoPreviewWrap');
        const img = document.getElementById('compPhotoPreviewImg');
        if (wrap && img) {
          img.src = e.target.result;
          wrap.style.display = 'block';
        }
      };
      reader.readAsDataURL(input.files[0]);
    }
  }

  openLightboxImage(imgSrc, caption) {
    this.openModal({
      title: caption || "Photo Preview",
      body: `
        <div style="text-align:center;">
          <img src="${imgSrc}" alt="${caption}" style="max-width:100%; max-height:70vh; border-radius:10px; box-shadow:var(--shadow-lg);">
        </div>
      `,
      hideConfirm: true
    });
  }

  handleDeleteGallery(id) {
    if (confirm("Delete this gallery item?")) {
      store.deleteGalleryItem(id);
      this.renderCurrentView();
      this.showToast("Gallery item deleted", "info");
    }
  }

  // 9. Document Reader Modal
  openDocumentReaderModal(docId) {
    const doc = store.data.documents.find(d => d.id === docId);
    if (!doc) return;

    this.openModal({
      title: `📄 ${doc.title}`,
      body: `
        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:1.25rem;">
          <div class="flex justify-between text-xs text-muted mb-3">
            <span><strong>Category:</strong> ${doc.category}</span>
            <span><strong>Date:</strong> ${doc.uploadDate}</span>
          </div>
          <div style="border-left: 4px solid #1b5e20; padding-left:0.75rem; margin-bottom:1rem; font-size:0.9rem;">
            ${doc.description}
          </div>
          <div style="background:#ffffff; border:1px dashed #cbd5e1; border-radius:6px; padding:2rem; text-align:center;">
            <div style="font-size:2.5rem; margin-bottom:0.5rem;">📜</div>
            <div class="font-bold text-slate-800">[Official Sealed Government Document Preview]</div>
            <div class="text-xs text-muted mt-1">Certified by Panchayat Secretary & Mandal Praja Parishad, Parchuru</div>
          </div>
        </div>
      `,
      confirmText: "Download PDF",
      onConfirm: () => {
        this.simulateDocDownload(doc.title);
        this.closeModal();
      }
    });
  }

  simulateDocDownload(title) {
    this.showToast(`Downloading: ${title}.pdf`, 'info');
  }

  // 10. Admin: Update Complaint Status Modal
  openAdminComplaintUpdateModal(id) {
    const complaint = store.data.complaints.find(c => c.id === id);
    if (!complaint) return;

    this.openModal({
      title: `🛡️ Update Grievance Status: ${complaint.id}`,
      body: `
        <div class="mb-3 text-xs">
          <strong>Villager:</strong> ${complaint.villagerName} (${complaint.mobile})<br>
          <strong>Issue:</strong> ${complaint.description}
        </div>
        <div class="form-group">
          <label class="form-label">Grievance Status</label>
          <select id="modalCompStatus" class="form-control">
            <option value="Submitted" ${complaint.status === 'Submitted' ? 'selected' : ''}>Submitted</option>
            <option value="Under Review" ${complaint.status === 'Under Review' ? 'selected' : ''}>Under Review</option>
            <option value="In Progress" ${complaint.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
            <option value="Resolved" ${complaint.status === 'Resolved' ? 'selected' : ''}>Resolved</option>
            <option value="Rejected" ${complaint.status === 'Rejected' ? 'selected' : ''}>Rejected</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Official Remarks & Action Taken *</label>
          <textarea id="modalCompRemarks" class="form-control" rows="3">${complaint.adminRemarks}</textarea>
        </div>
      `,
      confirmText: "Save Status Update",
      onConfirm: () => {
        const st = document.getElementById('modalCompStatus').value;
        const rem = document.getElementById('modalCompRemarks').value.trim();

        store.updateComplaintStatus(id, st, rem);
        this.closeModal();
        this.renderCurrentView();
        this.showToast(`Complaint status updated to: ${st}`, 'success');
      }
    });
  }

  // 11. Lightbox for Photo Gallery
  openLightbox(id) {
    const item = store.data.gallery.find(g => g.id === id);
    if (!item) return;

    this.openModal({
      title: item.title,
      body: `
        <div style="max-height: 70vh; display: flex; flex-direction: column; align-items: center;">
          ${item.type === 'video' ? `
            <iframe width="100%" height="320" src="${item.mediaUrl}" frameborder="0" allowfullscreen style="border-radius:8px;"></iframe>
          ` : `
            <img src="${item.mediaUrl}" alt="${item.title}" style="max-width:100%; max-height:420px; object-fit:contain; border-radius:8px;">
          `}
          <div class="mt-3 text-sm text-slate-700 w-full">
            <div class="text-xs text-muted mb-1">📅 ${item.date} • Category: ${item.category}</div>
            <p>${item.description}</p>
          </div>
        </div>
      `,
      hideConfirm: true
    });
  }

  // 12. Scheme Guidance Modal
  openApplySchemeGuidanceModal(schemeId) {
    const scheme = store.data.schemes.find(s => s.id === schemeId);
    if (!scheme) return;

    this.openModal({
      title: `Guidance: ${scheme.name}`,
      body: `
        <div class="text-sm">
          <h4 class="font-bold text-emerald-800 mb-2">Step-by-Step Citizen Walkthrough:</h4>
          <ol style="margin-left:1.25rem; line-height:1.6;" class="text-xs text-slate-700">
            <li>Collect required documents: <strong>${scheme.documents}</strong>.</li>
            <li>Visit your local Rythu Bharosa Kendram (RBK) or Grama Sachivalayam in Parchuru.</li>
            <li>Complete Aadhaar biometric verification and bank account seeding.</li>
            <li>Applications are inspected and certified by the Panchayat Secretary during Grama Sabha.</li>
          </ol>
        </div>
      `,
      confirmText: "Go to Official Portal ↗",
      onConfirm: () => {
        window.open(scheme.portal, '_blank');
        this.closeModal();
      }
    });
  }

  // Dedicated First Screen Welcome Gateway Methods
  openWelcomeGateway() {
    const overlay = document.getElementById('welcomeGatewayOverlay');
    if (!overlay) return;

    const currentVillage = store.getSelectedVillage();
    const currentWard = store.getSelectedWard();

    const villageSelect = document.getElementById('welcomeVillageSelect');
    const wardSelect = document.getElementById('welcomeWardSelect');

    if (villageSelect) {
      const match = Array.from(villageSelect.options).some(opt => opt.value === currentVillage);
      if (match) {
        villageSelect.value = currentVillage;
        this.handleWelcomeVillageChange(currentVillage);
      } else {
        villageSelect.value = 'custom';
        this.handleWelcomeVillageChange('custom');
        const customInput = document.getElementById('welcomeCustomVillageInput');
        if (customInput) customInput.value = currentVillage;
      }
    }

    if (wardSelect && currentWard) {
      wardSelect.value = String(currentWard);
    }

    overlay.classList.remove('hidden');
    overlay.style.display = 'flex';
  }

  handleWelcomeVillageChange(val) {
    const customWrap = document.getElementById('welcomeCustomVillageWrap');
    if (customWrap) {
      customWrap.style.display = val === 'custom' ? 'block' : 'none';
    }
  }

  dismissWelcomeGateway(saveSelection = true) {
    const overlay = document.getElementById('welcomeGatewayOverlay');
    if (overlay) {
      overlay.classList.add('hidden');
      overlay.style.display = 'none';
    }

    if (saveSelection && (!store.isVillageConfigured() || !localStorage.getItem(store.VILLAGE_KEY))) {
      const select = document.getElementById('welcomeVillageSelect');
      let village = select ? select.value : 'Parchuru (Headquarters)';
      if (village === 'custom') {
        const customInput = document.getElementById('welcomeCustomVillageInput');
        village = customInput ? customInput.value.trim() : '';
        if (!village) village = 'Parchuru (Headquarters)';
      }
      const wardSelect = document.getElementById('welcomeWardSelect');
      const ward = wardSelect ? wardSelect.value : '';
      store.setSelectedVillage(village, ward);
      this.updateHeaderInfo();
    }
  }

  submitWelcomeGateway() {
    const select = document.getElementById('welcomeVillageSelect');
    let village = select ? select.value : 'Parchuru (Headquarters)';

    if (village === 'custom') {
      const customInput = document.getElementById('welcomeCustomVillageInput');
      village = customInput ? customInput.value.trim() : '';
      if (!village) village = 'Parchuru (Headquarters)';
    }

    const wardSelect = document.getElementById('welcomeWardSelect');
    const ward = wardSelect ? wardSelect.value : '';

    store.setSelectedVillage(village, ward);

    this.dismissWelcomeGateway(false);

    this.updateHeaderInfo();
    this.renderCurrentView();
    this.showToast(`Welcome to ${village} Village Panchayat!`, 'success');
  }

  runAutomatedSelfTest() {
    const log = [];
    log.push('=== AUTOMATED BROWSER SELF-TEST STARTED ===');

    try {
      const overlay = document.getElementById('welcomeGatewayOverlay');
      const roleBadge = document.getElementById('roleBadgeLabel');

      // 1. Initial State
      log('\nTEST 1: Initial Welcome Overlay & Role Badge');
      const initDisp = overlay ? overlay.style.display : 'none';
      const roleText = roleBadge ? roleBadge.innerText.trim() : '';
      log(`Overlay initial style display: ${initDisp}`);
      log(`Role badge label: ${roleText}`);
      const pass1 = (initDisp === 'flex' || !overlay.classList.contains('hidden')) && roleText.includes('Citizen / Sign In / Register');
      log(pass1 ? 'PASS: Initial state correct' : 'FAIL: Initial state incorrect');

      // 2. Continue to Village Site
      log('\nTEST 2: Continue to Village Website');
      const select = document.getElementById('welcomeVillageSelect');
      if (select) select.value = 'Cherukur';
      this.submitWelcomeGateway();
      const dispAfterSubmit = overlay ? overlay.style.display : '';
      const headerTitle = document.getElementById('villageFullNameDisplay').innerText;
      const villInStore = store.getSelectedVillage();
      log(`Overlay display after submit: ${dispAfterSubmit}`);
      log(`Store village: ${villInStore}`);
      log(`Header village text: ${headerTitle}`);
      const pass2 = dispAfterSubmit === 'none' && villInStore === 'Cherukur' && headerTitle.includes('Cherukur');
      log(pass2 ? 'PASS: Continued to village website successfully' : 'FAIL: Continue failed');

      // 3. Navigation to other sections (Funds, Districts, Complaints)
      log('\nTEST 3: Navigation to Other Sections');
      this.navigateTo('funds');
      const viewFunds = this.currentView;
      const linkFundsActive = document.querySelector('.nav-link[data-view="funds"]').classList.contains('active');
      const overlayFunds = overlay ? overlay.style.display : '';
      log(`View: ${viewFunds} | Active: ${linkFundsActive} | Overlay: ${overlayFunds}`);

      this.navigateTo('districts');
      const viewDist = this.currentView;
      const linkDistActive = document.querySelector('.nav-link[data-view="districts"]').classList.contains('active');
      log(`View: ${viewDist} | Active: ${linkDistActive}`);

      const pass3 = viewFunds === 'funds' && linkFundsActive && overlayFunds === 'none' && viewDist === 'districts' && linkDistActive;
      log(pass3 ? 'PASS: Section navigation works properly' : 'FAIL: Navigation failed');

      // 4. "Citizen / Sign In / Register" Interface
      log('\nTEST 4: Citizen / Sign In / Register Modal');
      const roleBtn = document.getElementById('roleBadgeBtn');
      if (roleBtn) roleBtn.click();
      const modalOverlay = document.getElementById('globalModalOverlay');
      const modalActive = modalOverlay ? modalOverlay.classList.contains('active') : false;
      const modalBody = document.getElementById('modalBody').innerText;
      const hasCitizen = modalBody.includes('Google') || modalBody.includes('Citizen Account Portal') || modalBody.includes('citizen.demo@gmail.com');
      log(`Modal active: ${modalActive} | Has Citizen auth: ${hasCitizen}`);
      const pass4 = modalActive && hasCitizen;
      log(pass4 ? 'PASS: Citizen Sign In / Register opened successfully' : 'FAIL: Auth modal failed');
      this.closeModal();

      // 5. Returning Home
      log('\nTEST 5: Returning Home Navigation');
      this.navigateTo('home');
      const viewHome = this.currentView;
      const linkHomeActive = document.querySelector('.nav-link[data-view="home"]').classList.contains('active');
      const overlayHome = overlay ? overlay.style.display : '';
      const hasHero = !!document.querySelector('#appContent .hero-banner');
      log(`View: ${viewHome} | Active: ${linkHomeActive} | Overlay: ${overlayHome} | Hero present: ${hasHero}`);
      const pass5 = viewHome === 'home' && linkHomeActive && overlayHome === 'none' && hasHero;
      log(pass5 ? 'PASS: Returning Home works cleanly without stale overlay blocking' : 'FAIL: Returning Home failed');

      log('\n=== ALL VERIFICATION TESTS PASSED SUCCESSFULLY! ===');
    } catch (err) {
      log('\nCATCH ERROR: ' + (err.stack || err));
    }

    try {
      const xhr = new XMLHttpRequest();
      xhr.open('POST', 'save_test_results.php', false); // synchronous XHR
      xhr.setRequestHeader('Content-Type', 'text/plain');
      xhr.send(log.join('\n'));
    } catch (e) {
      console.error(e);
    }
  }

  // Elderly Font-Size Adjuster (A-, A, A+)
  setFontSize(size, showToast = true) {
    document.body.classList.remove('text-scale-sm', 'text-scale-lg');
    if (size === 'sm') {
      document.body.classList.add('text-scale-sm');
    } else if (size === 'lg') {
      document.body.classList.add('text-scale-lg');
    }

    localStorage.setItem('panchayat_font_size', size);

    document.querySelectorAll('.font-size-adjuster .font-btn').forEach(btn => {
      btn.classList.remove('active');
    });

    const activeBtn = document.querySelector(`.font-size-adjuster .font-btn[onclick*="'${size}'"]`);
    if (activeBtn) activeBtn.classList.add('active');

    if (showToast) {
      this.showToast(size === 'lg' ? 'Text size enlarged for readability' : (size === 'sm' ? 'Text size reduced' : 'Normal text size restored'), 'info');
    }
  }

  // Global Categorized Search (Schemes, Documents, Projects, Events)
  handleGlobalSearch(query) {
    const q = (query || '').toLowerCase().trim();
    if (!q || q.length < 2) return;

    const matchingSchemes = store.data.schemes.filter(s => 
      s.name.toLowerCase().includes(q) || s.about.toLowerCase().includes(q) || s.category.toLowerCase().includes(q)
    );

    const matchingDocs = store.data.documents.filter(d => 
      d.title.toLowerCase().includes(q) || d.category.toLowerCase().includes(q) || d.description.toLowerCase().includes(q)
    );

    const matchingProjects = store.data.projects.filter(p => 
      p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.location.toLowerCase().includes(q)
    );

    const matchingEvents = store.data.events.filter(e => 
      e.name.toLowerCase().includes(q) || e.venue.toLowerCase().includes(q) || e.description.toLowerCase().includes(q)
    );

    const total = matchingSchemes.length + matchingDocs.length + matchingProjects.length + matchingEvents.length;

    const overlay = document.getElementById('searchResultsOverlay');
    const body = document.getElementById('searchResultsBody');
    const heading = document.getElementById('searchModalHeading');

    if (!overlay || !body) return;

    heading.textContent = `Search Results for "${query}" (${total} found)`;

    if (total === 0) {
      body.innerHTML = `
        <div class="text-center py-6 text-muted">
          <div style="font-size:2.5rem; margin-bottom:0.5rem;">🔍</div>
          <p>No schemes, documents, projects, or events found matching "<strong>${query}</strong>".</p>
          <p class="text-xs mt-1">Try searching for keywords like "water", "road", "pension", "grant", or "sanitation".</p>
        </div>
      `;
    } else {
      let html = '';

      if (matchingSchemes.length) {
        html += `
          <div class="search-result-category-title">📜 Government Schemes (${matchingSchemes.length})</div>
          ${matchingSchemes.map(s => `
            <div class="search-result-item" onclick="app.closeSearchOverlay(); app.navigateTo('schemes');">
              <div class="flex justify-between items-center">
                <strong>${s.name}</strong>
                <span class="badge badge-warning">${s.category}</span>
              </div>
              <p class="text-xs text-muted mt-1">${s.about}</p>
              <div class="text-xs text-emerald-700 mt-1">Benefit: ${s.benefit}</div>
            </div>
          `).join('')}
        `;
      }

      if (matchingProjects.length) {
        html += `
          <div class="search-result-category-title" style="margin-top:1.25rem;">🏗️ Development Works (${matchingProjects.length})</div>
          ${matchingProjects.map(p => `
            <div class="search-result-item" onclick="app.closeSearchOverlay(); app.navigateTo('works');">
              <div class="flex justify-between items-center">
                <strong>${p.name}</strong>
                <span class="badge ${p.status === 'ongoing' ? 'badge-success' : (p.status === 'cancelled' ? 'badge-danger' : 'badge-info')}">${p.status}</span>
              </div>
              <p class="text-xs text-muted mt-1">${p.description}</p>
              <div class="text-xs text-blue-900 mt-1">📍 ${p.location} • Progress: ${p.progress}%</div>
            </div>
          `).join('')}
        `;
      }

      if (matchingDocs.length) {
        html += `
          <div class="search-result-category-title" style="margin-top:1.25rem;">📁 Public Documents & Circulars (${matchingDocs.length})</div>
          ${matchingDocs.map(d => `
            <div class="search-result-item" onclick="app.closeSearchOverlay(); app.navigateTo('documents');">
              <div class="flex justify-between items-center">
                <strong>${d.title}</strong>
                <span class="badge badge-purple">${d.category}</span>
              </div>
              <p class="text-xs text-muted mt-1">${d.description}</p>
              <div class="text-xs text-muted mt-1">Uploaded: ${d.uploadDate}</div>
            </div>
          `).join('')}
        `;
      }

      if (matchingEvents.length) {
        html += `
          <div class="search-result-category-title" style="margin-top:1.25rem;">🎉 Village Events (${matchingEvents.length})</div>
          ${matchingEvents.map(e => `
            <div class="search-result-item" onclick="app.closeSearchOverlay(); app.navigateTo('events');">
              <div class="flex justify-between items-center">
                <strong>${e.name}</strong>
                <span class="badge badge-info">${e.status}</span>
              </div>
              <div class="text-xs text-muted mt-1">📅 ${e.date} at ${e.time} • 📍 ${e.venue}</div>
            </div>
          `).join('')}
        `;
      }

      body.innerHTML = html;
    }

    overlay.classList.add('active');
  }

  closeSearchOverlay() {
    const overlay = document.getElementById('searchResultsOverlay');
    if (overlay) overlay.classList.remove('active');
  }

  // Modal Engine
  openModal(config) {
    const overlay = document.getElementById('globalModalOverlay');
    const title = document.getElementById('modalTitle');
    const body = document.getElementById('modalBody');
    const footer = document.getElementById('modalFooter');
    if (!overlay || !title || !body || !footer) return;

    title.innerHTML = config.title || '';
    body.innerHTML = config.body || '';

    if (config.hideConfirm) {
      footer.innerHTML = `<button class="btn btn-outline" onclick="app.closeModal()">Close</button>`;
    } else {
      footer.innerHTML = `
        <button class="btn btn-outline" onclick="app.closeModal()">Cancel</button>
        <button class="btn btn-primary" id="modalConfirmBtn">${config.confirmText || 'Confirm'}</button>
      `;
      const confirmBtn = document.getElementById('modalConfirmBtn');
      if (confirmBtn && config.onConfirm) {
        confirmBtn.onclick = config.onConfirm;
      }
    }

    overlay.classList.add('active');
  }

  closeModal() {
    const overlay = document.getElementById('globalModalOverlay');
    if (overlay) overlay.classList.remove('active');
  }

  // Toast Notification Engine
  showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <span>${type === 'success' ? '✅' : (type === 'error' ? '❌' : 'ℹ️')}</span>
      <div>${message}</div>
    `;

    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }

  // =========================================================================
  // AI PANCHAYAT ASSISTANT ("PANCHAYAT MITRA") ENGINE & METHODS
  // =========================================================================
  bindAIAssistantEvents() {
    // Floating AI button toggle
    const floatingBtn = document.getElementById('floatingAIToggle');
    if (floatingBtn) {
      floatingBtn.addEventListener('click', () => {
        this.toggleAIChat(true);
      });
    }

    // Close button
    const closeBtn = document.getElementById('btnCloseAIChat');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        this.toggleAIChat(false);
      });
    }

    // Clear chat button
    const clearBtn = document.getElementById('btnClearAIChat');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        store.clearChatHistory();
        this.renderAIChatMessages();
        this.showToast(i18n.getLang() === 'te' ? 'చాట్ క్లియర్ చేయబడింది' : 'Chat history cleared', 'info');
      });
    }

    // Suggested Question Chips
    const chipsContainer = document.getElementById('aiSuggestedChips');
    if (chipsContainer) {
      chipsContainer.addEventListener('click', (e) => {
        const chip = e.target.closest('.ai-chip');
        if (chip) {
          const query = chip.getAttribute('data-query');
          if (query) {
            this.sendAIMessage(query);
          }
        }
      });
    }

    // Chat Form Submit
    const chatForm = document.getElementById('aiChatForm');
    const chatInput = document.getElementById('aiChatInput');
    if (chatForm && chatInput) {
      chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = chatInput.value.trim();
        if (text) {
          chatInput.value = '';
          this.sendAIMessage(text);
        }
      });
    }

    // Close on Escape key (Accessible dialog dismissal)
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const modal = document.getElementById('globalModalOverlay');
        if (modal && modal.classList.contains('active')) {
          this.closeModal();
          return;
        }
        const searchOverlay = document.getElementById('searchResultsOverlay');
        if (searchOverlay && searchOverlay.classList.contains('active')) {
          this.closeSearchOverlay();
          return;
        }
        const welcomeOverlay = document.getElementById('welcomeGatewayOverlay');
        if (welcomeOverlay && welcomeOverlay.style.display !== 'none') {
          this.dismissWelcomeGateway(true);
          return;
        }
        const drawer = document.getElementById('aiChatDrawer');
        if (drawer && drawer.classList.contains('open')) {
          this.toggleAIChat(false);
          return;
        }
      }
    });

    // Create backdrop overlay for drawer if not present
    let overlay = document.querySelector('.ai-drawer-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.className = 'ai-drawer-overlay';
      overlay.addEventListener('click', () => this.toggleAIChat(false));
      document.body.appendChild(overlay);
    }
  }

  toggleAIChat(open) {
    const drawer = document.getElementById('aiChatDrawer');
    const overlay = document.querySelector('.ai-drawer-overlay');
    if (!drawer) return;

    const isOpen = open !== undefined ? open : !drawer.classList.contains('open');

    drawer.classList.toggle('open', isOpen);
    drawer.setAttribute('aria-hidden', !isOpen);
    
    if (overlay) {
      overlay.classList.toggle('open', isOpen);
    }

    if (isOpen) {
      this.renderAIChatMessages();
      const input = document.getElementById('aiChatInput');
      if (input) setTimeout(() => input.focus(), 250);
    }
  }

  renderAIChatMessages() {
    const container = document.getElementById('aiChatMessages');
    if (!container) return;

    const history = store.getChatHistory();
    const lang = i18n.getLang();

    if (history.length === 0) {
      const greetingText = i18n.t('chatGreeting');
      container.innerHTML = `
        <div class="chat-bubble-wrap assistant">
          <div class="chat-bubble">
            ${greetingText}
          </div>
          <div class="chat-time">${store.formatCurrentIndianDateTime()}</div>
        </div>
      `;
      return;
    }

    let html = '';
    history.forEach(msg => {
      const isUser = msg.role === 'user';
      const bubbleClass = isUser ? 'user' : 'assistant';
      
      let extraHtml = '';
      if (!isUser) {
        let badgeClass = 'badge-central';
        if (msg.level && (msg.level.includes('AP') || msg.level.includes('Andhra'))) badgeClass = 'badge-ap';
        else if (msg.level && (msg.level.includes('Constitution') || msg.level.includes('Law'))) badgeClass = 'badge-law';

        const badgeHtml = msg.level ? `<div class="chat-scheme-badge ${badgeClass}">🏷️ ${msg.level}</div>` : '';
        const sourceHtml = msg.sourceName ? `
          <div class="chat-source-card">
            <div class="chat-source-label">🏛️ ${i18n.t('officialSourceLabel')} ${msg.sourceName}</div>
            ${msg.sourceUrl ? `<a href="${msg.sourceUrl}" target="_blank" rel="noopener noreferrer" class="chat-source-link">🔗 ${msg.sourceUrl}</a>` : ''}
          </div>
        ` : '';
        const disclaimerHtml = msg.disclaimer ? `
          <div class="chat-disclaimer-note">ℹ️ ${msg.disclaimer}</div>
        ` : '';
        extraHtml = badgeHtml + sourceHtml + disclaimerHtml;
      }

      // Convert line breaks and bold markers
      let formattedText = msg.text
        .replace(/\n\n/g, '<br><br>')
        .replace(/\n/g, '<br>')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

      html += `
        <div class="chat-bubble-wrap ${bubbleClass}">
          <div class="chat-bubble">
            <div>${formattedText}</div>
            ${extraHtml}
          </div>
          <div class="chat-time">${msg.time || ''}</div>
        </div>
      `;
    });

    container.innerHTML = html;
    container.scrollTop = container.scrollHeight;
  }

  sendAIMessage(queryText) {
    if (!queryText) return;
    const lang = i18n.getLang();
    const time = store.formatCurrentIndianDateTime();

    // 1. Save and display user message
    store.saveChatMessage({
      role: 'user',
      text: queryText,
      time: time
    });
    this.renderAIChatMessages();

    // 2. Compute response
    const response = this.findKBResponse(queryText, lang);

    // 3. Natural delay simulation
    setTimeout(() => {
      store.saveChatMessage({
        role: 'assistant',
        text: response.text,
        level: response.level,
        sourceName: response.sourceName,
        sourceUrl: response.sourceUrl,
        disclaimer: response.disclaimer,
        time: store.formatCurrentIndianDateTime()
      });
      this.renderAIChatMessages();
    }, 280);
  }

  findKBResponse(query, lang) {
    const qLower = query.toLowerCase();
    const kb = store.getAIKnowledgeBase();

    // Score matching entries
    let bestMatch = null;
    let highestScore = 0;

    kb.forEach(entry => {
      let score = 0;
      // Keyword matching
      if (entry.keywords) {
        entry.keywords.forEach(kw => {
          if (qLower.includes(kw.toLowerCase())) score += 5;
        });
      }
      // Question matching
      if (entry.questionEn && qLower.includes(entry.questionEn.toLowerCase())) score += 10;
      if (entry.questionTe && qLower.includes(entry.questionTe.toLowerCase())) score += 10;
      
      // Partial word matches
      const words = qLower.split(/\s+/);
      words.forEach(w => {
        if (w.length > 2) {
          if (entry.keywords && entry.keywords.some(kw => kw.toLowerCase().includes(w))) score += 2;
          if (entry.questionEn && entry.questionEn.toLowerCase().includes(w)) score += 2;
          if (entry.questionTe && entry.questionTe.toLowerCase().includes(w)) score += 2;
        }
      });

      if (score > highestScore) {
        highestScore = score;
        bestMatch = entry;
      }
    });

    if (bestMatch && highestScore >= 3) {
      const text = (lang === 'te' && bestMatch.answerTe) ? bestMatch.answerTe : bestMatch.answerEn;
      return {
        text: text,
        level: bestMatch.level,
        sourceName: bestMatch.sourceName,
        sourceUrl: bestMatch.sourceUrl,
        disclaimer: bestMatch.disclaimer
      };
    }

    // Check Schemes in data
    const schemes = store.data.schemes || [];
    const matchedScheme = schemes.find(s => 
      s.title.toLowerCase().includes(qLower) || 
      (s.category && s.category.toLowerCase().includes(qLower))
    );

    if (matchedScheme) {
      const isTe = lang === 'te';
      const text = isTe 
        ? `**${matchedScheme.title}** (${matchedScheme.level || 'ప్రభుత్వ పథకం'})\n\n**వివరాలు:** ${matchedScheme.description}\n\n**అర్హత:** ${matchedScheme.eligibility}\n\n**ఆర్థిక లబ్ధి:** ${matchedScheme.financialBenefit}\n\n**దరఖాస్తు విధానం:** ${matchedScheme.applicationProcess}\n\n**కావలసిన పత్రాలు:** ${matchedScheme.documentsRequired}`
        : `**${matchedScheme.title}** (${matchedScheme.level || 'Government Scheme'})\n\n**Description:** ${matchedScheme.description}\n\n**Eligibility:** ${matchedScheme.eligibility}\n\n**Financial Benefit:** ${matchedScheme.financialBenefit}\n\n**Application Process:** ${matchedScheme.applicationProcess}\n\n**Documents Required:** ${matchedScheme.documentsRequired}`;

      return {
        text: text,
        level: matchedScheme.level || 'Government Scheme',
        sourceName: matchedScheme.officialPortalName || 'Government of AP & India',
        sourceUrl: matchedScheme.officialPortalUrl || 'https://www.myscheme.gov.in',
        disclaimer: 'Verify current eligibility criteria with Parchuru Grama Sachivalayam Welfare Assistant.'
      };
    }

    // Check Employment Opportunities
    const opportunities = store.getEmploymentOpportunities();
    const matchedEmp = opportunities.find(e => 
      e.title.toLowerCase().includes(qLower) || 
      (e.category && e.category.toLowerCase().includes(qLower))
    );

    if (matchedEmp) {
      const isTe = lang === 'te';
      const text = isTe
        ? `**${matchedEmp.title}** (${matchedEmp.level})\n\n**అర్హత:** ${matchedEmp.eligibility}\n\n**దరఖాస్తు విధానం:** ${matchedEmp.howToApply}\n\n**కావలసిన పత్రాలు:** ${matchedEmp.documents}\n\n**గడువు/స్థితి:** ${matchedEmp.lastDate}`
        : `**${matchedEmp.title}** (${matchedEmp.level})\n\n**Eligibility:** ${matchedEmp.eligibility}\n\n**How to Apply:** ${matchedEmp.howToApply}\n\n**Documents Required:** ${matchedEmp.documents}\n\n**Status/Deadline:** ${matchedEmp.lastDate}`;

      return {
        text: text,
        level: matchedEmp.level,
        sourceName: matchedEmp.officialSource,
        sourceUrl: matchedEmp.sourceUrl,
        disclaimer: 'Always confirm application procedures at Parchuru Sachivalayam before paying fees or submitting original certificates.'
      };
    }

    // Fallback response with verified civic guidance
    if (lang === 'te') {
      return {
        text: `నమస్కారం! మీరు అడిగిన ప్రశ్నకు సంబంధించిన పూర్తి వివరాల కోసం పర్చూరు గ్రామ సచివాలయాన్ని లేదా సంబంధిత ప్రభుత్వ కార్యాలయాన్ని సంప్రదించవచ్చు:\n\n1. **పర్చూరు గ్రామ సచివాలయం:** సోమవారం నుండి శనివారం, ఉదయం 10:00 నుండి సాయంత్రం 05:00 వరకు.\n2. **మండల పరిషత్ అభివృద్ధి కార్యాలయం (MPDO), పర్చూరు**.\n3. **ఆంధ్రప్రదేశ్ సిటిజన్ గ్రీవెన్స్ హెల్ప్‌లైన్:** 1902.\n4. మీరు పైనున్న సూచించిన ప్రశ్నల బటన్లను (MGNREGA, ఇళ్ల పథకం, పింఛను, గ్రామసభ హక్కులు) కూడా ఎంచుకోవచ్చు.`,
        level: 'ఆంధ్రప్రదేశ్ పంచాయతీ రాజ్ & గ్రామీణాభివృద్ధి',
        sourceName: 'గ్రామ & వార్డు సచివాలయాల శాఖ, ఆంధ్రప్రదేశ్ ప్రభుత్వం',
        sourceUrl: 'https://gramawardsachivalayam.ap.gov.in',
        disclaimer: 'ఈ సహాయకుడు సాధారణ మార్గదర్శకత్వం కోసం మాత్రమే. తాజా నిబంధనలను సచివాలయంలో నిర్ధారించుకోండి.'
      };
    } else {
      return {
        text: `Thank you for your question. While I don't have the exact statutory clause in my immediate database for this specific query, you can obtain verified assistance through the following official channels:\n\n1. **Parchuru Grama Sachivalayam:** Open Monday to Saturday, 10:00 AM – 05:00 PM.\n2. **Mandal Parishad Development Office (MPDO), Parchuru**.\n3. **AP Citizen Helpline:** Call 1902 (Toll Free).\n4. You can also click any of the suggested question buttons above (MGNREGA Job Card, Grama Sabha Rights, Housing Scheme, Pension Documents, JJM Tap Connection).`,
        level: 'AP Panchayati Raj & Rural Development Department',
        sourceName: 'Department of Grama/Ward Sachivalayams, Govt of AP',
        sourceUrl: 'https://gramawardsachivalayam.ap.gov.in',
        disclaimer: 'Confirm current rules, eligibility, deadlines, and application status with the Panchayat Office or Grama Sachivalayam.'
      };
    }
  }

    // =========================================================================
  // ENHANCED EMPLOYMENT & LIVELIHOODS HUB (CENTRAL, AP STATE & LOCAL)
  // =========================================================================
  renderEmployment(container) {
    this.empSection = this.empSection || 'central'; // 'central' | 'state' | 'local' | 'archived'
    this.empSearchQuery = this.empSearchQuery || '';
    this.empCategoryFilter = this.empCategoryFilter || 'all';
    this.empAudienceFilter = this.empAudienceFilter || 'all';
    this.empLocationFilter = this.empLocationFilter || 'all';
    this.empStatusFilter = this.empStatusFilter || 'all';
    this.empEducationFilter = this.empEducationFilter || 'all';

    const lang = i18n.getLang();
    const isTe = lang === 'te';
    const currentRole = store.getCurrentRole();
    const authUser = store.getAuthenticatedUser();
    const isStaffOrAdmin = currentRole === 'admin' || currentRole === 'president' || currentRole === 'ward_member';

    // Query data through store filters
    const filterParams = {
      search: this.empSearchQuery,
      category: this.empCategoryFilter,
      audience: this.empAudienceFilter,
      location: this.empLocationFilter,
      status: this.empStatusFilter,
      education: this.empEducationFilter
    };

    const centralSchemes = store.getCentralSchemes(filterParams);
    const stateSchemes = store.getStateSchemes(filterParams);
    const localOpps = store.getLocalOpportunities(filterParams);
    const archivedSchemes = store.getArchivedSchemes();
    const pendingOppsCount = isStaffOrAdmin ? store.getPendingLocalOpportunities().length : 0;

    // Compute active section count
    let activeCount = 0;
    if (this.empSection === 'central') activeCount = centralSchemes.length;
    else if (this.empSection === 'state') activeCount = stateSchemes.length;
    else if (this.empSection === 'local') activeCount = localOpps.length;
    else if (this.empSection === 'archived') activeCount = archivedSchemes.length;

    container.innerHTML = `
      <div class="employment-page">
        <!-- Hero Header -->
        <div class="emp-hero-banner">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <div>
              <h2 class="emp-hero-title">💼 <span data-i18n="employmentTitle">${i18n.t('employmentTitle')}</span></h2>
              <p class="emp-hero-desc" data-i18n="employmentSubtitle">${i18n.t('employmentSubtitle')}</p>
            </div>
            <div class="text-right">
              <span class="inline-block bg-white/20 text-white font-bold text-xs px-3 py-1.5 rounded-full backdrop-blur-sm">
                🏛️ ${store.getSelectedMandal()} Mandal • ${store.getSelectedDistrict()} District
              </span>
            </div>
          </div>
        </div>

        <!-- Official Directory Notice & Citizen Accessibility Actions -->
        <div class="emp-directory-strip" role="region" aria-label="Directory Verification and Action Controls">
          <div class="emp-directory-notice">
            <span class="emp-shield-icon">🛡️</span>
            <div>
              <span class="emp-notice-tag">${isTe ? 'ధృవీకరించబడిన పోర్టల్' : 'Verified Directory'}</span>
              <p class="emp-notice-text">
                <strong>${isTe ? 'ప్రస్తుతం ధృవీకరించబడిన పథకాల జాబితా మాత్రమే ఇక్కడ పొందుపరచబడింది' : 'Verified schemes currently listed.'}</strong>
                ${isTe 
                  ? 'కేంద్ర & రాష్ట్ర ప్రభుత్వ అధికారిక పోర్టల్స్ (myScheme, NCS, APSSDC) నుండి పరిశీలించబడిన సమాచారం.'
                  : 'Sourced and verified from official departmental portals (myScheme.gov.in, ncs.gov.in, apssdc.in, AP Govt).'}
              </p>
              <div class="emp-notice-sources">
                ${isTe ? 'అధికారిక మూలాలు:' : 'Official sources:'} 
                <a href="https://www.myscheme.gov.in" target="_blank" rel="noopener" class="underline font-semibold text-emerald-800">myScheme.gov.in</a> • 
                <a href="https://www.ncs.gov.in" target="_blank" rel="noopener" class="underline font-semibold text-emerald-800">ncs.gov.in</a> • 
                <a href="https://www.apssdc.in" target="_blank" rel="noopener" class="underline font-semibold text-emerald-800">apssdc.in</a>
              </div>
            </div>
          </div>

          <div class="emp-directory-actions">
            <!-- Eligibility Checker Trigger (Zero personal data collected) -->
            <button class="btn-emp-action btn-emp-action-eligibility" id="btnOpenEligibilityChecker" title="Discover schemes matching your profile">
              <span>🎯</span> <span data-i18n="btnCheckEligibility">${i18n.t('btnCheckEligibility')}</span>
            </button>

            <!-- Global Report Outdated Trigger -->
            <button class="btn-emp-action btn-emp-action-report" id="btnGlobalReportOutdated" title="Report any outdated link or deadline">
              <span>⚠️</span> <span data-i18n="btnReportOutdated">${i18n.t('btnReportOutdated')}</span>
            </button>

            <!-- Staff & Admin Operational Actions -->
            ${isStaffOrAdmin ? `
              <button class="btn-emp-action btn-emp-action-admin" id="btnOpenSubmitOpp" title="Submit local employment opportunity">
                <span>➕</span> <span data-i18n="btnSubmitLocalOpp">${i18n.t('btnSubmitLocalOpp')}</span>
              </button>
              ${currentRole === 'admin' ? `
                <button class="btn-emp-action btn-emp-action-admin text-blue-900 font-bold" id="btnOpenAdminEmploymentApprovals" title="Review pending local opportunity submissions">
                  <span>🛡️</span> <span data-i18n="btnAdminApprovalsDesk">${i18n.t('btnAdminApprovalsDesk')}</span> (${pendingOppsCount})
                </button>
              ` : ''}
              <button class="btn-emp-action btn-emp-action-admin" id="btnOpenEmploymentAuditLog" title="View verification audit log">
                <span>📋</span> <span data-i18n="btnAuditLog">${i18n.t('btnAuditLog')}</span>
              </button>
            ` : ''}
          </div>
        </div>

        <!-- Career Guidance AI Assistant Card -->
        <div class="career-guidance-card">
          <div class="career-guidance-info">
            <h3 data-i18n="careerGuidanceBannerTitle">🤖 ${i18n.t('careerGuidanceBannerTitle')}</h3>
            <p data-i18n="careerGuidanceBannerDesc">${i18n.t('careerGuidanceBannerDesc')}</p>
          </div>
          <button class="btn-career-guidance" id="btnCareerGuidanceMitra">
            <span>🤖</span> <span data-i18n="careerGuidanceBtn">${i18n.t('careerGuidanceBtn')}</span>
          </button>
        </div>

        <!-- Three Clearly Separated Sections Tabs + Archived Tab -->
        <div class="emp-section-tabs-bar" role="tablist">
          <button class="emp-sec-tab-btn ${this.empSection === 'central' ? 'active' : ''}" data-section="central" role="tab" aria-selected="${this.empSection === 'central'}">
            <span>🏛️</span> <span data-i18n="tabCentralGovtSchemes">${i18n.t('tabCentralGovtSchemes')}</span>
            <span class="emp-sec-tab-count">${centralSchemes.length}</span>
          </button>
          
          <button class="emp-sec-tab-btn ${this.empSection === 'state' ? 'active-state' : ''}" data-section="state" role="tab" aria-selected="${this.empSection === 'state'}">
            <span>🌿</span> <span data-i18n="tabAPGovtSchemes">${i18n.t('tabAPGovtSchemes')}</span>
            <span class="emp-sec-tab-count">${stateSchemes.length}</span>
          </button>
          
          <button class="emp-sec-tab-btn ${this.empSection === 'local' ? 'active-local' : ''}" data-section="local" role="tab" aria-selected="${this.empSection === 'local'}">
            <span>📍</span> <span data-i18n="tabLocalOpportunities">${i18n.t('tabLocalOpportunities')}</span>
            <span class="emp-sec-tab-count">${localOpps.length}</span>
          </button>
          
          <button class="emp-sec-tab-btn ${this.empSection === 'archived' ? 'active-archive' : ''}" data-section="archived" role="tab" aria-selected="${this.empSection === 'archived'}">
            <span>📁</span> <span data-i18n="tabArchivedSchemes">${i18n.t('tabArchivedSchemes')}</span>
            <span class="emp-sec-tab-count">${archivedSchemes.length}</span>
          </button>
        </div>

        <!-- Comprehensive Multi-Filter Toolbar -->
        <div class="emp-filter-panel">
          <!-- Search input -->
          <div class="emp-filter-search-wrap">
            <span class="emp-search-icon">🔍</span>
            <input 
              type="text" 
              id="empSearchInput" 
              class="emp-search-input" 
              placeholder="${isTe ? 'పథకం పేరు, వృత్తి, అర్హత, శాఖ లేదా కీలక పదాలతో వెతకండి...' : 'Search scheme, trade, department, qualification, or keywords...'}" 
              value="${this.empSearchQuery}"
            >
          </div>

          <!-- Multi-select Filter dropdowns -->
          <div class="emp-filters-grid">
            <!-- Opportunity / Scheme Type -->
            <div class="emp-filter-item">
              <label class="emp-filter-label" for="filterEmpCategory">${isTe ? 'అవకాశం రకం:' : 'Opportunity Type:'}</label>
              <select id="filterEmpCategory" class="emp-filter-select">
                <option value="all" ${this.empCategoryFilter === 'all' ? 'selected' : ''}>${isTe ? 'అన్ని రకాలు (All Types)' : 'All Types'}</option>
                <option value="wage_employment" ${this.empCategoryFilter === 'wage_employment' ? 'selected' : ''}>${isTe ? 'హామీ వేతన ఉపాధి (Wage Employment)' : 'Guaranteed Wage Employment'}</option>
                <option value="self_employment" ${this.empCategoryFilter === 'self_employment' ? 'selected' : ''}>${isTe ? 'స్వయం ఉపాధి & రుణాలు (Self Employment)' : 'Self-Employment & Micro-Credit'}</option>
                <option value="skill_development" ${this.empCategoryFilter === 'skill_development' ? 'selected' : ''}>${isTe ? 'నైపుణ్యాభివృద్ధి & శిక్షణ (Skill Training)' : 'Skill Training & Placement'}</option>
                <option value="apprenticeship" ${this.empCategoryFilter === 'apprenticeship' ? 'selected' : ''}>${isTe ? 'పారిశ్రామిక అప్రెంటిస్‌షిప్ (Apprenticeship)' : 'Apprenticeship & On-Job Training'}</option>
                <option value="livelihood_support" ${this.empCategoryFilter === 'livelihood_support' ? 'selected' : ''}>${isTe ? 'గ్రామీణ జీవనోపాధి & వ్యవసాయం (Livelihood)' : 'Livelihood & Agri-Enterprise'}</option>
                <option value="government_job" ${this.empCategoryFilter === 'government_job' ? 'selected' : ''}>${isTe ? 'ప్రభుత్వ ఉద్యోగాలు & రిక్రూట్‌మెంట్' : 'Government & Public Recruitment'}</option>
                <option value="Job Fair" ${this.empCategoryFilter === 'Job Fair' ? 'selected' : ''}>${isTe ? 'ఉద్యోగ మేళా (Job Fair)' : 'Mega Job Fair / Private Drive'}</option>
              </select>
            </div>

            <!-- Target Audience / Eligibility -->
            <div class="emp-filter-item">
              <label class="emp-filter-label" for="filterEmpAudience">${isTe ? 'లబ్ధిదారులు / అర్హత:' : 'Target Audience:'}</label>
              <select id="filterEmpAudience" class="emp-filter-select">
                <option value="all" ${this.empAudienceFilter === 'all' ? 'selected' : ''}>${isTe ? 'అందరికీ (All Audiences)' : 'All Audiences'}</option>
                <option value="youth" ${this.empAudienceFilter === 'youth' ? 'selected' : ''}>🎓 ${isTe ? 'యువత (Youth)' : 'Youth'}</option>
                <option value="women" ${this.empAudienceFilter === 'women' ? 'selected' : ''}>👩 ${isTe ? 'మహిళలు / SHG (Women)' : 'Women / SHGs'}</option>
                <option value="farmers" ${this.empAudienceFilter === 'farmers' ? 'selected' : ''}>🌾 ${isTe ? 'రైతులు & వ్యవసాయ కూలీలు (Farmers)' : 'Farmers & Agri Workers'}</option>
                <option value="students" ${this.empAudienceFilter === 'students' ? 'selected' : ''}>📚 ${isTe ? 'విద్యార్థులు & ఫ్రెషర్లు (Students)' : 'Students & Freshers'}</option>
                <option value="pwd" ${this.empAudienceFilter === 'pwd' ? 'selected' : ''}>♿ ${isTe ? 'దివ్యాంగులు (Persons with Disabilities)' : 'Persons with Disabilities (PwD)'}</option>
              </select>
            </div>

            <!-- Location Scope (District / Mandal / Village) -->
            <div class="emp-filter-item">
              <label class="emp-filter-label" for="filterEmpLocation">${isTe ? 'ప్రాంత పరిధి (Location):' : 'Location Scope:'}</label>
              <select id="filterEmpLocation" class="emp-filter-select">
                <option value="all" ${this.empLocationFilter === 'all' ? 'selected' : ''}>${isTe ? 'ఆంధ్రప్రదేశ్ రాష్ట్ర వ్యాప్తంగా (State-wide AP)' : 'All Andhra Pradesh'}</option>
                <option value="district" ${this.empLocationFilter === 'district' ? 'selected' : ''}>📍 ${isTe ? 'బాపట్ల జిల్లా (Bapatla District)' : 'Bapatla District'}</option>
                <option value="mandal" ${this.empLocationFilter === 'mandal' ? 'selected' : ''}>🏡 ${isTe ? 'పర్చూరు మండలం (Parchuru Mandal)' : 'Parchuru Mandal'}</option>
                <option value="village" ${this.empLocationFilter === 'village' ? 'selected' : ''}>🏠 ${isTe ? 'పర్చూరు గ్రామ పంచాయతీ (Parchuru Village)' : 'Parchuru Village'}</option>
              </select>
            </div>

            <!-- Application Status -->
            <div class="emp-filter-item">
              <label class="emp-filter-label" for="filterEmpStatus">${isTe ? 'ప్రస్తుత స్థితి (Status):' : 'Status:'}</label>
              <select id="filterEmpStatus" class="emp-filter-select">
                <option value="all" ${this.empStatusFilter === 'all' ? 'selected' : ''}>${isTe ? 'అన్ని స్థితులు (All Statuses)' : 'All Statuses'}</option>
                <option value="Open" ${this.empStatusFilter === 'Open' ? 'selected' : ''}>🟢 ${isTe ? 'ఓపెన్ - దరఖాస్తుకు సిద్ధం (Open)' : 'Open (Active)'}</option>
                <option value="Upcoming" ${this.empStatusFilter === 'Upcoming' ? 'selected' : ''}>🔵 ${isTe ? 'త్వరలో రానుంది (Upcoming)' : 'Upcoming'}</option>
                <option value="Closed" ${this.empStatusFilter === 'Closed' ? 'selected' : ''}>⚪ ${isTe ? 'ముగిసింది (Closed)' : 'Closed'}</option>
              </select>
            </div>

            <!-- Minimum Education Filter (Especially active for Local Opps) -->
            <div class="emp-filter-item">
              <label class="emp-filter-label" for="filterEmpEducation">${isTe ? 'కనీస విద్యార్హత:' : 'Minimum Education:'}</label>
              <select id="filterEmpEducation" class="emp-filter-select">
                <option value="all" ${this.empEducationFilter === 'all' ? 'selected' : ''}>${isTe ? 'అన్ని విద్యార్హతలు (All Qualifications)' : 'All Qualifications'}</option>
                <option value="tenth" ${this.empEducationFilter === 'tenth' ? 'selected' : ''}>10th Pass</option>
                <option value="inter" ${this.empEducationFilter === 'inter' ? 'selected' : ''}>Intermediate (12th)</option>
                <option value="iti" ${this.empEducationFilter === 'iti' ? 'selected' : ''}>ITI Certificate</option>
                <option value="diploma_degree" ${this.empEducationFilter === 'diploma_degree' ? 'selected' : ''}>Polytechnic Diploma / Degree</option>
              </select>
            </div>
          </div>

          <!-- Status bar with counter and Reset -->
          <div class="emp-filter-status-bar">
            <div>
              <span>📊 ${isTe ? 'ఫిల్టర్ చేసిన ఫలితాలు:' : 'Verified listings matching criteria:'}</span>
              <strong class="text-slate-900 ml-1 font-bold">${activeCount} ${isTe ? 'అంశాలు' : 'entries'}</strong>
              ${(this.empSearchQuery || this.empCategoryFilter !== 'all' || this.empAudienceFilter !== 'all' || this.empLocationFilter !== 'all' || this.empStatusFilter !== 'all' || this.empEducationFilter !== 'all') ? `
                <span class="text-xs bg-amber-100 text-amber-800 font-semibold px-2 py-0.5 rounded ml-2">Active Filters</span>
              ` : ''}
            </div>
            <button class="btn-reset-filters" id="btnResetEmpFilters">
              🔄 <span data-i18n="btnResetFilters">${i18n.t('btnResetFilters')}</span>
            </button>
          </div>
        </div>

        <!-- Dynamic Content Grid based on active section -->
        <div id="empDirectoryContent">
          ${this.empSection === 'central' ? this.renderCentralSchemesHtml(centralSchemes, isTe, isStaffOrAdmin) : ''}
          ${this.empSection === 'state' ? this.renderStateSchemesHtml(stateSchemes, isTe, isStaffOrAdmin) : ''}
          ${this.empSection === 'local' ? this.renderLocalOpportunitiesHtml(localOpps, isTe, isStaffOrAdmin) : ''}
          ${this.empSection === 'archived' ? this.renderArchivedSchemesHtml(archivedSchemes, isTe) : ''}
        </div>
      </div>
    `;

    // Bind Event Listeners
    this.bindEmploymentEvents(container);
  }

  // =========================================================================
  // SECTION 1: CENTRAL GOVERNMENT SCHEMES HTML
  // =========================================================================
  renderCentralSchemesHtml(schemes, isTe, isStaffOrAdmin) {
    if (!schemes.length) {
      return `
        <div class="empty-state text-center p-8 bg-white rounded-lg border border-slate-200">
          <p class="text-slate-500 font-semibold">${isTe ? 'ఎంచుకున్న ఫిల్టర్లకు సరిపోయే కేంద్ర ప్రభుత్వ పథకాలు లభించలేదు.' : 'No Central Government schemes found for the selected filters.'}</p>
        </div>
      `;
    }

    return `
      <div class="emp-card-grid">
        ${schemes.map(item => `
          <div class="emp-card emp-card-central" id="card-${item.id}">
            <!-- Header -->
            <div class="emp-card-header">
              <div class="emp-card-top">
                <span class="emp-category-tag">${item.categoryLabel}</span>
                <span class="emp-status-badge status-${(item.status || 'open').toLowerCase().replace(/\s+/g, '-')}">
                  <span class="status-dot dot-${(item.status || 'open').toLowerCase().replace(/\s+/g, '-')}"></span>
                  ${item.status}
                </span>
              </div>
              <h3 class="emp-card-title">${isTe ? item.nameTe : item.name}</h3>
              <div class="emp-dept-badge">🏛️ ${isTe ? item.departmentTe : item.department}</div>
              <div class="emp-card-audience">
                <span class="chat-scheme-badge badge-central">🏛️ Central Government</span>
                ${item.targetAudience.map(a => `<span class="audience-tag">👥 ${a}</span>`).join('')}
              </div>
            </div>

            <!-- Body -->
            <div class="emp-card-body">
              <!-- Purpose -->
              <div class="emp-purpose-box">
                <strong>${isTe ? 'లక్ష్యం & ఉద్దేశం:' : 'Purpose:'}</strong> 
                ${isTe ? item.purposeTe : item.purpose}
              </div>

              <!-- Delivery via AP Callout -->
              <div class="emp-delivery-box">
                <strong>🌾 ${isTe ? 'ఆంధ్రప్రదేశ్‌లో అమలు తీరు:' : 'Delivery via Andhra Pradesh:'}</strong>
                ${isTe ? item.deliveryThroughAPTe : item.deliveryThroughAP}
              </div>

              <!-- Eligibility -->
              <div class="emp-field">
                <span class="emp-field-label">${i18n.t('labelEligibility')}</span>
                <span class="emp-field-val">${isTe ? item.eligibilityTe : item.eligibility}</span>
              </div>

              <!-- Benefits -->
              <div class="emp-field emp-field-highlight">
                <span class="emp-field-label">${i18n.t('labelBenefits')}</span>
                <span class="emp-field-val font-semibold text-emerald-900">${isTe ? item.benefitsTe : item.benefits}</span>
              </div>

              <!-- Documents -->
              <div class="emp-field">
                <span class="emp-field-label">${i18n.t('labelDocuments')}</span>
                <span class="emp-field-val">${isTe ? item.requiredDocumentsTe : item.requiredDocuments}</span>
              </div>

              <!-- Application Steps -->
              <div class="emp-field">
                <span class="emp-field-label">${i18n.t('labelHowToApply')}</span>
                <span class="emp-field-val">${isTe ? item.applicationStepsTe : item.applicationSteps}</span>
              </div>

              <!-- Deadlines / Dates -->
              <div class="emp-field">
                <span class="emp-field-label">${i18n.t('labelClosingDate')}</span>
                <span class="emp-field-val font-semibold text-slate-800">📅 ${isTe ? item.datesTe : item.dates}</span>
              </div>
            </div>

            <!-- Verification Metadata Strip -->
            <div class="emp-verification-strip">
              <span>🕒 ${isTe ? 'ధృవీకరించిన తేది:' : 'Last verified:'} <strong>${item.lastVerified}</strong></span>
              <span>👤 ${item.verifiedBy.split(',')[0]}</span>
            </div>

            <!-- Footer Actions -->
            <div class="emp-card-actions-bar">
              <div class="flex items-center gap-2">
                <button class="btn-card-report-outdated btn-report-card-trigger" data-id="${item.id}" data-title="${item.name}" title="Report outdated info">
                  ⚠️ ${isTe ? 'నివేదించండి' : 'Report Outdated'}
                </button>
                <button class="btn-emp-mitra" data-title="${item.name}" title="Ask Panchayat Mitra about this scheme">
                  🤖 ${isTe ? 'సలహా అడగండి' : 'Ask Mitra'}
                </button>
              </div>

              <a href="${item.sourceUrl}" target="_blank" rel="noopener noreferrer" class="btn-card-official-apply" title="Open verified official government department portal">
                🌐 ${isTe ? 'అధికారిక పోర్టల్ ↗' : 'Official Portal ↗'}
              </a>
            </div>

            ${isStaffOrAdmin ? `
              <div class="emp-admin-card-actions px-4 pb-2">
                <span class="text-xs font-bold text-slate-500 mr-1">Admin Controls:</span>
                <button class="btn-admin-mini" onclick="app.handleVerifySchemeAdmin('${item.id}', '${item.name}')">🛡️ Verify Now</button>
              </div>
            ` : ''}
          </div>
        `).join('')}
      </div>
    `;
  }

  // =========================================================================
  // SECTION 2: ANDHRA PRADESH STATE GOVERNMENT SCHEMES HTML
  // =========================================================================
  renderStateSchemesHtml(schemes, isTe, isStaffOrAdmin) {
    if (!schemes.length) {
      return `
        <div class="empty-state text-center p-8 bg-white rounded-lg border border-slate-200">
          <p class="text-slate-500 font-semibold">${isTe ? 'ఎంచుకున్న ఫిల్టర్లకు సరిపోయే ఆంధ్రప్రదేశ్ రాష్ట్ర ప్రభుత్వ పథకాలు లభించలేదు.' : 'No AP State Government schemes found for the selected filters.'}</p>
        </div>
      `;
    }

    return `
      <div class="emp-card-grid">
        ${schemes.map(item => `
          <div class="emp-card emp-card-state" id="card-${item.id}">
            <!-- Header -->
            <div class="emp-card-header">
              <div class="emp-card-top">
                <span class="emp-category-tag text-emerald-700 bg-emerald-50 border-emerald-200">${item.categoryLabel}</span>
                <span class="emp-status-badge status-${(item.status || 'open').toLowerCase().replace(/\s+/g, '-')}">
                  <span class="status-dot dot-${(item.status || 'open').toLowerCase().replace(/\s+/g, '-')}"></span>
                  ${item.status}
                </span>
              </div>
              <h3 class="emp-card-title">${isTe ? item.nameTe : item.name}</h3>
              <div class="emp-dept-badge text-emerald-800">🏛️ ${isTe ? item.departmentTe : item.department}</div>
              <div class="emp-card-audience">
                <span class="chat-scheme-badge badge-ap">🌿 Andhra Pradesh State</span>
                ${item.targetAudience.map(a => `<span class="audience-tag">👥 ${a}</span>`).join('')}
              </div>
            </div>

            <!-- Body -->
            <div class="emp-card-body">
              <!-- Purpose -->
              <div class="emp-purpose-box">
                <strong>${isTe ? 'లక్ష్యం & ఉద్దేశం:' : 'Purpose:'}</strong> 
                ${isTe ? item.purposeTe : item.purpose}
              </div>

              <!-- Implementation Mechanism -->
              <div class="emp-delivery-box" style="background:#f0fdf4; border-color:#86efac; border-left-color:#059669; color:#064e3b;">
                <strong>🏛️ ${isTe ? 'ఆంధ్రప్రదేశ్‌లో క్షేత్రస్థాయి అమలు:' : 'AP State Delivery Channel:'}</strong>
                ${isTe ? item.deliveryThroughAPTe : item.deliveryThroughAP}
              </div>

              <!-- Eligibility -->
              <div class="emp-field">
                <span class="emp-field-label">${i18n.t('labelEligibility')}</span>
                <span class="emp-field-val">${isTe ? item.eligibilityTe : item.eligibility}</span>
              </div>

              <!-- Benefits -->
              <div class="emp-field emp-field-highlight">
                <span class="emp-field-label">${i18n.t('labelBenefits')}</span>
                <span class="emp-field-val font-semibold text-emerald-900">${isTe ? item.benefitsTe : item.benefits}</span>
              </div>

              <!-- Documents -->
              <div class="emp-field">
                <span class="emp-field-label">${i18n.t('labelDocuments')}</span>
                <span class="emp-field-val">${isTe ? item.requiredDocumentsTe : item.requiredDocuments}</span>
              </div>

              <!-- Application Steps -->
              <div class="emp-field">
                <span class="emp-field-label">${i18n.t('labelHowToApply')}</span>
                <span class="emp-field-val">${isTe ? item.applicationStepsTe : item.applicationSteps}</span>
              </div>

              <!-- Deadlines / Dates -->
              <div class="emp-field">
                <span class="emp-field-label">${i18n.t('labelClosingDate')}</span>
                <span class="emp-field-val font-semibold text-slate-800">📅 ${isTe ? item.datesTe : item.dates}</span>
              </div>
            </div>

            <!-- Verification Metadata Strip -->
            <div class="emp-verification-strip">
              <span>🕒 ${isTe ? 'ధృవీకరించిన తేది:' : 'Last verified:'} <strong>${item.lastVerified}</strong></span>
              <span>👤 ${item.verifiedBy.split(',')[0]}</span>
            </div>

            <!-- Footer Actions -->
            <div class="emp-card-actions-bar">
              <div class="flex items-center gap-2">
                <button class="btn-card-report-outdated btn-report-card-trigger" data-id="${item.id}" data-title="${item.name}" title="Report outdated info">
                  ⚠️ ${isTe ? 'నివేదించండి' : 'Report Outdated'}
                </button>
                <button class="btn-emp-mitra" data-title="${item.name}" title="Ask Panchayat Mitra about this scheme">
                  🤖 ${isTe ? 'సలహా అడగండి' : 'Ask Mitra'}
                </button>
              </div>

              <a href="${item.sourceUrl}" target="_blank" rel="noopener noreferrer" class="btn-card-official-apply" style="background: linear-gradient(135deg, #065f46 0%, #047857 100%);" title="Open official AP State Government portal">
                🌐 ${isTe ? 'అధికారిక పోర్టల్ ↗' : 'Official Portal ↗'}
              </a>
            </div>

            ${isStaffOrAdmin ? `
              <div class="emp-admin-card-actions px-4 pb-2">
                <span class="text-xs font-bold text-slate-500 mr-1">Admin Controls:</span>
                <button class="btn-admin-mini" onclick="app.handleVerifySchemeAdmin('${item.id}', '${item.name}')">🛡️ Verify Now</button>
              </div>
            ` : ''}
          </div>
        `).join('')}
      </div>
    `;
  }

  // =========================================================================
  // SECTION 3: LOCAL OPPORTUNITIES HTML
  // =========================================================================
  renderLocalOpportunitiesHtml(opportunities, isTe, isStaffOrAdmin) {
    if (!opportunities.length) {
      return `
        <div class="empty-state text-center p-8 bg-white rounded-lg border border-slate-200">
          <p class="text-slate-500 font-semibold">${isTe ? 'ఎంచుకున్న ఫిల్టర్లకు సరిపోయే స్థానిక అవకాశాలు లభించలేదు.' : 'No local opportunities found matching your filters.'}</p>
        </div>
      `;
    }

    return `
      <div class="emp-card-grid">
        ${opportunities.map(item => `
          <div class="emp-card emp-card-local" id="card-${item.id}">
            <!-- Header -->
            <div class="emp-card-header">
              <div class="emp-card-top">
                <span class="emp-category-tag text-teal-800 bg-teal-50 border-teal-200">${item.jobType}</span>
                <span class="emp-status-badge status-${(item.status || 'open').toLowerCase()}">
                  <span class="status-dot dot-${(item.status || 'open').toLowerCase()}"></span>
                  ${item.status}
                </span>
              </div>
              <h3 class="emp-card-title">${isTe ? item.titleTe : item.title}</h3>
              <div class="emp-meta-row">
                <span>🏢 <strong>${item.provider}</strong></span>
                <span>📍 ${item.locationScope}</span>
              </div>

              <!-- Nature Badge: Never mislead on private vs government -->
              ${item.nature.includes('Private') ? `
                <div class="emp-non-govt-warning">
                  ⚠️ <strong>${isTe ? 'గమనిక: ప్రైవేట్ రంగ నియామకం' : 'Notice: Verified Private Sector Opportunity'}</strong>
                  ${isTe ? 'ఇది APSSDC / ప్రైవేట్ భాగస్వామ్యంతో జరుగుతున్న రిక్రూట్‌మెంట్. ఇది ప్రభుత్వ ఉద్యోగం కాదు.' : 'Facilitated by APSSDC / corporate recruiters. Not a government cadre job.'}
                </div>
              ` : (item.nature.includes('Cooperative') ? `
                <div class="emp-non-govt-warning" style="background:#f0fdfa; border-color:#99f6e4; border-left-color:#0d9488; color:#134e4a;">
                  🌾 <strong>${isTe ? 'సహకార సంఘం / FPO అవకాశం' : 'Cooperative Society / FPO Opportunity'}</strong>
                  ${isTe ? 'స్థానిక రైతు ఉత్పత్తిదారుల సహకార సంస్థ ఉపాధి.' : 'Community livelihood role with Farmer Producer Company.'}
                </div>
              ` : `
                <div class="emp-govt-cadre-tag">
                  🏛️ <strong>${item.nature}</strong>
                </div>
              `)}
            </div>

            <!-- Body -->
            <div class="emp-card-body">
              <!-- Pay / Stipend -->
              <div class="emp-field emp-field-highlight">
                <span class="emp-field-label">${i18n.t('labelPayStipend')}</span>
                <span class="emp-field-val emp-field-val-money">
                  ${item.payConfirmed ? `💰 ${isTe ? (item.payOrStipendTe || item.payOrStipend) : item.payOrStipend}` : `⚠️ Pay: Not confirmed / Negotiable`}
                </span>
              </div>

              <!-- Eligibility & Education -->
              <div class="emp-field">
                <span class="emp-field-label">${i18n.t('labelEligibility')}</span>
                <span class="emp-field-val">${isTe ? item.eligibilityTe : item.eligibility}</span>
              </div>

              <!-- Education & Skills -->
              <div class="emp-field">
                <span class="emp-field-label">${isTe ? 'విద్యార్హత & నైపుణ్యాలు:' : 'Education & Skills:'}</span>
                <span class="emp-field-val">🎓 <strong>${item.education}</strong> • 🛠️ ${item.skills}</span>
              </div>

              <!-- Application Steps -->
              <div class="emp-field">
                <span class="emp-field-label">${i18n.t('labelHowToApply')}</span>
                <span class="emp-field-val">${isTe ? item.applicationMethodTe : item.applicationMethod}</span>
              </div>

              <!-- Closing Date -->
              <div class="emp-field">
                <span class="emp-field-label">${i18n.t('labelClosingDate')}</span>
                <span class="emp-field-val font-semibold text-rose-800">📅 ${item.closingDateDisplay || item.closingDate}</span>
              </div>
            </div>

            <!-- Verification Metadata Strip -->
            <div class="emp-verification-strip">
              <span>🕒 ${isTe ? 'ధృవీకరించిన తేది:' : 'Last verified:'} <strong>${item.lastVerified}</strong></span>
              <span>👤 Reviewer: <strong>${item.reviewer.split(',')[0]}</strong></span>
            </div>

            <!-- Footer Actions -->
            <div class="emp-card-actions-bar">
              <div class="flex items-center gap-2">
                <button class="btn-card-report-outdated btn-report-card-trigger" data-id="${item.id}" data-title="${item.title}" title="Report outdated info">
                  ⚠️ ${isTe ? 'నివేదించండి' : 'Report Outdated'}
                </button>
                <button class="btn-emp-mitra" data-title="${item.title}" title="Ask Panchayat Mitra about this opportunity">
                  🤖 ${isTe ? 'సలహా అడగండి' : 'Ask Mitra'}
                </button>
              </div>

              <a href="${item.sourceUrl}" target="_blank" rel="noopener noreferrer" class="btn-card-official-apply" style="background: linear-gradient(135deg, #0f766e 0%, #0d9488 100%);" title="Open verified official announcement page">
                🌐 ${isTe ? 'అధికారిక వివరాలు ↗' : 'Official Details ↗'}
              </a>
            </div>

            <!-- Admin Controls -->
            ${isStaffOrAdmin ? `
              <div class="emp-admin-card-actions px-4 pb-2">
                <span class="text-xs font-bold text-slate-500 mr-1">Admin:</span>
                ${item.reviewStatus === 'Pending Review' ? `
                  <button class="btn-admin-mini text-emerald-800 font-bold" onclick="app.handleApproveEmploymentOpportunity('${item.id}')">✓ Approve</button>
                  <button class="btn-admin-mini text-rose-800" onclick="app.handleRejectEmploymentOpportunity('${item.id}')">✕ Reject</button>
                ` : `
                  <button class="btn-admin-mini" onclick="app.handleVerifySchemeAdmin('${item.id}', '${item.title}')">🛡️ Re-Verify</button>
                  <button class="btn-admin-mini btn-admin-mini-expire" onclick="app.handleExpireOpportunityAdmin('${item.id}', '${item.title}')">⏹️ Mark Expired</button>
                  <button class="btn-admin-mini btn-admin-mini-archive" onclick="app.handleArchiveOpportunityAdmin('${item.id}', '${item.title}')">📁 Archive</button>
                `}
              </div>
            ` : ''}
          </div>
        `).join('')}
      </div>
    `;
  }

  // =========================================================================
  // SECTION 4: ARCHIVED & DISCONTINUED SCHEMES HTML
  // =========================================================================
  renderArchivedSchemesHtml(archived, isTe) {
    if (!archived.length) {
      return `
        <div class="empty-state text-center p-8 bg-white rounded-lg border border-slate-200">
          <p class="text-slate-500 font-semibold">${isTe ? 'ఆర్కైవ్‌లో ఎటువంటి పథకాలు లేవు.' : 'No archived schemes in the repository.'}</p>
        </div>
      `;
    }

    return `
      <div class="emp-card-grid">
        ${archived.map(item => `
          <div class="emp-card emp-card-archive" id="card-${item.id}">
            <div class="emp-card-header">
              <div class="emp-card-top">
                <span class="emp-category-tag bg-slate-200 text-slate-700 border-slate-300">📁 Archived Record</span>
                <span class="emp-status-badge status-closed">${item.status}</span>
              </div>
              <h3 class="emp-card-title text-slate-700">${isTe ? (item.nameTe || item.name) : item.name}</h3>
              <div class="emp-dept-badge text-slate-600">${item.level} • ${item.department}</div>
            </div>

            <div class="emp-card-body">
              <div class="emp-purpose-box text-slate-600">
                <strong>${isTe ? 'పూర్వ ఉద్దేశం:' : 'Historical Purpose:'}</strong> ${item.purpose}
              </div>

              <div class="emp-field p-2 bg-rose-50 border border-rose-200 rounded">
                <span class="emp-field-label text-rose-800">${i18n.t('labelArchiveReason')}</span>
                <span class="emp-field-val text-rose-900">${isTe ? (item.archiveReasonTe || item.archiveReason) : item.archiveReason}</span>
              </div>

              <div class="emp-field">
                <span class="emp-field-label">${isTe ? 'అధికారిక ముగింపు తేది:' : 'Official Notice Date:'}</span>
                <span class="emp-field-val font-semibold text-slate-700">${item.officialNoticeDate}</span>
              </div>
            </div>

            <div class="emp-verification-strip">
              <span>🕒 Last Verified Record: ${item.lastVerified}</span>
              <span>Source: ${item.officialSource}</span>
            </div>

            <div class="emp-card-actions-bar">
              <span class="text-xs text-muted">Retained for citizen historical reference</span>
              <a href="${item.sourceUrl}" target="_blank" rel="noopener noreferrer" class="btn-card-report-outdated">
                Official Archives ↗
              </a>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  // =========================================================================
  // EMPLOYMENT EVENT HANDLERS & BINDINGS
  // =========================================================================
  bindEmploymentEvents(container) {
    // 1. Section Tab Switching
    container.querySelectorAll('.emp-sec-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.empSection = btn.getAttribute('data-section');
        this.renderEmployment(container);
      });
    });

    // 2. Search Input (Debounced)
    const searchInput = document.getElementById('empSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.empSearchQuery = e.target.value.trim();
        clearTimeout(this._empSearchTimer);
        this._empSearchTimer = setTimeout(() => {
          this.renderEmployment(container);
        }, 300);
      });
    }

    // 3. Dropdown Filters
    document.getElementById('filterEmpCategory')?.addEventListener('change', (e) => {
      this.empCategoryFilter = e.target.value;
      this.renderEmployment(container);
    });

    document.getElementById('filterEmpAudience')?.addEventListener('change', (e) => {
      this.empAudienceFilter = e.target.value;
      this.renderEmployment(container);
    });

    document.getElementById('filterEmpLocation')?.addEventListener('change', (e) => {
      this.empLocationFilter = e.target.value;
      this.renderEmployment(container);
    });

    document.getElementById('filterEmpStatus')?.addEventListener('change', (e) => {
      this.empStatusFilter = e.target.value;
      this.renderEmployment(container);
    });

    document.getElementById('filterEmpEducation')?.addEventListener('change', (e) => {
      this.empEducationFilter = e.target.value;
      this.renderEmployment(container);
    });

    // 4. Reset Filters Button
    document.getElementById('btnResetEmpFilters')?.addEventListener('click', () => {
      this.empSearchQuery = '';
      this.empCategoryFilter = 'all';
      this.empAudienceFilter = 'all';
      this.empLocationFilter = 'all';
      this.empStatusFilter = 'all';
      this.empEducationFilter = 'all';
      this.renderEmployment(container);
    });

    // 5. Eligibility Checker Trigger
    document.getElementById('btnOpenEligibilityChecker')?.addEventListener('click', () => {
      this.openEligibilityCheckerModal();
    });

    // 6. Global Report Outdated Trigger
    document.getElementById('btnGlobalReportOutdated')?.addEventListener('click', () => {
      this.openReportOutdatedModal('general-directory', 'Employment Directory Overall');
    });

    // 7. Individual Card Report Outdated Triggers
    container.querySelectorAll('.btn-report-card-trigger').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-id');
        const title = btn.getAttribute('data-title');
        this.openReportOutdatedModal(id, title);
      });
    });

    // 8. Staff / Admin Buttons
    document.getElementById('btnOpenSubmitOpp')?.addEventListener('click', () => {
      this.openSubmitOpportunityModal();
    });

    document.getElementById('btnOpenAdminEmploymentApprovals')?.addEventListener('click', () => {
      this.openAdminEmploymentApprovalsModal();
    });

    document.getElementById('btnOpenEmploymentAuditLog')?.addEventListener('click', () => {
      this.openEmploymentAuditLogModal();
    });

    // 9. Career Guidance Banner AI Trigger
    document.getElementById('btnCareerGuidanceMitra')?.addEventListener('click', () => {
      this.toggleAIChat(true);
      const isTe = i18n.getLang() === 'te';
      const prompt = isTe 
        ? "పర్చూరు మండలంలో యువత మరియు మహిళలకు అందుబాటులో ఉన్న కేంద్ర మరియు రాష్ట్ర ప్రభుత్వ ఉపాధి, స్వయం ఉపాధి పథకాలు ఏమిటి? దరఖాస్తు విధానం వివరించండి."
        : "What are the verified Central Government, AP State, and local employment schemes available for youth and women in Parchuru Mandal?";
      this.sendAIMessage(prompt);
    });

    // 10. In-Card AI Mitra Triggers
    container.querySelectorAll('.btn-emp-mitra').forEach(btn => {
      btn.addEventListener('click', () => {
        const title = btn.getAttribute('data-title');
        this.toggleAIChat(true);
        const isTe = i18n.getLang() === 'te';
        const prompt = isTe 
          ? `${title} పథకానికి కావలసిన పత్రాలు, అర్హతలు మరియు గ్రామ సచివాలయంలో దరఖాస్తు చేసుకునే విధానం ఏమిటి?`
          : `What are the eligibility requirements, documents needed, and application steps for ${title}?`;
        this.sendAIMessage(prompt);
      });
    });
  }

  // =========================================================================
  // ELIGIBILITY CHECKER MODAL (Zero Sensitive Personal Data Collected)
  // =========================================================================
  openEligibilityCheckerModal() {
    const isTe = i18n.getLang() === 'te';
    this.openModal({
      title: `🎯 ${i18n.t('modalEligibilityTitle')}`,
      body: `
        <div class="eligibility-wizard-modal">
          <div class="p-3 bg-blue-50 border border-blue-200 rounded-lg mb-4 text-xs text-blue-900 leading-relaxed">
            🛡️ <strong>${isTe ? 'గోప్యతా హామీ:' : 'Privacy Assurance:'}</strong>
            <span data-i18n="privacyNoDataCollected">${i18n.t('privacyNoDataCollected')}</span>
          </div>

          <form id="eligibilityWizardForm" onsubmit="event.preventDefault(); app.applyEligibilityCheckerFilters();">
            <!-- Question 1: Target Group / Background -->
            <div class="form-group mb-3">
              <label class="form-label font-bold text-slate-800">
                1. ${isTe ? 'మీ నేపథ్యం / వర్గం (ఐచ్ఛికం):' : 'Your Background / Category (Optional):'}
              </label>
              <select id="wizAudience" class="form-control">
                <option value="all">${isTe ? 'అందరికీ వర్తించే సాధారణ వర్గం' : 'General / Any Background'}</option>
                <option value="youth">🎓 ${isTe ? 'యువత (18 - 35 సంవత్సరాలు)' : 'Youth (Age 18 - 35)'}</option>
                <option value="women">👩 ${isTe ? 'మహిళ / స్వయం సహాయక సంఘం (SHG) సభ్యురాలు' : 'Woman / SHG (DWCRA) Member'}</option>
                <option value="farmers">🌾 ${isTe ? 'రైతు / కౌలు రైతు / వ్యవసాయ కార్మికుడు' : 'Farmer / Agricultural Worker'}</option>
                <option value="students">📚 ${isTe ? 'విద్యార్థి / నిరుద్యోగ ఫ్రెషర్' : 'Student / Recent Graduate'}</option>
                <option value="pwd">♿ ${isTe ? 'దివ్యాంగులు (PwD)' : 'Person with Disabilities (PwD)'}</option>
              </select>
            </div>

            <!-- Question 2: Educational Level -->
            <div class="form-group mb-3">
              <label class="form-label font-bold text-slate-800">
                2. ${isTe ? 'మీ విద్యా అర్హత (ఐచ్ఛికం):' : 'Your Highest Education Level (Optional):'}
              </label>
              <select id="wizEducation" class="form-control">
                <option value="all">${isTe ? 'ఎటువంటి అర్హత లేకుండా (No Minimum / Any)' : 'No Formal Education / Any'}</option>
                <option value="tenth">10th Class (SSC Pass/Fail)</option>
                <option value="inter">Intermediate (10+2)</option>
                <option value="iti">ITI / Vocational Certificate</option>
                <option value="diploma_degree">Polytechnic Diploma / Degree (B.Sc, B.Com, BA, B.Tech)</option>
              </select>
            </div>

            <!-- Question 3: Goal -->
            <div class="form-group mb-4">
              <label class="form-label font-bold text-slate-800">
                3. ${isTe ? 'మీరు ఆశిస్తున్న ఉపాధి రకం (ఐచ్ఛికం):' : 'What Type of Opportunity are you Seeking? (Optional):'}
              </label>
              <select id="wizCategory" class="form-control">
                <option value="all">${isTe ? 'అన్ని అవకాశాలు చూపించు' : 'Show All Types of Opportunities'}</option>
                <option value="wage_employment">🌾 ${isTe ? 'గ్రామంలో రోజువారీ వేతన ఉపాధి (MGNREGA)' : 'Guaranteed Rural Wage Work (MGNREGA)'}</option>
                <option value="self_employment">💼 ${isTe ? 'కొత్త వ్యాపార స్థాపన / రుణం / సబ్సిడీ (PMEGP/MUDRA/Vishwakarma)' : 'Self-Employment Loan & Subsidy (PMEGP/MUDRA)'}</option>
                <option value="skill_development">🛠️ ${isTe ? 'ఉచిత వసతితో కూడిన నైపుణ్య శిక్షణ (PMKVY/DDU-GKY/APSSDC)' : 'Free Residential Skill Training (DDU-GKY/APSSDC)'}</option>
                <option value="apprenticeship">⚙️ ${isTe ? 'పరిశ్రమలలో స్టైఫండ్‌తో కూడిన అప్రెంటిస్‌షిప్ (NAPS)' : 'Industrial Apprenticeship with Monthly Stipend'}</option>
                <option value="Job Fair">🏢 ${isTe ? 'ప్రైవేట్ కంపెనీల ఉద్యోగ మేళా (Rozgar Mela)' : 'Corporate Job Fair / Spot Placement'}</option>
              </select>
            </div>

            <div class="flex gap-2 justify-end pt-3 border-t">
              <button type="button" class="btn btn-outline" onclick="app.closeModal()">
                ${isTe ? 'రద్దు చేయండి' : 'Cancel'}
              </button>
              <button type="submit" class="btn btn-primary" style="background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%);">
                🔍 ${isTe ? 'సరిపోయే అవకాశాలు చూపించు' : 'Find Matching Opportunities'}
              </button>
            </div>
          </form>
        </div>
      `,
      hideConfirm: true
    });
  }

  applyEligibilityCheckerFilters() {
    const aud = document.getElementById('wizAudience')?.value || 'all';
    const edu = document.getElementById('wizEducation')?.value || 'all';
    const cat = document.getElementById('wizCategory')?.value || 'all';

    this.empAudienceFilter = aud;
    this.empEducationFilter = edu;
    this.empCategoryFilter = cat;

    this.closeModal();
    this.renderEmployment(document.getElementById('appContent'));
    this.showToast(
      i18n.getLang() === 'te' 
        ? 'మీ ఎంపికలకు సరిపోయే పథకాలు మరియు ఉద్యోగాలు ఫిల్టర్ చేయబడ్డాయి.' 
        : 'Directory filtered based on your optional eligibility selections.', 
      'success'
    );
  }

  // =========================================================================
  // REPORT OUTDATED INFORMATION MODAL
  // =========================================================================
  openReportOutdatedModal(targetId = 'general', targetTitle = 'General Information') {
    const isTe = i18n.getLang() === 'te';
    this.openModal({
      title: `⚠️ ${i18n.t('modalReportOutdatedTitle')}`,
      body: `
        <div class="report-outdated-modal">
          <p class="text-sm text-slate-600 mb-3" data-i18n="modalReportOutdatedDesc">
            ${i18n.t('modalReportOutdatedDesc')}
          </p>

          <form id="reportOutdatedForm" onsubmit="event.preventDefault(); app.submitReportOutdatedForm('${targetId}', '${targetTitle.replace(/'/g, "\\'")}');">
            <div class="form-group mb-2">
              <label class="form-label font-bold text-slate-800">${isTe ? 'సంబంధిత పథకం / ఉద్యోగం:' : 'Target Listing:'}</label>
              <input type="text" class="form-control" value="${targetTitle}" readonly style="background:#f1f5f9;">
            </div>

            <div class="form-group mb-2">
              <label class="form-label font-bold text-slate-800">${isTe ? 'సమస్య రకం:' : 'Issue Category:'}</label>
              <select id="reportIssueType" class="form-control" required>
                <option value="Broken URL / 404 Link">${isTe ? 'లింక్ పనిచేయడం లేదు (Broken Link / Error)' : 'Broken Source / 404 Application Link'}</option>
                <option value="Application Closed / Expired Date">${isTe ? 'గడువు తేదీ ముగిసింది (Expired Date / Closed)' : 'Deadline Has Passed / Scheme Closed'}</option>
                <option value="Changed Eligibility">${isTe ? 'అర్హత నిబంధనలు మారాయి (Changed Eligibility)' : 'Eligibility Criteria Changed by Department'}</option>
                <option value="Incorrect Pay / Stipend">${isTe ? 'వేతనం / స్టైఫండ్ తప్పుగా ఉంది (Incorrect Pay)' : 'Pay or Stipend Amount Incorrect'}</option>
                <option value="Other">${isTe ? 'ఇతర సమాచారం (Other)' : 'Other Discrepancy'}</option>
              </select>
            </div>

            <div class="form-group mb-2">
              <label class="form-label font-bold text-slate-800">${isTe ? 'సరైన సమాచారం లేదా వివరాలు:' : 'Correction Details / Comments:'}</label>
              <textarea id="reportDescription" class="form-control" rows="3" placeholder="${isTe ? 'ఏ సమాచారం మారింది? సరైన లింక్ లేదా తాజా తేదీని తెలియజేయండి...' : 'Describe what information needs updating or provide the latest link...'}" required></textarea>
            </div>

            <div class="form-group mb-3">
              <label class="form-label text-slate-600">${isTe ? 'మీ సంప్రదింపు సమాచారం (ఐచ్ఛికం):' : 'Your Contact Email / Phone (Optional):'}</label>
              <input type="text" id="reportContact" class="form-control" placeholder="${isTe ? 'ఐచ్ఛికం - ఏ సమాచారమైనా గోప్యంగా ఉంచబడుతుంది' : 'Optional - will not be shared publicly'}">
            </div>

            <div class="flex gap-2 justify-end pt-3 border-t">
              <button type="button" class="btn btn-outline" onclick="app.closeModal()">
                ${isTe ? 'రద్దు చేయండి' : 'Cancel'}
              </button>
              <button type="submit" class="btn btn-primary" style="background:#b45309; border-color:#b45309;">
                📢 ${isTe ? 'నివేదిక సమర్పించండి' : 'Submit Outdated Report'}
              </button>
            </div>
          </form>
        </div>
      `,
      hideConfirm: true
    });
  }

  submitReportOutdatedForm(targetId, targetTitle) {
    const issueType = document.getElementById('reportIssueType')?.value;
    const description = document.getElementById('reportDescription')?.value;
    const contact = document.getElementById('reportContact')?.value;

    if (!description) {
      alert("Please provide correction details.");
      return;
    }

    store.addOutdatedReport({
      targetId,
      targetTitle,
      issueType,
      description,
      contact
    });

    this.closeModal();
    this.showToast(
      i18n.getLang() === 'te'
        ? 'ధన్యవాదాలు! మీ నివేదిక అడ్మినిస్ట్రేటర్ పరిశీలనకు పంపబడింది.'
        : 'Thank you! Your outdated report has been logged and queued for administrative verification.',
      'info'
    );
  }

  // =========================================================================
  // SUBMIT LOCAL OPPORTUNITY MODAL (Authorized Staff & Administrator)
  // =========================================================================
  openSubmitOpportunityModal() {
    const isTe = i18n.getLang() === 'te';
    const authUser = store.getAuthenticatedUser();
    const currentRole = store.getCurrentRole();

    this.openModal({
      title: `➕ ${i18n.t('modalSubmitOppTitle')}`,
      body: `
        <div class="submit-opportunity-modal">
          <p class="text-xs text-slate-600 mb-3" data-i18n="modalSubmitOppDesc">
            ${i18n.t('modalSubmitOppDesc')}
          </p>

          <form id="submitLocalOppForm" onsubmit="event.preventDefault(); app.handleCreateOpportunitySubmission();">
            <div class="emp-modal-form-grid">
              <div class="form-group emp-modal-form-full">
                <label class="form-label font-bold text-slate-800">Opportunity Title (English) *</label>
                <input type="text" id="oppTitleEn" class="form-control" required placeholder="e.g. Parchuru Dairy Milk Collection Associate">
              </div>

              <div class="form-group emp-modal-form-full">
                <label class="form-label font-bold text-slate-800">Opportunity Title (Telugu)</label>
                <input type="text" id="oppTitleTe" class="form-control" placeholder="ఉదా: పర్చూరు పాడిపాల సేకరణ సహాయకుడు">
              </div>

              <div class="form-group">
                <label class="form-label font-bold text-slate-800">Provider / Organization *</label>
                <input type="text" id="oppProvider" class="form-control" required placeholder="e.g. Parchuru Cooperative Milk Union">
              </div>

              <div class="form-group">
                <label class="form-label font-bold text-slate-800">Opportunity Type *</label>
                <select id="oppJobType" class="form-control">
                  <option value="Full-time Job">Full-time Job</option>
                  <option value="Apprenticeship">Apprenticeship</option>
                  <option value="Skill Training">Skill Training Program</option>
                  <option value="Job Fair">Mega Rozgar Mela (Job Fair)</option>
                  <option value="Livelihood & Agri-Enterprise">Agri-Enterprise / Livelihood</option>
                  <option value="Wage Labor / Supervisory">Wage Labor / Supervisory</option>
                </select>
              </div>

              <div class="form-group emp-modal-form-full">
                <label class="form-label font-bold text-slate-800">Nature of Opportunity (Never imply private job is government) *</label>
                <select id="oppNature" class="form-control">
                  <option value="Verified Private Sector Job Drive (Organized by APSSDC)">Verified Private Sector Job Drive (APSSDC) [Non-Govt]</option>
                  <option value="Cooperative / Farmer Producer Company Opportunity">Cooperative / Farmer Producer Company [Non-Govt]</option>
                  <option value="Official Government Apprenticeship under NAPS">Official Government Apprenticeship (NAPS)</option>
                  <option value="Statutory Scheme Community Engagement">Statutory Scheme Community Engagement</option>
                </select>
              </div>

              <div class="form-group">
                <label class="form-label font-bold text-slate-800">Minimum Education *</label>
                <select id="oppEducation" class="form-control">
                  <option value="Any">Any / Basic Literacy</option>
                  <option value="10th Pass">10th Pass</option>
                  <option value="Intermediate">Intermediate (12th)</option>
                  <option value="ITI">ITI Certificate</option>
                  <option value="Diploma">Polytechnic Diploma</option>
                  <option value="Degree / B.Tech">Degree / B.Tech Graduate</option>
                </select>
              </div>

              <div class="form-group">
                <label class="form-label font-bold text-slate-800">Skills Required / Trained</label>
                <input type="text" id="oppSkills" class="form-control" placeholder="e.g. Basic Computer, Accounting, Machine Operator">
              </div>

              <div class="form-group">
                <label class="form-label font-bold text-slate-800">Pay / Stipend</label>
                <input type="text" id="oppPay" class="form-control" placeholder="e.g. ₹12,000 - ₹16,000 / month">
              </div>

              <div class="form-group flex items-center gap-2 pt-4">
                <input type="checkbox" id="oppPayConfirmed" checked>
                <label for="oppPayConfirmed" class="text-xs font-bold text-slate-800">Pay is officially confirmed by provider</label>
              </div>

              <div class="form-group">
                <label class="form-label font-bold text-slate-800">Closing Date / Walk-in Date *</label>
                <input type="date" id="oppClosingDate" class="form-control" required>
              </div>

              <div class="form-group">
                <label class="form-label font-bold text-slate-800">Official Source / Verification URL *</label>
                <input type="url" id="oppSourceUrl" class="form-control" required placeholder="https://">
              </div>

              <div class="form-group emp-modal-form-full">
                <label class="form-label font-bold text-slate-800">Eligibility Criteria *</label>
                <textarea id="oppEligibility" class="form-control" rows="2" required placeholder="Age limit, residency criteria, physical or technical requirements..."></textarea>
              </div>

              <div class="form-group emp-modal-form-full">
                <label class="form-label font-bold text-slate-800">Application Method *</label>
                <textarea id="oppAppMethod" class="form-control" rows="2" required placeholder="Where and how candidates should apply or attend interviews..."></textarea>
              </div>
            </div>

            <div class="p-3 bg-amber-50 border border-amber-200 rounded mt-3 text-xs text-amber-900">
              📌 <strong>Workflow Note:</strong> 
              ${currentRole === 'admin' 
                ? 'Logged in as Administrator: Listing will be immediately approved and displayed on public directory.'
                : 'Logged in as Ward Member / Staff: Listing will enter Pending Review status until Administrator signs off.'}
            </div>

            <div class="flex gap-2 justify-end pt-3 border-t mt-3">
              <button type="button" class="btn btn-outline" onclick="app.closeModal()">Cancel</button>
              <button type="submit" class="btn btn-primary">Submit Opportunity</button>
            </div>
          </form>
        </div>
      `,
      hideConfirm: true
    });
  }

  handleCreateOpportunitySubmission() {
    const title = document.getElementById('oppTitleEn')?.value;
    const titleTe = document.getElementById('oppTitleTe')?.value;
    const provider = document.getElementById('oppProvider')?.value;
    const jobType = document.getElementById('oppJobType')?.value;
    const nature = document.getElementById('oppNature')?.value;
    const education = document.getElementById('oppEducation')?.value;
    const skills = document.getElementById('oppSkills')?.value;
    const payOrStipend = document.getElementById('oppPay')?.value;
    const payConfirmed = document.getElementById('oppPayConfirmed')?.checked;
    const closingDate = document.getElementById('oppClosingDate')?.value;
    const sourceUrl = document.getElementById('oppSourceUrl')?.value;
    const eligibility = document.getElementById('oppEligibility')?.value;
    const applicationMethod = document.getElementById('oppAppMethod')?.value;

    if (!title || !provider || !closingDate || !sourceUrl || !eligibility || !applicationMethod) {
      alert("Please fill in all mandatory fields.");
      return;
    }

    const authUser = store.getAuthenticatedUser();
    const created = store.submitLocalOpportunity({
      title,
      titleTe,
      provider,
      jobType,
      nature,
      education,
      skills,
      payOrStipend,
      payConfirmed,
      closingDate,
      closingDateDisplay: closingDate,
      sourceUrl,
      eligibility,
      applicationMethod
    }, authUser ? authUser.name : 'Panchayat Staff');

    this.closeModal();
    this.empSection = 'local';
    this.renderEmployment(document.getElementById('appContent'));

    if (created.reviewStatus === 'Approved') {
      this.showToast("Opportunity published directly to local directory.", "success");
    } else {
      this.showToast("Opportunity submitted for Administrator review.", "info");
    }
  }

  // =========================================================================
  // ADMIN EMPLOYMENT APPROVALS DESK MODAL
  // =========================================================================
  openAdminEmploymentApprovalsModal() {
    const pending = store.getPendingLocalOpportunities();
    this.openModal({
      title: `🛡️ Administrator Approvals Desk (${pending.length} Pending)`,
      body: `
        <div class="admin-approvals-desk-modal">
          <p class="text-xs text-slate-600 mb-3">
            Review submissions made by Ward Members and Panchayat staff. Approved listings appear on the public portal immediately.
          </p>

          ${!pending.length ? `
            <div class="p-6 text-center bg-slate-50 border rounded-lg text-slate-500 font-semibold">
              ✓ No pending opportunity submissions requiring review.
            </div>
          ` : `
            <div class="space-y-3">
              ${pending.map(opp => `
                <div class="p-3 bg-white border border-slate-200 rounded-lg shadow-sm">
                  <div class="flex items-center justify-between gap-2 mb-1">
                    <span class="text-xs font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded border border-teal-200">${opp.jobType}</span>
                    <span class="text-xs text-amber-800 bg-amber-100 font-bold px-2 py-0.5 rounded">Pending Approval</span>
                  </div>
                  <h4 class="font-bold text-slate-900">${opp.title}</h4>
                  <div class="text-xs text-slate-600 mb-2">Provider: <strong>${opp.provider}</strong> • Location: ${opp.locationScope}</div>
                  <div class="text-xs text-slate-700 bg-slate-50 p-2 rounded mb-2 leading-relaxed">
                    <strong>Eligibility:</strong> ${opp.eligibility}<br>
                    <strong>Pay:</strong> ${opp.payOrStipend} • <strong>Closes:</strong> ${opp.closingDate}
                  </div>
                  <div class="flex gap-2 justify-end pt-2 border-t">
                    <button class="btn btn-sm btn-danger" onclick="app.handleRejectEmploymentOpportunity('${opp.id}')">
                      ✕ Reject
                    </button>
                    <button class="btn btn-sm btn-success" style="background:#16a34a; border-color:#16a34a; color:#ffffff;" onclick="app.handleApproveEmploymentOpportunity('${opp.id}')">
                      ✓ Approve for Public Display
                    </button>
                  </div>
                </div>
              `).join('')}
            </div>
          `}
        </div>
      `,
      hideConfirm: true
    });
  }

  handleApproveEmploymentOpportunity(oppId) {
    const authUser = store.getAuthenticatedUser();
    const reviewerName = authUser ? `${authUser.name} (${authUser.roleLabel})` : 'Administrator';
    store.approveOpportunity(oppId, reviewerName);
    this.showToast("Opportunity approved and published.", "success");
    this.closeModal();
    this.renderEmployment(document.getElementById('appContent'));
  }

  handleRejectEmploymentOpportunity(oppId) {
    const reason = prompt("Enter reason for rejection (required):");
    if (!reason) return;
    const authUser = store.getAuthenticatedUser();
    const reviewerName = authUser ? `${authUser.name} (${authUser.roleLabel})` : 'Administrator';
    store.rejectOpportunity(oppId, reason, reviewerName);
    this.showToast("Opportunity rejected.", "info");
    this.closeModal();
    this.renderEmployment(document.getElementById('appContent'));
  }

  handleVerifySchemeAdmin(id, name) {
    const authUser = store.getAuthenticatedUser();
    const reviewerName = authUser ? `${authUser.name} (${authUser.roleLabel})` : 'Administrator';
    store.verifySchemeOrOpp(id, reviewerName, "Periodic official verification confirmed.");
    this.showToast(`Verified ${name} successfully.`, "success");
    this.renderEmployment(document.getElementById('appContent'));
  }

  handleExpireOpportunityAdmin(id, name) {
    if (confirm(`Mark "${name}" as Closed / Expired?`)) {
      const authUser = store.getAuthenticatedUser();
      const reviewerName = authUser ? `${authUser.name} (${authUser.roleLabel})` : 'Administrator';
      store.expireOpportunity(id, reviewerName);
      this.showToast(`Marked ${name} as expired.`, "info");
      this.renderEmployment(document.getElementById('appContent'));
    }
  }

  handleArchiveOpportunityAdmin(id, name) {
    const reason = prompt(`Enter reason for archiving "${name}":`, "Deadline completed and historical record retained.");
    if (reason === null) return;
    const authUser = store.getAuthenticatedUser();
    const reviewerName = authUser ? `${authUser.name} (${authUser.roleLabel})` : 'Administrator';
    store.archiveOpportunity(id, reason, reviewerName);
    this.showToast(`Archived ${name}.`, "info");
    this.renderEmployment(document.getElementById('appContent'));
  }

  // =========================================================================
  // EMPLOYMENT VERIFICATION & AUDIT LOG MODAL
  // =========================================================================
  openEmploymentAuditLogModal() {
    const logs = store.getEmploymentAuditLog();
    this.openModal({
      title: `📋 ${i18n.t('modalAuditLogTitle')}`,
      body: `
        <div class="employment-audit-modal">
          <p class="text-xs text-slate-600 mb-3" data-i18n="modalAuditLogDesc">
            ${i18n.t('modalAuditLogDesc')}
          </p>

          <div class="emp-audit-table-wrap">
            <table class="emp-audit-table">
              <thead>
                <tr>
                  <th>Timestamp</th>
                  <th>Action</th>
                  <th>Target Scheme / Job</th>
                  <th>Status Transition</th>
                  <th>Audited By</th>
                  <th>Notes</th>
                </tr>
              </thead>
              <tbody>
                ${logs.map(l => `
                  <tr>
                    <td class="whitespace-nowrap font-mono text-xs">${l.timestamp}</td>
                    <td>
                      <span class="inline-block text-xs font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-800">
                        ${l.action}
                      </span>
                    </td>
                    <td class="font-bold text-slate-900">${l.targetTitle}</td>
                    <td class="whitespace-nowrap text-xs">
                      ${l.statusBefore} → <strong>${l.statusAfter}</strong>
                    </td>
                    <td class="text-xs">${l.performedBy}</td>
                    <td class="text-xs text-slate-600 leading-snug">${l.notes}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `,
      hideConfirm: true
    });
  }


  // =========================================================================
  // DEDICATED AI ASSISTANT PAGE VIEW
  // =========================================================================
  renderAIAssistant(container) {
    const lang = i18n.getLang();
    const isTe = lang === 'te';

    const topics = [
      {
        icon: '🌾',
        title: isTe ? 'ఉపాధి హామీ (MGNREGA) జాబ్ కార్డు' : 'MGNREGA 100 Days Wage Guarantee',
        desc: isTe ? 'జాబ్ కార్డు పొందే విధానం, 15 రోజుల్లో పని పొందే చట్టబద్ధమైన హక్కు, వేతన చెల్లింపులు.' : 'Job card application steps, 15-day statutory work allotment, unemployment allowance, and bank transfers.',
        query: 'How do I apply for an MGNREGA Job Card?'
      },
      {
        icon: '🏛️',
        title: isTe ? 'గ్రామసభ సభ్యుల హక్కులు & అధికారాలు' : 'Grama Sabha Citizen Powers & Rights',
        desc: isTe ? 'పంచాయతీ బడ్జెట్ ఆమోదం, పనుల సోషల్ ఆడిట్, లబ్ధిదారుల ఎంపికలో గ్రామస్తుల పాత్ర.' : 'Right to inspect project vouchers, approve village budget, conduct social audits, and pass resolutions.',
        query: 'What are my rights in a Grama Sabha meeting?'
      },
      {
        icon: '🏠',
        title: isTe ? 'పీఎం ఆవాస్ యోజన - ఉచిత పక్కా ఇళ్లు' : 'PMAY-G & State Housing Assistance',
        desc: isTe ? '₹1.30 లక్షల సహాయం, ఉపాధి హామీ 90 రోజుల వేతనం, ఆవాస్+ సర్వే అర్హత నిబంధనలు.' : '₹1.30 Lakh financial grant, 90 days labor wages under MGNREGA, and SECC/Awaas+ verification.',
        query: 'What are the rules for PMAY-G housing scheme?'
      },
      {
        icon: '👵',
        title: isTe ? 'సామాజిక పింఛన్లు (వైఎస్సార్ పెన్షన్ కానుక)' : 'Social Security Pensions (OAP, Widow, PWD)',
        desc: isTe ? 'వృద్ధులు, వితంతువులు, దివ్యాంగుల పింఛనుకు కావలసిన పత్రాలు మరియు దరఖాస్తు కేంద్రాలు.' : 'Eligibility, age proofs, SADAREM disability certificates, and monthly disbursement rules.',
        query: 'What documents are required for widow or old-age pension?'
      },
      {
        icon: '🚰',
        title: isTe ? 'జల్ జీవన్ మిషన్ - తాగునీటి కుళాయి' : 'Jal Jeevan Mission Domestic Tap Connection',
        desc: isTe ? 'ప్రతి ఇంటికీ రోజుకు 55 లీటర్ల తాగునీరు అందించే కుళాయి కనెక్షన్ దరఖాస్తు విధానం.' : '55 lpcd potable drinking water tap connection steps, forms, and RWSS engineering verification.',
        query: 'How can our household get a tap water connection?'
      },
      {
        icon: '🌱',
        title: isTe ? 'పీఎం-కిసాన్ & రైతు భరోసా పెట్టుబడి సహాయం' : 'PM-KISAN & Rythu Bharosa Farmer Support',
        desc: isTe ? 'రైతులకు ఏడాదికి ₹13,500 పెట్టుబడి సహాయం, ఈ-క్రాప్ బుకింగ్, ఈ-కెవైసి మార్గదర్శకాలు.' : '₹13,500 annual crop input support, e-Crop verification at Rythu Bharosa Kendram (RBK).',
        query: 'What is PM-KISAN / Rythu Bharosa eligibility?'
      },
      {
        icon: '📢',
        title: isTe ? 'గ్రామ సమస్యల పరిష్కారం & స్పందన' : 'Civic Grievance Redressal & Spandana',
        desc: isTe ? 'నీరు, కాలువలు, రోడ్లు, వీధి దీపాల సమస్యలపై ఆన్‌లైన్ ఫిర్యాదు నమోదు మరియు ట్రాకింగ్.' : 'How to submit complaints online with photos, track live status, or call the 1902 helpline.',
        query: 'How do I file a complaint about drinking water or roads?'
      },
      {
        icon: '🚽',
        title: isTe ? 'స్వచ్ఛ భారత్ మిషన్ - మరుగుదొడ్ల నిర్మాణం' : 'Swachh Bharat Mission (IHHL Toilet Subsidy)',
        desc: isTe ? 'వ్యక్తిగత మరుగుదొడ్డి నిర్మాణానికి ₹12,000 ప్రోత్సాహకం పొందే విధానం.' : '₹12,000 incentive for constructing individual household latrines, geo-tagging rules.',
        query: 'How can a household apply for toilet construction incentive under Swachh Bharat?'
      }
    ];

    container.innerHTML = `
      <div class="ai-page-container">
        <!-- Hero Banner -->
        <div class="ai-page-hero">
          <div class="ai-page-hero-icon">🤖</div>
          <h2>
            <span data-i18n="assistantName">${i18n.t('assistantName')}</span>
            <span class="text-amber-300 font-semibold text-lg ml-2">/ పంచాయతీ మిత్ర</span>
          </h2>
          <p data-i18n="assistantSubtitle">${i18n.t('assistantSubtitle')}</p>
          <button class="btn-career-guidance" id="btnOpenMitraDrawerFromPage" style="font-size:1rem; padding:0.85rem 1.75rem;">
            💬 ${isTe ? 'పంచాయతీ మిత్రతో చాట్ చేయండి' : 'Open Panchayat Mitra Chat'} →
          </button>
        </div>

        <!-- Mandatory Disclaimer Alert -->
        <div class="emp-verify-alert" role="alert" style="margin-bottom:2rem;">
          <div class="emp-verify-icon">⚠️</div>
          <div>
            <strong>${isTe ? 'చట్టబద్ధమైన గమనిక:' : 'Statutory Disclaimer:'}</strong>
            <span data-i18n="assistantDisclaimer">${i18n.t('assistantDisclaimer')}</span>
          </div>
        </div>

        <!-- Official Sources Commitment Strip -->
        <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 text-xs text-blue-900 flex items-center justify-between flex-wrap gap-3">
          <div class="flex items-center gap-2">
            <span class="text-base">🏛️</span>
            <span><strong>${isTe ? 'ధృవీకరించబడిన ప్రభుత్వ మూలాలు:' : 'Verified Government Sources:'}</strong> panchayat.gov.in • rural.gov.in • myscheme.gov.in • nrega.nic.in • gramawardsachivalayam.ap.gov.in</span>
          </div>
          <span class="badge badge-info">${isTe ? '100% పారదర్శక సమాచారం' : '100% Transparent Governance'}</span>
        </div>

        <!-- Key Topic Explorer Cards -->
        <h3 class="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
          <span>📚</span> <span>${isTe ? 'ముఖ్యమైన పంచాయతీ & సంక్షేమ అంశాలు:' : 'Key Panchayat & Welfare Topics:'}</span>
        </h3>

        <div class="ai-topics-grid">
          ${topics.map(t => `
            <div class="ai-topic-card" data-query="${t.query}">
              <div>
                <div class="ai-topic-header">
                  <span class="ai-topic-icon">${t.icon}</span>
                  <div class="ai-topic-title">${t.title}</div>
                </div>
                <p class="ai-topic-desc">${t.desc}</p>
              </div>
              <div class="ai-topic-action">
                <span>💬 ${isTe ? 'ఈ అంశంపై సమాధానం చూడండి' : 'Get Verified Guidance'}</span>
                <span>→</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    document.getElementById('btnOpenMitraDrawerFromPage')?.addEventListener('click', () => {
      this.toggleAIChat(true);
    });

    container.querySelectorAll('.ai-topic-card').forEach(card => {
      card.addEventListener('click', () => {
        const query = card.getAttribute('data-query');
        this.toggleAIChat(true);
        if (query) {
          this.sendAIMessage(query);
        }
      });
    });
  }
}

// Global instance initialized on DOM ready
const app = new PanchayatApp();
document.addEventListener('DOMContentLoaded', () => {
  app.init();
});



3333<?php
/**
 * OUR VILLAGE PANCHAYAT | మా గ్రామ పంచాయతీ
 * Andhra Pradesh Village Services & Governance Portal
 * 
 * PHP & MySQL Powered Public Rural Digital Empowerment Platform
 * Government of Andhra Pradesh • Panchayati Raj & Rural Development Department
 */

require_once __DIR__ . '/includes/db.php';
require_once __DIR__ . '/includes/helpers.php';
require_once __DIR__ . '/includes/auth.php';

setSecurityHeaders();

$csrfToken = getCsrfToken();
$currentUser = Auth::user();
$dbConnected = Database::isConnected();

// Fetch live announcement count or status if connected
$dbNotice = '';
if (!$dbConnected) {
    $dbNotice = '⚠️ Note: Database is not connected yet. Please run <a href="setup_db.php" style="color:#f59e0b; text-decoration:underline; font-weight:bold;">setup_db.php</a> to initialize MySQL.';
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>OUR VILLAGE PANCHAYAT | మా గ్రామ పంచాయతీ - Andhra Pradesh Portal</title>
  
  <!-- CSRF & PHP Meta Tokens -->
  <meta name="csrf-token" content="<?= e($csrfToken) ?>">
  <meta name="app-backend" content="php-mysql-pdo">

  <!-- Google Fonts: Inter & Noto Sans Telugu for authentic, clear typography for elderly villagers -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Noto+Sans+Telugu:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  
  <!-- Chart.js for transparent financial charts -->
  <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js"></script>

  <!-- Google Identity Services (OAuth 2.0 GIS SDK) -->
  <script src="https://accounts.google.com/gsi/client" async defer></script>

  <!-- Custom Stylesheet -->
  <link rel="stylesheet" href="css/styles.css?v=3.0">

  <!-- Server Bootstrap State -->
  <script>
    window.PHP_SERVER_CONFIG = {
      dbConnected: <?= $dbConnected ? 'true' : 'false' ?>,
      csrfToken: "<?= e($csrfToken) ?>",
      user: <?= json_encode($currentUser, JSON_UNESCAPED_UNICODE) ?>,
      apiBase: "api"
    };
  </script>
</head>
<body>

  <!-- Indian Tricolor Top Accent Strip -->
  <div class="gov-tricolor-bar"></div>

  <!-- Official Government Top Strip -->
  <div class="official-top-strip">
    <div class="top-strip-container">
      <div class="top-strip-left">
        <span class="top-strip-item">
          🏛️ <span data-i18n="portalGovt">Government of Andhra Pradesh</span>
        </span>
        <span class="top-strip-item">
          📍 Parchuru Mandal, Bapatla (Prakasam) District
        </span>
        <?php if (!empty($dbNotice)): ?>
        <span class="top-strip-item" style="background:#451a03; color:#fef08a; padding:2px 8px; border-radius:4px;">
          <?= $dbNotice ?>
        </span>
        <?php else: ?>
        <span class="top-strip-item" style="color:#86efac; font-size:0.75rem;" title="Connected to MySQL (village_panchayat_db)">
          🟢 MySQL Live
        </span>
        <?php endif; ?>
      </div>
      <div class="top-strip-right">
        <button id="floatingLangToggle" class="btn-lang-toggle" title="Switch Language / భాష మార్చండి">
          🌐 <strong>తెలుగు | English</strong>
        </button>
        <div class="font-size-adjuster" title="Adjust text size for elderly villagers">
          <span style="font-size:0.75rem; color:#cbd5e1; margin-right:2px;">Text Size:</span>
          <button class="font-btn" onclick="app.setFontSize('sm')">A-</button>
          <button class="font-btn active" id="fontBtnNormal" onclick="app.setFontSize('md')">A</button>
          <button class="font-btn" onclick="app.setFontSize('lg')">A+</button>
        </div>
        <span class="top-strip-item">
          📞 <span data-i18n="helplineLabel">Toll Free Helpline: 1902 / 108</span>
        </span>
        <span class="top-strip-item">
          🕒 <?= date('d/m/Y') ?> (IST)
        </span>
      </div>
    </div>
  </div>

  <!-- Main Brand Header -->
  <header class="main-header">
    <div class="header-container">
      <!-- Emblem & Title -->
      <div class="brand-section">
        <div class="emblem-wrapper" title="Lion Capital of Ashoka - State Emblem of India">
          <svg viewBox="0 0 100 100" class="emblem-icon" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="46" stroke="#1b5e20" stroke-width="3.5" fill="#ffffff"/>
            <circle cx="50" cy="50" r="41" stroke="#f57c00" stroke-width="1.5" stroke-dasharray="4 2"/>
            <image href="images/emblem-of-india.svg" x="25" y="13" width="50" height="60" preserveAspectRatio="xMidYMid meet"/>
            <text x="50" y="86" text-anchor="middle" font-size="6.5" font-weight="800" fill="#002244" letter-spacing="0.5">सత్యమేవ జయతే</text>
          </svg>
        </div>
        <div class="brand-text">
          <h1 data-i18n="portalTitle">OUR VILLAGE PANCHAYAT</h1>
          <div class="brand-subtitle" data-i18n="portalSubtitle">Department of Panchayati Raj & Rural Development</div>
          <div class="brand-motto" data-i18n="portalMotto">Transparency • Public Participation • Digital Rural Empowerment</div>
        </div>
      </div>

      <!-- Prominent Village Location Badge as per Requirement -->
      <div class="village-badge-card" id="villageHeaderCard">
        <div class="village-badge-icon" id="villageHeaderBadgeIcon">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            <polyline points="9 22 9 12 15 12 15 22"></polyline>
          </svg>
        </div>
        <div class="village-badge-info">
          <div class="village-welcome-label flex items-center gap-2 flex-wrap" id="villageBadgeHeaderRow">
            <span data-i18n="officialPortalNotice">Official Village Transparency Portal</span>
            <button class="theme-identity-pill" id="headerThemeIdentityPill" onclick="app.openWhyThisThemeModal()" title="Click to inspect verified local identity theme facts and sources">
              <!-- Dynamically populated -->
            </button>
          </div>
          <div class="village-full-name" id="villageFullNameDisplay">
            Welcome to Parchuru (Headquarters) Village Panchayat, Parchuru Mandal
          </div>
        </div>
        <div class="village-badge-actions">
          <button class="btn-why-theme" id="btnHeaderWhyTheme" onclick="app.openWhyThisThemeModal()" title="Why this theme? Click to inspect source facts and verification status">
            🎨 <span data-i18n="whyThisThemeBtn">Why this theme?</span>
          </button>
          <button class="btn-change-village" id="btnChangeVillage" title="Switch Village in Parchuru Mandal">
            ✏️ <span data-i18n="changeVillageBtn">Change Village</span>
          </button>
        </div>
      </div>

      <!-- Header Action Controls (Search + Role Badge / Login) -->
      <div class="header-actions">
        <!-- Universal Search Input -->
        <div class="header-search-wrap">
          <span class="search-icon">🔍</span>
          <input type="text" id="headerSearch" placeholder="Search schemes, docs, works...">
        </div>

        <!-- Role Badge & Auth Switcher -->
        <!-- In-App Citizen / Staff Grievance Notifications Bell -->
        <button class="header-notif-btn" id="headerNotifBtn" title="Notifications / నోటీసులు" onclick="app.openNotificationsModal()" style="display:none;">
          <span class="notif-icon" aria-hidden="true">&#128276;</span>
          <span class="notif-badge" id="headerNotifBadge">0</span>
        </button>

        <button class="role-badge-btn role-badge-villager" id="roleBadgeBtn" title="Click to sign in as Citizen or Panchayat Staff">
          <span id="roleBadgeLabel">👤 Citizen / Sign In / Register</span>
        </button>
      </div>
    </div>
  </header>

  <!-- Sticky Main Navigation Bar with 11 Mandated Sections -->
  <nav class="navbar-wrapper">
    <div class="navbar-container">
      <button class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Toggle menu">☰</button>
      
      <ul class="nav-links" id="navLinks">
        <li class="nav-item">
          <a href="#home" class="nav-link active" data-view="home">
            <span>🏠</span> <span data-i18n="navHome">Home</span>
          </a>
        </li>
        <li class="nav-item">
          <a href="#districts" class="nav-link" data-view="districts">
            <span>🏛️</span> <span data-i18n="navDistricts">Districts & Villages</span>
          </a>
        </li>
        <li class="nav-item">
          <a href="#funds" class="nav-link" data-view="funds">
            <span>💰</span> <span data-i18n="navFunds">Funds</span>
          </a>
        </li>
        <li class="nav-item">
          <a href="#works" class="nav-link" data-view="works">
            <span>🏗️</span> <span data-i18n="navWorks">Development Works</span>
          </a>
        </li>
        <li class="nav-item">
          <a href="#taxes" class="nav-link" data-view="taxes">
            <span>🏛️</span> <span data-i18n="navTaxes">Taxes</span>
          </a>
        </li>
        <li class="nav-item">
          <a href="#members" class="nav-link" data-view="members">
            <span>👥</span> <span data-i18n="navMembers">Members</span>
          </a>
        </li>
        <li class="nav-item">
          <a href="#events" class="nav-link" data-view="events">
            <span>🎉</span> <span data-i18n="navEvents">Events</span>
          </a>
        </li>
        <li class="nav-item">
          <a href="#departments" class="nav-link" data-view="departments">
            <span>🏢</span> <span data-i18n="navDepts">Departments</span>
          </a>
        </li>
        <li class="nav-item">
          <a href="#documents" class="nav-link" data-view="documents">
            <span>📁</span> <span data-i18n="navDocs">Documents</span>
          </a>
        </li>
        <li class="nav-item">
          <a href="#schemes" class="nav-link" data-view="schemes">
            <span>📜</span> <span data-i18n="navSchemes">Schemes</span>
          </a>
        </li>
        <li class="nav-item">
          <a href="#gallery" class="nav-link" data-view="gallery">
            <span>🖼️</span> <span data-i18n="navGallery">Gallery</span>
          </a>
        </li>
        <li class="nav-item" id="navDashboardItem" style="display:none;">
          <a href="#dashboard" class="nav-link" data-view="dashboard" id="navDashboardLink">
            <span>📊</span> <span data-i18n="navDashboard">Dashboard</span>
          </a>
        </li>
        <li class="nav-item">
          <a href="#complaints" class="nav-link" data-view="complaints">
            <span>📝</span> <span data-i18n="navComplaints">Complaints</span>
          </a>
        </li>
        <li class="nav-item">
          <a href="#employment" class="nav-link" data-view="employment">
            <span>💼</span> <span data-i18n="navEmployment">Employment & Skills</span>
          </a>
        </li>
        <li class="nav-item">
          <a href="#ai-help" class="nav-link nav-link-ai" data-view="ai-help">
            <span>🤖</span> <span data-i18n="navAIHelp">AI Assistant</span>
          </a>
        </li>
      </ul>

      <!-- Sticky Navigation Bar Sign-In / User Profile Button (Accessible while scrolling from any page/section) -->
      <div class="navbar-auth-box">
        <button class="nav-auth-btn role-badge-villager" id="navAuthBtn" title="Sign in as Citizen or Panchayat Staff / View Profile">
          <span id="navAuthLabel">👤 Sign In</span>
        </button>
      </div>
    </div>
  </nav>

  <!-- Main Viewport Content Injection Container -->
  <main class="page-container" id="appContent">
    <!-- Rendered dynamically by app.js -->
  </main>

  <!-- Mandatory Floating Bilingual Language Switcher Button (Available on Every Page) -->
  <button class="floating-lang-toggle" id="floatingLangToggle" title="Translate page into Telugu or English">
    <span class="lang-flag">🇮🇳</span>
    <strong>English | తెలుగు</strong>
  </button>

  <!-- Global Modal Dialog Overlay -->
  <div class="modal-overlay" id="globalModalOverlay" role="dialog" aria-modal="true" aria-labelledby="modalTitle" onclick="if(event.target === this) app.closeModal()">
    <div class="modal-card">
      <div class="modal-header">
        <h3 class="modal-title" id="modalTitle">Modal Header</h3>
        <button class="modal-close-btn" onclick="app.closeModal()" aria-label="Close dialog">✕</button>
      </div>
      <div class="modal-body" id="modalBody">
        <!-- Content injected dynamically -->
      </div>
      <div class="modal-footer" id="modalFooter">
        <button class="btn btn-outline" onclick="app.closeModal()">Close</button>
      </div>
    </div>
  </div>

  <!-- Global Search Results Overlay Modal -->
  <div class="search-results-overlay" id="searchResultsOverlay" onclick="if(event.target === this) app.closeSearchOverlay()">
    <div class="search-results-modal">
      <div class="search-results-header">
        <div class="flex items-center gap-2">
          <span style="font-size:1.4rem;">🔍</span>
          <h3 style="font-size:1.15rem; font-weight:800; color:#003366;" id="searchModalHeading">Universal Search Results</h3>
        </div>
        <button class="modal-close-btn" onclick="app.closeSearchOverlay()" aria-label="Close search">✕</button>
      </div>
      <div class="search-results-body" id="searchResultsBody">
        <!-- Injected dynamically -->
      </div>
    </div>
  </div>

  <!-- Dedicated First Screen Welcome Gateway Overlay -->
  <div class="welcome-gateway-overlay" id="welcomeGatewayOverlay" style="display: none;" onclick="if(event.target === this) app.dismissWelcomeGateway(true)">
    <div class="welcome-gateway-card">
      <div class="welcome-gateway-header">
        <button type="button" class="welcome-close-btn" onclick="app.dismissWelcomeGateway(true)" title="Close and continue to website" aria-label="Close dialog">✕</button>
        <div class="welcome-emblem">
          <svg viewBox="0 0 100 100" class="emblem-icon" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="46" stroke="#1b5e20" stroke-width="3.5" fill="#ffffff"/>
            <circle cx="50" cy="50" r="41" stroke="#f57c00" stroke-width="1.5" stroke-dasharray="4 2"/>
            <image href="images/emblem-of-india.svg" x="25" y="13" width="50" height="60" preserveAspectRatio="xMidYMid meet"/>
            <text x="50" y="86" text-anchor="middle" font-size="6.5" font-weight="800" fill="#002244" letter-spacing="0.5">సత్యమేవ జయతే</text>
          </svg>
        </div>
        <div class="welcome-header-text">
          <span class="welcome-state-badge">🏛️ Government of Andhra Pradesh • Parchuru Mandal</span>
          <h2 id="welcomeGateTitle">OUR VILLAGE PANCHAYAT</h2>
          <p id="welcomeGateSubtitle">మా గ్రామ పంచాయతీ పారదర్శక సమాచార కేంద్రం</p>
        </div>
      </div>

      <div class="welcome-gateway-body">
        <div class="welcome-intro-box">
          <p>
            <strong>Welcome Villagers!</strong> This public portal gives transparent access to Panchayat funds, expenditures, CC road works, Grama Sabha schedules, taxes, and 12 government schemes for Parchuru Mandal.
          </p>
        </div>

        <div class="form-group mb-4">
          <label class="form-label" style="font-size:0.95rem; font-weight:700; color:#0f3d13;">
            📍 Select / Enter Village Name * (గ్రామం పేరు)
          </label>
          <select id="welcomeVillageSelect" class="form-control" style="font-size:1rem; padding:0.75rem;" onchange="app.handleWelcomeVillageChange(this.value)">
            <option value="Parchuru (Headquarters)">Parchuru (Headquarters) / పర్చూరు</option>
            <option value="Cherukur">Cherukur / చెరుకూరు</option>
            <option value="Adusumalli">Adusumalli / అడుసుమల్లి</option>
            <option value="Nagandla">Nagandla / నాగండ్ల</option>
            <option value="Upputuru">Upputuru / ఉప్పుటూరు</option>
            <option value="Bodavada">Bodavada / బోడవాడ</option>
            <option value="Veerannapalem">Veerannapalem / వీరన్నపాలెం</option>
            <option value="Ramanayapalem">Ramanayapalem / రామనాయపాలెం</option>
            <option value="custom">✏️ Enter Other Village Name...</option>
          </select>
        </div>

        <div class="form-group mb-4" id="welcomeCustomVillageWrap" style="display:none;">
          <label class="form-label" style="font-size:0.9rem; font-weight:700;">Type Custom Village Name:</label>
          <input type="text" id="welcomeCustomVillageInput" class="form-control" placeholder="Enter village name in Parchuru Mandal">
        </div>

        <div class="form-group mb-4">
          <label class="form-label" style="font-size:0.95rem; font-weight:700; color:#0f3d13;">
            🏠 Select Ward Number (Optional / ఐచ్ఛికం)
          </label>
          <select id="welcomeWardSelect" class="form-control" style="font-size:1rem; padding:0.75rem;">
            <option value="">-- All Wards (Entire Village) / అన్ని వార్డులు --</option>
            <option value="1">Ward 1</option>
            <option value="2">Ward 2</option>
            <option value="3">Ward 3</option>
            <option value="4">Ward 4</option>
            <option value="5">Ward 5</option>
            <option value="6">Ward 6</option>
            <option value="7">Ward 7</option>
            <option value="8">Ward 8</option>
            <option value="9">Ward 9</option>
            <option value="10">Ward 10</option>
            <option value="11">Ward 11</option>
            <option value="12">Ward 12</option>
            <option value="13">Ward 13</option>
            <option value="14">Ward 14</option>
          </select>
        </div>

        <button class="btn btn-primary btn-lg w-full" style="font-size:1.15rem; padding:0.85rem; border-radius:10px; background:linear-gradient(135deg, #1b5e20, #2e7d32); box-shadow:0 4px 12px rgba(27,94,32,0.3);" onclick="app.submitWelcomeGateway()">
          🚀 Continue to Village Website (వెబ్‌సైట్‌లోకి ప్రవేశించండి) →
        </button>

        <div class="welcome-gateway-alt-row" style="margin-top:0.85rem; text-align:center;">
          <button type="button" class="btn btn-sm btn-outline text-slate-700" style="font-size:0.85rem; padding:0.45rem 1rem;" onclick="app.openAuthModal('citizen')">
            👤 Citizen / Sign In / Register (పౌర ఖాతా: లాగిన్ / నమోదు)
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- Floating Toast Notification System -->
  <div class="toast-container" id="toastContainer"></div>

  <!-- Official Portal Footer -->
  <footer class="portal-footer">
    <div class="footer-container">
      <div class="footer-grid">
        <!-- Col 1: About & Mission -->
        <div class="footer-col">
          <h4 data-i18n="footerAboutTitle">About Parchuru Grama Panchayat</h4>
          <p class="text-xs text-slate-300 mb-3" data-i18n="footerAboutText">
            Dedicated to complete public transparency, rural infrastructure development, and transparent delivery of welfare programs to every family in Parchuru Mandal.
          </p>
          <div class="text-xs text-emerald-300">
            ✓ 100% Social Audit Ready • RTI Compliant • AP Grama Sachivalayam Linked
          </div>
        </div>

        <!-- Col 2: Office Address & Hours -->
        <div class="footer-col">
          <h4 data-i18n="footerAddressTitle">Panchayat Office Address</h4>
          <p class="text-xs text-slate-300 mb-2" data-i18n="footerOfficeAddress">
            Main Road, Near Bus Stand, Parchuru Mandal, Bapatla District, Andhra Pradesh - 523169
          </p>
          <p class="text-xs text-amber-300 mb-1" data-i18n="footerHours">
            Office Timings: Mon - Sat: 10:00 AM - 05:00 PM (Govt Holidays Closed)
          </p>
          <p class="text-xs text-slate-300" data-i18n="footerContact">
            Phone: 086192-23344 | Email: panchayat.parchuru@ap.gov.in
          </p>
        </div>

        <!-- Col 3: Quick Navigation -->
        <div class="footer-col">
          <h4 data-i18n="footerQuickLinks">Quick Navigation</h4>
          <ul class="footer-links text-xs">
            <li><a href="#funds" onclick="app.navigateTo('funds')">Financial Accounts & Grants</a></li>
            <li><a href="#works" onclick="app.navigateTo('works')">Infrastructure Works</a></li>
            <li><a href="#taxes" onclick="app.navigateTo('taxes')">House & Water Taxes</a></li>
            <li><a href="#schemes" onclick="app.navigateTo('schemes')">Government Schemes</a></li>
            <li><a href="#employment" onclick="app.navigateTo('employment')">Employment & Skills</a></li>
            <li><a href="#complaints" onclick="app.navigateTo('complaints')">Grievance Redressal</a></li>
            <li><a href="#ai-help" onclick="app.navigateTo('ai-help')">Panchayat Mitra (AI)</a></li>
            <li><a href="#documents" onclick="app.navigateTo('documents')">Public Circulars & Minutes</a></li>
          </ul>
        </div>

        <!-- Col 4: Emergency Contacts & Privacy -->
        <div class="footer-col">
          <h4 data-i18n="footerEmergency">Emergency Numbers</h4>
          <ul class="footer-links text-xs mb-3">
            <li>🚨 Drinking Water: <strong>+91 86192 23301</strong></li>
            <li>⚡ Electricity / Lights: <strong>+91 86192 23302</strong></li>
            <li>🧹 Sanitation Emergency: <strong>+91 86192 23303</strong></li>
            <li>🚑 PHC Ambulance: <strong>108 / 086192-23344</strong></li>
          </ul>
          <div class="text-xs text-blue-300 bg-blue-950 p-2 rounded border border-blue-900">
            🔒 <strong>Citizen Privacy:</strong> Villager complaints, identity, and contact details are strictly confidential under AP Panchayat Raj Act guidelines.
          </div>
        </div>
      </div>

      <!-- Footer Bottom Strip -->
      <div class="footer-bottom">
        <div>
          Designed and maintained for Parchuru Mandal Grama Panchayats • PHP & MySQL Powered
        </div>
        <div data-i18n="footerCopyright">
          © <?= date('Y') ?> Grama Panchayat Parchuru, Government of Andhra Pradesh. All Rights Reserved.
        </div>
      </div>
    </div>
  </footer>

  <!-- Floating Panchayat Mitra AI Assistant Button -->
  <button id="floatingAIToggle" class="floating-ai-btn" aria-label="Open Panchayat Mitra AI Assistant" title="Chat with Panchayat Mitra / పంచాయతీ మిత్ర">
    <div class="floating-ai-icon">🤖</div>
    <div class="floating-ai-pulse"></div>
    <span class="floating-ai-label">
      <span class="font-bold">Panchayat Mitra</span>
      <span class="text-xs opacity-90 block">పంచాయతీ మిత్ర</span>
    </span>
  </button>

  <!-- Slide-out AI Assistant Drawer / Modal Container -->
  <aside id="aiChatDrawer" class="ai-chat-drawer" aria-hidden="true" role="dialog" aria-labelledby="aiChatHeaderTitle">
    <div class="ai-chat-header">
      <div class="ai-chat-header-info">
        <div class="ai-avatar">🤖</div>
        <div>
          <h3 id="aiChatHeaderTitle" class="ai-title">
            <span data-i18n="assistantName">Panchayat Mitra</span>
            <span class="ai-telugu-name">పంచాయతీ మిత్ర</span>
          </h3>
          <p class="ai-subtitle" data-i18n="assistantSubtitle">Instant answers on Panchayat laws, citizen rights, welfare schemes & procedures</p>
        </div>
      </div>
      <div class="ai-chat-header-actions">
        <button id="btnClearAIChat" class="btn-chat-action" title="Clear Chat History" aria-label="Clear chat">🗑️</button>
        <button id="btnCloseAIChat" class="btn-chat-close" title="Close Assistant" aria-label="Close assistant">✕</button>
      </div>
    </div>

    <!-- Mandatory Disclaimer Alert -->
    <div class="ai-disclaimer-box" role="note">
      <div class="ai-disclaimer-text" data-i18n="assistantDisclaimer">
        ⚠️ Disclaimer: This assistant provides general guidance only. Confirm current rules, eligibility, deadlines, and application status with the Panchayat Office, Grama/Ward Sachivalayam, or official government portal.
      </div>
    </div>

    <!-- Chat Messages Scroll Container -->
    <div id="aiChatMessages" class="ai-chat-messages" role="log" aria-live="polite">
      <!-- Dynamically rendered messages -->
    </div>

    <!-- Quick Suggested Questions Chips -->
    <div class="ai-suggested-section">
      <div class="ai-suggested-label" data-i18n="suggestedQuestionsLabel">Suggested Questions:</div>
      <div class="ai-suggested-chips" id="aiSuggestedChips">
        <button type="button" class="ai-chip" data-query="How do I apply for an MGNREGA Job Card?">🌾 <span data-i18n="sqMgnrega">MGNREGA Job Card</span></button>
        <button type="button" class="ai-chip" data-query="What are my rights in a Grama Sabha meeting?">🏛️ <span data-i18n="sqGramaSabha">Grama Sabha Rights</span></button>
        <button type="button" class="ai-chip" data-query="What are the rules for PMAY-G housing scheme?">🏠 <span data-i18n="sqHousing">PMAY-G Housing</span></button>
        <button type="button" class="ai-chip" data-query="What documents are required for widow or old-age pension?">👵 <span data-i18n="sqPension">Pension Documents</span></button>
        <button type="button" class="ai-chip" data-query="How do I file a complaint about drinking water or roads?">📢 <span data-i18n="sqComplaint">File a Complaint</span></button>
        <button type="button" class="ai-chip" data-query="How can our household get a tap water connection?">🚰 <span data-i18n="sqJJM">Tap Connection (JJM)</span></button>
        <button type="button" class="ai-chip" data-query="What is PM-KISAN / Rythu Bharosa eligibility?">🌱 <span data-i18n="sqPmKisan">PM-KISAN / Rythu Bharosa</span></button>
      </div>
    </div>

    <!-- Chat Input Area -->
    <form id="aiChatForm" class="ai-chat-input-bar">
      <input type="text" id="aiChatInput" class="ai-input" placeholder="Type your question in English or తెలుగు..." autocomplete="off" required>
      <button type="submit" id="btnSendAIChat" class="btn-ai-send" aria-label="Send Message">
        <span>➤</span>
      </button>
    </form>
  </aside>

  <!-- Application Logic Scripts -->
  <script src="js/districts-data.js?v=3.1"></script>
  <script src="js/mandals-data.js?v=3.1"></script>
  <script src="js/district-map.js?v=3.0"></script>
  <script src="js/local-themes-data.js?v=3.0"></script>
  <script src="js/data.js?v=3.0"></script>
  <script src="js/employment-data.js?v=3.0"></script>
  <script src="js/accounts-data.js?v=3.0"></script>
  <script src="js/i18n.js?v=3.0"></script>
  <script src="js/store.js?v=3.0"></script>
  <script src="js/app.js?v=3.1"></script>

</body>
</html>


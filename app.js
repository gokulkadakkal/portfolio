/**
 * Gokul G — Interactive Portfolio, Auto-Synced CV, Live Digital Marketing Pulse & Admin Panel
 */
(function () {
  const STORAGE_KEY = 'gokul_portfolio_live_v1';
  const STATS_KEY = 'gokul_portfolio_stats_v1';
  const INQ_KEY = 'gokul_portfolio_inquiries_v1';
  const THEME_KEY = 'gokul_portfolio_theme_v1';

  const I18N = {
    en: {
      nav_cases: 'Case Studies',
      nav_projects: 'Projects',
      nav_pulse: 'Live Updates',
      nav_designs: 'Designs',
      nav_exp: 'Experience',
      nav_contact: 'Contact',
      btn_admin: 'Admin',
      btn_view_cv: 'View / Download CV (PDF)',
      btn_whatsapp: 'WhatsApp',
      btn_card: 'Digital Card',
      btn_change_photo: 'Update Photo in Admin',
      btn_add_case: 'Add Case Study',
      btn_upload_design: 'Upload Canva Design',
      btn_refresh: 'Refresh Feed',
      btn_post_tip: 'Post Update',
      btn_edit: 'Edit',
      btn_send: 'Send Inquiry',
      btn_print_cv: 'Print / Save as PDF',
      btn_copy_link: 'Copy Link',
      btn_save_vcf: 'Save Contact (.vcf)',
      btn_share_wa: 'Share Portfolio on WhatsApp',
      btn_cancel: 'Cancel',
      btn_unlock: 'Unlock',
      btn_lock: 'Lock',
      stat_exp: 'Years Experience',
      stat_brands: 'Brands Managed',
      stat_leads: 'Leads & Inquiries (7 Days)',
      stat_cpl: 'Avg Cost / Result',
      privacy_badge: 'Client-Confidential • Data-Only Summary',
      cs_title: '7-Day Meta Ads Case Studies',
      cs_subtitle: 'Positive highlights from a live 7-day multi-client snapshot (19–25 Dec 2026). All client names, logos, and screenshots are strictly excluded.',
      chart_title: 'Results & Cost Efficiency by Industry',
      chart_sub: 'Snapshot period: 19–25 Dec 2026 (no client names or screenshots disclosed)',
      metric_leads: 'Leads',
      metric_cpl: 'Cost / Result (₹)',
      metric_spend: 'Ad Spend (₹)',
      all_industries: 'All Industries',
      all_designs: 'All Designs',
      proj_eyebrow: 'Team Website Project',
      proj_title: 'Featured Live Website',
      pulse_title: 'Daily Digital Marketing Updates',
      pulse_sub: 'Live industry news paired with curated notes on Meta Ads, Lead Quality, and Social Growth.',
      dg_eyebrow: 'Creative Portfolio • 5 Spaces Ready',
      dg_title: 'Canva Designs & Creative Gallery',
      dg_subtitle: 'Upload your Canva posters & social media creatives via Admin Panel (approved previous-employer designs can be credited).',
      exp_title: 'Work Experience',
      skills_title: 'Core Competencies & Tools',
      edu_title: 'Education & Certifications',
      contact_title: "Let's Work Together",
      contact_sub: 'Open to Digital Marketing, Meta Ads, Office Administration, and HR Coordination roles in Kerala, UAE, USA, Europe, or Remote.',
      f_name: 'Your Name / Company',
      f_contact: 'Email or Phone',
      f_role: 'Opportunity / Service',
      f_msg: 'Message',
      inq_note: 'Saved to Admin Panel → Inquiries',
      cv_modal_title: 'Live Auto-Synced A4 CV',
      cv_modal_sub: 'Updates automatically from your Admin Panel edits & active language.',
      card_title: 'Digital Visiting Card',
      admin_lock_title: 'Admin Panel Login',
      admin_lock_sub: 'Enter your Admin PIN (default: 2027)',
      admin_title: 'Portfolio Admin Panel',
      admin_sub: 'Edit profile & social links, upload photo & Canva designs, manage case studies & Daily Pulse.',
      cat_social: 'Social Posts',
      cat_offers: 'Offer Posters',
      cat_branding: 'Branding',
      lbl_spend: 'Ad Spend',
      lbl_cpl: 'Cost / Result',
      lbl_reach: 'Reach',
      lbl_impr: 'Impressions',
      lbl_skills_mkt: 'Digital Marketing',
      lbl_skills_ops: 'Admin, HR & Relations',
      lbl_skills_tools: 'Tools & Software',
      lbl_certs: 'Certifications',
      lbl_langs: 'Languages'
    },
    ml: {
      nav_cases: 'കേസ് സ്റ്റഡികൾ',
      nav_projects: 'പ്രോജക്ടുകൾ',
      nav_pulse: 'ലൈവ് അപ്ഡേറ്റുകൾ',
      nav_designs: 'ഡിസൈനുകൾ',
      nav_exp: 'പ്രവൃത്തിപരിചയം',
      nav_contact: 'ബന്ധപ്പെടുക',
      btn_admin: 'Admin',
      btn_view_cv: 'CV കാണുക / PDF ഡൗൺലോഡ്',
      btn_whatsapp: 'WhatsApp',
      btn_card: 'വിസിറ്റിംഗ് കാർഡ്',
      btn_change_photo: 'Admin-ൽ ഫോട്ടോ മാറ്റുക',
      btn_add_case: 'കേസ് സ്റ്റഡി ചേർക്കുക',
      btn_upload_design: 'Canva ഡിസൈൻ അപ്‌ലോഡ്',
      btn_refresh: 'പുതുക്കുക',
      btn_post_tip: 'അപ്ഡേറ്റ് ചേർക്കുക',
      btn_edit: 'എഡിറ്റ്',
      btn_send: 'മെസ്സേജ് അയയ്ക്കുക',
      btn_print_cv: 'പ്രിന്റ് / PDF ആയി സേവ് ചെയ്യുക',
      btn_copy_link: 'ലിങ്ക് കോപ്പി ചെയ്യുക',
      btn_save_vcf: 'കോൺടാക്ട് സേവ് (.vcf)',
      btn_share_wa: 'WhatsApp-ൽ ഷെയർ ചെയ്യുക',
      btn_cancel: 'റദ്ദാക്കുക',
      btn_unlock: 'തുറക്കുക',
      btn_lock: 'ലോക്ക്',
      stat_exp: 'വർഷത്തെ പരിചയം',
      stat_brands: 'ബ്രാൻഡുകൾ മാനേജ് ചെയ്തു',
      stat_leads: 'ലീഡുകൾ & അന്വേഷണങ്ങൾ (7 ദിവസം)',
      stat_cpl: 'ശരാശരി ചിലവ് / റിസൾട്ട്',
      privacy_badge: 'ക്ലയന്റ് പ്രൈവസി സംരക്ഷിതം • ഡേറ്റ മാത്രം',
      cs_title: '7 ദിവസത്തെ Meta Ads കേസ് സ്റ്റഡികൾ',
      cs_subtitle: '19–25 Dec 2026 വരെയുള്ള ലൈവ് മൾട്ടി-ക്ലയന്റ് റിപ്പോർട്ടിലെ മികച്ച ഫലങ്ങൾ. ക്ലയന്റുകളുടെ പേരുകളോ സ്ക്രീൻഷോട്ടുകളോ ഒരിക്കലും ഉൾപ്പെടുത്തിയിട്ടില്ല.',
      chart_title: 'മേഖല അടിസ്ഥാനമാക്കിയുള്ള റിസൾട്ടും ചിലവും',
      chart_sub: 'കാലാവധി: 19–25 Dec 2026 (പേരുകളും സ്ക്രീൻഷോട്ടുകളും മറച്ച ഡേറ്റ മാത്രം)',
      metric_leads: 'ലീഡുകൾ',
      metric_cpl: 'ഒന്നിനുള്ള നിരക്ക് (₹)',
      metric_spend: 'ആകെ ചെലവ് (₹)',
      all_industries: 'എല്ലാ മേഖലകളും',
      all_designs: 'എല്ലാ ഡിസൈനുകളും',
      proj_eyebrow: 'ടീം വെബ്സൈറ്റ് പ്രോജക്ട്',
      proj_title: 'പ്രധാന ലൈവ് വെബ്സൈറ്റ്',
      pulse_title: 'ദിവസേനയുള്ള ഡിജിറ്റൽ മാർക്കറ്റിംഗ് അപ്ഡേറ്റുകൾ',
      pulse_sub: 'Meta Ads, ലീഡ് ക്വാളിറ്റി, സോഷ്യൽ മീഡിയ വളർച്ച എന്നിവയിലെ പുതിയ അപ്ഡേറ്റുകളും ലൈവ് വാർത്തകളും.',
      dg_eyebrow: 'ക്രിയേറ്റീവ് പോർട്ട്ഫോളിയോ • 5 സ്പേസുകൾ റെഡി',
      dg_title: 'Canva ഡിസൈനുകളും ക്രിയേറ്റീവ് ഗാലറിയും',
      dg_subtitle: 'Admin Panel വഴി നിങ്ങളുടെ Canva പോസ്റ്ററുകളും സോഷ്യൽ മീഡിയ ഡിസൈനുകളും നേരിട്ട് അപ്‌ലോഡ് ചെയ്യാം.',
      exp_title: 'പ്രവൃത്തിപരിചയം',
      skills_title: 'പ്രധാന സ്കില്ലുകളും ടൂളുകളും',
      edu_title: 'വിദ്യാഭ്യാസം & സർട്ടിഫിക്കറ്റുകൾ',
      contact_title: 'ഒന്നിച്ച് പ്രവർത്തിക്കാം',
      contact_sub: 'കേരളം, UAE, USA, Europe എന്നിവിടങ്ങളിലോ റിമോട്ട് ആയോ Digital Marketing, Meta Ads, Office Admin, HR ജോലികൾക്കായി ലഭ്യമാണ്.',
      f_name: 'പേര് / കമ്പനി',
      f_contact: 'ഇമെയിൽ അല്ലെങ്കിൽ ഫോൺ',
      f_role: 'ജോലി / സേവനം',
      f_msg: 'സന്ദേശം',
      inq_note: 'Admin Panel → Inquiries-ൽ സേവ് ആകും',
      cv_modal_title: 'ലൈവ് A4 CV (ഓട്ടോ അപ്ഡേറ്റ്)',
      cv_modal_sub: 'Admin Panel-ൽ ചെയ്യുന്ന മാറ്റങ്ങളും ഭാഷയും തനിയെ CV-യിൽ അപ്ഡേറ്റ് ആകും.',
      card_title: 'ഡിജിറ്റൽ വിസിറ്റിംഗ് കാർഡ്',
      admin_lock_title: 'Admin Panel ലോഗിൻ',
      admin_lock_sub: 'Admin PIN നൽകുക (ഡിഫോൾട്ട്: 2027)',
      admin_title: 'പോർട്ട്ഫോളിയോ Admin Panel',
      admin_sub: 'വിവരങ്ങളും സോഷ്യൽ ലിങ്കുകളും എഡിറ്റ് ചെയ്യാം, ഫോട്ടോ & Canva ഡിസൈനുകൾ അപ്‌ലോഡ് ചെയ്യാം.',
      cat_social: 'സോഷ്യൽ പോസ്റ്റുകൾ',
      cat_offers: 'ഓഫർ പോസ്റ്ററുകൾ',
      cat_branding: 'ബ്രാൻഡിംഗ്',
      lbl_spend: 'ആകെ ചെലവ്',
      lbl_cpl: 'ഒന്നിനുള്ള നിരക്ക്',
      lbl_reach: 'റീച്ച്',
      lbl_impr: 'ഇംപ്രഷനുകൾ',
      lbl_skills_mkt: 'ഡിജിറ്റൽ മാർക്കറ്റിംഗ്',
      lbl_skills_ops: 'അഡ്മിൻ, HR & കസ്റ്റമർ റിലേഷൻസ്',
      lbl_skills_tools: 'ടൂളുകളും സോഫ്റ്റ്‌വെയറും',
      lbl_certs: 'സർട്ടിഫിക്കറ്റുകൾ',
      lbl_langs: 'ഭാഷകൾ'
    }
  };

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(fallback));
    } catch (e) {
      return JSON.parse(JSON.stringify(fallback));
    }
  }
  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch (e) {
      toast(lang === 'ml' ? 'സ്റ്റോറേജ് പരിധി കഴിഞ്ഞു — ചെറിയ ചിത്രം ഉപയോഗിക്കുക' : 'Storage full — try a smaller image.');
      return false;
    }
  }

  let data = loadJson(STORAGE_KEY, window.PORTFOLIO_DEFAULTS);
  let stats = loadJson(STATS_KEY, { views: 0, cvDownloads: 0, waClicks: 0, linkCopies: 0 });
  let inquiries = loadJson(INQ_KEY, []);
  let liveFeedItems = [];
  let feedStatus = 'curated';
  let lang = 'en';
  let csFilter = 'all';
  let dgFilter = 'all';
  let chartMetric = 'leads';
  let adminUnlocked = false;
  let pendingTab = 'profile';
  let activeTab = 'profile';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function t(k) { return (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k; }
  function fmtINR(n) { return '₹' + (Number(n) || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function fmtInt(n) { return (Number(n) || 0).toLocaleString('en-IN'); }

  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(window._tTimer);
    window._tTimer = setTimeout(() => el.classList.add('hidden'), 2800);
  }

  function trackEvent(type) {
    if (type === 'view') stats.views++;
    if (type === 'cv') stats.cvDownloads++;
    if (type === 'whatsapp') stats.waClicks++;
    if (type === 'copy') stats.linkCopies++;
    saveJson(STATS_KEY, stats);
  }

  // Theme
  let theme = 'light';
  try { theme = localStorage.getItem(THEME_KEY) || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); } catch (e) {}
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', theme);
    const icon = document.getElementById('theme-icon');
    icon.innerHTML = theme === 'light'
      ? '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'
      : '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>';
  }
  window.toggleTheme = function () {
    theme = theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    applyTheme();
  };

  window.setLang = function (l) {
    lang = l;
    document.documentElement.lang = l;
    renderAll();
  };
  window.setChartMetric = function (m) {
    chartMetric = m;
    renderChart();
    ['leads', 'cpl', 'spend'].forEach(k => document.getElementById('metric-' + k).classList.toggle('active', k === m));
  };

  function getTotals() {
    const list = data.caseStudies || [];
    const totalResults = list.reduce((s, c) => s + (Number(c.results) || 0), 0);
    const totalSpend = list.reduce((s, c) => s + (Number(c.spend) || 0), 0);
    return { totalResults, totalSpend, avgCpl: totalResults > 0 ? totalSpend / totalResults : 0 };
  }

  function renderAll() {
    document.getElementById('lang-en').classList.toggle('active', lang === 'en');
    document.getElementById('lang-ml').classList.toggle('active', lang === 'ml');
    document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t(el.getAttribute('data-i18n')));

    const p = data.profile;
    const initials = (p.name || 'GG').split(/\s+/).map(s => s[0]).join('').slice(0, 2).toUpperCase();
    document.getElementById('nav-name').textContent = p.name;
    document.getElementById('nav-subtitle').textContent = lang === 'ml' ? 'പോർട്ട്ഫോളിയോ & CV' : 'Portfolio & CV';
    document.getElementById('nav-avatar').innerHTML = p.photoDataUrl ? `<img src="${esc(p.photoDataUrl)}" alt="${esc(p.name)}" />` : esc(initials);

    document.getElementById('hero-name').textContent = p.name;
    document.getElementById('hero-headline').textContent = lang === 'ml' ? p.headlineMl : p.headlineEn;
    document.getElementById('hero-summary').textContent = lang === 'ml' ? p.summaryMl : p.summaryEn;
    document.getElementById('hero-location').textContent = '📍 ' + (lang === 'ml' ? p.locationMl : p.locationEn);
    document.getElementById('hero-relocation').textContent = '✈ ' + (lang === 'ml' ? p.relocationMl : p.relocationEn);
    document.getElementById('card-role-label').textContent = lang === 'ml' ? 'ഹയറിംഗിനായി ലഭ്യം' : 'Open for Opportunities';
    document.getElementById('card-status').textContent = lang === 'ml' ? p.statusMl : p.statusEn;

    const waMsg = encodeURIComponent(lang === 'ml'
      ? `ഹലോ ${p.name}, നിങ്ങളുടെ പോർട്ട്ഫോളിയോ കണ്ടു. ഒരു ജോലി അവസരത്തെക്കുറിച്ച് സംസാരിക്കാം.`
      : `Hi ${p.name}, I viewed your portfolio and would like to discuss an opportunity.`);
    document.getElementById('hero-whatsapp').href = `https://wa.me/${(p.whatsapp || '').replace(/\D/g, '')}?text=${waMsg}`;

    document.getElementById('hero-photo-box').innerHTML = p.photoDataUrl
      ? `<img src="${esc(p.photoDataUrl)}" alt="${esc(p.name)}" />`
      : `<div style="font-size:48px;font-weight:800;color:var(--brand);">${esc(initials)}</div>`;

    renderSocialHub();
    renderStats();
    renderCaseStudies();
    renderChart();
    renderFeaturedProject();
    renderPulse();
    renderDesigns();
    renderExperience();
    renderSkillsEdu();
    renderContact();
    document.getElementById('footer-copy').textContent = `© ${new Date().getFullYear()} ${p.name} — ${lang === 'ml' ? 'പോർട്ട്ഫോളിയോ & CV' : 'Portfolio & CV'}`;
    if (adminUnlocked && !document.getElementById('admin-modal').classList.contains('hidden')) {
      renderAdminTabs();
      renderAdminBody();
    }
  }

  function renderSocialHub() {
    const p = data.profile;
    const links = [
      { label: 'LinkedIn', url: p.linkedin, icon: 'in' },
      { label: 'Facebook', url: p.facebook, icon: 'f' },
      { label: 'YouTube', url: p.youtube, icon: '▶' },
      { label: 'Instagram', url: p.instagram, icon: 'IG' },
      { label: lang === 'ml' ? 'ബ്ലോഗ് (Sportset)' : 'Blog (Sportset)', url: p.blog, icon: '✎' }
    ];
    document.getElementById('hero-social-hub').innerHTML = links.map(lk => {
      if (lk.url) {
        return `<a href="${esc(lk.url)}" target="_blank" rel="noopener" class="social-chip"><span>${esc(lk.icon)}</span><span>${esc(lk.label)} ↗</span></a>`;
      }
      return `<button type="button" onclick="openAdminGate('profile')" class="social-chip is-pending" title="Add link in Admin Panel"><span>${esc(lk.icon)}</span><span>+ ${esc(lk.label)}</span></button>`;
    }).join('');
  }

  function renderStats() {
    const { totalResults, avgCpl } = getTotals();
    const items = [
      { val: data.profile.yearsCount || '6+', lbl: t('stat_exp'), sub: lang === 'ml' ? 'അഡ്മിൻ & മാർക്കറ്റിംഗ്' : 'Admin, HR & Marketing' },
      { val: data.profile.brandsCount || '36+', lbl: t('stat_brands'), sub: lang === 'ml' ? 'ഏജൻസി ക്ലയന്റുകൾ' : 'Multi-client agency' },
      { val: fmtInt(totalResults), lbl: t('stat_leads'), sub: '19–25 Dec 2026' },
      { val: fmtINR(avgCpl), lbl: t('stat_cpl'), sub: lang === 'ml' ? '5 മേഖലകളുടെ ശരാശരി' : 'Across 5 sectors' }
    ];
    document.getElementById('stats-strip').innerHTML = items.map(it => `
      <div class="card stat-card">
        <div class="stat-val">${esc(it.val)}</div>
        <div class="stat-label">${esc(it.lbl)}</div>
        <div class="stat-sub">${esc(it.sub)}</div>
      </div>`).join('');
  }

  function getFilteredCases() {
    return csFilter === 'all' ? data.caseStudies : data.caseStudies.filter(c => c.category === csFilter);
  }

  function renderCaseStudies() {
    const cats = [{ id: 'all', label: t('all_industries') }];
    const seen = new Set();
    data.caseStudies.forEach(c => {
      if (!seen.has(c.category)) {
        seen.add(c.category);
        cats.push({ id: c.category, label: (lang === 'ml' ? c.sectorMl : c.sectorEn).split('(')[0].split('&')[0].trim() });
      }
    });
    document.getElementById('cs-filters').innerHTML = cats.map(ct =>
      `<button class="chip ${csFilter === ct.id ? 'active' : ''}" onclick="window.__setCsFilter('${esc(ct.id)}')">${esc(ct.label)}</button>`
    ).join('');

    const series = ['var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c4)', 'var(--c5)'];
    document.getElementById('cs-grid').innerHTML = getFilteredCases().map((c, idx) => {
      const cpl = c.results > 0 ? c.spend / c.results : 0;
      return `
        <article class="card card-hover cs-card">
          <div>
            <div class="cs-head">
              <div>
                <div class="cs-obj">${esc(lang === 'ml' ? c.objectiveMl : c.objectiveEn)} • ${esc(c.period)}</div>
                <h3 class="cs-title">${esc(lang === 'ml' ? c.sectorMl : c.sectorEn)}</h3>
              </div>
              <span class="cs-badge">${esc(lang === 'ml' ? c.badgeMl : c.badgeEn)}</span>
            </div>
            <div class="cs-metrics" style="margin-top:14px;">
              <div><div class="cs-m-val" style="color:${series[idx % series.length]};">${fmtInt(c.results)}</div><div class="cs-m-lbl">${esc(lang === 'ml' ? c.resultUnitMl : c.resultUnitEn)}</div></div>
              <div><div class="cs-m-val">${fmtINR(cpl)}</div><div class="cs-m-lbl">${esc(t('lbl_cpl'))}</div></div>
              <div><div class="cs-m-val">${fmtINR(c.spend).replace('.00', '')}</div><div class="cs-m-lbl">${esc(t('lbl_spend'))}</div></div>
            </div>
            <p class="cs-note" style="margin-top:12px;">${esc(lang === 'ml' ? c.noteMl : c.noteEn)}</p>
          </div>
          ${(c.reach > 0 || c.impressions > 0) ? `
            <div class="cs-foot">
              ${c.reach > 0 ? `<span>${esc(t('lbl_reach'))}: <strong style="color:var(--text);">${fmtInt(c.reach)}</strong></span>` : ''}
              ${c.impressions > 0 ? `<span>${esc(t('lbl_impr'))}: <strong style="color:var(--text);">${fmtInt(c.impressions)}</strong></span>` : ''}
            </div>` : ''}
        </article>`;
    }).join('');
  }
  window.__setCsFilter = function (id) { csFilter = id; renderCaseStudies(); renderChart(); };

  function renderChart() {
    const list = getFilteredCases();
    const series = ['var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c4)', 'var(--c5)'];
    const vals = list.map(c => chartMetric === 'leads' ? c.results : chartMetric === 'spend' ? c.spend : (c.results > 0 ? c.spend / c.results : 0));
    const maxVal = Math.max(...vals, 1);
    document.getElementById('cs-chart').innerHTML = list.map((c, i) => {
      const val = vals[i];
      const pct = Math.max((val / maxVal) * 100, 3);
      const disp = chartMetric === 'leads' ? `${fmtInt(val)} ${lang === 'ml' ? c.resultUnitMl : c.resultUnitEn}` : fmtINR(val);
      return `
        <div>
          <div class="bar-row-head">
            <span style="font-weight:600;">${esc(lang === 'ml' ? c.sectorMl : c.sectorEn)}</span>
            <strong style="font-variant-numeric:tabular-nums;">${esc(disp)}</strong>
          </div>
          <div class="bar-track"><div class="bar-fill" style="width:${pct.toFixed(1)}%;background:${series[i % series.length]};"></div></div>
        </div>`;
    }).join('');
  }

  function renderFeaturedProject() {
    const fp = data.featuredProject;
    if (!fp) return;
    document.getElementById('featured-project-card').innerHTML = `
      <div class="card card-hover featured-box">
        <div>
          <div class="pill pill-accent" style="margin-bottom:10px;">${esc(lang === 'ml' ? fp.roleMl : fp.roleEn)}</div>
          <h3 style="margin:0 0 8px;font-size:22px;font-weight:800;letter-spacing:-0.02em;">${esc(lang === 'ml' ? fp.titleMl : fp.titleEn)}</h3>
          <p style="margin:0 0 18px;font-size:14.5px;color:var(--text-muted);">${esc(lang === 'ml' ? fp.descMl : fp.descEn)}</p>
          <div style="display:flex;flex-wrap:wrap;gap:10px;">
            <a href="${esc(fp.url)}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">${lang === 'ml' ? 'വെബ്സൈറ്റ് സന്ദർശിക്കുക ↗' : 'Visit Live Website ↗'}</a>
            <button class="btn btn-secondary btn-sm" onclick="openAdminGate('profile')">${t('btn_edit')}</button>
          </div>
        </div>
        <a href="${esc(fp.url)}" target="_blank" rel="noopener" class="featured-brand-tile" style="text-decoration:none;">
          <div class="tile-word">SCILINTA</div>
          <div class="tile-sub">Premium Menstrual Hygiene Solutions</div>
          <div class="tile-sub" style="margin-top:12px;font-family:monospace;">scilinta.com ↗</div>
        </a>
      </div>`;
  }

  // Live Daily Digital Marketing Pulse (real RSS fetch + curated notes + Admin posts)
  window.fetchLiveMarketingNews = function (manual) {
    const lbl = document.getElementById('pulse-status-label');
    if (manual) lbl.textContent = lang === 'ml' ? 'ലൈവ് ഫീഡ് പുതുക്കുന്നു...' : 'Refreshing Live Feed...';
    const rssUrl = encodeURIComponent('https://news.google.com/rss/search?q=digital+marketing+OR+Meta+Ads+OR+social+media+marketing&hl=en-IN&gl=IN&ceid=IN:en');
    fetch(`https://api.rss2json.com/v1/api.json?rss_url=${rssUrl}`)
      .then(r => r.json())
      .then(json => {
        if (json && json.status === 'ok' && Array.isArray(json.items) && json.items.length) {
          liveFeedItems = json.items.slice(0, 3).map((it, idx) => ({
            id: 'rss-' + idx,
            tag: 'Live News',
            date: it.pubDate ? new Date(it.pubDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Today',
            titleEn: it.title || 'Marketing Update',
            titleMl: it.title || 'മാർക്കറ്റിംഗ് അപ്ഡേറ്റ്',
            summaryEn: (it.author ? `Source: ${it.author} — ` : '') + 'Latest headline from live digital marketing news feed.',
            summaryMl: 'ലൈവ് ഡിജിറ്റൽ മാർക്കറ്റിംഗ് വാർത്താ ഫീഡിൽ നിന്നുള്ള പുതിയ അപ്ഡേറ്റ്.',
            url: it.link || '#'
          }));
          feedStatus = 'live';
          renderPulse();
          if (manual) toast(lang === 'ml' ? 'ലൈവ് വാർത്തകൾ പുതുക്കി!' : 'Live marketing news refreshed!');
        }
      })
      .catch(() => {
        feedStatus = 'curated';
        renderPulse();
      });
  };

  function renderPulse() {
    const lbl = document.getElementById('pulse-status-label');
    lbl.textContent = feedStatus === 'live'
      ? (lang === 'ml' ? '● ലൈവ് ഡെയ്‌ലി ന്യൂസ് + എന്റെ കുറിപ്പുകൾ' : '● Live Daily Feed + Curated Notes')
      : (lang === 'ml' ? 'ഡിജിറ്റൽ മാർക്കറ്റിംഗ് പൾസ്' : 'Digital Marketing Pulse');
    const combined = [...liveFeedItems, ...(data.pulseNotes || [])].slice(0, 6);
    document.getElementById('pulse-grid').innerHTML = combined.map(item => `
      <article class="card card-hover pulse-card">
        <div>
          <div class="pulse-meta" style="margin-bottom:8px;">
            <span class="pulse-tag">${esc(item.tag || 'Update')}</span>
            <span>${esc(item.date || 'Today')}</span>
          </div>
          <h3 class="pulse-title">${esc(lang === 'ml' ? item.titleMl : item.titleEn)}</h3>
          <p class="pulse-summary" style="margin-top:6px;">${esc(lang === 'ml' ? item.summaryMl : item.summaryEn)}</p>
        </div>
        ${item.url ? `<a href="${esc(item.url)}" target="_blank" rel="noopener" style="font-size:12px;font-weight:700;">${lang === 'ml' ? 'കൂടുതൽ വായിക്കുക ↗' : 'Read more ↗'}</a>` : ''}
      </article>`).join('');
  }

  function renderDesigns() {
    const cats = [
      { id: 'all', label: t('all_designs') },
      { id: 'social', label: t('cat_social') },
      { id: 'offers', label: t('cat_offers') },
      { id: 'branding', label: t('cat_branding') }
    ];
    document.getElementById('dg-filters').innerHTML = cats.map(ct =>
      `<button class="chip ${dgFilter === ct.id ? 'active' : ''}" onclick="window.__setDgFilter('${ct.id}')">${esc(ct.label)}</button>`
    ).join('');

    const list = dgFilter === 'all' ? data.designs : data.designs.filter(d => d.category === dgFilter);
    document.getElementById('dg-grid').innerHTML = list.map(d => {
      const title = lang === 'ml' ? d.titleMl : d.titleEn;
      const credit = lang === 'ml' ? d.creditMl : d.creditEn;
      if (d.imageUrl) {
        return `
          <div class="card card-hover design-card" onclick="openLightbox('${esc(d.id)}')">
            <div class="design-thumb" style="padding:0;"><img src="${esc(d.imageUrl)}" alt="${esc(title)}" /></div>
            <div class="design-body"><div class="design-title">${esc(title)}</div><div class="design-credit">${esc(credit)}</div></div>
          </div>`;
      }
      return `
        <div class="card card-hover design-card" onclick="openAdminGate('designs')">
          <div class="design-thumb is-slot">
            <div class="slot-icon" style="background:${esc(d.accent || '#0c6b63')};">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
            </div>
            <div style="font-size:12.5px;font-weight:700;">${lang === 'ml' ? 'Canva ഡിസൈൻ അപ്‌ലോഡ് ചെയ്യുക' : 'Click to upload Canva design'}</div>
            <div style="font-size:12px;color:var(--text-muted);">JPG / PNG • Auto-optimized</div>
          </div>
          <div class="design-body"><div class="design-title">${esc(title)}</div><div class="design-credit">${esc(credit)}</div></div>
        </div>`;
    }).join('');
  }
  window.__setDgFilter = function (id) { dgFilter = id; renderDesigns(); };

  function renderExperience() {
    document.getElementById('exp-list').innerHTML = data.experience.map(e => `
      <div class="card exp-card">
        <div class="exp-head">
          <div>
            <h3 class="exp-role">${esc(lang === 'ml' ? e.roleMl : e.roleEn)}</h3>
            <div class="exp-company">${esc(e.company)}</div>
          </div>
          <span class="exp-period">${esc(e.period)}</span>
        </div>
        <div class="exp-place">${esc(lang === 'ml' ? e.placeMl : e.placeEn)}</div>
        <ul class="exp-points">
          ${(lang === 'ml' ? e.pointsMl : e.pointsEn).map(pt => `<li>${esc(pt)}</li>`).join('')}
        </ul>
      </div>`).join('');
  }

  function renderSkillsEdu() {
    const group = (title, items) => `
      <div class="skill-group">
        <div class="skill-label">${esc(title)}</div>
        <div class="tag-wrap">${items.map(s => `<span class="tag">${esc(s)}</span>`).join('')}</div>
      </div>`;
    document.getElementById('skills-wrap').innerHTML =
      group(t('lbl_skills_mkt'), data.skills.marketing) +
      group(t('lbl_skills_ops'), data.skills.operations) +
      group(t('lbl_skills_tools'), data.skills.tools);

    document.getElementById('edu-wrap').innerHTML =
      data.education.map(ed => `
        <div class="edu-item">
          <div class="edu-degree">${esc(ed.degree)}</div>
          <div class="edu-school">${esc(ed.school)}</div>
          <div class="edu-meta">${esc(ed.year)} • ${esc(ed.score)}</div>
        </div>`).join('') +
      group(t('lbl_certs'), data.certifications) +
      group(t('lbl_langs'), data.languages);
  }

  function renderContact() {
    const p = data.profile;
    const rows = [
      { lbl: 'Phone / WhatsApp', val: p.phone, href: `tel:${(p.phone || '').replace(/\s+/g, '')}` },
      { lbl: 'Email', val: p.email, href: `mailto:${p.email}` },
      { lbl: 'LinkedIn', val: (p.linkedin || '').replace(/^https?:\/\/(www\.)?/, ''), href: p.linkedin }
    ];
    if (p.facebook) rows.push({ lbl: 'Facebook', val: p.facebook.replace(/^https?:\/\/(www\.)?/, ''), href: p.facebook });
    if (p.youtube) rows.push({ lbl: 'YouTube', val: p.youtube.replace(/^https?:\/\/(www\.)?/, ''), href: p.youtube });
    if (p.blog) rows.push({ lbl: 'Blog (Sportset Malayalam)', val: p.blog.replace(/^https?:\/\/(www\.)?/, ''), href: p.blog });

    document.getElementById('contact-links').innerHTML = rows.map(r => `
      <a href="${esc(r.href)}" target="${r.href.startsWith('http') ? '_blank' : '_self'}" rel="noopener" class="contact-row">
        <div>
          <div class="contact-row-lbl">${esc(r.lbl)}</div>
          <div class="contact-row-val">${esc(r.val)}</div>
        </div>
        <span style="color:var(--brand);font-weight:800;">↗</span>
      </a>`).join('');
  }

  // Modals
  window.closeModal = function (id) { document.getElementById(id).classList.add('hidden'); };

  window.openLightbox = function (id) {
    const d = data.designs.find(x => x.id === id);
    if (!d || !d.imageUrl) return;
    document.getElementById('lb-title').textContent = lang === 'ml' ? d.titleMl : d.titleEn;
    document.getElementById('lb-meta').textContent = lang === 'ml' ? d.creditMl : d.creditEn;
    document.getElementById('lb-body').innerHTML = `<img src="${esc(d.imageUrl)}" alt="${esc(d.titleEn)}" style="max-height:70vh;width:auto;border-radius:8px;" />`;
    document.getElementById('lightbox-modal').classList.remove('hidden');
  };

  window.openCVModal = function () {
    trackEvent('cv');
    const p = data.profile;
    const { totalResults, totalSpend, avgCpl } = getTotals();
    const isMl = lang === 'ml';
    document.getElementById('cv-print-area').innerHTML = `
      <div style="border-bottom:3px solid #0c6b63;padding-bottom:14px;margin-bottom:16px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:14px;align-items:center;">
        <div style="flex:1;min-width:220px;">
          <div style="font-size:25px;font-weight:800;color:#0f172a;letter-spacing:-0.02em;">${esc(p.name.toUpperCase())}</div>
          <div style="font-size:12px;font-weight:700;color:#0c6b63;margin-top:2px;">${esc(isMl ? p.headlineMl : p.headlineEn)}</div>
          <div style="font-size:11.5px;color:#475569;margin-top:6px;">${esc(isMl ? p.locationMl : p.locationEn)} (${esc(isMl ? p.relocationMl : p.relocationEn)}) • ${esc(p.phone)} • ${esc(p.email)}</div>
          <div style="font-size:11px;color:#0c6b63;margin-top:2px;">${esc(p.linkedin)} | Portfolio: ${esc(data.portfolioUrl)}</div>
        </div>
        ${p.photoDataUrl ? `<img src="${esc(p.photoDataUrl)}" alt="${esc(p.name)}" style="width:74px;height:74px;object-fit:cover;object-position:center top;border-radius:50%;border:2px solid #0c6b63;" />` : ''}
      </div>
      <div style="margin-bottom:14px;">
        <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;color:#0c6b63;margin-bottom:4px;">${isMl ? 'പ്രൊഫഷണൽ സംഗ്രഹം' : 'Professional Summary'}</div>
        <div style="font-size:12px;color:#334155;">${esc(isMl ? p.summaryMl : p.summaryEn)}</div>
      </div>
      <div style="margin-bottom:14px;background:#f0fdfa;border:1px solid #ccfbf1;border-radius:8px;padding:10px 12px;">
        <div style="font-size:10.5px;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:#0c6b63;margin-bottom:3px;">${isMl ? 'Meta Ads പെർഫോമൻസ് (7-ദിവസം, ക്ലയന്റ് പേരുകൾ മറച്ചത്)' : 'Meta Ads Snapshot (7 Days, Client-Confidential)'}</div>
        <div style="font-size:12px;color:#134e4a;font-weight:700;">${fmtInt(totalResults)} ${isMl ? 'ലീഡുകളും അന്വേഷണങ്ങളും' : 'Leads & Inquiries'} • ${fmtINR(totalSpend)} ${isMl ? 'ചെലവ്' : 'Ad Spend'} • ${fmtINR(avgCpl)} ${isMl ? 'ശരാശരി നിരക്ക്' : 'Avg Cost/Result'} • ${esc(p.brandsCount)} ${isMl ? 'ബ്രാൻഡുകൾ' : 'Brands Managed'}</div>
      </div>
      <div style="margin-bottom:14px;">
        <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;color:#0c6b63;margin-bottom:6px;">${isMl ? 'പ്രവൃത്തിപരിചയം' : 'Professional Experience'}</div>
        ${data.experience.map(e => `
          <div style="margin-bottom:9px;">
            <div style="display:flex;justify-content:space-between;gap:8px;font-size:12px;">
              <strong style="color:#0f172a;">${esc(isMl ? e.roleMl : e.roleEn)}</strong>
              <span style="color:#475569;font-style:italic;white-space:nowrap;">${esc(e.period)}</span>
            </div>
            <div style="font-size:11px;color:#0c6b63;margin-bottom:2px;">${esc(e.company)} — ${esc(isMl ? e.placeMl : e.placeEn)}</div>
            <ul style="margin:2px 0 0 16px;padding:0;font-size:11.5px;color:#334155;">
              ${(isMl ? e.pointsMl : e.pointsEn).map(pt => `<li style="margin-bottom:2px;">${esc(pt)}</li>`).join('')}
            </ul>
          </div>`).join('')}
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;border-top:1px solid #cbd5e1;padding-top:10px;">
        <div>
          <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;color:#0c6b63;margin-bottom:4px;">${isMl ? 'വിദ്യാഭ്യാസം' : 'Education'}</div>
          ${data.education.map(ed => `<div style="font-size:11.5px;margin-bottom:4px;"><strong>${esc(ed.degree)}</strong><br/><span style="color:#475569;">${esc(ed.school)} (${esc(ed.year)}) — ${esc(ed.score)}</span></div>`).join('')}
        </div>
        <div>
          <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;color:#0c6b63;margin-bottom:4px;">${isMl ? 'സ്കില്ലുകൾ & സർട്ടിഫിക്കറ്റുകൾ' : 'Skills & Certifications'}</div>
          <div style="font-size:11px;color:#334155;margin-bottom:4px;"><strong>${isMl ? 'ടൂളുകൾ:' : 'Tools:'}</strong> ${esc(data.skills.tools.join(', '))}</div>
          <div style="font-size:11px;color:#334155;margin-bottom:4px;"><strong>${isMl ? 'സർട്ടിഫിക്കറ്റുകൾ:' : 'Certifications:'}</strong> ${esc(data.certifications.join(' • '))}</div>
          <div style="font-size:11px;color:#334155;"><strong>${isMl ? 'ഭാഷകൾ:' : 'Languages:'}</strong> ${esc(data.languages.join(' • '))}</div>
        </div>
      </div>`;
    document.getElementById('cv-modal').classList.remove('hidden');
  };

  window.openCardModal = function () {
    const p = data.profile;
    document.getElementById('v-avatar').innerHTML = p.photoDataUrl ? `<img src="${esc(p.photoDataUrl)}" alt="${esc(p.name)}" />` : 'GG';
    document.getElementById('v-name').textContent = p.name;
    document.getElementById('v-headline').textContent = lang === 'ml' ? p.headlineMl : p.headlineEn;
    document.getElementById('v-meta').innerHTML = `<div>${esc(p.phone)}</div><div>${esc(p.email)}</div><div>${esc(lang === 'ml' ? p.locationMl : p.locationEn)}</div>`;
    document.getElementById('v-url').textContent = data.portfolioUrl;
    document.getElementById('v-share-wa').href = `https://wa.me/?text=${encodeURIComponent(`${p.name} — Portfolio & CV: ${data.portfolioUrl}`)}`;
    document.getElementById('card-modal').classList.remove('hidden');
  };

  window.copyPortfolioLink = function () {
    trackEvent('copy');
    navigator.clipboard.writeText(data.portfolioUrl)
      .then(() => toast(lang === 'ml' ? 'ലിങ്ക് കോപ്പി ചെയ്തു!' : 'Portfolio link copied!'))
      .catch(() => toast(data.portfolioUrl));
  };

  window.downloadVCard = function () {
    const p = data.profile;
    const vcf = ['BEGIN:VCARD', 'VERSION:3.0', `FN:${p.name}`, `TITLE:${p.headlineEn}`, `TEL;TYPE=CELL:${p.phone}`, `EMAIL:${p.email}`, `URL:${data.portfolioUrl}`, `NOTE:${p.relocationEn} | ${p.statusEn}`, 'END:VCARD'].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([vcf], { type: 'text/vcard;charset=utf-8' }));
    a.download = `${p.name.replace(/\s+/g, '_')}.vcf`;
    a.click();
    toast(lang === 'ml' ? 'കോൺടാക്ട് കാർഡ് ഡൗൺലോഡ് ചെയ്തു!' : 'Contact card downloaded!');
  };

  window.submitInquiry = function (ev) {
    ev.preventDefault();
    inquiries.unshift({
      id: 'inq-' + Date.now(),
      name: document.getElementById('inq-name').value.trim(),
      contact: document.getElementById('inq-contact').value.trim(),
      role: document.getElementById('inq-role').value.trim() || 'General Inquiry',
      message: document.getElementById('inq-msg').value.trim(),
      date: new Date().toLocaleString('en-IN'),
      read: false
    });
    saveJson(INQ_KEY, inquiries);
    ev.target.reset();
    toast(lang === 'ml' ? 'സന്ദേശം Admin Panel-ൽ സേവ് ചെയ്തു!' : 'Message saved to Admin Panel → Inquiries!');
  };

  // Admin Panel
  window.openAdminGate = function (tab) {
    pendingTab = tab || activeTab || 'profile';
    if (adminUnlocked) { activeTab = pendingTab; showAdmin(); return; }
    document.getElementById('admin-pin-input').value = '';
    document.getElementById('pin-error').style.display = 'none';
    document.getElementById('pin-modal').classList.remove('hidden');
    setTimeout(() => document.getElementById('admin-pin-input').focus(), 80);
  };
  window.verifyAdminPin = function (ev) {
    ev.preventDefault();
    if (document.getElementById('admin-pin-input').value.trim() === String(data.pin || '2027')) {
      adminUnlocked = true;
      activeTab = pendingTab;
      closeModal('pin-modal');
      showAdmin();
    } else {
      const e = document.getElementById('pin-error');
      e.textContent = lang === 'ml' ? 'തെറ്റായ PIN (ഡിഫോൾട്ട്: 2027)' : 'Wrong PIN (default: 2027)';
      e.style.display = 'block';
    }
  };
  window.lockAdmin = function () { adminUnlocked = false; closeModal('admin-modal'); toast('Admin locked'); };
  function showAdmin() {
    renderAdminTabs();
    renderAdminBody();
    document.getElementById('admin-modal').classList.remove('hidden');
  }
  function renderAdminTabs() {
    const unread = inquiries.filter(i => !i.read).length;
    const tabs = [
      { id: 'profile', label: lang === 'ml' ? 'പ്രൊഫൈൽ & ലിങ്കുകൾ' : 'Profile & Links' },
      { id: 'cases', label: `Case Studies (${data.caseStudies.length})` },
      { id: 'designs', label: `Canva Designs (${data.designs.length})` },
      { id: 'pulse', label: `Daily Pulse (${(data.pulseNotes || []).length})` },
      { id: 'experience', label: 'Experience & Tools' },
      { id: 'inquiries', label: `Inquiries${unread ? ` (${unread})` : ''}` },
      { id: 'backup', label: 'Stats & Sync' }
    ];
    document.getElementById('admin-tabs').innerHTML = tabs.map(tb =>
      `<button class="chip ${activeTab === tb.id ? 'active' : ''}" onclick="window.__admTab('${tb.id}')">${esc(tb.label)}</button>`
    ).join('');
  }
  window.__admTab = function (id) { activeTab = id; renderAdminTabs(); renderAdminBody(); };

  function compressImage(file, maxW, quality, cb) {
    const reader = new FileReader();
    reader.onload = e => {
      const img = new Image();
      img.onload = () => {
        const r = Math.min(1, maxW / img.width);
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * r);
        c.height = Math.round(img.height * r);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        cb(c.toDataURL('image/jpeg', quality));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  function renderAdminBody() {
    const b = document.getElementById('admin-body');
    if (activeTab === 'profile') {
      const p = data.profile;
      const fp = data.featuredProject;
      b.innerHTML = `
        <div class="admin-grid">
          <div class="admin-box" style="text-align:center;">
            <div style="width:120px;height:120px;border-radius:50%;overflow:hidden;margin:0 auto 12px;border:2px solid var(--border);background:var(--surface-alt);">
              ${p.photoDataUrl ? `<img src="${esc(p.photoDataUrl)}" style="width:100%;height:100%;object-fit:cover;object-position:center top;transform:scale(1.06);" />` : 'GG'}
            </div>
            <label class="btn btn-primary btn-sm" style="width:100%;margin-bottom:8px;">
              Upload New Photo<input type="file" accept="image/*" style="display:none;" onchange="window.__admPhoto(event)" />
            </label>
            <div style="text-align:left;margin-top:10px;">
              <label class="field-label">Live Portfolio URL</label>
              <input id="adm-url" class="input" value="${esc(data.portfolioUrl)}" />
            </div>
          </div>
          <div>
            <div class="form-grid two">
              <div><label class="field-label">Full Name</label><input id="adm-name" class="input" value="${esc(p.name)}" /></div>
              <div><label class="field-label">Phone</label><input id="adm-phone" class="input" value="${esc(p.phone)}" /></div>
              <div><label class="field-label">WhatsApp (digits only)</label><input id="adm-wa" class="input" value="${esc(p.whatsapp)}" /></div>
              <div><label class="field-label">Email</label><input id="adm-email" class="input" value="${esc(p.email)}" /></div>
              <div><label class="field-label">Years Badge</label><input id="adm-years" class="input" value="${esc(p.yearsCount)}" /></div>
              <div><label class="field-label">Brands Managed</label><input id="adm-brands" class="input" value="${esc(p.brandsCount)}" /></div>
            </div>
            <div class="form-grid two" style="margin-top:10px;">
              <div><label class="field-label">LinkedIn URL</label><input id="adm-li" class="input" value="${esc(p.linkedin)}" /></div>
              <div><label class="field-label">Facebook URL</label><input id="adm-fb" class="input" placeholder="https://facebook.com/..." value="${esc(p.facebook || '')}" /></div>
              <div><label class="field-label">YouTube URL</label><input id="adm-yt" class="input" placeholder="https://youtube.com/..." value="${esc(p.youtube || '')}" /></div>
              <div><label class="field-label">Instagram URL</label><input id="adm-ig" class="input" placeholder="https://instagram.com/..." value="${esc(p.instagram || '')}" /></div>
            </div>
            <div style="margin-top:10px;"><label class="field-label">Blog URL (Sportset Malayalam)</label><input id="adm-blog" class="input" placeholder="https://..." value="${esc(p.blog || '')}" /></div>
            <div style="margin-top:10px;"><label class="field-label">Headline (EN)</label><input id="adm-hl-en" class="input" value="${esc(p.headlineEn)}" /></div>
            <div style="margin-top:10px;"><label class="field-label">Headline (ML)</label><input id="adm-hl-ml" class="input" value="${esc(p.headlineMl)}" /></div>
            <div style="margin-top:10px;"><label class="field-label">Summary (EN)</label><textarea id="adm-sum-en" rows="2" class="input">${esc(p.summaryEn)}</textarea></div>
            <div style="margin-top:10px;"><label class="field-label">Summary (ML)</label><textarea id="adm-sum-ml" rows="2" class="input">${esc(p.summaryMl)}</textarea></div>
            <div class="form-grid two" style="margin-top:10px;">
              <div><label class="field-label">Featured Project Title</label><input id="adm-fp-title" class="input" value="${esc(fp.titleEn)}" /></div>
              <div><label class="field-label">Featured Project URL</label><input id="adm-fp-url" class="input" value="${esc(fp.url)}" /></div>
            </div>
            <button class="btn btn-primary btn-sm" style="margin-top:14px;" onclick="window.__saveProfile()">Save Profile &amp; Links</button>
          </div>
        </div>`;
    } else if (activeTab === 'cases') {
      b.innerHTML = `
        <div class="admin-box">
          <div style="font-weight:700;font-size:14px;margin-bottom:10px;">Add Anonymized Case Study (NO client names)</div>
          <div class="form-grid two">
            <input id="nc-sec-en" class="input" placeholder="Sector (EN), e.g. Real Estate" />
            <input id="nc-sec-ml" class="input" placeholder="മേഖല (ML)" />
            <input id="nc-res" type="number" class="input" placeholder="Leads / Conversations" />
            <input id="nc-spend" type="number" step="0.01" class="input" placeholder="Total Spend (₹)" />
            <input id="nc-period" class="input" value="7 Days" placeholder="Period" />
            <input id="nc-reach" type="number" class="input" placeholder="Reach (optional)" />
          </div>
          <button class="btn btn-primary btn-sm" style="margin-top:10px;" onclick="window.__addCase()">+ Add Case Study</button>
        </div>` +
        data.caseStudies.map(c => `
          <div class="admin-list-row">
            <div><strong style="font-size:13.5px;">${esc(c.sectorEn)}</strong><div style="font-size:12px;color:var(--text-muted);">${fmtInt(c.results)} ${esc(c.resultUnitEn)} • ${fmtINR(c.spend)} • ${fmtINR(c.results > 0 ? c.spend / c.results : 0)}/result</div></div>
            <button class="btn btn-danger btn-sm" onclick="window.__delCase('${esc(c.id)}')">Delete</button>
          </div>`).join('');
    } else if (activeTab === 'designs') {
      b.innerHTML = `
        <div class="admin-box">
          <div style="font-weight:700;font-size:14px;margin-bottom:10px;">Upload Canva Design (auto-resized for fast loading)</div>
          <div class="form-grid two">
            <input id="nd-en" class="input" placeholder="Design Title (EN)" />
            <input id="nd-ml" class="input" placeholder="ഡിസൈൻ തലക്കെട്ട് (ML)" />
            <select id="nd-cat" class="input"><option value="social">Social Posts</option><option value="offers">Offer Posters</option><option value="branding">Branding</option></select>
            <input id="nd-cr" class="input" placeholder="Credit (e.g. IPPAN India Pvt Ltd)" />
          </div>
          <label class="btn btn-primary btn-sm" style="margin-top:10px;">Choose Image &amp; Upload<input type="file" accept="image/*" style="display:none;" onchange="window.__admDesign(event)" /></label>
        </div>` +
        data.designs.map(d => `
          <div class="admin-list-row">
            <div style="display:flex;align-items:center;gap:10px;">
              <div style="width:44px;height:44px;border-radius:8px;overflow:hidden;background:var(--surface-alt);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;">
                ${d.imageUrl ? `<img src="${esc(d.imageUrl)}" style="width:100%;height:100%;object-fit:cover;" />` : 'SLOT'}
              </div>
              <div><strong style="font-size:13px;">${esc(d.titleEn)}</strong><div style="font-size:12px;color:var(--text-muted);">${esc(d.category)} • ${esc(d.creditEn)}</div></div>
            </div>
            <button class="btn btn-danger btn-sm" onclick="window.__delDesign('${esc(d.id)}')">Delete</button>
          </div>`).join('');
    } else if (activeTab === 'pulse') {
      b.innerHTML = `
        <div class="admin-box">
          <div style="font-weight:700;font-size:14px;margin-bottom:10px;">Post Your Daily Digital Marketing Insight</div>
          <div class="form-grid two">
            <input id="np-tag" class="input" value="Meta Ads Tip" placeholder="Tag (e.g. SEO, Meta Ads)" />
            <input id="np-url" class="input" placeholder="Optional reference link" />
            <input id="np-t-en" class="input" placeholder="Headline (EN)" />
            <input id="np-t-ml" class="input" placeholder="തലക്കെട്ട് (ML)" />
          </div>
          <textarea id="np-s-en" rows="2" class="input" style="margin-top:8px;" placeholder="Short takeaway (EN)"></textarea>
          <button class="btn btn-primary btn-sm" style="margin-top:10px;" onclick="window.__addPulse()">+ Publish Update</button>
        </div>` +
        (data.pulseNotes || []).map(n => `
          <div class="admin-list-row">
            <div><strong style="font-size:13px;">${esc(n.titleEn)}</strong><div style="font-size:12px;color:var(--text-muted);">${esc(n.tag)} • ${esc(n.date)}</div></div>
            <button class="btn btn-danger btn-sm" onclick="window.__delPulse('${esc(n.id)}')">Delete</button>
          </div>`).join('');
    } else if (activeTab === 'experience') {
      b.innerHTML = `
        <div class="admin-box">
          <div style="font-weight:700;font-size:14px;margin-bottom:10px;">Add Experience Role</div>
          <div class="form-grid two">
            <input id="ne-re" class="input" placeholder="Role (EN)" />
            <input id="ne-rm" class="input" placeholder="പദവി (ML)" />
            <input id="ne-co" class="input" placeholder="Company" />
            <input id="ne-per" class="input" placeholder="Period (e.g. 2025 – 2026)" />
          </div>
          <input id="ne-pt" class="input" style="margin-top:8px;" placeholder="Key highlight" />
          <button class="btn btn-primary btn-sm" style="margin-top:10px;" onclick="window.__addExp()">+ Add Role</button>
        </div>` +
        data.experience.map(e => `
          <div class="admin-list-row">
            <div><strong style="font-size:13px;">${esc(e.roleEn)} — ${esc(e.company)}</strong><div style="font-size:12px;color:var(--text-muted);">${esc(e.period)}</div></div>
            <button class="btn btn-danger btn-sm" onclick="window.__delExp('${esc(e.id)}')">Delete</button>
          </div>`).join('') +
        `<div class="admin-box" style="margin-top:14px;">
          <label class="field-label">Tools (comma separated)</label>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <input id="adm-tools" class="input" style="flex:1;" value="${esc(data.skills.tools.join(', '))}" />
            <button class="btn btn-secondary btn-sm" onclick="window.__saveTools()">Save Tools</button>
          </div>
        </div>`;
    } else if (activeTab === 'inquiries') {
      b.innerHTML = inquiries.length ? inquiries.map(iq => `
        <div class="admin-box">
          <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <div><strong>${esc(iq.name)}</strong> ${iq.read ? '' : '<span class="pill pill-accent" style="padding:2px 8px;">NEW</span>'}<div style="font-size:12px;color:var(--text-muted);">${esc(iq.contact)} • ${esc(iq.role)} • ${esc(iq.date)}</div></div>
            <div style="display:flex;gap:6px;">
              ${!iq.read ? `<button class="btn btn-secondary btn-sm" onclick="window.__readInq('${esc(iq.id)}')">Mark Read</button>` : ''}
              <button class="btn btn-danger btn-sm" onclick="window.__delInq('${esc(iq.id)}')">Delete</button>
            </div>
          </div>
          <p style="margin:8px 0 0;font-size:13px;">${esc(iq.message)}</p>
        </div>`).join('') : `<div style="text-align:center;padding:30px;color:var(--text-muted);font-size:13px;">No inquiries yet.</div>`;
    } else if (activeTab === 'backup') {
      b.innerHTML = `
        <div class="stat-mini-grid">
          <div class="stat-mini"><div style="font-size:22px;font-weight:800;">${stats.views}</div><div style="font-size:12px;color:var(--text-muted);">Views</div></div>
          <div class="stat-mini"><div style="font-size:22px;font-weight:800;">${stats.cvDownloads}</div><div style="font-size:12px;color:var(--text-muted);">CV Previews</div></div>
          <div class="stat-mini"><div style="font-size:22px;font-weight:800;">${stats.waClicks}</div><div style="font-size:12px;color:var(--text-muted);">WhatsApp Clicks</div></div>
          <div class="stat-mini"><div style="font-size:22px;font-weight:800;">${stats.linkCopies}</div><div style="font-size:12px;color:var(--text-muted);">Link Copies</div></div>
        </div>
        <div class="admin-box">
          <div style="font-weight:700;font-size:14px;margin-bottom:8px;">Change Admin PIN</div>
          <div style="display:flex;gap:8px;max-width:280px;">
            <input id="adm-new-pin" type="password" inputmode="numeric" class="input" placeholder="New 4–6 digit PIN" />
            <button class="btn btn-primary btn-sm" onclick="window.__updPin()">Update</button>
          </div>
        </div>
        <div class="admin-box">
          <div style="font-weight:700;font-size:14px;margin-bottom:6px;">Publish Edits Permanently to GitHub Pages</div>
          <p style="font-size:12.5px;color:var(--text-muted);margin:0 0 12px;">Browser edits save immediately on this device. To make them visible to every visitor worldwide, export <strong>data.js</strong> and paste/upload it to your <code>gokulkadakkal/portfolio</code> repo on GitHub.</p>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button class="btn btn-primary btn-sm" onclick="window.__exportDataJs()">Download data.js</button>
            <button class="btn btn-secondary btn-sm" onclick="window.__exportJson()">Export JSON Backup</button>
            <label class="btn btn-secondary btn-sm">Import JSON<input type="file" accept=".json" style="display:none;" onchange="window.__importJson(event)" /></label>
            <button class="btn btn-danger btn-sm" onclick="window.__resetAll()">Reset Defaults</button>
          </div>
        </div>`;
    }
  }

  // Admin handlers
  window.__admPhoto = ev => {
    const f = ev.target.files[0]; if (!f) return;
    compressImage(f, 540, 0.85, url => { data.profile.photoDataUrl = url; if (saveJson(STORAGE_KEY, data)) { renderAll(); toast('Profile photo updated!'); } });
  };
  window.__saveProfile = () => {
    const p = data.profile;
    p.name = document.getElementById('adm-name').value.trim() || p.name;
    p.phone = document.getElementById('adm-phone').value.trim();
    p.whatsapp = document.getElementById('adm-wa').value.trim();
    p.email = document.getElementById('adm-email').value.trim();
    p.yearsCount = document.getElementById('adm-years').value.trim() || '6+';
    p.brandsCount = document.getElementById('adm-brands').value.trim() || '36+';
    p.linkedin = document.getElementById('adm-li').value.trim();
    p.facebook = document.getElementById('adm-fb').value.trim();
    p.youtube = document.getElementById('adm-yt').value.trim();
    p.instagram = document.getElementById('adm-ig').value.trim();
    p.blog = document.getElementById('adm-blog').value.trim();
    p.headlineEn = document.getElementById('adm-hl-en').value.trim();
    p.headlineMl = document.getElementById('adm-hl-ml').value.trim();
    p.summaryEn = document.getElementById('adm-sum-en').value.trim();
    p.summaryMl = document.getElementById('adm-sum-ml').value.trim();
    data.portfolioUrl = document.getElementById('adm-url').value.trim() || data.portfolioUrl;
    data.featuredProject.titleEn = document.getElementById('adm-fp-title').value.trim() || data.featuredProject.titleEn;
    data.featuredProject.url = document.getElementById('adm-fp-url').value.trim() || data.featuredProject.url;
    saveJson(STORAGE_KEY, data); renderAll(); toast('Profile & social links saved!');
  };
  window.__addCase = () => {
    const sec = document.getElementById('nc-sec-en').value.trim();
    const res = Number(document.getElementById('nc-res').value) || 0;
    const spend = Number(document.getElementById('nc-spend').value) || 0;
    if (!sec || res <= 0) return toast('Enter sector & lead count.');
    const cpl = spend / res;
    data.caseStudies.unshift({
      id: 'cs-' + Date.now(), sectorEn: sec, sectorMl: document.getElementById('nc-sec-ml').value.trim() || sec,
      category: sec.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 14) || 'other',
      objectiveEn: 'Lead Generation', objectiveMl: 'ലീഡ് ജനറേഷൻ', period: document.getElementById('nc-period').value.trim() || '7 Days',
      results: res, resultUnitEn: 'Leads', resultUnitMl: 'ലീഡുകൾ', spend, impressions: 0, reach: Number(document.getElementById('nc-reach').value) || 0,
      badgeEn: `₹${cpl.toFixed(2)}/lead`, badgeMl: `₹${cpl.toFixed(2)}/ലീഡ്`,
      noteEn: `Generated ${res} leads at ${fmtINR(cpl)} each.`, noteMl: `ഒരു ലീഡിന് ${fmtINR(cpl)} നിരക്കിൽ ${res} ലീഡുകൾ.`
    });
    saveJson(STORAGE_KEY, data); csFilter = 'all'; renderAll(); toast('Case study added!');
  };
  window.__delCase = id => { data.caseStudies = data.caseStudies.filter(c => c.id !== id); saveJson(STORAGE_KEY, data); renderAll(); };
  window.__admDesign = ev => {
    const f = ev.target.files[0]; if (!f) return;
    const tEn = document.getElementById('nd-en').value.trim() || f.name.replace(/\.[^.]+$/, '');
    const tMl = document.getElementById('nd-ml').value.trim() || tEn;
    const cat = document.getElementById('nd-cat').value;
    const cr = document.getElementById('nd-cr').value.trim() || 'Canva Design';
    compressImage(f, 900, 0.78, url => {
      const slot = data.designs.find(d => d.isPlaceholder);
      if (slot) {
        slot.titleEn = tEn; slot.titleMl = tMl; slot.category = cat; slot.creditEn = cr; slot.creditMl = cr; slot.imageUrl = url; slot.isPlaceholder = false;
      } else {
        data.designs.unshift({ id: 'dg-' + Date.now(), titleEn: tEn, titleMl: tMl, category: cat, creditEn: cr, creditMl: cr, imageUrl: url, isPlaceholder: false });
      }
      if (saveJson(STORAGE_KEY, data)) { renderAll(); toast('Canva design uploaded!'); }
    });
  };
  window.__delDesign = id => { data.designs = data.designs.filter(d => d.id !== id); saveJson(STORAGE_KEY, data); renderAll(); };
  window.__addPulse = () => {
    const tEn = document.getElementById('np-t-en').value.trim();
    if (!tEn) return toast('Enter a headline.');
    data.pulseNotes = data.pulseNotes || [];
    data.pulseNotes.unshift({
      id: 'pl-' + Date.now(), tag: document.getElementById('np-tag').value.trim() || 'Update',
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      titleEn: tEn, titleMl: document.getElementById('np-t-ml').value.trim() || tEn,
      summaryEn: document.getElementById('np-s-en').value.trim(), summaryMl: document.getElementById('np-s-en').value.trim(),
      url: document.getElementById('np-url').value.trim()
    });
    saveJson(STORAGE_KEY, data); renderAll(); toast('Daily update posted!');
  };
  window.__delPulse = id => { data.pulseNotes = (data.pulseNotes || []).filter(x => x.id !== id); saveJson(STORAGE_KEY, data); renderAll(); };
  window.__addExp = () => {
    const r = document.getElementById('ne-re').value.trim(), co = document.getElementById('ne-co').value.trim();
    if (!r || !co) return toast('Enter role & company.');
    const pt = document.getElementById('ne-pt').value.trim() || 'Key marketing & admin responsibilities.';
    data.experience.unshift({ id: 'exp-' + Date.now(), roleEn: r, roleMl: document.getElementById('ne-rm').value.trim() || r, company: co, placeEn: 'Kerala, India', placeMl: 'കേരളം, ഇന്ത്യ', period: document.getElementById('ne-per').value.trim() || 'Present', pointsEn: [pt], pointsMl: [pt] });
    saveJson(STORAGE_KEY, data); renderAll(); toast('Role added!');
  };
  window.__delExp = id => { data.experience = data.experience.filter(e => e.id !== id); saveJson(STORAGE_KEY, data); renderAll(); };
  window.__saveTools = () => { data.skills.tools = document.getElementById('adm-tools').value.split(',').map(s => s.trim()).filter(Boolean); saveJson(STORAGE_KEY, data); renderAll(); toast('Tools saved!'); };
  window.__readInq = id => { const x = inquiries.find(i => i.id === id); if (x) x.read = true; saveJson(INQ_KEY, inquiries); renderAdminTabs(); renderAdminBody(); };
  window.__delInq = id => { inquiries = inquiries.filter(i => i.id !== id); saveJson(INQ_KEY, inquiries); renderAdminTabs(); renderAdminBody(); };
  window.__updPin = () => { const p = document.getElementById('adm-new-pin').value.trim(); if (p.length < 4) return toast('Use at least 4 digits.'); data.pin = p; saveJson(STORAGE_KEY, data); toast('PIN updated!'); };
  window.__exportJson = () => {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })); a.download = 'portfolio-data.json'; a.click();
  };
  window.__exportDataJs = () => {
    const code = '/** Generated from Admin Panel — replace data.js on GitHub Pages */\nwindow.PORTFOLIO_DEFAULTS = ' + JSON.stringify(data, null, 2) + ';\n';
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([code], { type: 'application/javascript' })); a.download = 'data.js'; a.click();
    toast('Downloaded data.js — commit to GitHub!');
  };
  window.__importJson = ev => {
    const f = ev.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = e => { try { const p = JSON.parse(e.target.result); if (p && p.profile) { data = p; saveJson(STORAGE_KEY, data); renderAll(); toast('Backup imported!'); } } catch (err) { toast('Invalid JSON.'); } };
    r.readAsText(f);
  };
  window.__resetAll = () => { data = JSON.parse(JSON.stringify(window.PORTFOLIO_DEFAULTS)); saveJson(STORAGE_KEY, data); renderAll(); toast('Reset to defaults'); };

  // Boot
  applyTheme();
  trackEvent('view');
  renderAll();
  fetchLiveMarketingNews(false);
})();

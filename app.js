/**
 * Gokul G — Public Portfolio Interactive Logic
 * Pure public view: NO admin logic, NO frontend passwords, NO empty slots.
 */
(function () {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const I18N = {
    en: {
      nav_sub: 'Digital Marketer',
      nav_home: 'Home',
      nav_work: 'Selected Work',
      nav_skills: 'Skills',
      nav_exp: 'Experience',
      nav_contact: 'Contact',
      nav_insights: 'Insights',
      hero_eyebrow: 'Personal Brand & Portfolio',
      cta_work: 'View Selected Work',
      cta_cv: 'Download CV',
      cap_years: 'Years Experience',
      cap_brands: 'Brands Managed',
      cs_eyebrow: 'Selected Work · Meta Ads',
      cs_title: 'Campaign Case Studies',
      cs_desc: 'Anonymized 7-day Meta Ads performance records (19–25 Dec 2026) spanning five industries. Actual spend, results, cost efficiency, strategy, and learnings — zero fabricated figures.',
      kpi_total: 'Leads & Conversations',
      kpi_spend: 'Total Ad Spend (7 Days)',
      kpi_cpl: 'Blended Cost / Result',
      kpi_sectors: 'Industries Reported',
      chart_title: '7-Day Performance Comparison',
      chart_sub: 'Reported period: 19–25 Dec 2026 · Client-confidential snapshot',
      m_results: 'Results',
      m_cpl: 'Cost / Result',
      m_spend: 'Ad Spend',
      all_ind: 'All Industries',
      all_cat: 'All Work',
      lbl_spend: 'Ad Spend',
      lbl_cpl: 'Cost / Result',
      lbl_reach: 'Reach',
      lbl_impr: 'Impressions',
      lbl_strategy: 'Strategy',
      lbl_learning: 'Key Learning',
      btn_view_case: 'View Case Study →',
      conf_note: 'All client names, logos, ad account IDs, and campaign screenshots are kept strictly confidential. Messaging conversations are reported separately from Instant Form leads.',
      proj_eyebrow: 'Digital Projects & Creatives',
      proj_title: 'Featured Website Project',
      proj_desc: 'Real brand work delivered collaboratively with my team.',
      btn_visit: 'Visit Live Website ↗',
      gal_title: 'Creative Portfolio',
      gal_desc: 'Selected campaign graphics and visual creatives.',
      sk_eyebrow: 'Core Capabilities',
      sk_title: 'Skills & Tools',
      sk_desc: 'Practical strengths grounded in hands-on campaign delivery, reporting, and business operations.',
      ops_label: 'Operations & HR Foundation',
      exp_eyebrow: 'Career Background',
      exp_title: 'Experience',
      exp_desc: 'Over six years across digital marketing execution, office administration, HR coordination, and customer relations.',
      cred_edu: 'Education',
      cred_certs: 'Certifications & Languages',
      ins_eyebrow: 'Notes & Industry Updates',
      ins_title: 'Marketing Insights',
      ins_view_all: 'View All Insights →',
      ct_eyebrow: 'Get In Touch',
      ct_title: "Let's Discuss Your Next Campaign or Role",
      ct_desc: 'Available for Digital Marketing, Meta Ads, Performance Reporting, Operations, and HR Coordination opportunities in Kerala, UAE, USA, Europe, or remote.',
      ct_wa: 'WhatsApp'
    },
    ml: {
      nav_sub: 'ഡിജിറ്റൽ മാർക്കറ്റർ',
      nav_home: 'ഹോം',
      nav_work: 'പ്രധാന വർക്കുകൾ',
      nav_skills: 'സ്കില്ലുകൾ',
      nav_exp: 'പ്രവൃത്തിപരിചയം',
      nav_contact: 'ബന്ധപ്പെടുക',
      nav_insights: 'ഇൻസൈറ്റുകൾ',
      hero_eyebrow: 'പേഴ്സണൽ ബ്രാൻഡ് & പോർട്ട്ഫോളിയോ',
      cta_work: 'വർക്കുകൾ കാണുക',
      cta_cv: 'CV ഡൗൺലോഡ്',
      cap_years: 'വർഷത്തെ പരിചയം',
      cap_brands: 'ബ്രാൻഡുകൾ മാനേജ് ചെയ്തു',
      cs_eyebrow: 'പ്രധാന വർക്കുകൾ · Meta Ads',
      cs_title: 'കാമ്പെയ്‌ൻ കേസ് സ്റ്റഡികൾ',
      cs_desc: 'അഞ്ച് മേഖലകളിലെ 7 ദിവസത്തെ (19–25 Dec 2026) യഥാർത്ഥ Meta Ads പെർഫോമൻസ് വിവരങ്ങൾ. ക്ലയന്റ് പേരുകൾ പൂർണ്ണമായി മറച്ചിരിക്കുന്നു.',
      kpi_total: 'ലീഡുകളും സംഭാഷണങ്ങളും',
      kpi_spend: 'ആകെ ചെലവ് (7 ദിവസം)',
      kpi_cpl: 'ശരാശരി നിരക്ക് / റിസൾട്ട്',
      kpi_sectors: 'മേഖലകൾ',
      chart_title: '7 ദിവസത്തെ പെർഫോമൻസ് താരതമ്യം',
      chart_sub: 'കാലാവധി: 19–25 Dec 2026 · ക്ലയന്റ് പ്രൈവസി സംരക്ഷിതം',
      m_results: 'റിസൾട്ടുകൾ',
      m_cpl: 'ഒന്നിനുള്ള നിരക്ക്',
      m_spend: 'ആകെ ചെലവ്',
      all_ind: 'എല്ലാ മേഖലകളും',
      all_cat: 'എല്ലാം',
      lbl_spend: 'ആകെ ചെലവ്',
      lbl_cpl: 'ഒന്നിനുള്ള നിരക്ക്',
      lbl_reach: 'റീച്ച്',
      lbl_impr: 'ഇംപ്രഷനുകൾ',
      lbl_strategy: 'സ്ട്രാറ്റജി',
      lbl_learning: 'പ്രധാന പാഠം',
      btn_view_case: 'കേസ് സ്റ്റഡി കാണുക →',
      conf_note: 'ക്ലയന്റ് പേരുകൾ, ലോഗോകൾ, അക്കൗണ്ട് ID-കൾ, സ്ക്രീൻഷോട്ടുകൾ എന്നിവ പൂർണ്ണമായും രഹസ്യമായി സൂക്ഷിച്ചിരിക്കുന്നു.',
      proj_eyebrow: 'ഡിജിറ്റൽ പ്രോജക്ടുകൾ',
      proj_title: 'പ്രധാന ലൈവ് വെബ്സൈറ്റ്',
      proj_desc: 'ടീമിനൊപ്പം ചേർന്ന് പൂർത്തിയാക്കിയ യഥാർത്ഥ ബ്രാൻഡ് വെബ്സൈറ്റ്.',
      btn_visit: 'വെബ്സൈറ്റ് സന്ദർശിക്കുക ↗',
      gal_title: 'ക്രിയേറ്റീവ് പോർട്ട്ഫോളിയോ',
      gal_desc: 'തിരഞ്ഞെടുത്ത കാമ്പെയ്‌ൻ ഗ്രാഫിക്സുകളും ഡിസൈനുകളും.',
      sk_eyebrow: 'പ്രധാന കഴിവുകൾ',
      sk_title: 'സ്കില്ലുകളും ടൂളുകളും',
      sk_desc: 'നേരിട്ടുള്ള കാമ്പെയ്‌ൻ നടത്തിപ്പിലും ബിസിനസ് പ്രവർത്തനങ്ങളിലും നേടിയ അനുഭവം.',
      ops_label: 'ഓഫീസ് അഡ്മിൻ & HR പരിചയം',
      exp_eyebrow: 'കരിയർ പശ്ചാത്തലം',
      exp_title: 'പ്രവൃത്തിപരിചയം',
      exp_desc: 'ഡിജിറ്റൽ മാർക്കറ്റിംഗ്, ഓഫീസ് അഡ്മിനിസ്ട്രേഷൻ, HR കോർഡിനേഷൻ, കസ്റ്റമർ റിലേഷൻസ് എന്നിവയിൽ 6+ വർഷത്തെ പരിചയം.',
      cred_edu: 'വിദ്യാഭ്യാസം',
      cred_certs: 'സർട്ടിഫിക്കറ്റുകളും ഭാഷകളും',
      ins_eyebrow: 'മാർക്കറ്റിംഗ് കുറിപ്പുകൾ',
      ins_title: 'മാർക്കറ്റിംഗ് ഇൻസൈറ്റുകൾ',
      ins_view_all: 'എല്ലാ ഇൻസൈറ്റുകളും കാണുക →',
      ct_eyebrow: 'ബന്ധപ്പെടുക',
      ct_title: 'നിങ്ങളുടെ അടുത്ത കാമ്പെയ്‌നോ ജോലിയോ കുറിച്ച് സംസാരിക്കാം',
      ct_desc: 'കേരളം, UAE, USA, Europe എന്നിവിടങ്ങളിലോ റിമോട്ട് ആയോ അവസരങ്ങൾക്കായി ലഭ്യമാണ്.',
      ct_wa: 'WhatsApp'
    }
  };

  let lang = 'en';
  let csFilter = 'all';
  let galFilter = 'all';
  let chartMetric = 'results';

  const esc = s => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  const t = k => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;
  const fmtINR = n => '₹' + (Number(n) || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const fmtInt = n => (Number(n) || 0).toLocaleString('en-IN');

  const ICONS = {
    target: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg>',
    search: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    chart: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
    layers: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>'
  };

  // Language
  window.setLang = function (l) {
    lang = l === 'ml' ? 'ml' : 'en';
    document.documentElement.lang = lang;
    renderAll();
  };

  // Mobile Menu
  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  window.closeMobileMenu = function () {
    if (!drawer || !menuBtn) return;
    drawer.classList.add('hidden');
    menuBtn.setAttribute('aria-expanded', 'false');
  };
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const opening = drawer.classList.contains('hidden');
      drawer.classList.toggle('hidden', !opening);
      menuBtn.setAttribute('aria-expanded', String(opening));
    });
  }

  // Case study chart toggle
  window.setChartMetric = function (m) {
    chartMetric = m;
    ['results', 'cpl', 'spend'].forEach(k => {
      const el = document.getElementById('metric-' + k);
      if (el) el.classList.toggle('active', k === m);
    });
    renderChart();
  };

  function getFilteredCases() {
    return csFilter === 'all' ? DATA.caseStudies : DATA.caseStudies.filter(c => c.category === csFilter);
  }

  function renderHero() {
    const p = DATA.profile;
    document.getElementById('nav-name').textContent = p.name;
    document.getElementById('hero-name').textContent = p.name;
    document.getElementById('hero-role').textContent = lang === 'ml' ? p.roleMl : p.roleEn;
    document.getElementById('hero-specialties').textContent = lang === 'ml' ? p.specialtiesMl : p.specialtiesEn;
    document.getElementById('hero-intro').textContent = lang === 'ml' ? p.introMl : p.introEn;
    document.getElementById('hero-location').textContent = lang === 'ml' ? p.locationMl : p.locationEn;
    document.getElementById('hero-relocation').textContent = lang === 'ml' ? p.relocationMl : p.relocationEn;
    document.getElementById('cap-years').textContent = p.experienceYears;
    document.getElementById('cap-brands').textContent = p.brandsHandled;

    const waText = encodeURIComponent(
      lang === 'ml'
        ? `ഹലോ ${p.name}, നിങ്ങളുടെ പോർട്ട്ഫോളിയോ കണ്ടു. ഒരു അവസരത്തെക്കുറിച്ച് സംസാരിക്കാം.`
        : `Hi ${p.name}, I reviewed your portfolio and would like to connect.`
    );
    document.getElementById('contact-wa-btn').href = `https://wa.me/${p.whatsapp}?text=${waText}`;
  }

  function renderKPIs() {
    const list = DATA.caseStudies;
    const totalResults = list.reduce((s, c) => s + c.results, 0);
    const totalSpend = list.reduce((s, c) => s + c.spend, 0);
    const blended = totalResults > 0 ? totalSpend / totalResults : 0;
    const formLeads = list.filter(c => c.resultUnitEn === 'Leads').reduce((s, c) => s + c.results, 0);
    const convos = totalResults - formLeads;

    const items = [
      { val: fmtInt(totalResults), lbl: t('kpi_total'), sub: `${formLeads} ${lang === 'ml' ? 'ഫോം ലീഡ്' : 'leads'} + ${convos} ${lang === 'ml' ? 'സംഭാഷണം' : 'conversations'}`, accent: true },
      { val: fmtINR(totalSpend), lbl: t('kpi_spend'), sub: '19–25 Dec 2026' },
      { val: fmtINR(blended), lbl: t('kpi_cpl'), sub: lang === 'ml' ? '5 മേഖലകളുടെ ശരാശരി' : 'Blended average' },
      { val: String(list.length), lbl: t('kpi_sectors'), sub: lang === 'ml' ? 'മൾട്ടി-ക്ലയന്റ് റിപ്പോർട്ട്' : 'Distinct sectors' }
    ];
    document.getElementById('kpi-strip').innerHTML = items.map(it => `
      <div class="kpi-card">
        <div class="kpi-value ${it.accent ? 'accent' : ''}">${esc(it.val)}</div>
        <div class="kpi-label">${esc(it.lbl)}</div>
        <div class="kpi-sub">${esc(it.sub)}</div>
      </div>`).join('');
  }

  function renderCaseFilters() {
    const chips = [{ id: 'all', label: t('all_ind') }];
    DATA.caseStudies.forEach(c => {
      chips.push({ id: c.category, label: lang === 'ml' ? c.industryMl : c.industryEn });
    });
    document.getElementById('cs-filters').innerHTML = chips.map(ch =>
      `<button type="button" class="filter-chip ${csFilter === ch.id ? 'active' : ''}" onclick="window.__filterCases('${esc(ch.id)}')">${esc(ch.label)}</button>`
    ).join('');
  }
  window.__filterCases = function (id) {
    csFilter = id;
    renderCaseFilters();
    renderChart();
    renderCaseCards();
  };

  function renderChart() {
    const list = getFilteredCases();
    const vals = list.map(c => chartMetric === 'results' ? c.results : chartMetric === 'spend' ? c.spend : c.costPerResult);
    const maxVal = Math.max(...vals, 1);
    document.getElementById('cs-chart').innerHTML = list.map((c, idx) => {
      const val = vals[idx];
      const pct = Math.max((val / maxVal) * 100, 4);
      const disp = chartMetric === 'results'
        ? `${fmtInt(val)} ${lang === 'ml' ? c.resultUnitMl : c.resultUnitEn}`
        : fmtINR(val);
      return `
        <div>
          <div class="bar-row-top">
            <span class="bar-name">${esc(lang === 'ml' ? c.industryMl : c.industryEn)}</span>
            <span class="bar-val">${esc(disp)}</span>
          </div>
          <div class="bar-track" role="img" aria-label="${esc(c.industryEn)}: ${esc(disp)}">
            <div class="bar-fill" style="width:${pct.toFixed(1)}%;"></div>
          </div>
        </div>`;
    }).join('');
  }

  function renderCaseCards() {
    const list = getFilteredCases();
    document.getElementById('cs-grid').innerHTML = list.map(c => {
      const title = lang === 'ml' ? c.titleMl : c.titleEn;
      const industry = lang === 'ml' ? c.industryMl : c.industryEn;
      const obj = lang === 'ml' ? c.objectiveMl : c.objectiveEn;
      const unit = lang === 'ml' ? c.resultUnitMl : c.resultUnitEn;
      const strategy = lang === 'ml' ? c.strategyMl : c.strategyEn;
      const learning = lang === 'ml' ? c.learningMl : c.learningEn;
      return `
        <article class="case-card">
          <div>
            <div class="case-top">
              <div>
                <div class="case-industry">${esc(industry)}</div>
                <h3 class="case-title">${esc(title)}</h3>
                <div class="case-obj">${esc(obj)}</div>
              </div>
              <span class="case-duration">${esc(c.duration)}</span>
            </div>

            <div class="case-metrics" style="margin-top:16px;">
              <div>
                <div class="cm-val highlight">${fmtInt(c.results)}</div>
                <div class="cm-lbl">${esc(unit)}</div>
              </div>
              <div>
                <div class="cm-val">${fmtINR(c.costPerResult)}</div>
                <div class="cm-lbl">${esc(t('lbl_cpl'))}</div>
              </div>
              <div>
                <div class="cm-val">${fmtINR(c.spend).replace('.00', '')}</div>
                <div class="cm-lbl">${esc(t('lbl_spend'))}</div>
              </div>
            </div>

            <div class="case-details" style="margin-top:16px;">
              <p><strong>${esc(t('lbl_strategy'))}:</strong> ${esc(strategy)}</p>
              <p><strong>${esc(t('lbl_learning'))}:</strong> ${esc(learning)}</p>
            </div>
          </div>

          <div class="case-footer">
            <div class="case-reach">
              ${c.reach > 0 ? `${esc(t('lbl_reach'))}: ${fmtInt(c.reach)}` : ''}
              ${c.reach > 0 && c.impressions > 0 ? ' · ' : ''}
              ${c.impressions > 0 ? `${esc(t('lbl_impr'))}: ${fmtInt(c.impressions)}` : ''}
            </div>
            <button type="button" class="btn btn-ghost btn-sm" onclick="window.__openCase('${esc(c.id)}')">${esc(t('btn_view_case'))}</button>
          </div>
        </article>`;
    }).join('');
  }

  window.__openCase = function (id) {
    const c = DATA.caseStudies.find(x => x.id === id);
    if (!c) return;
    document.getElementById('cm-industry').textContent = lang === 'ml' ? c.industryMl : c.industryEn;
    document.getElementById('cm-title').textContent = lang === 'ml' ? c.titleMl : c.titleEn;
    document.getElementById('cm-meta').textContent = `${lang === 'ml' ? c.objectiveMl : c.objectiveEn} · ${c.duration}`;
    document.getElementById('cm-body').innerHTML = `
      <div class="modal-metrics">
        <div class="mm-box"><div class="mm-val cyan">${fmtInt(c.results)}</div><div class="mm-lbl">${esc(lang === 'ml' ? c.resultUnitMl : c.resultUnitEn)}</div></div>
        <div class="mm-box"><div class="mm-val">${fmtINR(c.costPerResult)}</div><div class="mm-lbl">${esc(t('lbl_cpl'))}</div></div>
        <div class="mm-box"><div class="mm-val">${fmtINR(c.spend)}</div><div class="mm-lbl">${esc(t('lbl_spend'))}</div></div>
        <div class="mm-box"><div class="mm-val">${c.reach > 0 ? fmtInt(c.reach) : '—'}</div><div class="mm-lbl">${esc(t('lbl_reach'))}</div></div>
      </div>
      <div class="modal-block">
        <h4>${esc(lang === 'ml' ? 'സ്ട്രാറ്റജി & ഒപ്റ്റിമൈസേഷൻ' : 'Strategy & Execution')}</h4>
        <p>${esc(lang === 'ml' ? c.strategyMl : c.strategyEn)}</p>
      </div>
      <div class="modal-block">
        <h4>${esc(lang === 'ml' ? 'ഫലങ്ങൾ' : 'Measured Results')}</h4>
        <p>${esc(lang === 'ml' ? c.resultsSummaryMl : c.resultsSummaryEn)}</p>
        ${c.impressions > 0 ? `<p style="margin-top:6px;">${esc(t('lbl_impr'))}: <strong>${fmtInt(c.impressions)}</strong></p>` : ''}
      </div>
      <div class="modal-block">
        <h4>${esc(lang === 'ml' ? 'പ്രധാന പാഠം' : 'Key Learning')}</h4>
        <p>${esc(lang === 'ml' ? c.learningMl : c.learningEn)}</p>
      </div>
      <div class="confidential-note" style="margin-top:12px;">
        <span>${esc(t('conf_note'))}</span>
      </div>`;
    openModal('case-modal');
  };

  function renderFeaturedAndGallery() {
    const fp = DATA.featuredProject;
    if (fp) {
      document.getElementById('featured-project').innerHTML = `
        <div class="featured-project">
          <div>
            <span class="project-tag">${esc(lang === 'ml' ? fp.roleMl : fp.roleEn)}</span>
            <h3 class="project-title">${esc(lang === 'ml' ? fp.titleMl : fp.titleEn)}</h3>
            <p class="project-desc">${esc(lang === 'ml' ? fp.contributionMl : fp.contributionEn)}</p>
            <a href="${esc(fp.url)}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">${esc(t('btn_visit'))}</a>
          </div>
          <a href="${esc(fp.url)}" target="_blank" rel="noopener" class="project-tile">
            <div class="project-tile-name">SCILINTA</div>
            <div class="project-tile-sub">Premium Menstrual Hygiene Solutions</div>
            <div class="project-tile-url">scilinta.com ↗</div>
          </a>
        </div>`;
    }

    // Only show Creative Gallery when REAL artwork images exist (zero empty slots publicly!)
    const validDesigns = (DATA.designs || []).filter(d => d && d.imageUrl && String(d.imageUrl).trim() !== '');
    const wrap = document.getElementById('creative-gallery-section');
    if (!validDesigns.length) {
      wrap.style.display = 'none';
      return;
    }
    wrap.style.display = 'block';

    const cats = ['all', ...Array.from(new Set(validDesigns.map(d => d.category).filter(Boolean)))];
    const filterEl = document.getElementById('gallery-filters');
    filterEl.innerHTML = cats.length > 1
      ? cats.map(ct => `<button type="button" class="filter-chip ${galFilter === ct ? 'active' : ''}" onclick="window.__filterGallery('${esc(ct)}')">${esc(ct === 'all' ? t('all_cat') : ct)}</button>`).join('')
      : '';

    const shown = galFilter === 'all' ? validDesigns : validDesigns.filter(d => d.category === galFilter);
    document.getElementById('gallery-grid').innerHTML = shown.map(d => {
      const title = lang === 'ml' ? (d.titleMl || d.titleEn) : d.titleEn;
      const meta = d.contribution || d.objective || d.category || '';
      return `
        <button type="button" class="gallery-item" onclick="window.__openLightbox('${esc(d.id)}')">
          <div class="gallery-thumb"><img src="${esc(d.imageUrl)}" alt="${esc(title)}" loading="lazy" /></div>
          <div class="gallery-caption">
            <div class="gallery-title">${esc(title)}</div>
            <div class="gallery-meta">${esc(meta)}</div>
          </div>
        </button>`;
    }).join('');
  }
  window.__filterGallery = function (ct) { galFilter = ct; renderFeaturedAndGallery(); };
  window.__openLightbox = function (id) {
    const d = (DATA.designs || []).find(x => x.id === id);
    if (!d || !d.imageUrl) return;
    document.getElementById('lb-title').textContent = lang === 'ml' ? (d.titleMl || d.titleEn) : d.titleEn;
    document.getElementById('lb-meta').textContent = [d.objective, d.contribution].filter(Boolean).join(' · ');
    document.getElementById('lb-body').innerHTML = `<img src="${esc(d.imageUrl)}" alt="${esc(d.titleEn)}" style="max-height:74vh;width:auto;border-radius:8px;" />`;
    openModal('lightbox-modal');
  };

  function renderSkills() {
    document.getElementById('skills-grid').innerHTML = DATA.skillGroups.map(g => `
      <div class="skill-card">
        <div class="skill-card-head">
          <div class="skill-icon" aria-hidden="true">${ICONS[g.icon] || ICONS.target}</div>
          <h3>${esc(lang === 'ml' ? g.titleMl : g.titleEn)}</h3>
        </div>
        <ul class="skill-list">
          ${g.items.map(item => `<li class="skill-pill">${esc(item)}</li>`).join('')}
        </ul>
      </div>`).join('');

    document.getElementById('ops-strip').innerHTML = `
      <div class="ops-label">${esc(t('ops_label'))}</div>
      <div class="ops-meta">${esc(DATA.opsFoundation.join(' · '))}</div>`;
  }

  function renderExperience() {
    document.getElementById('exp-timeline').innerHTML = DATA.experience.map(e => `
      <article class="tl-item ${e.current ? 'is-current' : ''}">
        <div class="tl-head">
          <div>
            <h3 class="tl-role">${esc(lang === 'ml' ? e.roleMl : e.roleEn)}</h3>
            <div class="tl-company">${esc(e.company)}</div>
          </div>
          <span class="tl-period">${esc(e.period)}</span>
        </div>
        <div class="tl-place">${esc(e.location)}</div>
        <ul class="tl-points">
          ${(lang === 'ml' ? e.pointsMl : e.pointsEn).map(pt => `<li>${esc(pt)}</li>`).join('')}
        </ul>
      </article>`).join('');

    document.getElementById('cred-grid').innerHTML = `
      <div class="cred-card">
        <div class="cred-title">${esc(t('cred_edu'))}</div>
        ${DATA.education.map(ed => `
          <div class="edu-row">
            <div class="edu-deg">${esc(ed.degree)}</div>
            <div class="edu-meta">${esc(ed.school)} · ${esc(ed.period)} · ${esc(ed.score)}</div>
          </div>`).join('')}
      </div>
      <div class="cred-card">
        <div class="cred-title">${esc(t('cred_certs'))}</div>
        <ul class="skill-list" style="margin-bottom:14px;">
          ${DATA.certifications.map(c => `<li class="skill-pill">${esc(c)}</li>`).join('')}
        </ul>
        <div class="edu-meta">${esc(DATA.languages.join(' · '))}</div>
      </div>`;
  }

  function renderInsightsTeaser() {
    const items = (DATA.insights || []).slice(0, 3);
    document.getElementById('insights-teaser').innerHTML = items.map(it => `
      <article class="insight-card">
        <div>
          <div class="insight-meta">
            <span class="insight-tag">${esc(it.tag)}</span>
            <span>${esc(it.date)}</span>
          </div>
          <h3 class="insight-title">${esc(lang === 'ml' ? it.titleMl : it.titleEn)}</h3>
          <p class="insight-summary" style="margin-top:8px;">${esc(lang === 'ml' ? it.summaryMl : it.summaryEn)}</p>
        </div>
        <a href="insights.html" style="font-size:13px;font-weight:600;">${lang === 'ml' ? 'ഇൻസൈറ്റുകളിൽ വായിക്കുക →' : 'Read in Insights →'}</a>
      </article>`).join('');
  }

  function renderContact() {
    const p = DATA.profile;
    const rows = [
      { lbl: 'Email', val: p.email, href: `mailto:${p.email}` },
      { lbl: 'Phone / WhatsApp', val: p.phone, href: `tel:${p.phone.replace(/\s+/g, '')}` },
      { lbl: 'LinkedIn', val: p.linkedin.replace(/^https?:\/\/(www\.)?/, ''), href: p.linkedin }
    ];
    if (p.facebook) rows.push({ lbl: 'Facebook', val: p.facebook.replace(/^https?:\/\/(www\.)?/, ''), href: p.facebook });
    if (p.youtube) rows.push({ lbl: 'YouTube', val: p.youtube.replace(/^https?:\/\/(www\.)?/, ''), href: p.youtube });
    if (p.blog) rows.push({ lbl: 'Blog (Sportset Malayalam)', val: p.blog.replace(/^https?:\/\/(www\.)?/, ''), href: p.blog });

    document.getElementById('contact-links').innerHTML = rows.map(r => `
      <a href="${esc(r.href)}" target="${r.href.startsWith('http') ? '_blank' : '_self'}" rel="noopener" class="contact-item">
        <div>
          <div class="contact-item-lbl">${esc(r.lbl)}</div>
          <div class="contact-item-val">${esc(r.val)}</div>
        </div>
        <span style="color:var(--accent-secondary);font-weight:700;" aria-hidden="true">↗</span>
      </a>`).join('');
  }

  // Modal helpers + Escape key close
  function openModal(id) {
    document.getElementById(id).classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
  window.closeModal = function (id) {
    document.getElementById(id).classList.add('hidden');
    document.body.style.overflow = '';
  };
  document.querySelectorAll('.modal-backdrop').forEach(el => {
    el.addEventListener('click', ev => { if (ev.target === el) window.closeModal(el.id); });
  });
  document.addEventListener('keydown', ev => {
    if (ev.key === 'Escape') {
      ['case-modal', 'lightbox-modal'].forEach(id => {
        const el = document.getElementById(id);
        if (el && !el.classList.contains('hidden')) window.closeModal(id);
      });
      window.closeMobileMenu();
    }
  });

  // Subtle scroll reveal
  function initReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('in-view'));
      return;
    }
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in-view'); obs.unobserve(e.target); }
      });
    }, { threshold: 0.08 });
    els.forEach(el => obs.observe(el));
  }

  function renderAll() {
    document.getElementById('lang-en').classList.toggle('active', lang === 'en');
    document.getElementById('lang-ml').classList.toggle('active', lang === 'ml');
    document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t(el.getAttribute('data-i18n')));
    renderHero();
    renderKPIs();
    renderCaseFilters();
    renderChart();
    renderCaseCards();
    renderFeaturedAndGallery();
    renderSkills();
    renderExperience();
    renderInsightsTeaser();
    renderContact();
  }

  renderAll();
  initReveal();
})();

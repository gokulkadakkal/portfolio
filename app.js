/**
 * Gokul G — Public Portfolio Interactive Logic
 * Pure public view: zero admin controls, zero frontend auth, exact metric labels.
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
      cap_years: 'Total Work Exp.',
      cap_mkt: 'Digital Mktg Exp.',
      cap_brands: 'Agency Brands*',
      cap_note: '*Client accounts handled at MultySense Associates since Oct 2026.',
      cs_eyebrow: 'Selected Work · Meta Ads',
      cs_title: 'Campaign Case Studies',
      cs_desc: 'Three prioritized Meta Ads lead-generation case studies (19–25 Dec 2026), plus two additional sector snapshots. Form leads and messaging conversations are labeled separately — zero fabricated figures.',
      kpi_leads: 'Form Leads (5 Sectors)',
      kpi_conv: 'Messaging Conversations',
      kpi_spend: 'Total Ad Spend (7 Days)',
      kpi_featured_cpl: 'Featured 3 Avg Cost / Lead',
      chart_title: '7-Day Performance Comparison',
      chart_sub: 'Reported period: 19–25 Dec 2026 · Blue: Form Leads · Cyan: Conversations',
      m_results: 'Results',
      m_cpl: 'Cost / Result',
      m_spend: 'Ad Spend',
      feat_3: 'Featured 3',
      all_ind: 'All 5 Sectors',
      all_cat: 'All Work',
      lbl_spend: 'Ad Spend',
      lbl_reach: 'Reach',
      lbl_impr: 'Impressions',
      lbl_strategy: 'Strategy',
      lbl_learning: 'Key Learning',
      btn_view_case: 'View Case Study →',
      conf_note: 'All client names, logos, ad account IDs, and campaign screenshots are kept strictly confidential. Form leads (Cost / Lead) and messaging conversations (Cost / Conversation) are reported separately.',
      proj_eyebrow: 'Digital Projects & Creatives',
      proj_title: 'Featured Website Project',
      proj_desc: 'Real brand work delivered collaboratively with my team.',
      btn_visit: 'Visit Live Website ↗',
      gal_title: 'Creative Portfolio',
      gal_desc: 'Click any creative to open the full-size preview (supports Next / Previous navigation).',
      preview_cue: 'Preview full size ↗',
      sk_eyebrow: 'Core Capabilities',
      sk_title: 'Skills & Tools',
      sk_desc: 'Practical strengths grounded in hands-on campaign delivery, reporting, and business operations.',
      ops_label: 'Operations & HR Foundation',
      exp_eyebrow: 'Career Background',
      exp_title: 'Experience',
      exp_desc: '6+ years total work experience across Office Administration, HR Coordination, and Digital Marketing — including 3+ years of social media and creative execution, and dedicated multi-client paid ads at MultySense Associates since Oct 2026.',
      cred_edu: 'Education',
      cred_certs: 'Certifications & Languages',
      ins_eyebrow: 'Notes & Industry Updates',
      ins_title: 'Marketing Insights',
      ins_view_all: 'View All Insights →',
      ct_eyebrow: 'Get In Touch',
      ct_title: "Let's Discuss Your Next Campaign or Role",
      ct_desc: 'Available for Digital Marketing, Meta Ads, Performance Reporting, Operations, and HR Coordination opportunities in Kerala, UAE, USA, Europe, or remote.',
      ct_wa: 'WhatsApp',
      inq_title: 'Quick Inquiry',
      inq_note: 'Fill in the details and your message will open in WhatsApp, ready to send.',
      inq_name: 'Your name',
      inq_company: 'Business / company',
      inq_need: "I'm interested in",
      inq_need_ph: 'Select an option',
      inq_need_meta: 'Meta Ads / lead generation',
      inq_need_seo: 'SEO / content',
      inq_need_creative: 'Creative campaign graphics',
      inq_need_role: 'Job / full-time role',
      inq_need_other: 'Something else',
      inq_msg: 'Message',
      inq_submit: 'Send via WhatsApp',
      inq_error: 'Please enter your name and a message.'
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
      cap_years: 'ആകെ പരിചയം',
      cap_mkt: 'മാർക്കറ്റിംഗ്',
      cap_brands: 'ബ്രാൻഡുകൾ*',
      cap_note: '*Oct 2026 മുതൽ MultySense Associates-ൽ മാനേജ് ചെയ്ത ക്ലയന്റ് അക്കൗണ്ടുകൾ.',
      cs_eyebrow: 'പ്രധാന വർക്കുകൾ · Meta Ads',
      cs_title: 'കാമ്പെയ്‌ൻ കേസ് സ്റ്റഡികൾ',
      cs_desc: '19–25 Dec 2026-ലെ പ്രധാന 3 ലീഡ് ജനറേഷൻ കേസ് സ്റ്റഡികളും മറ്റ് 2 മേഖലകളും. ഫോം ലീഡുകളും മെസ്സേജിംഗ് സംഭാഷണങ്ങളും വേർതിരിച്ചാണ് കാണിക്കുന്നത്.',
      kpi_leads: 'ഫോം ലീഡുകൾ (5 മേഖല)',
      kpi_conv: 'മെസ്സേജിംഗ് സംഭാഷണങ്ങൾ',
      kpi_spend: 'ആകെ ചെലവ് (7 ദിവസം)',
      kpi_featured_cpl: 'പ്രധാന 3 ശരാശരി / ലീഡ്',
      chart_title: '7 ദിവസത്തെ പെർഫോമൻസ് താരതമ്യം',
      chart_sub: 'കാലാവധി: 19–25 Dec 2026 · നീല: ഫോം ലീഡ് · സയാൻ: സംഭാഷണം',
      m_results: 'റിസൾട്ടുകൾ',
      m_cpl: 'ഒന്നിനുള്ള നിരക്ക്',
      m_spend: 'ആകെ ചെലവ്',
      feat_3: 'പ്രധാന 3',
      all_ind: 'എല്ലാ 5 മേഖലകളും',
      all_cat: 'എല്ലാം',
      lbl_spend: 'ആകെ ചെലവ്',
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
      gal_desc: 'വലുതായി കാണാൻ ഏതെങ്കിലും ഡിസൈനിൽ ക്ലിക്ക് ചെയ്യുക.',
      preview_cue: 'വലുതായി കാണുക ↗',
      sk_eyebrow: 'പ്രധാന കഴിവുകൾ',
      sk_title: 'സ്കില്ലുകളും ടൂളുകളും',
      sk_desc: 'നേരിട്ടുള്ള കാമ്പെയ്‌ൻ നടത്തിപ്പിലും ബിസിനസ് പ്രവർത്തനങ്ങളിലും നേടിയ അനുഭവം.',
      ops_label: 'ഓഫീസ് അഡ്മിൻ & HR പരിചയം',
      exp_eyebrow: 'കരിയർ പശ്ചാത്തലം',
      exp_title: 'പ്രവൃത്തിപരിചയം',
      exp_desc: 'ഓഫീസ് അഡ്മിനിസ്ട്രേഷൻ, HR കോർഡിനേഷൻ, ഡിജിറ്റൽ മാർക്കറ്റിംഗ് എന്നിവയിലായി 6+ വർഷത്തെ ആകെ പ്രവൃത്തിപരിചയം (അതിൽ 3+ വർഷം സോഷ്യൽ മീഡിയ & ക്രിയേറ്റീവ്; Oct 2026 മുതൽ MultySense-ൽ പെയ്ഡ് ആഡ്സ്).',
      cred_edu: 'വിദ്യാഭ്യാസം',
      cred_certs: 'സർട്ടിഫിക്കറ്റുകളും ഭാഷകളും',
      ins_eyebrow: 'മാർക്കറ്റിംഗ് കുറിപ്പുകൾ',
      ins_title: 'മാർക്കറ്റിംഗ് ഇൻസൈറ്റുകൾ',
      ins_view_all: 'എല്ലാ ഇൻസൈറ്റുകളും കാണുക →',
      ct_eyebrow: 'ബന്ധപ്പെടുക',
      ct_title: 'നിങ്ങളുടെ അടുത്ത കാമ്പെയ്‌നോ ജോലിയോ കുറിച്ച് സംസാരിക്കാം',
      ct_desc: 'കേരളം, UAE, USA, Europe എന്നിവിടങ്ങളിലോ റിമോട്ട് ആയോ അവസരങ്ങൾക്കായി ലഭ്യമാണ്.',
      ct_wa: 'WhatsApp',
      inq_title: 'ചെറിയ അന്വേഷണം',
      inq_note: 'വിവരങ്ങൾ നൽകുക; നിങ്ങളുടെ സന്ദേശം WhatsApp-ൽ തയ്യാറായി തുറക്കും.',
      inq_name: 'നിങ്ങളുടെ പേര്',
      inq_company: 'ബിസിനസ് / കമ്പനി',
      inq_need: 'എനിക്ക് താല്പര്യം',
      inq_need_ph: 'ഒന്ന് തിരഞ്ഞെടുക്കുക',
      inq_need_meta: 'Meta Ads / ലീഡ് ജനറേഷൻ',
      inq_need_seo: 'SEO / കണ്ടന്റ്',
      inq_need_creative: 'ക്രിയേറ്റീവ് കാമ്പെയ്ൻ ഗ്രാഫിക്സ്',
      inq_need_role: 'ജോലി / ഫുൾ-ടൈം റോൾ',
      inq_need_other: 'മറ്റുള്ളവ',
      inq_msg: 'സന്ദേശം',
      inq_submit: 'WhatsApp വഴി അയയ്ക്കുക',
      inq_error: 'പേരും സന്ദേശവും നൽകുക.'
    }
  };

  let lang = 'en';
  let csFilter = 'featured'; // Default: prioritize the 3 strongest Lead Generation case studies!
  let galFilter = 'all';
  let chartMetric = 'results';
  let lbIndex = 0;
  let lbList = [];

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

  window.setChartMetric = function (m) {
    chartMetric = m;
    ['results', 'cpl', 'spend'].forEach(k => {
      const el = document.getElementById('metric-' + k);
      if (el) el.classList.toggle('active', k === m);
    });
    renderChart();
  };

  function getFilteredCases() {
    if (csFilter === 'featured') return DATA.caseStudies.filter(c => c.featured);
    if (csFilter === 'all') return DATA.caseStudies;
    return DATA.caseStudies.filter(c => c.category === csFilter);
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
    document.getElementById('cap-mkt').textContent = p.marketingYears || '3+';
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
    const formLeadsList = list.filter(c => c.resultType === 'lead');
    const convList = list.filter(c => c.resultType === 'conversation');
    const totalFormLeads = formLeadsList.reduce((s, c) => s + c.results, 0);
    const totalConvos = convList.reduce((s, c) => s + c.results, 0);
    const totalSpend = list.reduce((s, c) => s + c.spend, 0);

    const feat = list.filter(c => c.featured);
    const featLeads = feat.reduce((s, c) => s + c.results, 0);
    const featSpend = feat.reduce((s, c) => s + c.spend, 0);
    const featAvgCpl = featLeads > 0 ? featSpend / featLeads : 0;

    const items = [
      { val: fmtInt(totalFormLeads), lbl: t('kpi_leads'), sub: lang === 'ml' ? 'ഇൻസ്റ്റന്റ് ഫോം ലീഡുകൾ മാത്രം' : 'Instant Form leads only', accent: false },
      { val: fmtInt(totalConvos), lbl: t('kpi_conv'), sub: lang === 'ml' ? 'ആരോഗ്യ മേഖല (₹81.20 / ചാറ്റ്)' : 'Healthcare chat (₹81.20 / conv.)', accent: true },
      { val: fmtINR(totalSpend), lbl: t('kpi_spend'), sub: '19–25 Dec 2026' },
      { val: fmtINR(featAvgCpl), lbl: t('kpi_featured_cpl'), sub: `${fmtInt(featLeads)} ${lang === 'ml' ? 'ഫോം ലീഡുകൾ' : 'form leads'}` }
    ];
    document.getElementById('kpi-strip').innerHTML = items.map(it => `
      <div class="kpi-card">
        <div class="kpi-value ${it.accent ? 'accent' : ''}">${esc(it.val)}</div>
        <div class="kpi-label">${esc(it.lbl)}</div>
        <div class="kpi-sub">${esc(it.sub)}</div>
      </div>`).join('');
  }

  function renderCaseFilters() {
    const chips = [
      { id: 'featured', label: t('feat_3') },
      { id: 'all', label: t('all_ind') }
    ];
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
      const isConv = c.resultType === 'conversation';
      let disp;
      if (chartMetric === 'results') {
        disp = `${fmtInt(val)} ${lang === 'ml' ? c.resultUnitMl : c.resultUnitEn}`;
      } else if (chartMetric === 'spend') {
        disp = fmtINR(val);
      } else {
        disp = `${fmtINR(val)} / ${isConv ? (lang === 'ml' ? 'ചാറ്റ്' : 'conv.') : (lang === 'ml' ? 'ലീഡ്' : 'lead')}`;
      }
      return `
        <div>
          <div class="bar-row-top">
            <span class="bar-name">${esc(lang === 'ml' ? c.industryMl : c.industryEn)}</span>
            <span class="bar-val">${esc(disp)}</span>
          </div>
          <div class="bar-track" role="img" aria-label="${esc(c.industryEn)}: ${esc(disp)}">
            <div class="bar-fill ${isConv ? 'is-conv' : ''}" style="width:${pct.toFixed(1)}%;"></div>
          </div>
        </div>`;
    }).join('');
  }

  function renderCaseCards() {
    const list = getFilteredCases();
    const grid = document.getElementById('cs-grid');
    grid.classList.toggle('cols-3', list.length === 3);
    grid.innerHTML = list.map(c => {
      const title = lang === 'ml' ? c.titleMl : c.titleEn;
      const industry = lang === 'ml' ? c.industryMl : c.industryEn;
      const obj = lang === 'ml' ? c.objectiveMl : c.objectiveEn;
      const unit = lang === 'ml' ? c.resultUnitMl : c.resultUnitEn;
      const costLbl = lang === 'ml' ? c.costLabelMl : c.costLabelEn;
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
                <div class="cm-val ${c.resultType === 'conversation' ? 'highlight' : ''}">${fmtInt(c.results)}</div>
                <div class="cm-lbl">${esc(unit)}</div>
              </div>
              <div>
                <div class="cm-val">${fmtINR(c.costPerResult)}</div>
                <div class="cm-lbl">${esc(costLbl)}</div>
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
        <div class="mm-box"><div class="mm-val">${fmtINR(c.costPerResult)}</div><div class="mm-lbl">${esc(lang === 'ml' ? c.costLabelMl : c.costLabelEn)}</div></div>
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

  function getValidDesigns() {
    return (DATA.designs || []).filter(d => d && d.imageUrl && String(d.imageUrl).trim() !== '');
  }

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

    const validDesigns = getValidDesigns();
    const wrap = document.getElementById('creative-gallery-section');
    if (!validDesigns.length) {
      wrap.style.display = 'none';
      return;
    }
    wrap.style.display = 'block';

    const cats = ['all', ...Array.from(new Set(validDesigns.map(d => d.category).filter(Boolean)))];
    document.getElementById('gallery-filters').innerHTML = cats.length > 1
      ? cats.map(ct => `<button type="button" class="filter-chip ${galFilter === ct ? 'active' : ''}" onclick="window.__filterGallery('${esc(ct)}')">${esc(ct === 'all' ? t('all_cat') : ct)}</button>`).join('')
      : '';

    lbList = galFilter === 'all' ? validDesigns : validDesigns.filter(d => d.category === galFilter);
    document.getElementById('gallery-grid').innerHTML = lbList.map((d, idx) => {
      const title = lang === 'ml' ? (d.titleMl || d.titleEn) : d.titleEn;
      const meta = d.contribution || d.objective || d.category || '';
      return `
        <button type="button" class="gallery-item" onclick="window.__openLightbox(${idx})">
          <div class="gallery-thumb"><img src="${esc(d.imageUrl)}" alt="${esc(title)}" loading="lazy" /></div>
          <div class="gallery-caption">
            <div class="gallery-title">${esc(title)}</div>
            <div class="gallery-meta">${esc(meta)}</div>
            <span class="gallery-preview-cue">${esc(t('preview_cue'))}</span>
          </div>
        </button>`;
    }).join('');
  }
  window.__filterGallery = function (ct) { galFilter = ct; renderFeaturedAndGallery(); };

  function paintLightbox() {
    const d = lbList[lbIndex];
    if (!d) return;
    document.getElementById('lb-title').textContent = lang === 'ml' ? (d.titleMl || d.titleEn) : d.titleEn;
    document.getElementById('lb-meta').textContent = [d.objective, d.contribution].filter(Boolean).join(' · ');
    document.getElementById('lb-body').innerHTML = `<img src="${esc(d.imageUrl)}" alt="${esc(d.titleEn)}" style="max-height:70vh;width:auto;border-radius:8px;" />`;
    const countEl = document.getElementById('lb-count');
    if (countEl) countEl.textContent = `${lbIndex + 1} / ${lbList.length}`;
    const prevBtn = document.getElementById('lb-prev');
    const nextBtn = document.getElementById('lb-next');
    if (prevBtn) prevBtn.disabled = lbList.length <= 1;
    if (nextBtn) nextBtn.disabled = lbList.length <= 1;
  }
  window.__openLightbox = function (index) {
    if (!lbList.length) return;
    lbIndex = index;
    paintLightbox();
    openModal('lightbox-modal');
  };
  window.__stepLightbox = function (dir) {
    if (!lbList.length) return;
    lbIndex = (lbIndex + dir + lbList.length) % lbList.length;
    paintLightbox();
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
    if (p.youtube) rows.push({ lbl: 'YouTube (Sportset Malayalam)', val: 'youtube.com/@sportsetmalayalam', href: p.youtube });

    document.getElementById('contact-links').innerHTML = rows.map(r => `
      <a href="${esc(r.href)}" target="${r.href.startsWith('http') ? '_blank' : '_self'}" rel="noopener" class="contact-item">
        <div>
          <div class="contact-item-lbl">${esc(r.lbl)}</div>
          <div class="contact-item-val">${esc(r.val)}</div>
        </div>
        <span style="color:var(--accent-primary);font-weight:700;" aria-hidden="true">↗</span>
      </a>`).join('');
  }

  function initInquiryForm() {
    const form = document.getElementById('inquiry-form');
    if (!form) return;
    const errEl = document.getElementById('inquiry-error');
    form.addEventListener('submit', ev => {
      ev.preventDefault();
      const fd = new FormData(form);
      const name = (fd.get('name') || '').toString().trim();
      const message = (fd.get('message') || '').toString().trim();
      if (!name || !message) {
        errEl.textContent = t('inq_error');
        errEl.hidden = false;
        return;
      }
      errEl.hidden = true;
      const needSel = form.elements['need'];
      const needTxt = needSel.value ? needSel.options[needSel.selectedIndex].text : '';
      const company = (fd.get('company') || '').toString().trim();
      const lines = [
        `Name: ${name}`,
        company ? `Business: ${company}` : null,
        needTxt ? `Interested in: ${needTxt}` : null,
        `Message: ${message}`
      ].filter(Boolean).join('\n');
      const url = `https://wa.me/${DATA.profile.whatsapp}?text=${encodeURIComponent(lines)}`;
      window.open(url, '_blank', 'noopener');
    });
  }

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
    const lbOpen = !document.getElementById('lightbox-modal').classList.contains('hidden');
    if (lbOpen && ev.key === 'ArrowRight') { window.__stepLightbox(1); return; }
    if (lbOpen && ev.key === 'ArrowLeft') { window.__stepLightbox(-1); return; }
    if (ev.key === 'Escape') {
      ['case-modal', 'lightbox-modal'].forEach(id => {
        const el = document.getElementById(id);
        if (el && !el.classList.contains('hidden')) window.closeModal(id);
      });
      window.closeMobileMenu();
    }
  });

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
    }, { threshold: 0.06 });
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
  initInquiryForm();
  initReveal();
})();

/**
 * Separate Local Data Builder (admin.html)
 * --------------------------------------------------------------------
 * Produces a downloadable data.js snapshot for static GitHub Pages.
 * NOT linked from index.html. Does NOT claim frontend security or store
 * private inquiries. Keep confidential client info out of exported files.
 */
(function () {
  let model = JSON.parse(JSON.stringify(window.PORTFOLIO_DATA || {}));

  const esc = s => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(window._t);
    window._t = setTimeout(() => el.classList.add('hidden'), 2600);
  }

  function render() {
    const p = model.profile;
    document.getElementById('admin-root').innerHTML = `
      <div class="admin-card">
        <h2 style="font-size:20px;margin-bottom:14px;">Profile &amp; Verified Links</h2>
        <div class="form-grid two">
          <div><label class="field-label">Name</label><input id="f-name" class="input" value="${esc(p.name)}" /></div>
          <div><label class="field-label">Role</label><input id="f-role" class="input" value="${esc(p.roleEn)}" /></div>
          <div><label class="field-label">Email</label><input id="f-email" class="input" value="${esc(p.email)}" /></div>
          <div><label class="field-label">Phone</label><input id="f-phone" class="input" value="${esc(p.phone)}" /></div>
          <div><label class="field-label">LinkedIn URL</label><input id="f-li" class="input" value="${esc(p.linkedin)}" /></div>
          <div><label class="field-label">YouTube URL</label><input id="f-yt" class="input" value="${esc(p.youtube || '')}" /></div>
        </div>
        <div style="margin-top:14px;">
          <label class="field-label">Short Introduction</label>
          <textarea id="f-intro" rows="2" class="input">${esc(p.introEn)}</textarea>
        </div>
        <button type="button" class="btn btn-primary btn-sm" style="margin-top:14px;" onclick="window.__applyProfile()">Apply Profile Changes</button>
      </div>

      <div class="admin-card">
        <h2 style="font-size:20px;margin-bottom:10px;">Case Studies (${model.caseStudies.length})</h2>
        <div class="form-grid two">
          <input id="c-title" class="input" placeholder="Campaign Title (NO client name)" />
          <input id="c-ind" class="input" placeholder="Industry (e.g. Real Estate)" />
          <input id="c-res" type="number" class="input" placeholder="Leads / Results" />
          <input id="c-spend" type="number" step="0.01" class="input" placeholder="Ad Spend (₹)" />
          <input id="c-dur" class="input" placeholder="Duration (e.g. 7 Days)" />
          <input id="c-obj" class="input" placeholder="Objective (e.g. Lead Generation)" />
        </div>
        <button type="button" class="btn btn-secondary btn-sm" style="margin-top:12px;" onclick="window.__addCase()">+ Add Case Study</button>
        ${model.caseStudies.map((c, idx) => `
          <div class="admin-row">
            <div><strong>${esc(c.titleEn)}</strong><div style="font-size:12px;color:var(--text-muted);">${c.results} ${esc(c.resultUnitEn)} · ₹${c.spend} · ₹${c.costPerResult}/result</div></div>
            <button type="button" class="btn btn-ghost btn-sm" onclick="window.__rmCase(${idx})">Remove</button>
          </div>`).join('')}
      </div>

      <div class="admin-card">
        <h2 style="font-size:20px;margin-bottom:10px;">Creative Gallery Items (${(model.designs || []).length})</h2>
        <p style="font-size:13px;color:var(--text-muted);margin-bottom:12px;">Upload image files into the repository <code>images/</code> folder, then reference them here (e.g. <code>images/poster.jpg</code>).</p>
        <div class="form-grid two">
          <input id="d-title" class="input" placeholder="Design Title" />
          <input id="d-cat" class="input" placeholder="Category (e.g. Social Media)" />
          <input id="d-url" class="input" placeholder="Image path (images/your-file.jpg)" />
          <input id="d-obj" class="input" placeholder="Design Objective / Contribution" />
        </div>
        <button type="button" class="btn btn-secondary btn-sm" style="margin-top:12px;" onclick="window.__addDesign()">+ Add Design Entry</button>
        ${(model.designs || []).map((d, idx) => `
          <div class="admin-row">
            <div><strong>${esc(d.titleEn)}</strong><div style="font-size:12px;color:var(--text-muted);">${esc(d.category)} · ${esc(d.imageUrl)}</div></div>
            <button type="button" class="btn btn-ghost btn-sm" onclick="window.__rmDesign(${idx})">Remove</button>
          </div>`).join('')}
      </div>

      <div class="admin-card">
        <h2 style="font-size:20px;margin-bottom:10px;">Export Updated data.js</h2>
        <p style="font-size:13.5px;color:var(--text-muted);margin-bottom:14px;">Review carefully to make sure no confidential client names or private credentials are included, then replace <code>data.js</code> in GitHub.</p>
        <button type="button" class="btn btn-primary" onclick="window.__downloadDataJs()">Download data.js</button>
      </div>`;
  }

  window.__applyProfile = function () {
    const p = model.profile;
    p.name = document.getElementById('f-name').value.trim() || p.name;
    p.roleEn = document.getElementById('f-role').value.trim() || p.roleEn;
    p.email = document.getElementById('f-email').value.trim();
    p.phone = document.getElementById('f-phone').value.trim();
    p.linkedin = document.getElementById('f-li').value.trim();
    p.youtube = document.getElementById('f-yt').value.trim();
    p.introEn = document.getElementById('f-intro').value.trim();
    toast('Profile staged — download data.js to publish.');
  };

  window.__addCase = function () {
    const title = document.getElementById('c-title').value.trim();
    const res = Number(document.getElementById('c-res').value) || 0;
    const spend = Number(document.getElementById('c-spend').value) || 0;
    if (!title || res <= 0) return toast('Provide title and lead count.');
    const ind = document.getElementById('c-ind').value.trim() || 'General';
    model.caseStudies.unshift({
      id: 'cs-' + Date.now(),
      titleEn: title, titleMl: title,
      industryEn: ind, industryMl: ind,
      category: ind.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      objectiveEn: document.getElementById('c-obj').value.trim() || 'Lead Generation',
      objectiveMl: 'ലീഡ് ജനറേഷൻ',
      duration: document.getElementById('c-dur').value.trim() || '7 Days',
      spend, results: res,
      resultUnitEn: 'Leads', resultUnitMl: 'ലീഡുകൾ',
      costPerResult: Number((spend / res).toFixed(2)),
      impressions: 0, reach: 0,
      strategyEn: 'Add campaign strategy notes here.',
      strategyMl: 'കാമ്പെയ്‌ൻ സ്ട്രാറ്റജി ഇവിടെ ചേർക്കുക.',
      resultsSummaryEn: `Generated ${res} leads on ₹${spend.toFixed(2)} spend.`,
      resultsSummaryMl: `₹${spend.toFixed(2)} ചെലവിൽ ${res} ലീഡുകൾ ലഭിച്ചു.`,
      learningEn: 'Add key campaign learning here.',
      learningMl: 'പ്രധാന പാഠം ഇവിടെ ചേർക്കുക.'
    });
    render();
    toast('Case study added.');
  };
  window.__rmCase = i => { model.caseStudies.splice(i, 1); render(); };

  window.__addDesign = function () {
    const title = document.getElementById('d-title').value.trim();
    const url = document.getElementById('d-url').value.trim();
    if (!title || !url) return toast('Provide design title and image path.');
    model.designs.push({
      id: 'dg-' + Date.now(),
      titleEn: title, titleMl: title,
      category: document.getElementById('d-cat').value.trim() || 'Social Media',
      objective: document.getElementById('d-obj').value.trim(),
      contribution: 'Canva Design',
      imageUrl: url
    });
    render();
    toast('Design entry added.');
  };
  window.__rmDesign = i => { model.designs.splice(i, 1); render(); };

  window.__downloadDataJs = function () {
    const content = '/** Generated locally via admin.html — commit to GitHub to publish */\nwindow.PORTFOLIO_DATA = ' + JSON.stringify(model, null, 2) + ';\n';
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([content], { type: 'application/javascript' }));
    a.download = 'data.js';
    a.click();
    toast('Downloaded data.js');
  };

  render();
})();

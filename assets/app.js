/* Builds every page from site.config.js. You should not need to edit this file. */
{
const S = window.SITE;
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const img = n => n.includes('/') ? n : `img/${n}.jpg`;
const page = document.body.dataset.page || 'home';
const tel = `tel:${S.phoneLink}`, sms = `sms:${S.phoneLink}`;
const icon = {
  call: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z"/></svg>',
  text: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z"/></svg>'
};

// Brand colors and font
const r = document.documentElement.style, c = S.colors;
[['bg',c.bg],['card',c.card],['line',c.line],['mute',c.mute],['ink',c.ink],['cu',c.accent],['cu2',c.accentHover],['wood',c.wood]].forEach(([k,v]) => v && r.setProperty('--'+k, v));
r.setProperty('--font', `'${S.font}'`);
const fl = document.createElement('link'); fl.rel = 'stylesheet';
fl.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(S.font)}:wght@400;500;600;700&display=swap`;
document.head.appendChild(fl);

// Header
const nav = [['home','/','Home'],['services','/services','Services'],['gallery','/gallery','Gallery'],['contact','/contact','Contact']];
document.getElementById('top').innerHTML = `<div class="wrap">
  <a class="brand" href="/"><img src="${esc(S.monogram)}" alt=""><span>${esc(S.nameParts[0])} <b>${esc(S.nameParts[1])}</b></span></a>
  <nav aria-label="Main">${nav.map(([k,h,t]) => `<a href="${h}"${k===page?' aria-current="page"':''}>${t}</a>`).join('')}</nav>
  <a class="btn p hcall" href="${tel}">Call ${esc(S.phone)}</a></div>`;

// Page content
const svcCards = () => S.services.map(s => `<article><img src="${esc(img(s.img))}" alt="${esc(s.title)}" loading="lazy"><div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div></article>`).join('');
const views = {
  home: () => `
  <div class="hero">
    <div class="txt">
      <img src="${esc(S.logo)}" alt="${esc(S.name)}, ${esc(S.tagline)}">
      <div class="tag">${S.areas.slice(0,3).map(esc).join(' · ')}</div>
      <h1>${esc(S.heroTitle)}</h1>
      <p class="mute">${esc(S.heroText)}</p>
      <div class="btns">
        <a class="btn p" href="${tel}">${icon.call}Call ${esc(S.phone)}</a>
        <a class="btn o" href="${sms}">${icon.text}${esc(S.textButton)}</a>
      </div>
    </div>
    <div class="ph" role="img" aria-label="${esc(S.heroAlt)}" style="background-image:url('${esc(S.heroImage)}')"></div>
  </div>
  <div class="band"><div class="wrap"><div class="split">
    <div><h2>${esc(S.aboutTitle)}</h2><p class="mute">${esc(S.aboutText)}</p><a class="btn o" href="/services">See our services</a></div>
    <div class="facts">${S.facts.map(f => `<div><strong>${esc(f.big)}</strong><span>${esc(f.small)}</span></div>`).join('')}</div>
  </div></div></div>
  <div class="band alt"><div class="wrap"><h2>What we build</h2><div class="svc">${svcCards()}</div></div></div>
  <div class="band"><div class="wrap">
    <div class="split" style="margin-bottom:28px"><h2 style="margin:0">Recent work</h2><div style="justify-self:end"><a class="btn o" href="/gallery">View full gallery</a></div></div>
    <div class="strip">${S.homeStrip.map(n => `<img src="${esc(img(n))}" alt="${esc((S.gallery.find(g => g[0]===n)||[])[1])}" loading="lazy">`).join('')}</div>
  </div></div>
  <div class="band alt"><div class="wrap split">
    <div><h2>Where we work</h2><p class="mute">Based in ${esc(S.city)} and serving homes and businesses throughout ${esc(S.areas[S.areas.length-1])}.</p>
    <ul class="area">${S.areas.map(a => `<li>${esc(a)}</li>`).join('')}</ul></div>
    <img src="${esc(S.areaImage)}" alt="" style="border-radius:8px">
  </div></div>`,

  services: () => `<div class="wrap">
    <div class="phead"><h1>Services</h1><p>${esc(S.servicesIntro)}</p></div>
    ${S.services.map(s => `<div class="srow"><img src="${esc(img(s.img))}" alt="${esc(s.title)}" loading="lazy"><div><h2>${esc(s.title)}</h2><p class="mute">${esc(s.text)}</p><ul>${s.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul><div class="btns" style="margin-top:16px"><a class="btn o" href="/contact">Get a quote</a></div></div></div>`).join('')}
  </div><div style="height:56px"></div>`,

  gallery: () => `<div class="wrap">
    <div class="phead"><h1>Gallery</h1><p>${esc(S.galleryIntro)}</p></div>
    <div class="gal" id="gal">${S.gallery.map(([n,c],i) => `<button data-i="${i}"><img src="${esc(img(n))}" alt="${esc(c)}" loading="lazy"><span>${esc(c)}</span></button>`).join('')}</div>
  </div><div style="height:56px"></div>
  <div id="lb" role="dialog" aria-modal="true" aria-label="Photo viewer">
    <button id="lbx" aria-label="Close">×</button><button id="lbp" aria-label="Previous photo">‹</button>
    <img id="lbi" alt=""><button id="lbn" aria-label="Next photo">›</button><div id="lbc"></div>
  </div>`,

  contact: () => `<div class="wrap">
    <div class="phead"><h1>Get a free quote</h1><p>${esc(S.contactIntro)}</p></div>
    <div class="cgrid">
      <div class="card"><h3>Call or text ${esc(S.owner.split(' ')[0])}</h3><a class="big" href="${tel}">${esc(S.phone)}</a>
        <div class="btns"><a class="btn p" href="${sms}">Text us</a><a class="btn o" href="${tel}">Call</a></div></div>
      <div class="card"><h3>Email</h3><a class="big" style="font-size:18px;overflow-wrap:anywhere" href="mailto:${esc(S.email)}">${esc(S.email)}</a></div>
      <div class="card"><h3>Details</h3><dl style="margin:0">
        <dt>Owner</dt><dd>${esc(S.owner)}</dd>
        <dt>Hours</dt><dd>${esc(S.hours)}</dd>
        <dt>Service area</dt><dd>${S.areas.map(esc).join(', ')}</dd>
        <dt>Follow our work</dt><dd>${S.socials.map(s => `<a href="${esc(s.url)}">${esc(s.label)}</a>`).join('<br>')}</dd>
      </dl></div>
    </div>
    <form class="form" id="lead" novalidate>
      <h2>Send us your project</h2>
      <p class="mute">Tell us a little about the job and we will get back to you. Fields marked <span class="req">*</span> are required.</p>
      <div class="row">
        <div><label for="f-name">Your name <span class="req">*</span></label><input id="f-name" name="name" autocomplete="name" required maxlength="100"></div>
        <div><label for="f-phone">Phone</label><input id="f-phone" name="phone" type="tel" autocomplete="tel" maxlength="30"></div>
        <div><label for="f-email">Email</label><input id="f-email" name="email" type="email" autocomplete="email" maxlength="200"></div>
      </div>
      <div class="row">
        <div><label for="f-service">What do you need?</label><select id="f-service" name="service"><option value="">Choose one</option>${S.formServices.map(s => `<option>${esc(s)}</option>`).join('')}</select></div>
        <div><label for="f-city">City</label><input id="f-city" name="city" autocomplete="address-level2" maxlength="100"></div>
      </div>
      <label for="f-message">Project details <span class="req">*</span></label>
      <textarea id="f-message" name="message" required maxlength="3000" placeholder="Size of the opening, style you like, timing..."></textarea>
      <fieldset><legend>Best way to reach you</legend>
        <label><input type="radio" name="contact_pref" value="Text" checked> Text</label>
        <label><input type="radio" name="contact_pref" value="Call"> Call</label>
        <label><input type="radio" name="contact_pref" value="Email"> Email</label>
      </fieldset>
      <div class="hp" aria-hidden="true"><label for="f-company">Company</label><input id="f-company" name="company" tabindex="-1" autocomplete="off"></div>
      <div class="btns" style="margin-top:20px"><button class="btn p" type="submit" id="f-send">Send request</button></div>
      <div class="msg" id="f-msg" role="status"></div>
    </form>
  </div><div style="height:72px"></div>`
};
document.getElementById('main').innerHTML = (views[page] || views.home)();
document.title = page === 'home' ? `${S.name} | ${S.tagline}` : `${page[0].toUpperCase()+page.slice(1)} | ${S.name}`;

// Call-to-action band, footer, mobile bar
document.getElementById('end').innerHTML = `
  <div class="cta"><div class="wrap"><h2>${esc(S.ctaTitle)}</h2><div class="btns" style="margin:0"><a class="btn p" href="${tel}">Call ${esc(S.phone)}</a><a class="btn o" href="${sms}">Send a text</a></div></div></div>
  <footer><div class="wrap">
    <img src="${esc(S.monogram)}" alt="">
    <div>${esc(S.name)} · ${esc(S.tagline)}<br>Owner: ${esc(S.owner)} · ${esc(S.hours)}<br>${esc(S.city)} · ${esc(S.phone)}</div>
    <div><a href="/services">Services</a> · <a href="/gallery">Gallery</a> · <a href="/contact">Contact</a><br>© ${new Date().getFullYear()} ${esc(S.name)}${S.credit ? `<br>Website by <a href="${esc(S.credit.url)}" target="_blank" rel="noopener">${esc(S.credit.label)}</a>` : ''}</div>
  </div></footer>
  <div class="bar"><a href="${tel}">${icon.call}Call</a><a href="${sms}">${icon.text}Text</a></div>`;

// Gallery viewer
if (page === 'gallery') {
  const lb = document.getElementById('lb'), lbi = document.getElementById('lbi'), lbc = document.getElementById('lbc'), G = S.gallery;
  let cur = 0;
  const show = i => { cur = (i + G.length) % G.length; lbi.src = img(G[cur][0]); lbi.alt = G[cur][1]; lbc.textContent = G[cur][1]; lb.classList.add('on'); };
  const close = () => lb.classList.remove('on');
  document.getElementById('gal').addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(+b.dataset.i); });
  document.getElementById('lbx').onclick = close;
  document.getElementById('lbp').onclick = () => show(cur - 1);
  document.getElementById('lbn').onclick = () => show(cur + 1);
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  addEventListener('keydown', e => { if (!lb.classList.contains('on')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });
}

// Contact form -> /api/lead
if (page === 'contact') {
  const f = document.getElementById('lead'), msg = document.getElementById('f-msg'), btn = document.getElementById('f-send');
  const started = Date.now();
  const say = (cls, html) => { msg.className = 'msg ' + cls; msg.innerHTML = html; };
  f.addEventListener('submit', async e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(f));
    if (!d.name.trim() || !d.message.trim()) return say('err', 'Please add your name and a few words about the project.');
    if (!d.phone.trim() && !d.email.trim()) return say('err', 'Please add a phone number or email so we can reach you.');
    d.elapsed = Date.now() - started; d.page = location.href;
    btn.disabled = true; btn.textContent = 'Sending...';
    try {
      const res = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || !out.ok) throw new Error(out.error || 'failed');
      f.reset();
      say('ok', `Thanks, ${esc(d.name.split(' ')[0])}! We got your request and will be in touch soon. For anything urgent, call or text ${esc(S.phone)}.`);
    } catch {
      say('err', `Sorry, that didn't go through. Please call or text <a href="${tel}">${esc(S.phone)}</a> instead.`);
    } finally { btn.disabled = false; btn.textContent = 'Send request'; }
  });
}
}

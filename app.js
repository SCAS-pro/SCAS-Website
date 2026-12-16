/* scas.be prototype: routing, zelfscan, tijdlijn, formulier */
(() => {
  'use strict';
  document.documentElement.lang = 'nl';

  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));
  const SVGNS = 'http://www.w3.org/2000/svg';
  const svgEl = (tag, attrs, parent) => {
    const el = document.createElementNS(SVGNS, tag);
    if (attrs) for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
    if (parent) parent.appendChild(el);
    return el;
  };
  const store = {
    get(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } },
    set(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* storage unavailable */ } }
  };

  /* ---------------------------------------------------------- tooltip */
  const tip = document.createElement('div');
  tip.className = 'tip';
  tip.hidden = true;
  tip.setAttribute('role', 'tooltip');
  document.body.appendChild(tip);
  function showTip(lines, x, y) {
    tip.replaceChildren();
    lines.filter(Boolean).forEach((line, i) => {
      const el = document.createElement(i === 0 ? 'b' : 'span');
      el.textContent = line;
      tip.appendChild(el);
    });
    tip.hidden = false;
    const r = tip.getBoundingClientRect();
    let left = x + 14;
    let top = y + 16;
    if (left + r.width > window.innerWidth - 8) left = x - r.width - 14;
    if (top + r.height > window.innerHeight - 8) top = y - r.height - 14;
    tip.style.left = Math.max(8, left) + 'px';
    tip.style.top = Math.max(8, top) + 'px';
  }
  function hideTip() { tip.hidden = true; }
  function attachTip(el, getLines) {
    el.addEventListener('pointerenter', e => showTip(getLines(), e.clientX, e.clientY));
    el.addEventListener('pointermove', e => showTip(getLines(), e.clientX, e.clientY));
    el.addEventListener('pointerleave', hideTip);
    el.addEventListener('focus', () => {
      const r = el.getBoundingClientRect();
      showTip(getLines(), r.left + r.width / 2, r.bottom);
    });
    el.addEventListener('blur', hideTip);
  }
  window.addEventListener('scroll', hideTip, { passive: true });

  /* ---------------------------------------------------------- router */
  const SERVICE_PAGES = ['managementsystemen', 'audits', 'interim', 'ehs', 'informatieveiligheid', 'pensioenfondsen', 'risk-compliance'];
  const NO_CTA_BAND = ['contact', 'voorstel', 'privacy', 'zelfscan'];
  const pages = new Map($$('[data-page]').map(p => [p.dataset.page, p]));
  const menuBtn = $('#menu-btn');
  const mobileNav = $('#mobile-nav');
  const ctaBand = $('#cta-band');
  let pendingTarget = null;
  let firstRender = true;

  function closeMenu() {
    if (!mobileNav) return;
    mobileNav.hidden = true;
    menuBtn.setAttribute('aria-expanded', 'false');
  }
  menuBtn.addEventListener('click', () => {
    const open = mobileNav.hidden;
    mobileNav.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
  });

  function currentRoute() {
    const id = decodeURIComponent(location.hash.slice(1));
    return pages.has(id) ? id : 'home';
  }

  function render() {
    const id = currentRoute();
    pages.forEach((el, key) => { el.hidden = key !== id; });
    const group = SERVICE_PAGES.includes(id) ? 'diensten' : id;
    $$('[data-nav]').forEach(a => {
      if (a.dataset.nav === group) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    ctaBand.hidden = NO_CTA_BAND.includes(id);
    closeMenu();
    hideTip();
    const target = pendingTarget ? document.getElementById(pendingTarget) : null;
    pendingTarget = null;
    if (target) {
      requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
    } else if (!firstRender) {
      window.scrollTo(0, 0);
    }
    if (!firstRender) {
      const h1 = pages.get(id).querySelector('h1');
      if (h1) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
    }
    firstRender = false;
    requestAnimationFrame(drawVisibleRadars);
  }
  window.addEventListener('hashchange', render);

  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (link.dataset.target) pendingTarget = link.dataset.target;
    const sameRoute = href.slice(1) === currentRoute() && (location.hash === href || (!location.hash && href === '#home'));
    if (sameRoute) {
      e.preventDefault();
      if (pendingTarget) { render(); }
      else { closeMenu(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    }
  });

  /* in-page jumps on the proposal page */
  $$('[data-jump]').forEach(btn => btn.addEventListener('click', () => {
    const t = document.getElementById(btn.dataset.jump);
    if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));

  /* ---------------------------------------------------------- copy buttons */
  document.addEventListener('click', async e => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    const label = btn.querySelector('span') || btn;
    const original = label.textContent;
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      label.textContent = 'Gekopieerd';
    } catch (err) {
      const sel = btn.parentElement.querySelector('.sel');
      if (sel) {
        const range = document.createRange();
        range.selectNodeContents(sel);
        const s = window.getSelection();
        s.removeAllRanges();
        s.addRange(range);
      }
      label.textContent = 'Geselecteerd';
    }
    setTimeout(() => { label.textContent = original; }, 1600);
  });

  /* ---------------------------------------------------------- radar chart */
  const CLAUSES = [
    { nr: 4, short: 'Context', long: 'Context van de organisatie',
      q: [n => `De interne en externe factoren en de eisen van belanghebbenden die uw ${n.thema} beïnvloeden, zijn in kaart gebracht.`,
          n => `De reikwijdte van uw ${n.systeem} en de processen die erbij horen, zijn vastgelegd.`],
      advies: 'Breng context en belanghebbenden in kaart en leg reikwijdte en processen vast, bijvoorbeeld in een contextmatrix en een procesmodel.' },
    { nr: 5, short: 'Leiderschap', long: 'Leiderschap',
      q: [n => `De directie draagt het ${n.beleid} zichtbaar uit en stelt de nodige middelen ter beschikking.`,
          () => 'Rollen, verantwoordelijkheden en bevoegdheden binnen het systeem zijn toegewezen en gekend.'],
      advies: 'Laat de directie het beleid formeel bekrachtigen en wijs rollen en verantwoordelijkheden expliciet toe.' },
    { nr: 6, short: 'Planning', long: 'Planning',
      q: [n => `${n.risico} zijn beoordeeld, met acties die worden opgevolgd.`,
          n => `Er zijn meetbare ${n.doelen}, elk met een plan, een verantwoordelijke en een deadline.`],
      advies: 'Werk een risicoanalyse met actieplan uit en vertaal het beleid naar meetbare doelstellingen.' },
    { nr: 7, short: 'Ondersteuning', long: 'Ondersteuning',
      q: [n => `Medewerkers zijn competent, kennen hun bijdrage aan ${n.thema} en opleidingen worden geregistreerd.`,
          () => 'Documenten en registraties zijn actueel, beheerst en vindbaar, zonder overbodige procedures.'],
      advies: 'Breng competenties en opleidingen in kaart en zet een eenvoudig, beheerst documentbeheer op.' },
    { nr: 8, short: 'Uitvoering', long: 'Uitvoering',
      q: [() => 'De kernprocessen verlopen volgens vaste afspraken, ook bij uitbestede activiteiten en leveranciers.',
          () => 'Wijzigingen worden gepland doorgevoerd en hun impact wordt vooraf beoordeeld.'],
      advies: 'Beschrijf de kernprocessen beknopt, bijvoorbeeld in een procesflow met narratives, en beheers wijzigingen en leveranciers.' },
    { nr: 9, short: 'Evaluatie', long: 'Evaluatie van de prestaties',
      q: [() => "KPI's worden gemeten, geanalyseerd en besproken op het juiste niveau.",
          () => 'Er is een intern auditprogramma dat wordt uitgevoerd, en een jaarlijkse directiebeoordeling met opvolging.'],
      advies: "Stel een driejarig auditprogramma op, meet een beperkte set KPI's en plan de directiebeoordeling." },
    { nr: 10, short: 'Verbetering', long: 'Verbetering',
      q: [() => 'Afwijkingen en klachten worden geregistreerd, met oorzaakanalyse en corrigerende maatregelen.',
          () => 'Verbeteracties worden centraal opgevolgd tot ze aantoonbaar effectief zijn afgesloten.'],
      advies: 'Registreer afwijkingen centraal en volg corrigerende maatregelen op tot ze effectief zijn afgesloten.' }
  ];
  const EXAMPLE = [72, 85, 58, 76, 64, 41, 50];

  const radars = new Map(); // svg -> { values, example }
  const LABEL_GAP = 16;
  const ang = i => -Math.PI / 2 + i * 2 * Math.PI / CLAUSES.length;
  function labelWidths(svg, compact) {
    const g = svgEl('g', { class: 'lbl-measure', 'aria-hidden': 'true' }, svg);
    const widths = CLAUSES.map(c => {
      const t = svgEl('text', { class: 'lbl' }, g);
      t.textContent = compact ? String(c.nr) : `${c.nr} ${c.short}`;
      return t.getComputedTextLength();
    });
    g.remove();
    return widths;
  }
  function fitRadius(W, widths) {
    let R = 135;
    CLAUSES.forEach((_, i) => {
      const cos = Math.abs(Math.cos(ang(i)));
      if (cos > 0.2) R = Math.min(R, (W / 2 - 6 - widths[i]) / cos - LABEL_GAP);
    });
    return R;
  }
  function drawRadar(svg, values, example) {
    radars.set(svg, { values, example });
    const W = Math.round(svg.getBoundingClientRect().width);
    if (!W) return; // hidden: drawn when its page shows
    svg.replaceChildren();
    let compact = false;
    let R = fitRadius(W, labelWidths(svg, false));
    if (R < 80) { compact = true; R = fitRadius(W, labelWidths(svg, true)); }
    R = Math.max(50, R);
    const cx = W / 2;
    const cy = R + LABEL_GAP + 22;
    const H = Math.round(cy + (R + LABEL_GAP) * 0.91 + 20);
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('height', H);
    const pt = (i, r) => [cx + r * Math.cos(ang(i)), cy + r * Math.sin(ang(i))];
    const fmt = p => p.map(v => v.toFixed(1)).join(',');

    [25, 50, 75, 100].forEach(v => {
      svgEl('polygon', { points: CLAUSES.map((_, i) => fmt(pt(i, R * v / 100))).join(' '), class: 'ring' }, svg);
    });
    CLAUSES.forEach((_, i) => {
      const [x, y] = pt(i, R);
      svgEl('line', { x1: cx, y1: cy, x2: x.toFixed(1), y2: y.toFixed(1), class: 'axis' }, svg);
    });
    [50, 100].forEach(v => {
      const t = svgEl('text', { x: (cx + 5).toFixed(1), y: (cy - R * v / 100 + 13).toFixed(1), class: 'tick' }, svg);
      t.textContent = v + '%';
    });

    if (values) {
      const pts = values.map((v, i) => pt(i, R * Math.max(0, Math.min(100, v)) / 100));
      svgEl('polygon', { points: pts.map(fmt).join(' '), class: 'area' + (example ? ' example' : '') }, svg);
      pts.forEach((p, i) => {
        const label = `${CLAUSES[i].nr} ${CLAUSES[i].long}`;
        const g = svgEl('g', { class: 'pt-g', tabindex: 0, role: 'img', 'aria-label': `${label}: ${Math.round(values[i])} procent` }, svg);
        svgEl('circle', { cx: p[0].toFixed(1), cy: p[1].toFixed(1), r: 12, class: 'hit' }, g);
        svgEl('circle', { cx: p[0].toFixed(1), cy: p[1].toFixed(1), r: 4.5, class: 'pt' + (example ? ' example' : '') }, g);
        attachTip(g, () => [`${Math.round(values[i])} %`, label, example ? 'Voorbeeldwaarde' : '']);
      });
    }

    CLAUSES.forEach((c, i) => {
      const a = ang(i);
      const [x, y] = pt(i, R + LABEL_GAP);
      const cos = Math.cos(a);
      const sin = Math.sin(a);
      const anchor = Math.abs(cos) < 0.2 ? 'middle' : (cos > 0 ? 'start' : 'end');
      const dy = sin > 0.5 ? 13 : (sin < -0.5 ? -5 : 4);
      const t = svgEl('text', { x: x.toFixed(1), y: (y + dy).toFixed(1), 'text-anchor': anchor, class: 'lbl' }, svg);
      const nr = svgEl('tspan', { class: 'lbl-n' }, t);
      nr.textContent = String(c.nr);
      if (!compact) {
        const name = svgEl('tspan', {}, t);
        name.textContent = ' ' + c.short;
      }
    });
  }
  function drawVisibleRadars() {
    radars.forEach((d, svg) => { if (svg.getBoundingClientRect().width) drawRadar(svg, d.values, d.example); });
  }
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(drawVisibleRadars, 120);
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawVisibleRadars);

  /* ---------------------------------------------------------- zelfscan */
  const NORMS = {
    '9001': { naam: 'ISO 9001', label: 'Kwaliteit', thema: 'kwaliteit', systeem: 'kwaliteitsmanagementsysteem', beleid: 'kwaliteitsbeleid', doelen: 'kwaliteitsdoelstellingen', risico: "Risico's en kansen voor uw kwaliteit" },
    '14001': { naam: 'ISO 14001', label: 'Milieu', thema: 'het milieu', systeem: 'milieumanagementsysteem', beleid: 'milieubeleid', doelen: 'milieudoelstellingen', risico: "Milieuaspecten, risico's en kansen" },
    '27001': { naam: 'ISO 27001', label: 'Informatieveiligheid', thema: 'informatieveiligheid', systeem: 'managementsysteem voor informatieveiligheid', beleid: 'informatieveiligheidsbeleid', doelen: 'doelstellingen voor informatieveiligheid', risico: "Informatieveiligheidsrisico's" },
    '45001': { naam: 'ISO 45001', label: 'Veiligheid', thema: 'veiligheid en gezondheid', systeem: 'managementsysteem voor veiligheid en gezondheid', beleid: 'veiligheidsbeleid', doelen: 'veiligheidsdoelstellingen', risico: "Gevaren, risico's en kansen" },
    '50001': { naam: 'ISO 50001', label: 'Energie', thema: 'energieprestaties', systeem: 'energiemanagementsysteem', beleid: 'energiebeleid', doelen: 'energiedoelstellingen', risico: "Het significante energieverbruik en de bijhorende risico's" }
  };
  const SCALE = ['Nee', 'Deels', 'Grotendeels', 'Ja, aantoonbaar'];
  const LEVELS = [
    { min: 0, name: 'Startfase', text: 'De basis van een managementsysteem ontbreekt nog grotendeels. Een nulmeting en een realistisch implementatieplan geven richting.' },
    { min: 40, name: 'In opbouw', text: 'De fundamenten staan. Een GAP-analyse toont welke stappen nodig zijn op weg naar certificering.' },
    { min: 65, name: 'Bijna certificeerbaar', text: 'Uw systeem werkt. Gerichte acties op de zwakkere hoofdstukken maken het klaar voor de certificatie-audit.' },
    { min: 85, name: 'Volwassen', text: 'Uw systeem staat stevig. Een onafhankelijke interne audit houdt het scherp en brengt verbeterkansen aan het licht.' }
  ];
  const TOTAL_Q = CLAUSES.length * 2;
  const answers = new Array(TOTAL_Q).fill(null);
  let norm = '9001';
  const legends = [];

  const pills = $('#norm-pills');
  Object.entries(NORMS).forEach(([key, n]) => {
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'scan-norm';
    input.value = key;
    input.id = 'norm-' + key;
    input.checked = key === norm;
    const span = document.createElement('span');
    span.textContent = n.naam;
    const small = document.createElement('small');
    small.textContent = n.label;
    span.appendChild(small);
    label.append(input, span);
    pills.appendChild(label);
    input.addEventListener('change', () => { norm = key; updateTexts(); update(); });
  });

  const qHost = $('#scan-questions');
  CLAUSES.forEach((c, ci) => {
    const sec = document.createElement('section');
    sec.className = 'clause';
    const h = document.createElement('h3');
    const nr = document.createElement('span');
    nr.className = 'nr';
    nr.textContent = 'H' + c.nr;
    h.append(nr, document.createTextNode(c.long));
    sec.appendChild(h);
    c.q.forEach((_, qi) => {
      const idx = ci * 2 + qi;
      const fs = document.createElement('fieldset');
      fs.className = 'q';
      const lg = document.createElement('legend');
      legends.push({ el: lg, ci, qi });
      fs.appendChild(lg);
      const seg = document.createElement('div');
      seg.className = 'seg';
      SCALE.forEach((s, v) => {
        const label = document.createElement('label');
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = 'q' + idx;
        input.id = `q${idx}-${v}`;
        input.value = String(v);
        input.addEventListener('change', () => { answers[idx] = v; update(); });
        const span = document.createElement('span');
        span.textContent = s;
        label.append(input, span);
        seg.appendChild(label);
      });
      fs.appendChild(seg);
      sec.appendChild(fs);
    });
    qHost.appendChild(sec);
  });

  function updateTexts() {
    const n = NORMS[norm];
    legends.forEach(({ el, ci, qi }) => { el.textContent = CLAUSES[ci].q[qi](n); });
    $('#scan-norm-label').textContent = n.naam;
  }

  const levelsHost = $('#scan-levels');
  LEVELS.forEach(l => {
    const d = document.createElement('div');
    d.appendChild(document.createElement('i'));
    d.appendChild(document.createTextNode(l.name));
    levelsHost.appendChild(d);
  });

  function clauseScores() {
    return CLAUSES.map((_, ci) => ((answers[ci * 2] ?? 0) + (answers[ci * 2 + 1] ?? 0)) / 6 * 100);
  }
  let lastSummary = '';

  function update() {
    const answered = answers.filter(v => v !== null).length;
    const scores = clauseScores();
    const total = answers.reduce((s, v) => s + (v ?? 0), 0) / (TOTAL_Q * 3) * 100;
    $('#scan-progress').textContent = `${answered} van ${TOTAL_Q} vragen beantwoord`;
    $('#scan-progress-bar').style.width = (answered / TOTAL_Q * 100) + '%';

    const radarSvg = $('#radar-scan');
    const caption = $('#scan-radar-caption');
    if (answered === 0) {
      drawRadar(radarSvg, EXAMPLE, true);
      caption.textContent = 'Voorbeeldresultaat. Uw eigen profiel verschijnt zodra u antwoordt.';
    } else {
      drawRadar(radarSvg, scores, false);
      caption.textContent = answered < TOTAL_Q
        ? 'Uw profiel tot nu toe. Onbeantwoorde vragen tellen als nul.'
        : `Uw profiel voor ${NORMS[norm].naam}.`;
    }

    const list = $('#clause-scores');
    list.replaceChildren();
    const shown = answered === 0 ? EXAMPLE : scores;
    const ranked = scores.map((s, i) => ({ s, i })).sort((a, b) => a.s - b.s || a.i - b.i);
    const weakSet = answered === TOTAL_Q ? new Set(ranked.slice(0, 2).map(r => r.i)) : new Set();
    CLAUSES.forEach((c, i) => {
      const li = document.createElement('li');
      if (weakSet.has(i)) li.className = 'weak';
      const a = document.createElement('span'); a.className = 'nr'; a.textContent = String(c.nr);
      const b = document.createElement('span'); b.className = 'name'; b.textContent = c.long;
      const d = document.createElement('span'); d.className = 'pct'; d.textContent = Math.round(shown[i]) + ' %';
      li.append(a, b, d);
      list.appendChild(li);
    });

    const result = $('#scan-result');
    const discuss = $('#scan-discuss');
    if (answered < TOTAL_Q) {
      result.hidden = true;
      discuss.disabled = true;
      return;
    }
    const pct = Math.round(total);
    let levelIndex = 0;
    LEVELS.forEach((l, i) => { if (pct >= l.min) levelIndex = i; });
    const level = LEVELS[levelIndex];
    result.hidden = false;
    discuss.disabled = false;
    $('#scan-score').textContent = pct + ' %';
    $('#scan-level').textContent = level.name;
    $('#scan-level-text').textContent = level.text;
    $$('#scan-levels > div').forEach((d, i) => {
      d.classList.toggle('on', i <= levelIndex);
      d.classList.toggle('cur', i === levelIndex);
    });
    const advice = $('#scan-advice');
    advice.replaceChildren();
    const weakest = ranked.slice(0, 2).filter(r => r.s < 85);
    if (weakest.length === 0) {
      const li = document.createElement('li');
      li.textContent = 'Laat uw systeem onafhankelijk toetsen met een interne audit, zodat het scherp blijft.';
      advice.appendChild(li);
    } else {
      weakest.forEach(r => {
        const li = document.createElement('li');
        const b = document.createElement('b');
        b.textContent = `${CLAUSES[r.i].nr} ${CLAUSES[r.i].long} (${Math.round(r.s)} %). `;
        li.append(b, document.createTextNode(CLAUSES[r.i].advies));
        advice.appendChild(li);
      });
    }
    lastSummary = `Resultaat zelfscan ${NORMS[norm].naam}: ${pct} % (${level.name}).\n`
      + 'Score per hoofdstuk: ' + CLAUSES.map((c, i) => `${c.nr} ${c.short} ${Math.round(scores[i])} %`).join(', ') + '.\n'
      + (weakest.length ? 'Zwakste hoofdstukken: ' + weakest.map(r => `${CLAUSES[r.i].nr} ${CLAUSES[r.i].long}`).join(' en ') + '.\n' : '')
      + '\nIk bespreek dit resultaat graag.';
  }

  $('#scan-discuss').addEventListener('click', () => {
    if (!lastSummary) return;
    $('#c-subject').value = 'zelfscan';
    $('#c-message').value = lastSummary;
    location.hash = 'contact';
  });
  $('#scan-reset').addEventListener('click', () => {
    answers.fill(null);
    $$('#scan-questions input[type="radio"]').forEach(i => { i.checked = false; });
    lastSummary = '';
    update();
    const first = $('#scan-questions input');
    if (first) first.focus({ preventScroll: true });
    $('#norm-pills').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  updateTexts();
  drawRadar($('#radar-home'), EXAMPLE, true);
  update();

  /* ---------------------------------------------------------- contactformulier */
  const form = $('#contact-form');
  const success = $('#form-success');
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    form.hidden = true;
    success.hidden = false;
    success.focus();
  });
  $('#form-again').addEventListener('click', () => {
    form.reset();
    success.hidden = true;
    form.hidden = false;
    $('#c-name').focus();
  });

  /* ---------------------------------------------------------- regelgevingswijzer */
  const sitChips = $$('#sit-chips input');
  const fwRows = $$('#frameworks .fw');
  const fwTagged = fwRows.filter(r => r.dataset.tags);
  const wijzerCount = $('#wijzer-count');
  const wijzerBtn = $('#wijzer-discuss');
  function updateWijzer() {
    const sel = new Set(sitChips.filter(c => c.checked).map(c => c.value));
    let n = 0;
    fwTagged.forEach(r => {
      const on = r.dataset.tags.split(' ').some(t => sel.has(t));
      r.classList.toggle('on', on);
      if (on) n += 1;
    });
    wijzerCount.textContent = sel.size
      ? `${n} van de ${fwTagged.length} wetten en normen ${n === 1 ? 'is' : 'zijn'} relevant voor uw situatie.`
      : 'Duid aan wat op uw organisatie van toepassing is.';
    wijzerBtn.disabled = sel.size === 0;
  }
  sitChips.forEach(c => c.addEventListener('change', updateWijzer));
  wijzerBtn.addEventListener('click', () => {
    const sits = sitChips.filter(c => c.checked).map(c => c.nextElementSibling.textContent.trim());
    const fws = fwTagged.filter(r => r.classList.contains('on')).map(r => r.querySelector('h3').textContent.trim());
    $('#c-subject').value = 'risk';
    $('#c-message').value = 'Regelgevingswijzer\n'
      + `Van toepassing op onze organisatie: ${sits.join('; ')}.\n`
      + (fws.length ? `Relevante wetten en normen: ${fws.join(', ')}.\n` : '')
      + '\nIk bespreek graag waar we staan.';
    location.hash = 'contact';
  });
  updateWijzer();

  /* ---------------------------------------------------------- risicomatrix */
  const RISKS = [
    { id: 'R1', name: 'Phishing leidt tot een datalek', kader: 'GDPR, NIS2', k: 4, i: 4, maatregel: 'Bewustmaking, meerfactor­authenticatie en een datalek­procedure' },
    { id: 'R2', name: 'Uitval van een kritieke ICT-leverancier', kader: 'DORA, NIS2', k: 2, i: 5, maatregel: 'Contractuele afspraken, exitstrategie en continuïteitsplan' },
    { id: 'R3', name: 'Arbeidsongeval bij een onderaannemer', kader: 'Welzijnswet, VCA**', k: 3, i: 4, maatregel: 'Onthaal, VCA-eisen en werkvergunningen' },
    { id: 'R4', name: 'Incident niet binnen 24 uur gemeld', kader: 'NIS2', k: 2, i: 3, maatregel: 'Meldprocedure en een jaarlijkse oefening' },
    { id: 'R5', name: 'Verouderde risicoanalyse welzijn', kader: 'Welzijnswet', k: 3, i: 2, maatregel: 'Jaarlijkse herziening via het jaaractieplan' },
    { id: 'R6', name: 'Verwerking zonder geldige rechtsgrond', kader: 'GDPR', k: 2, i: 2, maatregel: 'Verwerkings­register actualiseren' }
  ];
  const RISK_LEVELS = [
    { max: 4, name: 'Laag', cls: 'lv-1', range: '1–4' },
    { max: 9, name: 'Middel', cls: 'lv-2', range: '5–9' },
    { max: 16, name: 'Hoog', cls: 'lv-3', range: '10–16' },
    { max: 25, name: 'Kritiek', cls: 'lv-4', range: '20–25' }
  ];
  const riskLevel = score => RISK_LEVELS.find(l => score <= l.max);
  const riskmap = $('#riskmap');
  if (riskmap) {
    const div = (cls, text, row, col) => {
      const d = document.createElement('div');
      d.className = cls;
      if (text !== undefined) d.textContent = text;
      if (row) d.style.gridRow = String(row);
      if (col) d.style.gridColumn = String(col);
      riskmap.appendChild(d);
      return d;
    };
    div('rm-ytitle', 'Kans');
    for (let k = 5; k >= 1; k--) {
      const row = 6 - k;
      div('rm-tick', String(k), row, 2);
      for (let i = 1; i <= 5; i++) {
        const cell = div('rm-cell ' + riskLevel(k * i).cls, undefined, row, i + 2);
        RISKS.filter(r => r.k === k && r.i === i).forEach(r => {
          const score = r.k * r.i;
          const lvl = riskLevel(score);
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'rm-dot';
          b.textContent = r.id;
          b.setAttribute('aria-label', `${r.id}, ${r.name}: kans ${r.k}, impact ${r.i}, score ${score}, ${lvl.name}`);
          attachTip(b, () => [`${r.id} · ${lvl.name} (${score})`, r.name, `Kans ${r.k} × impact ${r.i}`, `Kader: ${r.kader}`]);
          cell.appendChild(b);
        });
      }
    }
    for (let i = 1; i <= 5; i++) div('rm-tick', String(i), 6, i + 2);
    div('rm-xtitle', 'Impact', 7);

    const legend = $('#rm-legend');
    RISK_LEVELS.forEach(l => {
      const li = document.createElement('li');
      const sw = document.createElement('i');
      sw.className = l.cls;
      li.append(sw, document.createTextNode(`${l.name} (${l.range})`));
      legend.appendChild(li);
    });

    const rtBody = $('#risk-table tbody');
    [...RISKS].sort((a, b) => b.k * b.i - a.k * a.i).forEach(r => {
      const score = r.k * r.i;
      const lvl = riskLevel(score);
      const tr = document.createElement('tr');
      const id = document.createElement('td'); id.className = 'mono'; id.textContent = r.id;
      const what = document.createElement('td');
      const nb = document.createElement('b'); nb.textContent = r.name;
      const sub = document.createElement('span'); sub.className = 'sub'; sub.textContent = r.kader;
      what.append(nb, sub);
      const sc = document.createElement('td');
      const chip = document.createElement('span'); chip.className = 'level';
      const sw = document.createElement('i'); sw.className = lvl.cls;
      chip.append(sw, document.createTextNode(`${score} · ${lvl.name}`));
      sc.appendChild(chip);
      const m = document.createElement('td'); m.textContent = r.maatregel;
      tr.append(id, what, sc, m);
      rtBody.appendChild(tr);
    });
  }

  /* ---------------------------------------------------------- to-dolijst voorstel */
  const saved = store.get('scas-todo') || {};
  $$('#todo-list input[type="checkbox"]').forEach(cb => {
    cb.checked = !!saved[cb.id];
    cb.addEventListener('change', () => { saved[cb.id] = cb.checked; store.set('scas-todo', saved); });
  });

  /* tabellen: kolomkoppen als labels, zodat rijen op een smal scherm leesbaar blijven */
  $$('.table-wrap table').forEach(t => {
    const heads = $$('thead th', t).map(th => th.textContent.trim());
    $$('tbody tr', t).forEach(tr => {
      Array.from(tr.children).forEach((cell, i) => {
        if (heads[i] && !cell.hasAttribute('data-label')) cell.setAttribute('data-label', heads[i]);
      });
    });
  });

  render();
})();

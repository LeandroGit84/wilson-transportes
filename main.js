(() => {
'use strict';

/* =====================================================================
   1. DADOS
   ===================================================================== */
const WA_BASE = 'https://wa.me/5513991276506';

const NAV = [
  ['inicio', 'Início'],
  ['servicos', 'Serviços'],
  ['orcamento', 'Solicitar orçamento'],
  ['sobre', 'Sobre nós']
];

const SERVICES = [
  { id:'mudanca', name:'Mudança residencial', title:'Mudanças residenciais', icon:'home', scene:'move',
    hint:'Mudança completa da residência',
    desc:'Organize sua mudança com praticidade. Informe os móveis e objetos que precisam ser transportados para solicitar uma avaliação.' },
  { id:'moveis', name:'Transporte de móveis', title:'Transporte de móveis', icon:'sofa', scene:'furniture',
    hint:'Sofás, camas, guarda-roupas, mesas',
    desc:'Solicite o transporte de sofás, camas, guarda-roupas, mesas e outros móveis.' },
  { id:'eletro', name:'Transporte de eletrodomésticos', title:'Eletrodomésticos', icon:'fridge', scene:'appliance',
    hint:'Geladeiras, fogões, máquinas de lavar',
    desc:'Transporte de geladeiras, fogões, máquinas de lavar e outros eletrodomésticos.' },
  { id:'mercadorias', name:'Transporte de mercadorias', title:'Transporte de mercadorias', icon:'box', scene:'goods',
    hint:'Mercadorias, volumes e materiais',
    desc:'Solicite uma avaliação para transportar mercadorias, objetos e materiais diversos.' },
  { id:'outros', name:'Outros', title:'Outros', icon:'truck', scene:null,
    hint:'Objetos e materiais diversos', desc:'' }
];

const HOW = [
  { icon:'truck',    title:'Escolha o serviço',          text:'Informe se precisa de um carreto, mudança ou transporte de materiais.' },
  { icon:'pin',      title:'Informe os detalhes',        text:'Preencha os endereços de origem e destino e descreva os objetos.' },
  { icon:'whatsapp', title:'Solicite seu orçamento',     text:'Envie as informações pelo WhatsApp.' },
  { icon:'clock',    title:'Aguarde a confirmação',      text:'O responsável avaliará a solicitação, informará as condições e verificará a disponibilidade.' }
];

const PILLARS = [
  { icon:'chat',   title:'Atendimento', text:'Comunicação clara e cordial.' },
  { icon:'layers', title:'Organização', text:'Informações bem definidas para cada solicitação.' },
  { icon:'heart',  title:'Compromisso', text:'Atenção às necessidades de cada cliente.' }
];

const FAQ = [
  ['Quais serviços a Wilson Transportes realiza?', 'A empresa recebe solicitações de carretos, mudanças residenciais, transporte de móveis, eletrodomésticos, mercadorias e outros materiais.'],
  ['Como faço para solicitar um orçamento?', 'Preencha o formulário com seus dados, endereços de origem e destino e a relação dos itens que deseja transportar. Ao finalizar, você será direcionado ao WhatsApp da empresa.'],
  ['Como é definido o valor do transporte?', 'Os valores são avaliados pelo responsável, considerando as informações de cada solicitação. Para receber um orçamento, entre em contato pelo WhatsApp.'],
  ['Quais são os horários de atendimento?', 'De segunda-feira a sábado, das 8h às 16h30.'],
  ['Quais formas de pagamento são aceitas?', 'PIX, dinheiro, cartão de crédito e cartão de débito. Condições de parcelamento devem ser consultadas.'],
  ['Vocês atendem em feriados?', 'O atendimento em feriados depende de disponibilidade e confirmação prévia.'],
  ['Como faço para confirmar meu agendamento?', 'Após enviar sua solicitação, aguarde o retorno do responsável pelo WhatsApp. O serviço somente estará confirmado após a validação da empresa.']
];

const STEP_LABELS = ['Seus dados', 'Serviço', 'Endereços', 'Detalhes', 'Data'];

/* =====================================================================
   2. UTILITÁRIOS
   ===================================================================== */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad = n => String(n).padStart(2, '0');
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const ICONS = {
  menu:'<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
  close:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  whatsapp:'<path d="M3 21l1.6-4.7A9 9 0 1 1 8 19.6L3 21z"/><g transform="translate(7.4 7.2) scale(.38)"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></g>',
  truck:'<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
  home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  box:'<path d="M16.5 9.4L7.5 4.2"/><path d="M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.3 7 12 12 20.7 7"/><line x1="12" y1="22" x2="12" y2="12"/>',
  sofa:'<path d="M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3"/><path d="M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3z"/><path d="M5 18v2M19 18v2"/>',
  fridge:'<rect x="6" y="2" width="12" height="20" rx="2"/><line x1="6" y1="10" x2="18" y2="10"/><line x1="9" y1="6" x2="9" y2="8"/><line x1="9" y1="13" x2="9" y2="16"/>',
  calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
  clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  pin:'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  check:'<polyline points="20 6 9 17 4 12"/>',
  alert:'<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
  info:'<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
  chevron:'<polyline points="6 9 12 15 18 9"/>',
  arrow:'<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
  chat:'<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z"/>',
  layers:'<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
  heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
  copy:'<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>'
};
const icon = (name, cls = '') =>
  `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name] || ''}</svg>`;

const LOGO = `<svg viewBox="0 0 44 44" aria-hidden="true" focusable="false"><rect class="logo-bg" width="44" height="44" rx="11"/><path d="M8 13l5.5 16L22 17l8.5 12L36 13" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><rect x="8" y="34" width="28" height="3" rx="1.5" fill="#F28C28"/></svg><span class="brand-text"><b>Wilson</b><small>Transportes</small></span>`;

/* =====================================================================
   3. ILUSTRAÇÕES (substitutas das fotografias)
   Trocar por fotografias reais da operação quando disponíveis.
   ===================================================================== */
const lcg = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const svgOpen = (vb, par = 'xMidYMid slice') => `<svg viewBox="${vb}" preserveAspectRatio="${par}" width="100%" height="100%" focusable="false" aria-hidden="true">`;
const use = (id, x, y, w, h, extra = '') => `<use href="#${id}" x="${x}" y="${y}" width="${w}" height="${h}" ${extra}/>`;
const street = (top = 306) =>
  `<rect y="${top - 36}" width="640" height="40" fill="#8CC59B"/><rect y="${top - 16}" width="640" height="18" fill="#D3D9DF"/><rect y="${top}" width="640" height="${400 - top}" fill="#4E5966"/><path d="M0 ${top + 62}H640" stroke="#F4D58A" stroke-width="4" stroke-dasharray="34 24"/>`;
const trees = `<g fill="#9ACBA9"><circle cx="36" cy="238" r="46"/><circle cx="96" cy="258" r="34"/><circle cx="584" cy="252" r="44"/><circle cx="536" cy="272" r="30"/></g>`;
const dayBg = `<rect width="640" height="400" fill="url(#g-day)"/><circle cx="566" cy="64" r="28" fill="#FFEBB8"/>`;

const SCENES = {
  hero() {
    const r = lcg(11);
    let b = '', x = -10;
    while (x < 1440) {
      const w = 54 + r() * 70, h = 130 + r() * 270;
      b += `<rect x="${x.toFixed(0)}" y="${(584 - h).toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="#12263C"/>`;
      for (let wy = 584 - h + 16; wy < 556; wy += 22)
        for (let wx = x + 9; wx < x + w - 12; wx += 17)
          if (r() > .74) b += `<rect x="${wx.toFixed(0)}" y="${wy.toFixed(0)}" width="7" height="10" fill="#F6C56F" opacity=".75"/>`;
      x += w + 3 + r() * 8;
    }
    const lamp = px => `<rect x="${px}" y="470" width="5" height="116" fill="#0B1826"/><circle cx="${px + 2}" cy="468" r="22" fill="#FFD9A0" opacity=".28"/><circle cx="${px + 2}" cy="468" r="7" fill="#FFE7BD"/>`;
    return svgOpen('0 0 1440 720', 'xMaxYMid slice') +
      `<rect width="1440" height="720" fill="url(#g-dusk)"/>
       <circle cx="1120" cy="520" r="150" fill="#FFD9A0" opacity=".22"/><circle cx="1120" cy="520" r="70" fill="#FFE2B0" opacity=".4"/>
       ${b}${lamp(760)}${lamp(1400)}
       <rect y="560" width="1440" height="26" fill="#2C4562"/><rect y="584" width="1440" height="136" fill="#17283B"/>
       <path d="M0 668H1440" stroke="#F4C873" stroke-width="5" stroke-dasharray="46 32"/>
       <ellipse cx="1130" cy="652" rx="270" ry="13" fill="#000" opacity=".3"/>
       ${use('s-truck', 880, 392, 510, 263)}</svg>`;
  },
  move() {
    return svgOpen('0 0 640 400') + dayBg + trees + street() +
      `<rect x="196" y="84" width="22" height="50" fill="#22405F"/>
       <rect x="20" y="150" width="240" height="145" fill="#F4F6F9"/>
       <polygon points="6,154 140,70 274,154" fill="#2B4A6B"/>
       <rect x="44" y="182" width="58" height="52" rx="3" fill="#BFD9EE"/><path d="M73 182v52M44 208h58" stroke="#fff" stroke-width="4"/>
       <rect x="178" y="182" width="58" height="52" rx="3" fill="#BFD9EE"/><path d="M207 182v52M178 208h58" stroke="#fff" stroke-width="4"/>
       <rect x="116" y="214" width="46" height="81" rx="3" fill="#F28C28"/><circle cx="152" cy="256" r="3" fill="#142B45"/>
       <rect x="108" y="292" width="62" height="8" fill="#C5CDD6"/>
       ${use('s-box', 150, 268, 44, 36)}${use('s-box', 196, 272, 40, 32)}${use('s-box', 168, 234, 40, 34)}
       ${use('s-person', 244, 200, 40, 102, 'color="#C68B65"')}${use('s-box', 234, 242, 34, 28)}
       ${use('s-truck', 292, 148, 330, 170)}</svg>`;
  },
  furniture() {
    return svgOpen('0 0 640 400') + dayBg + trees + street() +
      `${use('s-wardrobe', 30, 190, 78, 113)}
       <polygon points="334,298 336,306 262,306" fill="#8793A0"/>
       ${use('s-truck', 336, 148, 330, 170)}
       ${use('s-person', 128, 202, 40, 102, 'color="#E0A98A"')}${use('s-person', 262, 202, 40, 102, 'color="#8D5B3E"')}
       ${use('s-sofa', 150, 230, 140, 70)}</svg>`;
  },
  appliance() {
    let slats = '';
    for (let y = 60; y < 300; y += 20) slats += `<path d="M330 ${y}H610" stroke="#9AA7B5" stroke-width="3"/>`;
    return svgOpen('0 0 640 400') +
      `<rect width="640" height="400" fill="#E3E8EE"/><rect y="250" width="640" height="150" fill="#9AA6B2"/>
       <rect x="330" y="40" width="280" height="226" fill="#CBD3DC"/>${slats}
       <path d="M0 300H640M0 350H640" stroke="#8793A0" stroke-width="2"/>
       <rect x="52" y="318" width="86" height="8" fill="#B58B52"/><rect x="150" y="338" width="100" height="8" fill="#B58B52"/><rect x="262" y="334" width="100" height="8" fill="#B58B52"/>
       ${use('s-fridge', 56, 170, 78, 152)}
       <rect x="56" y="232" width="78" height="8" fill="#F28C28"/><rect x="56" y="276" width="78" height="8" fill="#F28C28"/>
       ${use('s-washer', 158, 250, 88, 96)}${use('s-stove', 270, 232, 84, 104)}
       ${use('s-van', 372, 196, 290, 145)}</svg>`;
  },
  goods() {
    let slats = '';
    for (let y = 104; y < 300; y += 18) slats += `<path d="M44 ${y}H284" stroke="#9AA7B5" stroke-width="3"/>`;
    const row = (xs, y) => xs.map(x => use('s-box', x, y, 62, 50)).join('');
    return svgOpen('0 0 640 400') + dayBg +
      `<rect x="0" y="60" width="330" height="250" fill="#CED6DE"/><rect x="40" y="90" width="248" height="210" fill="#AEB9C5"/>${slats}
       <rect y="300" width="640" height="100" fill="#8E99A6"/><path d="M0 352H640" stroke="#7E8A98" stroke-width="2"/>
       <rect x="30" y="296" width="212" height="12" fill="#B58B52"/><path d="M60 296v12M130 296v12M200 296v12" stroke="#8C6A3C" stroke-width="6"/>
       ${row([36, 100, 164], 246)}${row([68, 132], 198)}${row([100], 150)}
       <rect x="36" y="150" width="198" height="146" fill="#fff" opacity=".12"/>
       ${use('s-van', 346, 170, 290, 145)}</svg>`;
  },
  about() {
    return svgOpen('0 0 640 480') +
      `<rect width="640" height="480" fill="url(#g-sunset)"/>
       <circle cx="470" cy="280" r="58" fill="#FFD28A" opacity=".9"/>
       <path d="M0 330C120 250 240 300 360 270S560 240 640 300V400H0z" fill="#1C3F63"/>
       <path d="M0 360C160 300 300 350 420 322S600 312 640 342V420H0z" fill="#142B45"/>
       <rect y="366" width="640" height="114" fill="#25374D"/><rect y="360" width="640" height="10" fill="#3A506A"/>
       <path d="M0 436H640" stroke="#F4C873" stroke-width="5" stroke-dasharray="40 28"/>
       <g fill="#0F2236"><rect x="30" y="334" width="5" height="30"/><rect x="170" y="334" width="5" height="30"/><rect x="480" y="334" width="5" height="30"/><rect x="600" y="334" width="5" height="30"/></g>
       <ellipse cx="320" cy="388" rx="190" ry="10" fill="#000" opacity=".3"/>
       ${use('s-truck', 120, 192, 400, 206)}</svg>`;
  }
};

/* =====================================================================
   4. COMPONENTES (renderização)
   ===================================================================== */
const Header = {
  init() {
    $$('[data-logo]').forEach(el => el.innerHTML = LOGO);
    const links = cls => NAV.map(([id, label]) => `<li><a href="#${id}" data-nav="${id}">${label}</a></li>`).join('');
    $('#nav-desktop').innerHTML = links();
    $('#nav-mobile').innerHTML = links();
    $('#nav-footer').innerHTML = NAV.map(([id, label]) => `<li><a href="#${id}">${label}</a></li>`).join('');

    const header = $('#topo'), btn = $('#menu-btn'), menu = $('#mobile-menu');
    const setMenu = open => {
      menu.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      btn.innerHTML = icon(open ? 'close' : 'menu');
    };
    btn.addEventListener('click', () => setMenu(menu.hidden));
    menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); btn.focus(); } });
    document.addEventListener('click', e => { if (!menu.hidden && !header.contains(e.target)) setMenu(false); });
    window.matchMedia('(min-width: 960px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

    const onScroll = () => header.dataset.scrolled = String(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // destaque do item de menu da seção visível
    const map = { inicio:'inicio', servicos:'servicos', 'como-funciona':'servicos', orcamento:'orcamento', sobre:'sobre', faq:null };
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(entries => {
        entries.forEach(en => {
          if (!en.isIntersecting) return;
          const key = map[en.target.id];
          $$('[data-nav]').forEach(a => key && a.dataset.nav === key ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
        });
      }, { rootMargin: '-40% 0px -55% 0px' });
      Object.keys(map).forEach(id => { const s = document.getElementById(id); if (s) io.observe(s); });
    }
  }
};

const Services = {
  init() {
    $('#cards').innerHTML = SERVICES.slice(0, 4).map(s => `
      <article class="card">
        <div class="card-art" data-scene="${s.scene}"></div>
        <div class="card-body">
          <h3>${s.title}</h3>
          <p>${s.desc}</p>
          <a class="btn btn-primary" href="#orcamento" data-service="${s.id}">Solicitar orçamento<span class="sr-only"> de ${s.title}</span></a>
        </div>
      </article>`).join('');
  }
};

const HowItWorks = {
  init() {
    $('#how').innerHTML = HOW.map((h, i) => `
      <li class="how-step">
        <span class="how-ic">${icon(h.icon)}</span>
        <div><span class="n">ETAPA ${i + 1}</span><h3>${h.title}</h3><p>${h.text}</p></div>
      </li>`).join('');
  }
};

const About = {
  init() {
    $('#pillars').innerHTML = PILLARS.map(p => `
      <li class="pillar"><span class="badge">${icon(p.icon)}</span><div><b>${p.title}</b><span>${p.text}</span></div></li>`).join('');
  }
};

const FAQSection = {
  init() {
    const acc = $('#acc');
    acc.innerHTML = FAQ.map(([q, a], i) => `
      <div class="acc-item">
        <h3><button class="acc-q" type="button" id="faq-q${i}" aria-expanded="false" aria-controls="faq-a${i}"><span>${q}</span>${icon('chevron')}</button></h3>
        <div class="acc-a" id="faq-a${i}" role="region" aria-labelledby="faq-q${i}"><div><p>${a}</p></div></div>
      </div>`).join('');
    acc.addEventListener('click', e => {
      const b = e.target.closest('.acc-q'); if (!b) return;
      const open = b.getAttribute('aria-expanded') === 'true';
      b.setAttribute('aria-expanded', String(!open));
      $('#' + b.getAttribute('aria-controls')).classList.toggle('is-open', !open);
    });
  }
};

/* =====================================================================
   5. FORMULÁRIO DE ORÇAMENTO
   ===================================================================== */
const QuoteForm = (() => {
  const state = { step: 0, last: STEP_LABELS.length - 1, waUrl: WA_BASE, busy: false };

  /* ---- máscaras ---- */
  const maskPhone = v => {
    const d = v.replace(/\D/g, '').slice(0, 11);
    if (d.length > 10) return d.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
    if (d.length > 6)  return d.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
    if (d.length > 2)  return d.replace(/(\d{2})(\d{0,5})/, '($1) $2');
    return d ? `(${d}` : '';
  };
  const maskCep = v => { const d = v.replace(/\D/g, '').slice(0, 8); return d.length > 5 ? `${d.slice(0, 5)}-${d.slice(5)}` : d; };

  /* ---- datas ---- */
  const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parseISO = s => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s); if (!m) return null;
    const d = new Date(+m[1], +m[2] - 1, +m[3]);
    return d.getMonth() === +m[2] - 1 ? d : null;
  };
  const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const DOW = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
  const suggestions = (n = 6) => {
    const out = [], d = today();
    while (out.length < n) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0) out.push(new Date(d)); }
    return out;
  };

  /* ---- campos ---- */
  const field = ({ id, label, req, hint = '', type = 'text', ph = '', mode = '', auto = '', attrs = '', tag = 'input', span = '' }) => {
    const desc = `${hint ? id + '-h ' : ''}${id}-e`;
    const control = tag === 'textarea'
      ? `<textarea id="${id}" name="${id}" ${req ? 'required' : ''} placeholder="${esc(ph)}" aria-describedby="${desc}" ${attrs}></textarea>`
      : `<input id="${id}" name="${id}" type="${type}" ${req ? 'required' : ''} placeholder="${esc(ph)}" ${mode ? `inputmode="${mode}"` : ''} ${auto ? `autocomplete="${auto}"` : 'autocomplete="off"'} aria-describedby="${desc}" ${attrs}>`;
    return `<div class="field ${span}"><label for="${id}">${label}${req ? ' <span class="req" aria-hidden="true">*</span>' : ' <span class="opt">(opcional)</span>'}</label>${control}${hint ? `<p class="hint" id="${id}-h">${hint}</p>` : ''}<p class="err" id="${id}-e" hidden></p></div>`;
  };
  const addressSet = (p, title) => `
    <fieldset class="addr"><legend>${icon('pin')} ${title}</legend>
      <div class="addr-grid">
        ${field({ id: p + '-cep', label: 'CEP', mode: 'numeric', ph: '00000-000', span: 'c6', attrs: 'maxlength="9"' })}
        ${field({ id: p + '-end', label: 'Endereço', req: true, ph: 'Rua, avenida...', span: 'c6' })}
        ${field({ id: p + '-num', label: 'Número', req: true, ph: '123', span: 'c2', attrs: 'maxlength="10"' })}
        ${field({ id: p + '-bairro', label: 'Bairro', req: true, span: 'c4' })}
        ${field({ id: p + '-cidade', label: 'Cidade', req: true, span: 'c6' })}
        ${field({ id: p + '-ref', label: 'Ponto de referência', ph: 'Ex.: próximo ao mercado', span: 'c6' })}
      </div>
    </fieldset>`;

  /* ---- validação ---- */
  const need = msg => v => v.trim() ? '' : msg;
  const RULES = {
    'f-name': v => !v.trim() ? 'Informe seu nome completo.' : v.trim().split(/\s+/).length < 2 ? 'Informe nome e sobrenome.' : '',
    'f-phone': v => {
      const d = v.replace(/\D/g, '');
      if (!d) return 'Informe seu telefone com DDD.';
      if (d.length < 10) return 'Telefone incompleto. Use o DDD e o número.';
      if (d.length === 11 && d[2] !== '9') return 'Celulares começam com 9 depois do DDD.';
      return '';
    },
    'o-cep': v => !v || v.replace(/\D/g, '').length === 8 ? '' : 'CEP incompleto. Digite 8 números ou deixe em branco.',
    'o-end': need('Informe o endereço de origem.'),
    'o-num': need('Informe o número de origem. Use S/N se não houver.'),
    'o-bairro': need('Informe o bairro de origem.'),
    'o-cidade': need('Informe a cidade de origem.'),
    'd-cep': v => !v || v.replace(/\D/g, '').length === 8 ? '' : 'CEP incompleto. Digite 8 números ou deixe em branco.',
    'd-end': need('Informe o endereço de destino.'),
    'd-num': need('Informe o número de destino. Use S/N se não houver.'),
    'd-bairro': need('Informe o bairro de destino.'),
    'd-cidade': need('Informe a cidade de destino.'),
    'f-itens': v => v.trim().length < 10 ? 'Descreva os itens que serão transportados (mínimo de 10 caracteres).' : '',
    'f-qtd': v => !v || (Number(v) >= 1 && Number.isFinite(Number(v))) ? '' : 'Informe um número maior que zero ou deixe em branco.',
    'f-data': v => {
      if (!v) return '';
      const d = parseISO(v);
      if (!d) return 'Data inválida. Use dia, mês e ano.';
      if (d < today()) return 'Escolha uma data de hoje em diante.';
      if (d.getDay() === 0) return 'Domingo não está disponível para agendamento. Escolha uma data de segunda a sábado.';
      return '';
    },
    'f-hora': v => !v ? '' : (v < '08:00' || v > '16:30') ? 'Informe um horário entre 8h e 16h30.' : ''
  };
  const STEP_FIELDS = [
    ['f-name', 'f-phone'],
    ['svc'],
    ['o-cep', 'o-end', 'o-num', 'o-bairro', 'o-cidade', 'd-cep', 'd-end', 'd-num', 'd-bairro', 'd-cidade'],
    ['f-itens', 'f-qtd'],
    ['f-data', 'f-hora']
  ];

  const setError = (id, msg) => {
    if (id === 'svc') {
      const e = $('#svc-e'); e.hidden = !msg; e.innerHTML = msg ? icon('alert') + `<span>${msg}</span>` : '';
      $('#svc-opts').classList.toggle('invalid', !!msg);
      return;
    }
    const input = $('#' + id), e = $('#' + id + '-e');
    e.hidden = !msg; e.innerHTML = msg ? icon('alert') + `<span>${msg}</span>` : '';
    msg ? input.setAttribute('aria-invalid', 'true') : input.removeAttribute('aria-invalid');
  };
  const checkField = id => {
    let msg = '';
    if (id === 'svc') msg = $('input[name="servico"]:checked') ? '' : 'Selecione o tipo de serviço.';
    else msg = RULES[id]($('#' + id).value);
    setError(id, msg);
    return msg;
  };
  const checkStep = i => {
    let first = null;
    STEP_FIELDS[i].forEach(id => { if (checkField(id) && !first) first = id; });
    return first;
  };
  const focusField = id => {
    const el = id === 'svc' ? $('input[name="servico"]') : $('#' + id);
    if (el) { el.focus({ preventScroll: true }); el.scrollIntoView({ block: 'center', behavior: reduceMotion() ? 'auto' : 'smooth' }); }
  };

  /* ---- mensagem WhatsApp ---- */
  const collect = () => {
    const g = id => ($('#' + id)?.value || '').trim();
    return {
      nome: g('f-name'), tel: g('f-phone'),
      servico: $('input[name="servico"]:checked')?.value || '',
      o: { cep: g('o-cep'), end: g('o-end'), num: g('o-num'), bairro: g('o-bairro'), cidade: g('o-cidade'), ref: g('o-ref') },
      d: { cep: g('d-cep'), end: g('d-end'), num: g('d-num'), bairro: g('d-bairro'), cidade: g('d-cidade'), ref: g('d-ref') },
      itens: $('#f-itens').value.trim(), qtd: g('f-qtd'),
      volum: $('input[name="volumosos"]:checked')?.value || '',
      obs: $('#f-obs').value.trim(),
      data: g('f-data'), periodo: g('f-periodo'), hora: g('f-hora')
    };
  };
  const addr = a => {
    const dash = '—';
    const main = [a.end && a.num ? `${a.end}, ${a.num}` : (a.end || a.num), a.bairro, a.cidade].filter(Boolean).join(' – ') || dash;
    return main + (a.cep ? `\nCEP: ${a.cep}` : '') + (a.ref ? `\nReferência: ${a.ref}` : '');
  };
  const buildMessage = () => {
    const v = collect(), dash = '—';
    const d = parseISO(v.data);
    const dataTxt = d ? d.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' }) : 'A combinar';
    const horaTxt = [v.periodo, v.hora ? `por volta das ${v.hora}` : ''].filter(Boolean).join(', ') || 'A combinar';
    const obs = [];
    if (v.qtd) obs.push(`Quantidade aproximada de itens: ${v.qtd}`);
    if (v.volum) obs.push(`Objetos grandes ou volumosos: ${v.volum}`);
    if (v.obs) obs.push(v.obs);
    return [
      'Olá, Wilson Transportes! Gostaria de solicitar um orçamento.',
      '',
      `👤 Nome: ${v.nome || dash}`,
      `📱 WhatsApp: ${v.tel || dash}`,
      '',
      `🚚 Serviço: ${v.servico || dash}`,
      '',
      '📍 ORIGEM:',
      addr(v.o),
      '',
      '📍 DESTINO:',
      addr(v.d),
      '',
      '📦 MATERIAIS PARA TRANSPORTE:',
      v.itens || dash,
      '',
      `📅 Data desejada: ${dataTxt}`,
      `🕒 Horário preferencial: ${horaTxt}`,
      '',
      '📝 Observações:',
      obs.length ? obs.join('\n') : 'Nenhuma',
      '',
      'Gostaria de verificar a disponibilidade e receber um orçamento. Obrigado!'
    ].join('\n');
  };
  const buildUrl = msg => `${WA_BASE}?text=${encodeURIComponent(msg)}`;
  const refreshPreview = () => { $('#preview-text').textContent = buildMessage(); };

  /* ---- navegação entre etapas ---- */
  const render = (focus = true) => {
    $$('.panel').forEach(p => p.classList.toggle('is-active', +p.dataset.step === state.step));
    $('#stepper').innerHTML = STEP_LABELS.map((l, i) => {
      const cls = i < state.step ? 'is-done' : i === state.step ? 'is-current' : 'is-todo';
      return `<li class="${cls}"><button type="button" data-goto="${i}" ${i > state.step ? 'disabled' : ''} ${i === state.step ? 'aria-current="step"' : ''} aria-label="Etapa ${i + 1} de ${STEP_LABELS.length}: ${l}${i < state.step ? ', concluída' : ''}"><span class="dot">${i < state.step ? icon('check') : i + 1}</span><span class="lbl">${l}</span></button></li>`;
    }).join('');
    $('#progress-text').textContent = `Etapa ${state.step + 1} de ${STEP_LABELS.length} · ${STEP_LABELS[state.step]}`;
    $('#progress-fill').style.width = `${((state.step + 1) / STEP_LABELS.length) * 100}%`;
    $('#btn-back').hidden = state.step === 0;
    const next = $('#btn-next');
    next.innerHTML = state.step === state.last ? `${icon('whatsapp')} Enviar solicitação pelo WhatsApp` : `Continuar ${icon('arrow')}`;
    next.classList.toggle('btn-wa', state.step === state.last);
    next.classList.toggle('btn-primary', state.step !== state.last);
    if (state.step === state.last) refreshPreview();
    if (focus) {
      const t = $(`#p${state.step}-title`);
      t.focus({ preventScroll: true });
      const r = $('#q-card').getBoundingClientRect();
      if (r.top < 0 || r.top > window.innerHeight * .5) $('#q-card').scrollIntoView({ block: 'start', behavior: reduceMotion() ? 'auto' : 'smooth' });
    }
  };
  const go = i => { state.step = Math.max(0, Math.min(state.last, i)); render(); };

  const setBusy = busy => {
    state.busy = busy;
    const b = $('#btn-next');
    b.classList.toggle('is-loading', busy);
    b.disabled = busy;
    b.setAttribute('aria-busy', String(busy));
    $('#btn-back').disabled = busy;
  };

  const openWhatsApp = url => {
    const a = document.createElement('a');
    a.href = url; a.target = '_blank'; a.rel = 'noopener';
    a.style.display = 'none';
    document.body.appendChild(a); a.click(); a.remove();
  };

  const submit = e => {
    e.preventDefault();
    if (state.busy) return;
    if (state.step < state.last) {
      const bad = checkStep(state.step);
      if (bad) { focusField(bad); return; }
      go(state.step + 1);
      return;
    }
    // última etapa: valida tudo
    for (let i = 0; i <= state.last; i++) {
      const bad = checkStep(i);
      if (bad) { go(i); setTimeout(() => focusField(bad), 60); return; }
    }
    const msg = buildMessage();
    state.waUrl = buildUrl(msg);
    setBusy(true);
    openWhatsApp(state.waUrl);          // chamada dentro do gesto do usuário
    setTimeout(() => {
      setBusy(false);
      $('#wa-again').href = state.waUrl;
      $('#msg-box').value = msg;
      $('#copy-status').textContent = '';
      $('#quote-form').hidden = true;
      $('#q-success').hidden = false;
      $('#success-title').focus({ preventScroll: true });
      $('#q-card').scrollIntoView({ block: 'start', behavior: reduceMotion() ? 'auto' : 'smooth' });
    }, 700);
  };

  const reset = () => {
    $('#quote-form').reset();
    STEP_FIELDS.flat().forEach(id => setError(id, ''));
    $$('#date-chips .chip').forEach(c => c.setAttribute('aria-pressed', 'false'));
    $('#guide-move').hidden = true;
    $('#q-success').hidden = true;
    $('#quote-form').hidden = false;
    state.step = 0;
    render(false);
  };

  const selectService = id => {
    const radio = $(`input[name="servico"][data-id="${id}"]`);
    if (!radio) return;
    if (!$('#q-success').hidden) reset();
    radio.checked = true;
    onServiceChange();
  };
  const onServiceChange = () => {
    const sel = $('input[name="servico"]:checked');
    $('#guide-move').hidden = !(sel && sel.dataset.id === 'mudanca');
    if (sel) setError('svc', '');
    if (state.step === state.last) refreshPreview();
  };

  /* ---- inicialização ---- */
  const init = () => {
    $('#fields-1').innerHTML = `<div style="display:grid;gap:20px">
      ${field({ id: 'f-name', label: 'Nome completo', req: true, auto: 'name', ph: 'Como podemos chamar você?' })}
      ${field({ id: 'f-phone', label: 'Telefone/WhatsApp', req: true, mode: 'tel', auto: 'tel-national', ph: '(13) 99999-9999', hint: 'Informe o DDD. É o número que usaremos para retornar seu orçamento.', attrs: 'maxlength="15"' })}
    </div>`;

    $('#svc-opts').innerHTML = SERVICES.map((s, i) => `
      <label class="opt-card"><input type="radio" name="servico" id="svc-${i}" value="${s.name}" data-id="${s.id}" ${i === 0 ? 'aria-describedby="svc-e"' : ''}><span class="opt-box">${icon(s.icon)}<span><b>${s.name}</b><small>${s.hint}</small></span>${icon('check', 'tick')}</span></label>`).join('');

    $('#addr-pair').innerHTML = addressSet('o', 'Endereço de origem') + addressSet('d', 'Endereço de destino');

    $('#fields-4').innerHTML = `<div style="display:grid;gap:20px">
      ${field({ id: 'f-itens', label: 'Descreva os materiais que serão transportados', req: true, tag: 'textarea', ph: 'Exemplo: sofá de três lugares, cama de casal, guarda-roupa, geladeira, fogão, mesa com quatro cadeiras e aproximadamente 10 caixas.' })}
      <div class="row2">
        ${field({ id: 'f-qtd', label: 'Quantidade aproximada de itens', type: 'number', mode: 'numeric', ph: 'Ex.: 30', attrs: 'min="1" max="9999"' })}
        <fieldset class="field" style="border:0;padding:0;margin:0;min-width:0"><legend class="legend">Há objetos grandes ou volumosos? <span class="opt">(opcional)</span></legend>
          <div class="pills" style="margin-top:6px">
            <label class="opt-card"><input type="radio" name="volumosos" value="Sim"><span class="opt-box">Sim</span></label>
            <label class="opt-card"><input type="radio" name="volumosos" value="Não"><span class="opt-box">Não</span></label>
          </div>
        </fieldset>
      </div>
      ${field({ id: 'f-obs', label: 'Observações adicionais', tag: 'textarea', ph: 'Ex.: escada, elevador, itens frágeis, acesso difícil...', attrs: 'style="min-height:96px"' })}
    </div>`;

    $('#fields-5').innerHTML = `<div style="display:grid;gap:20px">
      ${field({ id: 'f-data', label: 'Data desejada para o transporte', type: 'date', attrs: `min="${iso(today())}"`, hint: 'Escolha uma sugestão acima ou informe outra data. A disponibilidade sempre será confirmada pelo responsável. Em feriados, o atendimento depende de confirmação prévia.' })}
      <div class="row2">
        <div class="field"><label for="f-periodo">Período de preferência <span class="opt">(opcional)</span></label>
          <select id="f-periodo" name="f-periodo"><option value="">Sem preferência</option><option value="Manhã">Manhã</option><option value="Tarde">Tarde</option></select></div>
        ${field({ id: 'f-hora', label: 'Horário específico', type: 'time', attrs: 'min="08:00" max="16:30"', hint: 'Atendimento das 8h às 16h30.' })}
      </div>
    </div>`;

    $('#date-chips').innerHTML = suggestions().map(d => {
      const v = iso(d);
      return `<button class="chip" type="button" data-date="${v}" aria-pressed="false">${DOW[d.getDay()]} ${pad(d.getDate())}/${pad(d.getMonth() + 1)}</button>`;
    }).join('');

    // eventos
    const form = $('#quote-form');
    form.addEventListener('submit', submit);
    $('#btn-back').addEventListener('click', () => go(state.step - 1));
    $('#stepper').addEventListener('click', e => { const b = e.target.closest('[data-goto]'); if (b && !b.disabled) go(+b.dataset.goto); });

    form.addEventListener('input', e => {
      const t = e.target;
      if (t.id === 'f-phone') t.value = maskPhone(t.value);
      if (t.id === 'o-cep' || t.id === 'd-cep') t.value = maskCep(t.value);
      if (t.id === 'f-data') $$('#date-chips .chip').forEach(c => c.setAttribute('aria-pressed', String(c.dataset.date === t.value)));
      if (RULES[t.id] && t.getAttribute('aria-invalid') === 'true') checkField(t.id);
      if (state.step === state.last) refreshPreview();
    });
    form.addEventListener('focusout', e => {
      const t = e.target;
      if (RULES[t.id] && (t.value || t.getAttribute('aria-invalid') === 'true')) checkField(t.id);
    });
    form.addEventListener('change', e => {
      if (e.target.name === 'servico') onServiceChange();
      if (state.step === state.last) refreshPreview();
    });
    $('#date-chips').addEventListener('click', e => {
      const c = e.target.closest('.chip'); if (!c) return;
      const input = $('#f-data');
      input.value = c.dataset.date;
      $$('#date-chips .chip').forEach(x => x.setAttribute('aria-pressed', String(x === c)));
      setError('f-data', '');
      refreshPreview();
    });
    $('#guide-move').addEventListener('click', e => {
      const c = e.target.closest('[data-room]'); if (!c) return;
      const ta = $('#f-itens');
      ta.value = ta.value.trim() ? `${ta.value.replace(/\s+$/, '')}\n${c.dataset.room}: ` : `${c.dataset.room}: `;
      ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length);
      if (ta.getAttribute('aria-invalid') === 'true') checkField('f-itens');
    });

    // sucesso
    $('#btn-copy').addEventListener('click', async () => {
      const box = $('#msg-box'), st = $('#copy-status');
      try { await navigator.clipboard.writeText(box.value); st.textContent = 'Mensagem copiada.'; }
      catch { box.focus(); box.select(); st.textContent = 'Selecione e copie o texto abaixo.'; }
    });
    $('#btn-edit').addEventListener('click', () => {
      $('#q-success').hidden = true; $('#quote-form').hidden = false;
      state.step = state.last; render();
    });
    $('#btn-new').addEventListener('click', () => { reset(); $('#p0-title').focus({ preventScroll: true }); });

    // cards de serviço e links com data-service
    document.addEventListener('click', e => {
      const a = e.target.closest('[data-service]');
      if (a) selectService(a.dataset.service);
    });

    render(false);
  };

  return { init };
})();

/* =====================================================================
   6. INICIALIZAÇÃO
   ===================================================================== */
const hydrateIcons = () => $$('i[data-icon]').forEach(el => el.outerHTML = icon(el.dataset.icon));
const hydrateScenes = () => $$('[data-scene]').forEach(el => { const f = SCENES[el.dataset.scene]; if (f) el.innerHTML = f(); });

Header.init();
Services.init();
HowItWorks.init();
About.init();
FAQSection.init();
QuoteForm.init();
hydrateIcons();
hydrateScenes();
})();

const W = 1011, H = 638;
const FONT = '-apple-system,"Segoe UI",Roboto,Arial,sans-serif';
const MONO = 'ui-monospace,"SF Mono",Consolas,monospace';

const I18N = {
  en: {
    locale: 'en-GB',
    title: 'Student ID Card Generator',
    sub: 'The card updates live. Export is a 300 DPI PNG at CR80 (85.6 × 54 mm).',
    fLang: 'Language', fName: 'Full name', fId: 'ID number', fProgram: 'Program',
    fYear: 'Year / academic year', fUntil: 'Valid until', fSchool: 'Institution',
    fColor: 'Accent colour', fPhoto: 'Photo',
    bFront: 'Download front', bBack: 'Download back', bReset: 'Reset',
    phName: 'Jane A. Doe', phId: 'STU-2026-00417', phProgram: 'Applied Computer Science', phYear: 'Year 2 · 2026/27',
    cardHead: 'STUDENT IDENTIFICATION CARD', watermark: 'STUDENT',
    name: 'SURNAME GIVEN-NAME', program: 'PROGRAM OF STUDY', id: 'ID',
    year: 'YEAR / ACADEMIC YEAR', until: 'VALID UNTIL', dash: '—',
    termsTitle: 'TERMS OF USE',
    terms: [
      'This card is property of the institution and confirms student status.',
      'If found, please return it to the dean’s office or campus services.',
      'The card is not transferable. The expiry date is printed on the front.'
    ],
    contactTitle: 'EMERGENCY CONTACT', contact: '+44 0000 000 000 · campus@example.edu'
  },
  ru: {
    locale: 'ru-RU',
    title: 'Генератор студенческих ID',
    sub: 'Карта обновляется на лету. Экспорт — PNG 300 DPI, CR80 (85.6 × 54 мм).',
    fLang: 'Язык', fName: 'ФИО', fId: 'Номер ID', fProgram: 'Программа',
    fYear: 'Курс / учебный год', fUntil: 'Действительно до', fSchool: 'Учебное заведение',
    fColor: 'Акцентный цвет', fPhoto: 'Фото',
    bFront: 'Скачать лицевую', bBack: 'Скачать оборот', bReset: 'Сброс',
    phName: 'Иванов Иван Иванович', phId: 'STU-2026-00417', phProgram: 'Прикладная информатика', phYear: '2 курс · 2026/27',
    cardHead: 'СТУДЕНЧЕСКИЙ БИЛЕТ', watermark: 'СТУДЕНТ',
    name: 'ФАМИЛИЯ ИМЯ ОТЧЕСТВО', program: 'ПРОГРАММА ОБУЧЕНИЯ', id: 'ID',
    year: 'КУРС / УЧЕБНЫЙ ГОД', until: 'ДЕЙСТВИТЕЛЬНО ДО', dash: '—',
    termsTitle: 'УСЛОВИЯ ИСПОЛЬЗОВАНИЯ',
    terms: [
      'Карта является собственностью учебного заведения и подтверждает статус студента.',
      'При обнаружении карты просьба вернуть в деканат или службу кампуса.',
      'Карта не подлежит передаче третьим лицам. Срок действия указан на лицевой стороне.'
    ],
    contactTitle: 'ЭКСТРЕННЫЙ КОНТАКТ', contact: '+7 (000) 000-00-00 · campus@example.edu'
  },
  es: {
    locale: 'es-ES',
    title: 'Generador de carnés de estudiante',
    sub: 'El carné se actualiza en vivo. Exportación PNG 300 DPI, CR80 (85,6 × 54 mm).',
    fLang: 'Idioma', fName: 'Nombre completo', fId: 'Número de ID', fProgram: 'Programa',
    fYear: 'Curso / año académico', fUntil: 'Válido hasta', fSchool: 'Institución',
    fColor: 'Color de acento', fPhoto: 'Foto',
    bFront: 'Descargar anverso', bBack: 'Descargar reverso', bReset: 'Restablecer',
    phName: 'Ana D. Sokolova', phId: 'STU-2026-00417', phProgram: 'Informática aplicada', phYear: 'Curso 2 · 2026/27',
    cardHead: 'CARNÉ DE ESTUDIANTE', watermark: 'ESTUDIANTE',
    name: 'APELLIDOS Y NOMBRE', program: 'PROGRAMA DE ESTUDIOS', id: 'ID',
    year: 'CURSO / AÑO ACADÉMICO', until: 'VÁLIDO HASTA', dash: '—',
    termsTitle: 'CONDICIONES DE USO',
    terms: [
      'Este carné es propiedad de la institución y acredita la condición de estudiante.',
      'Si lo encuentra, devuélvalo a la secretaría o al servicio de campus.',
      'El carné es intransferible. La fecha de caducidad figura en el anverso.'
    ],
    contactTitle: 'CONTACTO DE EMERGENCIA', contact: '+34 000 000 000 · campus@example.edu'
  },
  de: {
    locale: 'de-DE',
    title: 'Studierendenausweis-Generator',
    sub: 'Der Ausweis aktualisiert live. Export als PNG mit 300 DPI, CR80 (85,6 × 54 mm).',
    fLang: 'Sprache', fName: 'Vollständiger Name', fId: 'ID-Nummer', fProgram: 'Studiengang',
    fYear: 'Semester / Studienjahr', fUntil: 'Gültig bis', fSchool: 'Einrichtung',
    fColor: 'Akzentfarbe', fPhoto: 'Foto',
    bFront: 'Vorderseite laden', bBack: 'Rückseite laden', bReset: 'Zurücksetzen',
    phName: 'Anna D. Sokolova', phId: 'STU-2026-00417', phProgram: 'Angewandte Informatik', phYear: '2. Semester · 2026/27',
    cardHead: 'STUDIERENDENAUSWEIS', watermark: 'STUDIEREND',
    name: 'NACHNAME VORNAME', program: 'STUDIENGANG', id: 'ID',
    year: 'SEMESTER / STUDIENJAHR', until: 'GÜLTIG BIS', dash: '—',
    termsTitle: 'NUTZUNGSBEDINGUNGEN',
    terms: [
      'Dieser Ausweis ist Eigentum der Einrichtung und bestätigt den Studierendenstatus.',
      'Bei Fund bitte im Dekanat oder beim Campus-Service abgeben.',
      'Der Ausweis ist nicht übertragbar. Das Ablaufdatum steht auf der Vorderseite.'
    ],
    contactTitle: 'NOTFALLKONTAKT', contact: '+49 000 000000 · campus@example.edu'
  }
};

let lang = 'en';
const t = () => I18N[lang];

const state = {
  name:'', id:'', program:'', year:'', until:'',
  school:'Northgate University', color:'#1e3a8a', photo:null
};

const $ = s => document.querySelector(s);

const mix = (hex, target, p) => {
  const n = parseInt(hex.slice(1), 16);
  const c = [n >> 16 & 255, n >> 8 & 255, n & 255];
  return `rgb(${c.map((v, i) => Math.round(v + (target[i] - v) * p)).join(',')})`;
};

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  if (ctx.roundRect) { ctx.roundRect(x, y, w, h, r); return; }
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

const prng = seed => {
  let s = seed >>> 0;
  return () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
};

function drawBarcode(ctx, x, y, w, h, seedStr) {
  let seed = 2166136261;
  for (let i = 0; i < seedStr.length; i++) seed = Math.imul(seed ^ seedStr.charCodeAt(i), 16777619);
  const rand = prng(seed >>> 0);
  let cx = x;
  while (cx < x + w - 2) {
    const bw = 2 + Math.floor(rand() * 5);
    if (rand() > .34) ctx.fillRect(cx, y, bw, h);
    cx += bw + 2 + Math.floor(rand() * 3);
  }
}

function wrap(ctx, text, maxW) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = word; }
    else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

function fitText(ctx, text, maxW, baseSize, weight) {
  let size = baseSize;
  ctx.font = `${weight} ${size}px ${FONT}`;
  while (ctx.measureText(text).width > maxW && size > 14) {
    size -= 2;
    ctx.font = `${weight} ${size}px ${FONT}`;
  }
  return size;
}

function fmtDate(iso) {
  if (!iso) return '--/--/----';
  const d = new Date(iso + 'T00:00:00');
  if (isNaN(d)) return iso;
  return new Intl.DateTimeFormat(t().locale, { day:'2-digit', month:'2-digit', year:'numeric' }).format(d);
}

function drawPhoto(ctx, x, y, w, h) {
  ctx.save();
  rr(ctx, x, y, w, h, 18);
  ctx.clip();
  ctx.fillStyle = '#dfe6f0';
  ctx.fillRect(x, y, w, h);
  if (state.photo) {
    const i = state.photo;
    const s = Math.max(w / i.width, h / i.height);
    const dw = i.width * s, dh = i.height * s;
    ctx.drawImage(i, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  } else {
    ctx.fillStyle = '#b3bfd0';
    ctx.beginPath();
    ctx.arc(x + w / 2, y + h * .38, w * .2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x + w / 2, y + h * 1.05, w * .42, Math.PI, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(0,0,0,.12)';
  ctx.lineWidth = 2;
  rr(ctx, x, y, w, h, 18);
  ctx.stroke();
}

function baseCard(ctx) {
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(1, '#eef2f8');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

function drawFront(ctx) {
  baseCard(ctx);

  const g = ctx.createLinearGradient(0, 0, W, 0);
  g.addColorStop(0, state.color);
  g.addColorStop(1, mix(state.color, [255, 255, 255], .35));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, 132);

  ctx.fillStyle = '#fff';
  ctx.font = `700 30px ${FONT}`;
  ctx.fillText(state.school.toUpperCase().slice(0, 34), 56, 62);
  fitText(ctx, t().cardHead, W - 112, 21, 500);
  ctx.globalAlpha = .78;
  ctx.fillText(t().cardHead, 56, 98);
  ctx.globalAlpha = 1;

  // водяной знак
  ctx.save();
  ctx.translate(W / 2, H / 2 + 30);
  ctx.rotate(-Math.PI / 9);
  ctx.font = `800 118px ${FONT}`;
  const wmW = ctx.measureText(t().watermark).width;
  if (wmW > 760) ctx.font = `800 ${Math.round(118 * 760 / wmW)}px ${FONT}`;
  ctx.fillStyle = state.color;
  ctx.globalAlpha = .055;
  ctx.textAlign = 'center';
  ctx.fillText(t().watermark, 0, 0);
  ctx.restore();
  ctx.textAlign = 'left';

  drawPhoto(ctx, 56, 180, 236, 300);

  const tx = 336;
  const maxW = W - tx - 56;

  ctx.fillStyle = '#0f1622';
  fitText(ctx, state.name || t().name, maxW, 40, 700);
  ctx.fillText((state.name || t().name).slice(0, 40), tx, 218);

  ctx.fillStyle = '#5b6879';
  ctx.font = `500 19px ${FONT}`;
  ctx.fillText(t().program, tx, 268);
  ctx.fillStyle = '#182231';
  fitText(ctx, state.program || t().dash, maxW, 25, 600);
  ctx.fillText((state.program || t().dash).slice(0, 40), tx, 300);

  ctx.fillStyle = '#5b6879';
  ctx.font = `500 19px ${FONT}`;
  ctx.fillText(t().id, tx, 352);
  ctx.fillStyle = '#182231';
  fitText(ctx, state.id || 'STU-0000-00000', maxW, 30, 700);
  ctx.fillText((state.id || 'STU-0000-00000').slice(0, 24), tx, 388);

  ctx.fillStyle = '#5b6879';
  ctx.font = `500 19px ${FONT}`;
  ctx.fillText(t().year, tx, 432);
  ctx.fillStyle = '#182231';
  fitText(ctx, state.year || t().dash, maxW, 24, 600);
  ctx.fillText((state.year || t().dash).slice(0, 34), tx, 464);

  ctx.fillStyle = mix(state.color, [0, 0, 0], .15);
  ctx.fillRect(0, H - 92, W, 92);

  ctx.fillStyle = 'rgba(255,255,255,.62)';
  ctx.font = `500 16px ${FONT}`;
  ctx.fillText(t().until, 56, H - 56);
  ctx.fillStyle = '#fff';
  ctx.font = `700 24px ${MONO}`;
  ctx.fillText(fmtDate(state.until), 56, H - 26);

  ctx.fillStyle = 'rgba(255,255,255,.9)';
  drawBarcode(ctx, W - 336, H - 72, 280, 52, state.id || 'STU-0000-00000');
}

function drawBack(ctx) {
  baseCard(ctx);

  ctx.fillStyle = state.color;
  ctx.fillRect(0, 0, W, 26);

  ctx.fillStyle = '#111823';
  ctx.fillRect(0, 58, W, 92);

  ctx.fillStyle = '#0f1622';
  fitText(ctx, t().termsTitle, W - 112, 22, 700);
  ctx.fillText(t().termsTitle, 56, 214);

  ctx.fillStyle = '#4a5666';
  ctx.font = `400 18px ${FONT}`;
  let y = 250;
  for (const term of t().terms) {
    const lines = wrap(ctx, term, W - 150);
    ctx.fillText('•', 56, y);
    for (const line of lines) {
      ctx.fillText(line, 78, y);
      y += 26;
    }
    y += 10;
  }

  const cy = Math.max(y + 18, H - 210);
  ctx.fillStyle = '#0f1622';
  fitText(ctx, t().contactTitle, W - 112, 20, 700);
  ctx.fillText(t().contactTitle, 56, cy);
  ctx.fillStyle = '#4a5666';
  ctx.font = `400 19px ${FONT}`;
  ctx.fillText(t().contact, 56, cy + 32);

  drawBarcode(ctx, 56, H - 118, W - 112, 56, (state.id || 'STU-0000-00000') + '-B');
  ctx.fillStyle = '#5b6879';
  ctx.font = `500 18px ${MONO}`;
  ctx.textAlign = 'center';
  ctx.fillText(state.id || 'STU-0000-00000', W / 2, H - 34);
  ctx.textAlign = 'left';

  ctx.fillStyle = state.color;
  ctx.fillRect(0, H - 14, W, 14);
}

function render() {
  const f = $('#front').getContext('2d');
  const b = $('#back').getContext('2d');
  f.clearRect(0, 0, W, H);
  b.clearRect(0, 0, W, H);
  drawFront(f);
  drawBack(b);
}

function applyLanguage(next) {
  lang = next;
  const s = t();

  document.documentElement.lang = lang;
  document.title = s.title;
  document.querySelectorAll('[data-i18n]').forEach(node => {
    const key = node.dataset.i18n;
    if (s[key]) node.textContent = s[key];
  });

  $('#name').placeholder = s.phName;
  $('#id').placeholder = s.phId;
  $('#program').placeholder = s.phProgram;
  $('#year').placeholder = s.phYear;

  render();
}

const fields = ['name', 'id', 'program', 'year', 'until', 'school', 'color'];
fields.forEach(k => {
  $('#' + k).addEventListener('input', e => { state[k] = e.target.value; render(); });
});

$('#lang').addEventListener('change', e => applyLanguage(e.target.value));

$('#photo').addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) { state.photo = null; render(); return; }
  const img = new Image();
  img.onload = () => { state.photo = img; render(); };
  img.src = URL.createObjectURL(file);
});

function download(which) {
  const canvas = $('#' + which);
  canvas.toBlob(blob => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `id-${which}-${(state.id || 'card').replace(/\W+/g, '-')}.png`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }, 'image/png');
}

$('#dlFront').addEventListener('click', () => download('front'));
$('#dlBack').addEventListener('click', () => download('back'));

$('#form').addEventListener('reset', () => {
  setTimeout(() => {
    Object.assign(state, {
      name:'', id:'', program:'', year:'', until:'',
      school:'Northgate University', color:'#1e3a8a', photo:null
    });
    render();
  });
});

applyLanguage('en');

/* Hojear — app (catálogo en catalog.js) */
const guides = [
  ['sub-terra', 'Sub terra: minería, naturalismo y desigualdad', 'Contexto social, narrador, símbolos y preguntas de análisis.'],
  ['martin-rivas', 'Martín Rivas: clase, ciudad y ascenso social', 'Personajes, conflicto central y lectura del Chile del siglo XIX.'],
  ['juana-lucero', 'Juana Lucero: identidad, ciudad y desigualdad', 'Protagonista, entorno y tensiones sociales.'],
  ['cuentos-amor', 'Quiroga: tensión, atmósfera y desenlace', 'Pistas y fuerza de un cuento breve.'],
  ['frankenstein', 'Frankenstein: ciencia, ética y monstruos', 'Qué hace humano a un personaje y cómo argumentarlo.'],
  ['dracula', 'Drácula: miedo, forma epistolar y deseo', 'Novela con múltiples voces.'],
  ['jekyll-hyde', 'Jekyll y Hyde: doble identidad y misterio', 'Secreto, narrador y transformación.'],
  ['isla-tesoro', 'La isla del tesoro: aventura y decisiones', 'Narrador, viaje del héroe y lealtad.'],
  ['quijote', 'Don Quijote: imaginación, humor y aventura', 'Pares de personajes y parodia.'],
  ['lazarillo', 'Lazarillo: crítica social y picaresca', 'Narrador protagonista, ironía y supervivencia.'],
  ['niebla', 'Niebla: identidad, ficción y libertad', 'Metaficción sin perder el hilo.'],
  ['facundo', 'Facundo: civilización y barbarie', 'Ensayo político y figuras de la pampa.'],
  ['ariel', 'Ariel: idealismo y juventud americana', 'Ideas de Rodó para el debate cultural.'],
  ['pazos-ulloa', 'Los pazos de Ulloa: naturalismo gallego', 'Poder rural, personajes y ambiente.']
];

const GENRE_ORDER = ['Novela', 'Cuentos', 'Poesía', 'Teatro', 'Ensayo', 'Historia', 'Clásico', 'Aventura', 'Misterio', 'Educativo', 'Revista', 'Cómic', 'Investigación'];
const GUIDE_NOTES = {
  'sub-terra': {
    look: 'Fíjate en Diamante, en el minero que lee y en el silencio de los otros. El cuento no explica la tesis: la muestra.',
    q: [
      '¿Qué trabajo hace la comparación entre el caballo y los obreros?',
      'Cuando el viejo habla de oprimidos, ¿el grupo lo sigue o lo deja solo? ¿Qué implica eso?',
      'Elige una imagen (araña, rebaño, llano gris) y di qué representa en el cuento.'
    ]
  },
  'martin-rivas': {
    look: 'Martín llega a Santiago sin capital. Mira cómo habla, cómo lo miran los Encina y qué valen el dinero y el honor en cada escena.',
    q: [
      '¿Qué lo distingue de Agustín Encina, más allá del origen?',
      'Leonor cambia. ¿En qué escena se nota, y qué la obliga a cambiar?',
      'La novela es de costumbres. ¿Qué crítica del Santiago de 1850 se ve sin que el narrador la declare?'
    ]
  },
  'juana-lucero': {
    look: 'Sigue a Juana en la ciudad: quién la nombra, quién la usa y qué espacio le queda.',
    q: [
      '¿Cómo se construye su identidad frente a la mirada ajena?',
      '¿Qué papel juega el espacio urbano (calle, pieza, salón) en su destino?',
      '¿Dónde aparece la desigualdad: en el diálogo, en el trabajo o en el deseo?'
    ]
  },
  'cuentos-amor': {
    look: 'En Quiroga el desenlace no es sorpresa vacía: cada detalle del monte o de la casa lo prepara.',
    q: [
      'Elige un cuento. ¿Cuál es el punto exacto en que el peligro se vuelve irreversible?',
      '¿Cómo usa el narrador el tiempo (espera, fiebre, noche) para tensar?',
      '¿Naturaleza hostil o decisión humana? Argumenta con una escena.'
    ]
  },
  'frankenstein': {
    look: 'Hay más de un narrador. Pregúntate quién pide empatía y con qué derecho.',
    q: [
      '¿La criatura es monstruo por su cuerpo o por cómo la reciben?',
      '¿Qué responsabilidad tiene Víctor como creador y como narrador de sí mismo?',
      'Elige una carta o un marco narrativo y di para qué sirve.'
    ]
  },
  'dracula': {
    look: 'El miedo circula en diarios, cartas y recortes. La forma es parte del tema.',
    q: [
      '¿Por qué Stoker fragmenta la voz en vez de contar en tercera persona?',
      '¿Qué amenaza el conde, además de la sangre: la casa, el imperio, el deseo?',
      'Compara a Mina y a Lucy: ¿qué se permite a cada una?'
    ]
  },
  'jekyll-hyde': {
    look: 'El secreto no está solo en la poción: está en quién puede circular de noche por Londres.',
    q: [
      '¿Hyde es otro ser o una parte de Jekyll que la ciudad ya conocía?',
      '¿Qué ve Utterson y qué se niega a ver?',
      '¿El relato es policial, moral o científico? Justifica con un pasaje.'
    ]
  },
  'isla-tesoro': {
    look: 'Jim narra. Cada alianza (Trelawney, Silver, los marineros) tiene un precio.',
    q: [
      '¿En qué momento Jim deja de ser un niño que oye y empieza a decidir?',
      'Silver es leal y traidor. ¿El texto lo condena del todo?',
      'El mapa organiza el viaje. ¿También organiza el deseo de los adultos?'
    ]
  },
  'quijote': {
    look: 'La locura de Alonso Quijano produce un método: leer el mundo como si fuera libro.',
    q: [
      '¿Sancho es contraste o complemento? Elige una escena de diálogo.',
      '¿Dónde parodia Cervantes los libros de caballerías y dónde se toma en serio el daño?',
      'Primera y segunda parte no son iguales. ¿Qué cambia cuando los personajes ya son famosos?'
    ]
  },
  'lazarillo': {
    look: 'Lázaro cuenta su vida para justificarse. El hambre organiza cada tratado.',
    q: [
      '¿Por qué el narrador necesita explicar su “caso” al destinatario?',
      'Elige un amo. ¿Qué vicio social se ve a través de él?',
      '¿El final es ascenso o ironía? Cita el último tratado.'
    ]
  },
  'niebla': {
    look: 'Unamuno llama “nivola” a esto. Augusto dialoga con su autor: la ficción se declara.',
    q: [
      '¿Qué gana el texto al romper la cuarta pared?',
      '¿Augusto es libre dentro de la novela? ¿Y el lector?',
      'Compara este juego con el Quijote: ¿imitación o otra pregunta?'
    ]
  },
  'facundo': {
    look: 'No es novela: es ensayo político. “Civilización y barbarie” es un esquema, no un dato.',
    q: [
      '¿A quién sirve oponer ciudad y pampa en 1845?',
      'Facundo Quiroga: ¿biografía, símbolo o enemigo?',
      '¿Dónde el texto describe y dónde predica? Separa un pasaje de cada tipo.'
    ]
  },
  'ariel': {
    look: 'Rodó habla a la juventud de América. Calibán y Ariel no son personas: son apuestas culturales.',
    q: [
      '¿Qué le pide Rodó a su generación, en concreto?',
      '¿Qué riesgo tiene idealizar “el espíritu” frente al trabajo y la técnica?',
      'Lee un párrafo y di si hoy suena vigente, paternal o ambas cosas.'
    ]
  },
  'pazos-ulloa': {
    look: 'El pazo, la caza, la lluvia: el medio no es decorado. Julián llega de fuera.',
    q: [
      '¿Qué ve Julián que los de la casa ya no ven?',
      '¿Nucha tiene margen de decisión? Argumenta con una escena.',
      'Naturalismo: ¿el medio determina o el carácter? Elige evidencia.'
    ]
  }
};
const PLACES = ['Chile', 'Latinoamérica', 'Universal'];
const LANG_LABEL = { es: 'Español', en: 'English', fr: 'Français', de: 'Deutsch', it: 'Italiano', pt: 'Português', la: 'Latín' };
const allBooks = () => (typeof books !== 'undefined' ? books : []);
const catalogList = () => allBooks().filter(b => !b.hidden);
const isVisibleBook = id => catalogList().some(x => x.id === id);
const visibleGuides = () => guides.filter(g => isVisibleBook(g[0]));
const bookLang = b => b.lang || 'es';
const langsInCatalog = () => {
  const seen = new Set(catalogList().map(bookLang));
  return Object.keys(LANG_LABEL).filter(k => seen.has(k));
};
const fold = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const bookHay = b => fold([b.title, b.author, b.genre, b.type, b.place, LANG_LABEL[bookLang(b)], b.desc, b.year].join(' '));
const bookGenre = b => b.genre || b.type || 'Otros';
const genresInCatalog = () => {
  const seen = new Set(catalogList().map(bookGenre));
  return [...GENRE_ORDER.filter(g => seen.has(g)), ...[...seen].filter(g => !GENRE_ORDER.includes(g)).sort()];
};
const countWhere = pred => catalogList().filter(pred).length;

/** Afiliados Buscalibre (Chile). Tras aprobación, pega el ID en localStorage:
 *  localStorage.setItem('hojear-bc-aff', 'TU_ID')
 *  o define HOJEAR_BC_AFFILIATE_ID abajo. */
const HOJEAR_BC_AFFILIATE_ID = (typeof localStorage !== 'undefined' && localStorage.getItem('hojear-bc-aff')) || '';
const BC_SEARCH = 'https://www.buscalibre.cl/libros/search';

const readableCount = () => catalogList().filter(b => b.hasText).length;
const chileCount = () => catalogList().filter(b => b.hasText && b.place === 'Chile').length;
const oerCount = () => catalogList().filter(b => b.license && String(b.license).indexOf('CC') === 0).length;
const dpCount = () => catalogList().filter(b => /dominio p/i.test(b.license || '')).length;
const audioCount = () => catalogList().filter(hasAudio).length;
const magCount = () => catalogList().filter(b => bookGenre(b) === 'Revista').length;
const comicCount = () => catalogList().filter(b => bookGenre(b) === 'Cómic').length;
const fmtN = n => new Intl.NumberFormat('es-CL').format(n);
const q = new URLSearchParams(location.search);
let view = q.get('vista') || 'inicio';
let selected = q.get('libro') || 'quijote';

const link = (vista, extra = '') => `?vista=${vista}${extra}`;
const audioPack = id => (typeof hojearAudio !== 'undefined' && hojearAudio[id]) || null;
const hasAudio = b => {
  if (!b || !b.id) return false;
  if (typeof HOJEAR_AUDIO_IDS !== 'undefined') return HOJEAR_AUDIO_IDS.has(b.id);
  return !!(audioPack(b.id) && audioPack(b.id).tracks && audioPack(b.id).tracks.length);
};
let _audioLoadPromise = null;
function ensureAudioLoaded() {
  if (typeof hojearAudio !== 'undefined') return Promise.resolve(hojearAudio);
  if (_audioLoadPromise) return _audioLoadPromise;
  _audioLoadPromise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'audio.js?v=20260828-swiss';
    s.async = true;
    s.onload = () => resolve(typeof hojearAudio !== 'undefined' ? hojearAudio : {});
    s.onerror = () => reject(new Error('No se pudo cargar audio.js'));
    document.head.appendChild(s);
  });
  return _audioLoadPromise;
}
const escapeHtml = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const esc = escapeHtml;
const fmtTime = sec => {
  sec = Math.max(0, Math.floor(Number(sec) || 0));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  const mm = h ? String(m).padStart(2, '0') : String(m);
  const ss = String(s).padStart(2, '0');
  return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
};
/** Link de compra Buscalibre (edición física / moderna). */
const buyUrl = b => {
  if (b.buyUrl) return b.buyUrl;
  const qstr = encodeURIComponent(`${b.title} ${b.author}`.trim());
  let url = `${BC_SEARCH}?q=${qstr}`;
  // Parámetro genérico; el panel de afiliados de Buscalibre puede dar links con tracking propio.
  if (HOJEAR_BC_AFFILIATE_ID) {
    url += `&afiliado=${encodeURIComponent(HOJEAR_BC_AFFILIATE_ID)}`;
  }
  return url;
};
const buyBtn = b => {
  if (!HOJEAR_BC_AFFILIATE_ID) return '';
  if (b.type === 'Revista' || b.genre === 'Revista' || (b.license && String(b.license).indexOf('CC') === 0)) return '';
  return `<a class="button alt buy-bc" href="${buyUrl(b)}" target="_blank" rel="noopener sponsored">Comprar el libro</a>`;
};
function savedReads() {
  const out = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || !k.startsWith('hojear-read-v1:')) continue;
      const id = k.slice('hojear-read-v1:'.length);
      const data = JSON.parse(localStorage.getItem(k) || 'null');
      const b = catalogList().find(x => x.id === id);
      if (!b || !data) continue;
      const page = Number(data.page) || 0;
      if (page < 1 && !(Number(data.scrollY) > 120)) continue;
      out.push({ b, page, mode: data.mode || 'page' });
    }
  } catch (_) {}
  return out.slice(0, 4);
}
function continueRail() {
  const items = savedReads();
  if (!items.length) return '';
  return `<section class="swiss-section" style="padding:36px 0 0">
    <div class="wrap">
      <div class="swiss-sec-head">
        <div>
          <span class="swiss-eyebrow">Tu lectura</span>
          <h2 class="swiss-h2">Seguir leyendo</h2>
        </div>
      </div>
      <div class="swiss-books-grid">${items.map(({ b, page }) =>
        `<a class="book-card-swiss" href="${link('leer', '&libro=' + b.id)}">
          <div class="bcs-head"><span class="bcs-id">en curso</span><span class="bcs-tag">${esc(bookGenre(b))}</span></div>
          <div class="bcs-body"><div class="bcs-title">${esc(b.title)}</div><div class="bcs-author">${esc(b.author)}</div></div>
          <div class="bcs-foot"><span>página ${page + 1}</span><span class="bcs-badge bcs-text">Continuar</span></div>
        </a>`
      ).join('')}</div>
    </div>
  </section>`;
}

function nav() {
  return `<nav><div class="wrap nav-in"><a class="brand" href="${link('inicio')}">Hojear</a><button type="button" class="nav-toggle" aria-label="Abrir menú" aria-expanded="false">Menú</button><div class="nav-links"><a href="${link('catalogo')}">Catálogo</a><a href="${link('catalogo', '&filtro=audio')}">Audio</a><a href="${link('catalogo', '&filtro=Revista')}">Revistas</a><a href="${link('guias')}">Guías</a><a class="pill" href="/contacto/?producto=Hojear+Plus">Plus</a></div></div></nav>`;
}
function bindNav() {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (!toggle || !links) return;
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });
}
function footer() {
  return `<footer class="footer"><div class="wrap foot"><span>Hojear · ETEMEN · dominio público y CC BY</span><span data-visitas hidden></span><span><a href="${link('catalogo')}">Catálogo</a> · <a href="${link('catalogo', '&filtro=Revista')}">Revistas</a> · <a href="${link('guias')}">Guías</a> · <a href="/contacto/?producto=Hojear+Plus">Plus</a></span></div></footer>`;
}

function bookCard(b) {
  const dest = b.hasText ? link('leer', '&libro=' + b.id) : link('libro', '&libro=' + b.id);
  const isMag = b.genre === 'Revista';
  const tagText = isMag ? 'Revista' : (b.genre || 'Libro');
  const yearText = b.year ? b.year : (b.place || 'Dominio público');
  const badgeHtml = hasAudio(b)
    ? `<span class="bcs-badge bcs-audio">Audio</span>`
    : `<span class="bcs-badge bcs-text">Texto</span>`;

  return `<a class="book-card-swiss ${isMag ? 'is-magazine' : ''}" href="${dest}">
    <div class="bcs-cover bcs-cover--${esc(b.color || 'neutral')}" aria-hidden="true"><span class="bcs-cover-title">${esc(b.title)}</span><span class="bcs-cover-author">${esc(b.author)}</span></div>
    <div class="bcs-head">
      <span class="bcs-id">${esc(LANG_LABEL[bookLang(b)] || bookLang(b))}</span>
      <span class="bcs-tag">${esc(tagText)}</span>
    </div>
    <div class="bcs-body">
      <div class="bcs-title">${esc(b.title)}</div>
      <div class="bcs-author">${esc(b.author)}</div>
    </div>
    <div class="bcs-foot">
      <span class="bcs-meta">${esc(yearText)}</span>
      ${badgeHtml}
    </div>
  </a>`;
}

function home() {
  const visible = catalogList();
  const featured = visible.filter(b => b.hasText && b.genre !== 'Revista' && b.genre !== 'Cómic').slice(0, 8);
  const revistas = visible.filter(b => b.genre === 'Revista').slice(0, 6);
  const comics = visible.filter(b => b.genre === 'Cómic').slice(0, 4);
  const withAudio = visible.filter(hasAudio).slice(0, 6);
  const n = fmtN(readableCount());
  return `<main class="swiss-main">
  <div class="swiss-ticker">
    <div class="wrap swiss-ticker-in">
      <div style="display:flex;align-items:center;gap:10px">
        <span class="ticker-dot"></span>
        <span class="ticker-text">${n} obras para leer · ${fmtN(audioCount())} con audio · sin anuncios</span>
      </div>
      <span class="ticker-loc">Chile</span>
    </div>
  </div>

  <section class="swiss-hero">
    <div class="wrap">
      <div class="swiss-hero-grid">
        <div class="swiss-hero-left">
          <span class="swiss-eyebrow">Biblioteca digital</span>
          <h1 class="swiss-h1">No solo leas.<br><em>Entiende.</em></h1>
          <p class="swiss-lead">Clásicos, revistas y cómics de dominio público. Busca, abre y lee. El audio, cuando hay, suena aquí mismo.</p>
          <div class="swiss-actions">
            <a class="btn-swiss btn-primary" href="${link('catalogo')}">Ver el catálogo</a>
            <a class="btn-swiss btn-ghost" href="${link('leer', '&libro=sub-terra')}">Leer Sub terra</a>
          </div>
        </div>
        <div class="swiss-hero-right">
          <form class="swiss-search" action="" method="get">
            <input type="hidden" name="vista" value="catalogo">
            <div class="search-box-swiss">
              <span class="search-prompt">/</span>
              <input id="home-q" name="q" type="search" placeholder="Título, autor o género" autocomplete="off">
              <button type="submit" class="search-submit-swiss">Buscar</button>
            </div>
          </form>
          <div class="swiss-metrics-grid">
            <div class="sm-card"><div class="sm-num">${n}</div><div class="sm-lbl">Títulos</div></div>
            <div class="sm-card"><div class="sm-num">${fmtN(dpCount())}</div><div class="sm-lbl">Dominio público</div></div>
            <div class="sm-card"><div class="sm-num">${fmtN(oerCount())}</div><div class="sm-lbl">Guías CC BY</div></div>
          </div>
        </div>
      </div>
    </div>
  </section>
  ${continueRail()}
  <section class="swiss-section">
    <div class="wrap">
      <div class="swiss-sec-head">
        <div>
          <span class="swiss-eyebrow">Para empezar</span>
          <h2 class="swiss-h2">Obras de lectura inmediata</h2>
        </div>
        <a class="swiss-link" href="${link('catalogo')}">Todo el catálogo →</a>
      </div>
      <div class="swiss-books-grid">${featured.map(bookCard).join('')}</div>
    </div>
  </section>
  <section class="swiss-section">
    <div class="wrap">
      <div class="swiss-sec-head">
        <div>
          <span class="swiss-eyebrow">Audio</span>
          <h2 class="swiss-h2">${fmtN(audioCount())} libros para escuchar aquí</h2>
          <p class="swiss-sec-sub">LibriVox, dentro de Hojear. Radio de época opcional.</p>
        </div>
        <a class="swiss-link" href="${link('catalogo', '&filtro=audio')}">Con audio →</a>
      </div>
      <div class="swiss-books-grid">${withAudio.map(bookCard).join('')}</div>
    </div>
  </section>
  <section class="swiss-section swiss-hemeroteca">
    <div class="wrap">
      <div class="swiss-sec-head">
        <div>
          <span class="swiss-eyebrow" style="color:var(--gold,#E29D52)">Revistas</span>
          <h2 class="swiss-h2">${fmtN(magCount())} números históricos</h2>
          <p class="swiss-sec-sub">Prensa y humor gráfico de dominio público.</p>
        </div>
        <a class="swiss-link" href="${link('catalogo', '&filtro=Revista')}">Ver revistas →</a>
      </div>
      <div class="swiss-books-grid">${revistas.map(bookCard).join('')}</div>
    </div>
  </section>
  ${comics.length ? `<section class="swiss-section">
    <div class="wrap">
      <div class="swiss-sec-head">
        <div>
          <span class="swiss-eyebrow">Cómic</span>
          <h2 class="swiss-h2">Páginas ilustradas</h2>
        </div>
        <a class="swiss-link" href="${link('catalogo', '&filtro=Cómic')}">Ver cómics →</a>
      </div>
      <div class="swiss-books-grid">${comics.map(bookCard).join('')}</div>
    </div>
  </section>` : ''}
  </main>`;
}

function chip(mode, filter, title, extraClass = '') {
  return `<button type="button" class="chip ${extraClass}" data-mode="${mode}" data-filter="${filter}" aria-pressed="false">${title}</button>`;
}

function catalogue() {
  const n = fmtN(readableCount());
  const langs = langsInCatalog();
  const genres = genresInCatalog();
  const otherLangCount = countWhere(b => bookLang(b) !== 'es');
  return `<main class="page swiss-cat-page"><div class="wrap">
    <div class="crumb swiss-crumb"><a href="${link('inicio')}">Inicio</a> / Catálogo</div>
    <div class="swiss-cat-header">
      <h1 class="swiss-h1" style="font-size:clamp(2.2rem,5vw,3.6rem);margin:0 0 8px">Catálogo</h1>
      <p class="swiss-lead" style="max-width:40rem">${n} títulos. ${fmtN(dpCount())} en dominio público, ${fmtN(oerCount())} guías con licencia CC BY. ${fmtN(audioCount())} se pueden escuchar aquí.</p>
    </div>
    
    <div class="swiss-search-bar">
      <span class="search-prompt">/</span>
      <input id="cat-q" type="search" placeholder="Título, autor o género" autocomplete="off" spellcheck="false">
      <span class="search-kbd">Esc limpia</span>
    </div>

    <div class="swiss-filter-pills" id="filters-quick">
      ${chip('reset', 'todos', 'Todos', 'active')}
      ${chip('lang', 'es', 'Español')}
      ${otherLangCount ? chip('lang', 'otros', 'Otros idiomas') : ''}
      ${chip('place', 'Chile', 'Chile')}
      ${chip('place', 'Latinoamérica', 'Latinoamérica')}
      ${chip('genre', 'Novela', 'Novela')}
      ${chip('genre', 'Cuentos', 'Cuentos')}
      ${chip('genre', 'Poesía', 'Poesía')}
      ${chip('genre', 'Teatro', 'Teatro')}
      ${chip('genre', 'Ensayo', 'Ensayo')}
      ${chip('genre', 'Cómic', 'Cómic')}
      ${chip('genre', 'Revista', 'Revistas')}
      ${chip('audio', 'audio', 'Con audio')}
      ${chip('license', 'oer', 'Guías CC BY')}
    </div>

    <div class="cat-filter-controls" aria-label="Filtros completos">
      <label class="cat-select-wrap">Idioma
        <select id="cat-lang" class="cat-select">
          <option value="todos">Todos los idiomas</option>
          ${otherLangCount ? `<option value="otros">Otros idiomas (${otherLangCount})</option>` : ''}
          ${langs.map(k => `<option value="${k}">${esc(LANG_LABEL[k] || k)} (${countWhere(b => bookLang(b) === k)})</option>`).join('')}
        </select>
      </label>
      <label class="cat-select-wrap">Género
        <select id="cat-genre" class="cat-select">
          <option value="Todos">Todos los géneros</option>
          ${genres.map(g => `<option value="${esc(g)}">${esc(g)} (${countWhere(b => bookGenre(b) === g)})</option>`).join('')}
        </select>
      </label>
      <label class="cat-select-wrap">Origen
        <select id="cat-place" class="cat-select">
          <option value="todos">Todos los orígenes</option>
          ${PLACES.map(p => `<option value="${esc(p)}">${esc(p)} (${countWhere(b => b.place === p)})</option>`).join('')}
        </select>
      </label>
    </div>

    <div class="swiss-cat-meta-bar">
      <span class="cat-count" id="cat-count">Cargando…</span>
      <span class="swiss-grid-label">Por género</span>
    </div>

    <div id="catalogue-books" class="catalogue-container"></div>
  </div></main>`;
}

function unavailableBookPage(b) {
  return `<main class="page"><div class="wrap">
    <div class="crumb swiss-crumb"><a href="${link('inicio')}">Inicio</a> / <a href="${link('catalogo')}">Catálogo</a></div>
    <div class="pend">
      <div class="pend-mark">!</div>
      <span class="eyebrow">No disponible</span>
      <h1 class="pend-h1">«${esc(b.title)}» no está disponible en el catálogo público.</h1>
      <p class="lead">Esta obra fue retirada temporalmente mientras revisamos su edición íntegra o su situación de dominio público en Chile.</p>
      <div class="actions pend-actions">
        <a class="button" href="${link('catalogo')}">Explorar el catálogo</a>
      </div>
    </div>
  </div></main>`;
}

function bookPage(b) {
  const readBtn = b.hasText
    ? `<a class="btn-swiss btn-primary" href="${link('leer', '&libro=' + b.id)}">Leer ahora</a>`
    : `<a class="btn-swiss btn-ghost" href="${link('catalogo')}">Volver al catálogo</a>`;
  const license = b.license || 'Dominio público';
  const hlN = (() => {
    try { return (JSON.parse(localStorage.getItem('hojear-hl-v1:' + b.id) || '[]') || []).length; } catch (_) { return 0; }
  })();
  return `<main class="page swiss-book-page"><div class="wrap">
    <div class="crumb swiss-crumb"><a href="${link('inicio')}">Inicio</a> / <a href="${link('catalogo')}">Catálogo</a> / ${esc(b.title)}</div>
    <section class="swiss-book-specimen">
      <div class="sbs-card">
        <div class="bcs-head">
          <span class="bcs-id">${esc(LANG_LABEL[bookLang(b)] || '')}</span>
          <span class="bcs-tag">${esc(b.genre || 'Libro')}</span>
        </div>
        <h1 class="sbs-title" style="font-family:var(--serif);font-size:clamp(2.2rem,5vw,3.4rem);margin:8px 0 12px;color:var(--ink)">${esc(b.title)}</h1>
        <div class="sbs-author" style="font-size:1.1rem;color:var(--ink2);margin-bottom:6px">${esc(b.author)}</div>
        <div class="sbs-meta" style="font-family:var(--mono);font-size:.78rem;color:var(--ink3);margin-bottom:20px">${b.year ? b.year : ''}${b.place ? ' · ' + esc(b.place) : ''} · ${esc(license)}</div>
        <p class="sbs-desc" style="font-size:1.05rem;line-height:1.7;color:var(--ink2);max-width:680px">${esc(b.desc || '')}</p>
        ${hlN ? `<p class="sbs-desc" style="color:var(--gold)">Tienes ${hlN} ${hlN === 1 ? 'párrafo marcado' : 'párrafos marcados'} en este libro.</p>` : ''}
        <p class="libro-hits" id="libro-hits" hidden></p>
        <div class="swiss-actions" style="margin-top:32px">
          ${readBtn}
          ${hasAudio(b) ? `<a class="btn-swiss btn-ghost" href="${link('escuchar', '&libro=' + b.id)}">Escuchar</a>` : ''}
          <a class="btn-swiss btn-ghost" href="${link('guia', '&libro=' + b.id)}">Guía</a>
          ${buyBtn(b)}
        </div>
      </div>
    </section>
  </div></main>`;
}

function internalReader(b) {
  if (!b.hasText) {
    return `<main class="page"><div class="wrap">
      <div class="crumb"><a href="${link('catalogo')}">Libros</a> / ${b.title}</div>
      <div class="pend">
        <div class="pend-mark">⏳</div>
        <span class="eyebrow">Aún no</span>
        <h2 class="pend-h1">Este libro todavía no se puede leer aquí.</h2>
        <p class="lead">Elige otro o abre la guía de «${b.title}».</p>
        <div class="actions pend-actions">
          <a class="button" href="${link('catalogo')}">Ver los libros</a>
          <a class="button alt" href="${link('guia', '&libro=' + b.id)}">Abrir guía</a>
        </div>
      </div>
    </div></main>`;
  }
  return `<main class="page reader-page"><div class="wrap">
    <div class="reader-stage theme-paper mode-page" id="reader-stage">
      <header class="reader-topbar" id="reader-topbar">
        <a class="back" href="${link('catalogo')}" title="Volver a los libros">← Libros</a>
        <a class="meta-mini" href="${link('libro', '&libro=' + b.id)}"><strong>${b.title}</strong></a>
        <div class="reader-tools">
          ${hasAudio(b) ? `<button type="button" id="fr-audio-toggle" class="rtool" title="Escuchar audio flotante" aria-label="Escuchar audio">🎧 Audio</button>` : ''}
          <button type="button" id="fr-fullscreen" class="rtool" title="Pantalla completa Zen (F)" aria-label="Pantalla completa">⛶ Zen</button>
          <button type="button" id="fr-settings" class="rtool" title="Letra y pantalla" aria-label="Letra y pantalla">Aa</button>
        </div>
      </header>
      <button type="button" class="zen-exit-hint" id="zen-exit-hint" title="Salir de pantalla completa">✕ Salir Zen</button>
      <div class="reader-settings" id="reader-settings" hidden>
        <div class="set-row">
          <span>Letra</span>
          <button type="button" id="fr-minus" class="rtool" aria-label="Letra más chica">A−</button>
          <button type="button" id="fr-plus" class="rtool" aria-label="Letra más grande">A+</button>
        </div>
        <div class="set-row">
          <span>Pantalla</span>
          <div class="theme-choice" role="group" aria-label="Pantalla">
            <button type="button" class="theme-choice-btn active" data-theme="paper">Clara</button>
            <button type="button" class="theme-choice-btn" data-theme="sepia">Sepia</button>
            <button type="button" class="theme-choice-btn" data-theme="night">Noche</button>
          </div>
        </div>
        <div class="set-row">
          <span>Vista</span>
          <div class="theme-choice" role="group" aria-label="Modo de lectura">
            <button type="button" class="mode-choice-btn active" data-mode="page">Página única</button>
            <button type="button" class="mode-choice-btn" data-mode="book">Doble hoja</button>
            <button type="button" class="mode-choice-btn" data-mode="scroll">Scroll</button>
          </div>
        </div>
        <div class="reader-toc-inline" id="reader-toc" hidden>
          <div class="toc-head">Capítulos</div>
          <div class="toc-list" id="toc-list"></div>
        </div>
        <p class="set-row" style="margin:0;color:var(--read-muted)">Toca un párrafo para marcarlo. Queda guardado en este aparato.</p>
        <div class="set-links">
          <button type="button" class="simple-btn" id="fr-fs-btn">⛶ Pantalla completa</button>
          ${hasAudio(b) ? `<a class="simple-btn" href="${link('escuchar', '&libro=' + b.id)}">Página de Audio</a>` : ''}
          <a class="simple-btn" href="${link('guia', '&libro=' + b.id)}">Guía</a>
          <button type="button" class="simple-btn" id="read-reset">Empezar de nuevo</button>
        </div>
      </div>
      <button type="button" class="reader-side-btn side-prev" id="reader-side-prev" aria-label="Página anterior">‹</button>
      <button type="button" class="reader-side-btn side-next" id="reader-side-next" aria-label="Página siguiente">›</button>
      <div class="reader-shell" id="reader-shell">
        <div>
          <article class="reader-body mode-page" id="reader-text" style="--read-size:1.125rem;--read-lh:1.78;--read-measure:42rem">
            <p class="reader-loading">Abriendo el libro…</p>
          </article>
          <div class="book-desk" id="book-desk" aria-label="Libro abierto">
            <div class="book-open" id="book-open">
              <button type="button" class="book-hit book-hit-left" id="book-hit-left" aria-label="Página anterior"></button>
              <button type="button" class="book-hit book-hit-right" id="book-hit-right" aria-label="Página siguiente"></button>
              <div class="book-leaf leaf-left">
                <div class="leaf-inner" id="leaf-left"><p class="reader-loading">…</p></div>
                <span class="leaf-num" id="leaf-num-l"></span>
              </div>
              <div class="book-spine" aria-hidden="true"></div>
              <div class="book-leaf leaf-right">
                <div class="leaf-inner" id="leaf-right"><p class="reader-loading">…</p></div>
                <span class="leaf-num" id="leaf-num-r"></span>
              </div>
            </div>
          </div>
          <p class="book-hint" id="book-hint">Toca las flechas para pasar. Un toque en el párrafo lo marca.</p>
        </div>
      </div>
      ${hasAudio(b) ? `
      <div class="reader-audio-bar" id="reader-audio-bar" hidden>
        <audio id="fr-audio-el" preload="metadata"></audio>
        <div class="rab-row">
          <div class="rab-info" id="rab-info"><strong>Audio</strong></div>
          <div class="rab-controls">
            <button type="button" class="rab-btn" id="rab-prev" title="Capítulo anterior" aria-label="Capítulo anterior">«</button>
            <button type="button" class="rab-btn" id="rab-back15" title="Rebobinar 15s">−15s</button>
            <button type="button" class="rab-btn play-btn" id="rab-play" title="Reproducir / Pausa">▶</button>
            <button type="button" class="rab-btn" id="rab-fwd15" title="Avanzar 15s">+15s</button>
            <button type="button" class="rab-btn" id="rab-next" title="Capítulo siguiente" aria-label="Capítulo siguiente">»</button>
            <button type="button" class="rab-btn" id="rab-vintage" title="Efecto Radio Época / Gramófono 1920">📻 Radio</button>
            <button type="button" class="rab-btn" id="rab-speed" title="Velocidad">1x</button>
            <button type="button" class="rab-btn" id="rab-close" title="Ocultar audio">✕</button>
          </div>
        </div>
        <div class="rab-progress">
          <span id="rab-cur">0:00</span>
          <input type="range" id="rab-seek" min="0" max="1000" value="0" aria-label="Avance del audio">
          <span id="rab-dur">0:00</span>
        </div>
      </div>
      ` : ''}
      <div class="read-ctrl" id="read-ctrl" hidden>
        <button type="button" class="read-btn" id="read-prev" aria-label="Anterior">‹</button>
        <div class="read-mid">
          <div class="read-progress" id="read-bar"><span class="read-fill" id="read-fill"></span></div>
          <span class="read-meta" id="read-meta"></span>
        </div>
        <button type="button" class="read-btn" id="read-next" aria-label="Siguiente">›</button>
      </div>
      <p class="reader-credit">Hojear</p>
    </div>
  </div></main>`;
}

function guideList() {
  return `<main class="page"><div class="wrap">
    <div class="crumb"><a href="${link('inicio')}">Inicio</a> / Guías</div>
    <span class="eyebrow">Guías</span>
    <h1 style="font-size:clamp(2.8rem,5.5vw,4.8rem);max-width:800px">Para entender el libro.</h1>
    <p class="lead">Qué pasa, quién habla y qué preguntarte.</p>
    <div class="guide-list">${visibleGuides().map((g, i) =>
      `<article class="guide-card"><b>${String(i + 1).padStart(2, '0')}</b><div><h3>${g[1]}</h3><p>${g[2]}</p></div>
      <a class="simple-btn" href="${link('guia', '&libro=' + g[0])}">Abrir guía →</a></article>`
    ).join('')}</div>
  </div></main>`;
}

function guidePage(b) {
  const note = GUIDE_NOTES[b.id];
  const qs = (note && note.q) || [
    '¿Cuál es el conflicto que pone en movimiento la obra?',
    '¿Qué tensión de su época aparece, y dónde se ve?',
    'Elige un pasaje breve y explica qué hace en el conjunto.'
  ];
  const look = (note && note.look) || 'Quién cuenta, qué desea el personaje principal y qué obstáculo cambia el camino.';
  return `<main class="page"><div class="wrap">
    <div class="crumb"><a href="${link('inicio')}">Inicio</a> / <a href="${link('guias')}">Guías</a> / ${esc(b.title)}</div>
    <span class="eyebrow">Guía de lectura</span>
    <h1 style="font-size:clamp(2.2rem,5vw,3.8rem);max-width:760px">${esc(b.title)}</h1>
    <p class="lead">Para entender el libro, no para copiar un ensayo.</p>
    <section class="study">
      <article class="card">
        <h3>Antes de leer</h3>
        <p>${esc(b.desc || '')}</p>
        <p><strong>Fíjate en:</strong> ${esc(look)}</p>
        <h3 style="margin-top:30px">Preguntas</h3>
        ${qs.map((qst, i) => `<div class="question">${String(i + 1).padStart(2, '0')} · ${esc(qst)}</div>`).join('')}
      </article>
      <aside class="card">
        <h3>El libro</h3>
        <p><strong>Autor:</strong><br>${esc(b.author)}</p>
        <p><strong>Tipo:</strong><br>${esc(b.genre || b.type)}</p>
        <p><strong>De:</strong><br>${esc(b.place)}</p>
        ${b.hasText ? `<a class="button" style="margin-top:10px" href="${link('leer', '&libro=' + b.id)}">Leer</a>` : `<a class="button alt" style="margin-top:10px" href="${link('catalogo')}">Ver los libros</a>`}
      </aside>
    </section>
  </div></main>`;
}

function plans() {
  return `<main class="page"><div class="wrap">
    <span class="eyebrow">Plus</span>
    <h1 style="font-size:clamp(2.4rem,5vw,4rem);max-width:760px">Gratis para leer. Plus para publicar.</h1>
    <section class="study">
      <article class="card"><h3>Hojear</h3>
        <p><strong style="font:500 2.4rem var(--serif);color:var(--gold)">$0</strong></p>
        <p>Catálogo, lector, audio y guías. Sin anuncios.</p>
        <a class="button alt" href="${link('catalogo')}">Ver los libros</a>
      </article>
      <aside class="card"><h3>Hojear Plus</h3>
        <p><strong style="font:500 1.2rem var(--serif);color:var(--gold)">Consultar · según publicación</strong></p>
        <p>Visor para editoriales, revistas y academias: tu dominio, tu marca, sin anuncios.</p>
        <a class="button" href="/contacto/?producto=Hojear+Plus">Consultar</a>
      </aside>
    </section>
  </div></main>`;
}

function checkout() {
  return plans();
}

function resources() {
  return `<main class="page"><div class="wrap">
    <div class="crumb"><a href="${link('inicio')}">Inicio</a> / Fuentes</div>
    <span class="eyebrow">Fuentes</span>
    <h1 style="font-size:clamp(2.4rem,5vw,4rem);max-width:780px">De dónde salen los libros.</h1>
    <section class="study">
      <article class="card">
        <h3>Libros libres</h3>
        <p>Dominio público: Gutenberg, Wikisource y archivos públicos. Las guías propias van con licencia CC BY 4.0.</p>
        <a class="button" href="${link('catalogo')}">Ver los libros</a>
      </article>
      <aside class="card">
        <h3>Chile</h3>
        <p><em>Sub terra</em>, <em>Martín Rivas</em> y otros textos chilenos.</p>
        <a class="button" href="${link('catalogo')}&filtro=Chile">Ver Chile</a>
      </aside>
    </section>
    <section class="study">
      <article class="card">
        <h3>Escuchar</h3>
        <p>${fmtN(audioCount())} títulos con audio LibriVox, aquí mismo.</p>
        <a class="button" href="${link('escuchar', '&libro=lazarillo')}">Probar con Lazarillo</a>
      </article>
      <aside class="card">
        <h3>Plus</h3>
        <p>Si publicas, el visor puede ir con tu marca. Cotización por publicación.</p>
        <a class="button alt" href="/contacto/?producto=Hojear+Plus">Consultar</a>
      </aside>
    </section>
  </div></main>`;
}

function routes() {
  return `<main class="page"><div class="wrap">
    <div class="crumb"><a href="${link('inicio')}">Inicio</a> / Rutas</div>
    <span class="eyebrow">Por dónde empezar</span>
    <h1 style="font-size:clamp(2.6rem,5vw,4.4rem);max-width:780px">Cuatro caminos fáciles.</h1>
    <section class="study">
      <article class="card"><h3>Clásicos hispanos</h3>
        <p><em>Quijote</em>, <em>Lazarillo</em>, <em>El Buscón</em>, <em>Niebla</em>.</p>
        <a class="button" href="${link('leer', '&libro=quijote')}">Empezar con el Quijote →</a>
      </article>
      <aside class="card"><h3>América que piensa</h3>
        <p><em>Facundo</em>, <em>Ariel</em>, <em>La Edad de Oro</em>, <em>Azul...</em></p>
        <a class="button" href="${link('leer', '&libro=ariel')}">Leer Ariel →</a>
      </aside>
    </section>
    <section class="study">
      <article class="card"><h3>Realismo español</h3>
        <p>Galdós y Pardo Bazán: <em>Marianela</em>, <em>Misericordia</em>, <em>Los pazos de Ulloa</em>.</p>
        <a class="button" href="${link('leer', '&libro=marianela')}">Abrir Marianela →</a>
      </article>
      <aside class="card"><h3>Estudio e investigación</h3>
        <p>Filosofía de Balmes, geografía histórica, informe Hiroshima y biografías.</p>
        <a class="button" href="${link('catalogo', '&filtro=Educativo')}">Filtrar educativos →</a>
      </aside>
    </section>
  </div></main>`;
}

function join() {
  return plans();
}

function how() {
  return plans();
}

/* ── Lector: libro por hojas (default) + scroll opcional ── */
function leerLoader(b) {
  const art = document.getElementById('reader-text');
  if (!art) return;
  document.body.classList.add('reading-mode');
  const stage = document.getElementById('reader-stage');
  const shell = document.getElementById('reader-shell');
  const topbar = document.getElementById('reader-topbar');
  const settings = document.getElementById('reader-settings');
  const ctrl = document.getElementById('read-ctrl');
  const prevBtn = document.getElementById('read-prev');
  const nextBtn = document.getElementById('read-next');
  const metaEl = document.getElementById('read-meta');
  const fill = document.getElementById('read-fill');
  const tocList = document.getElementById('toc-list');
  const tocPanel = document.getElementById('reader-toc');
  const bookOpen = document.getElementById('book-open');
  const leafL = document.getElementById('leaf-left');
  const leafR = document.getElementById('leaf-right');
  const numL = document.getElementById('leaf-num-l');
  const numR = document.getElementById('leaf-num-r');
  const hint = document.getElementById('book-hint');
  const storageKey = 'hojear-read-v1:' + b.id;
  let pages = [];
  let textPages = [];
  let rawParas = [];
  let totalWords = 0;
  let estMin = 1;
  let idx = 0; // índice de página o pliego
  let fr = 100;
  let lh = 178;
  let measure = 42;
  let theme = 'paper';
  let mode = 'page'; // page (Focus Única) | book (Doble hoja) | scroll (Scroll)
  let chromeTimer = null;
  let saveTimer = null;
  let scrollRaf = false;
  let flipping = false;
  let touchX = null;

  function esc(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function isHead(t) {
    if (t.length > 100) return false;
    if (/^(cap[ií]tulo|cap[\.\s]|parte\b|pr[oó]logo|ep[ií]logo|dedicatoria|libro\b|secci[óo]n|conclusi[óo]n|introducci[óo]n|acto\b|escena|tom[oa]\b|nota\b|ap[eé]ndice|advertencia|prefaci|editorial\b|cr[oó]nica|art[ií]culo|cuento\b|relato\b|reportaje|fasc[ií]culo|sumario|contents|stories|volumen|volume|issue|chapter)/i.test(t)) return true;
    const u = t.replace(/[.,;:!?¡¿"'()\-—–]/g, '').trim();
    return u.length > 3 && u.length < 70 && /^[A-ZÁÉÍÓÚÑÜ0-9][A-ZÁÉÍÓÚÑÜ0-9\s.,;:!?¡¿\-—']+$/.test(u);
  }
  function isMobileBook() {
    return window.innerWidth < 860;
  }
  function spreadStep() {
    return (mode === 'book' && !isMobileBook()) ? 2 : 1;
  }
  function applyChrome() {
    const base = 1.125 * (fr / 100);
    art.style.setProperty('--read-size', base.toFixed(3) + 'rem');
    art.style.setProperty('--read-lh', (lh / 100).toFixed(2));
    art.style.setProperty('--read-measure', measure + 'rem');
    if (bookOpen) {
      bookOpen.style.setProperty('--read-size', base.toFixed(3) + 'rem');
      bookOpen.style.setProperty('--read-lh', (lh / 100).toFixed(2));
    }
    if (stage) {
      const wasZen = stage.classList.contains('is-zen');
      const wasShow = stage.classList.contains('show-chrome');
      stage.className = 'reader-stage theme-' + theme + ' mode-' + mode + (wasZen ? ' is-zen' : '') + (wasShow ? ' show-chrome' : '');
    }
    document.body.dataset.readerTheme = theme;
    art.classList.remove('mode-scroll', 'mode-book', 'mode-page');
    art.classList.add('mode-' + mode);
    document.querySelectorAll('.theme-choice-btn').forEach(p => {
      p.classList.toggle('active', p.dataset.theme === theme);
    });
    document.querySelectorAll('.mode-choice-btn').forEach(p => {
      p.classList.toggle('active', p.dataset.mode === mode);
    });
  }
  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify({ page: idx, fr, lh, measure, theme, mode, scrollY: window.scrollY }));
    } catch (_) {}
  }
  function saveDebounced() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(save, 400);
  }
  function loadSaved() {
    try {
      const cur = localStorage.getItem(storageKey);
      if (cur) return JSON.parse(cur);
      const legacyKeys = ['umbral-read-v3:' + b.id, 'Umbral-read-v3:' + b.id];
      for (const k of legacyKeys) {
        const old = localStorage.getItem(k);
        if (old) {
          localStorage.setItem(storageKey, old);
          try { localStorage.removeItem(k); } catch (_) {}
          return JSON.parse(old);
        }
      }
      return null;
    } catch (_) { return null; }
  }
  const hlStore = 'hojear-hl-v1:' + b.id;
  let highlights = new Set();
  try { highlights = new Set(JSON.parse(localStorage.getItem(hlStore) || '[]')); } catch (_) { highlights = new Set(); }
  const saveHl = () => { try { localStorage.setItem(hlStore, JSON.stringify([...highlights])); } catch (_) {} };
  const hlKey = t => fold(String(t || '')).replace(/\s+/g, ' ').slice(0, 96);
  const isPoetry = bookGenre(b) === 'Poesía';
  function formatInline(raw) {
    let s = esc(raw);
    s = s.replace(/(^|[\s(«"'])_([^_\n]{1,160}?)_(?=[\s.,;:!?)"'»]|$)/g, '$1<em>$2</em>');
    if (isPoetry) s = s.replace(/\n/g, '<br>');
    return s;
  }
  function paraToHtml(t, withDrop, paraIdx) {
    if (isHead(t)) {
      const idAttr = typeof paraIdx === 'number' ? ' id="cap-' + paraIdx + '"' : '';
      return '<h3 class="p-h"' + idAttr + '>' + formatInline(t) + '</h3>';
    }
    const key = hlKey(t);
    const on = highlights.has(key) ? ' is-hl' : '';
    const drop = withDrop ? ' firstbit' : '';
    return '<p class="p-body' + drop + on + '" data-hl="' + esc(key) + '">' + formatInline(t) + '</p>';
  }
  if (stage && !stage.dataset.hlBound) {
    stage.dataset.hlBound = '1';
    stage.addEventListener('click', e => {
      const p = e.target.closest('p[data-hl]');
      if (!p || !stage.contains(p)) return;
      const key = p.getAttribute('data-hl');
      if (!key) return;
      if (highlights.has(key)) { highlights.delete(key); p.classList.remove('is-hl'); }
      else { highlights.add(key); p.classList.add('is-hl'); }
      saveHl();
    });
  }
  function stripFrontMatter(raw) {
    let t = String(raw || '').replace(/\r\n/g, '\n');
    const gStart = t.search(/\*\*\*\s*START OF (?:THIS|THE) PROJECT GUTENBERG/i);
    if (gStart >= 0) {
      const nl = t.indexOf('\n', gStart);
      if (nl > 0) t = t.slice(nl + 1);
    }
    const gEnd = t.search(/\*\*\*\s*END OF (?:THIS|THE) PROJECT GUTENBERG/i);
    if (gEnd > 2000) t = t.slice(0, gEnd);
    if (b.id === 'quijote') {
      const i = t.search(/En un lugar de la Mancha/i);
      if (i > 400) t = t.slice(i);
    }
    return t;
  }
  function pageHtml(pageIndex, isFirstOverall) {
    if (pageIndex < 0 || pageIndex >= pages.length) {
      return '<div class="leaf-empty">—</div>';
    }
    const seg = pages[pageIndex];
    if (seg && seg[0] && seg[0].image) {
      let ocr = '';
      if (pageIndex === 0 && textPages.length) {
        ocr = '<details class="reader-image-text"><summary>Leer historia y diálogos · transcripción OCR</summary><div>' + textPages.flat().map((q, i) => paraToHtml(q.trim(), i === 0)).join('') + '</div></details>';
      }
      return '<figure class="reader-image-page"><img src="' + esc(seg[0].image) + '" alt="' + esc(b.title + ', página ' + (pageIndex + 1)) + '" loading="lazy"><figcaption>' + esc(b.title) + ' · página ' + (pageIndex + 1) + '</figcaption></figure>' + ocr;
    }
    let h = '';
    if (pageIndex === 0 && isFirstOverall) {
      h += '<div class="p-cover"><h2 class="p-chapter">' + esc(b.title) + '</h2><p class="p-author">' + esc(b.author) + ' · ' + esc(String(b.year)) + '</p></div>';
    }
    let firstP = pageIndex === 0;
    for (const q of seg) {
      const t = q.trim();
      if (!isHead(t) && firstP) {
        h += paraToHtml(t, pageIndex === 0);
        firstP = false;
      } else {
        h += paraToHtml(t, false);
        if (!isHead(t)) firstP = false;
      }
    }
    return h || '<div class="leaf-empty">—</div>';
  }
  function animateFlip(dir) {
    if (!bookOpen || flipping) return Promise.resolve();
    flipping = true;
    bookOpen.classList.remove('is-flipping-next', 'is-flipping-prev');
    void bookOpen.offsetWidth;
    bookOpen.classList.add(dir === 'next' ? 'is-flipping-next' : 'is-flipping-prev');
    return new Promise(res => {
      setTimeout(() => {
        bookOpen.classList.remove('is-flipping-next', 'is-flipping-prev');
        flipping = false;
        res();
      }, 480);
    });
  }
  function renderContent(i, withAnim) {
    const isTwoCol = (mode === 'book' && !isMobileBook());
    const step = isTwoCol ? 2 : 1;
    const maxIdx = Math.max(0, pages.length - 1);
    if (isTwoCol) i = Math.floor(i / 2) * 2;
    idx = Math.max(0, Math.min(maxIdx, i));

    const paint = () => {
      if (mode === 'page') {
        art.innerHTML = pageHtml(idx, true);
      } else if (mode === 'book') {
        if (isMobileBook()) {
          if (leafL) leafL.innerHTML = '';
          if (leafR) leafR.innerHTML = pageHtml(idx, true);
          if (numL) numL.textContent = '';
          if (numR) numR.textContent = String(idx + 1);
        } else {
          if (leafL) leafL.innerHTML = pageHtml(idx, true);
          if (leafR) leafR.innerHTML = pageHtml(idx + 1, true);
          if (numL) numL.textContent = pages[idx] ? String(idx + 1) : '';
          if (numR) numR.textContent = pages[idx + 1] ? String(idx + 2) : '';
        }
      }
      updateProgress();
      window.scrollTo({ top: 0, behavior: 'auto' });
      save();
    };

    if (withAnim && mode === 'book') {
      animateFlip(withAnim).then(paint);
    } else {
      paint();
    }
  }
  function goNext() {
    if (mode === 'scroll' || flipping) return;
    const step = (mode === 'book' && !isMobileBook()) ? 2 : 1;
    if (idx + step >= pages.length) return;
    renderContent(idx + step, 'next');
  }
  function goPrev() {
    if (mode === 'scroll' || flipping) return;
    const step = (mode === 'book' && !isMobileBook()) ? 2 : 1;
    if (idx <= 0) return;
    renderContent(idx - step, 'prev');
  }
  function renderScroll() {
    let h = '<div class="p-cover"><h2 class="p-chapter">' + esc(b.title) + '</h2><p class="p-author">' + esc(b.author) + ' · ' + esc(String(b.year)) + '</p></div>';
    if (Array.isArray(b.imagePages) && textPages.length) {
      h += '<details class="reader-image-text reader-image-text-scroll"><summary>Leer historia y diálogos · transcripción OCR</summary><div>' + textPages.flat().map((q, i) => paraToHtml(q.trim(), i === 0)).join('') + '</div></details>';
    }
    let firstP = true;
    let paraCounter = 0;
    pages.forEach((seg, pi) => {
      if (pi > 0) h += '<hr class="page-break" data-page="' + pi + '">';
      if (seg && seg[0] && seg[0].image) {
        h += '<figure class="reader-image-page" id="img-page-' + pi + '"><img src="' + esc(seg[0].image) + '" alt="' + esc(b.title + ', página ' + (pi + 1)) + '" loading="lazy"><figcaption>' + esc(b.title) + ' · página ' + (pi + 1) + '</figcaption></figure>';
        return;
      }
      for (const q of seg) {
        const t = q.trim();
        const curIdx = paraCounter++;
        if (!isHead(t) && firstP) {
          h += paraToHtml(t, true, curIdx);
          firstP = false;
        } else {
          h += paraToHtml(t, false, curIdx);
          if (!isHead(t)) firstP = false;
        }
      }
    });
    art.innerHTML = h;
    updateProgress();
    save();
  }
  function updateProgress() {
    if (!pages.length) return;
    const sidePrev = document.getElementById('reader-side-prev');
    const sideNext = document.getElementById('reader-side-next');
    prevBtn.style.visibility = 'visible';
    nextBtn.style.visibility = 'visible';

    if (mode === 'page' || mode === 'book') {
      const isTwoCol = (mode === 'book' && !isMobileBook());
      const step = isTwoCol ? 2 : 1;
      const end = Math.min(pages.length, idx + step);
      metaEl.textContent = (isTwoCol
        ? (idx + 1) + (pages[idx + 1] ? '–' + (idx + 2) : '') + ' / ' + pages.length
        : (idx + 1) + ' / ' + pages.length) + ' · ~' + estMin + ' min';
      fill.style.width = pages.length > 1 ? Math.round((end / pages.length) * 100) + '%' : '100%';
      prevBtn.disabled = idx <= 0;
      nextBtn.disabled = idx + step >= pages.length;
      if (sidePrev) {
        sidePrev.style.display = mode === 'page' ? 'flex' : 'none';
        sidePrev.disabled = idx <= 0;
      }
      if (sideNext) {
        sideNext.style.display = mode === 'page' ? 'flex' : 'none';
        sideNext.disabled = idx + step >= pages.length;
      }
    } else {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.round((window.scrollY / max) * 100));
      metaEl.textContent = pct + '% leído · ~' + estMin + ' min';
      fill.style.width = pct + '%';
      prevBtn.style.visibility = 'hidden';
      nextBtn.style.visibility = 'hidden';
      if (sidePrev) sidePrev.style.display = 'none';
      if (sideNext) sideNext.style.display = 'none';
    }
  }
  function closeSettings() {
    if (settings) {
      settings.setAttribute('hidden', '');
      settings.classList.remove('open');
    }
    document.getElementById('fr-settings')?.classList.remove('active');
  }
  function buildToc() {
    if (!tocList) return;
    if (Array.isArray(b.imagePages) && b.imagePages.length) {
      if (tocPanel) tocPanel.hidden = false;
      tocList.innerHTML = b.imagePages.map((_, i) =>
        `<button type="button" class="toc-item" data-img-page="${i}">Lámina ${i + 1}</button>`
      ).join('');
      tocList.querySelectorAll('.toc-item').forEach(btn => {
        btn.addEventListener('click', () => {
          const p = parseInt(btn.dataset.imgPage, 10);
          closeSettings();
          if (mode === 'scroll') {
            const target = document.getElementById('img-page-' + p);
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            renderContent(p, false);
          }
        });
      });
      return;
    }
    const toc = [];
    rawParas.forEach((p, pi) => {
      if (isHead(p.trim())) toc.push({ title: p.trim().slice(0, 80), para: pi });
    });
    if (!toc.length) {
      tocList.innerHTML = '';
      if (tocPanel) tocPanel.hidden = true;
      return;
    }
    if (tocPanel) tocPanel.hidden = false;
    tocList.innerHTML = toc.map(t =>
      `<button type="button" class="toc-item" data-para="${t.para}">${esc(t.title)}</button>`
    ).join('');
    tocList.querySelectorAll('.toc-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const para = parseInt(btn.dataset.para, 10);
        closeSettings();
        if (mode === 'scroll') {
          const target = document.getElementById('cap-' + para);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            saveDebounced();
          }
          return;
        }
        let acc = 0;
        let pageFor = 0;
        for (let p = 0; p < pages.length; p++) {
          if (para >= acc && para < acc + pages[p].length) { pageFor = p; break; }
          acc += pages[p].length;
          pageFor = p;
        }
        renderContent(pageFor, false);
      });
    });
  }
  function showContent() {
    if (mode === 'scroll') renderScroll();
    else renderContent(idx, false);
  }

  fetch('libros/' + encodeURIComponent(b.id) + '.txt')
    .then(r => { if (!r.ok) throw new Error(String(r.status)); return r.text(); })
    .then(raw => {
      const t = stripFrontMatter(raw);
      const CHARS = isMobileBook() ? 1600 : 1400;
      const splitLong = (block) => {
        if (block.length <= CHARS) return [block];
        const out = [];
        const parts = block.split(/(?<=[\.\!\?…»"'])\s+|\n+/).map(s => s.trim()).filter(Boolean);
        let buf = '';
        const flush = () => { if (buf) { out.push(buf); buf = ''; } };
        for (const part of parts.length ? parts : [block]) {
          if ((buf + ' ' + part).trim().length > CHARS) {
            flush();
            if (part.length > CHARS) {
              for (let i = 0; i < part.length; i += CHARS) out.push(part.slice(i, i + CHARS));
            } else buf = part;
          } else {
            buf = buf ? (buf + ' ' + part) : part;
          }
        }
        flush();
        return out.length ? out : [block];
      };
      const blocks = t.replace(/\r\n/g, '\n').split(/\n{2,}/).map(x => x.trim()).filter(x => x.length);
      rawParas = [];
      for (const b0 of blocks) rawParas.push(...splitLong(b0));
      totalWords = rawParas.reduce((acc, p) => acc + (p ? p.split(/\s+/).length : 0), 0);
      estMin = Math.max(1, Math.ceil(totalWords / 200));
      pages = [];
      let cur = [];
      let sum = 0;
      for (const p of rawParas) {
        if (cur.length && sum + p.length > CHARS) {
          pages.push(cur);
          cur = [];
          sum = 0;
        }
        cur.push(p);
        sum += p.length;
      }
      if (cur.length) pages.push(cur);
      textPages = pages;
      if (Array.isArray(b.imagePages) && b.imagePages.length) {
        pages = b.imagePages.map(src => [{ image: src }]);
      }
      if (!pages.length) {
        art.innerHTML = '<p class="reader-loading">No se pudo abrir este libro. Elige otro.</p>';
        return;
      }
      const saved = loadSaved();
      if (saved) {
        if (typeof saved.fr === 'number') fr = saved.fr;
        theme = (saved.theme === 'night' || saved.theme === 'sepia') ? saved.theme : 'paper';
        mode = (saved.mode === 'book' || saved.mode === 'scroll' || saved.mode === 'page') ? saved.mode : 'page';
        if (typeof saved.page === 'number') idx = saved.page;
      }
      applyChrome();
      buildToc();
      ctrl.hidden = false;
      showContent();
      if (mode === 'scroll' && saved && typeof saved.scrollY === 'number') {
        requestAnimationFrame(() => window.scrollTo(0, saved.scrollY));
      }
    })
    .catch(() => {
      art.innerHTML = '<p class="reader-loading">No se pudo cargar el texto. Comprueba la conexión.</p>';
      if (leafR) leafR.innerHTML = '<p class="reader-loading">No se pudo cargar el texto.</p>';
    });

  // Mini reproductor flotante dentro del lector (carga audio.js bajo demanda)
  const audioToggle = document.getElementById('fr-audio-toggle');
  const audioBar = document.getElementById('reader-audio-bar');
  const frAudio = document.getElementById('fr-audio-el');
  const rabPlay = document.getElementById('rab-play');
  const rabPrev = document.getElementById('rab-prev');
  const rabNext = document.getElementById('rab-next');
  const rabBack15 = document.getElementById('rab-back15');
  const rabFwd15 = document.getElementById('rab-fwd15');
  const rabSpeed = document.getElementById('rab-speed');
  const rabVintage = document.getElementById('rab-vintage');
  const rabClose = document.getElementById('rab-close');
  const rabInfo = document.getElementById('rab-info');
  const rabSeek = document.getElementById('rab-seek');
  const rabCur = document.getElementById('rab-cur');
  const rabDur = document.getElementById('rab-dur');

  // Efecto ambiental Gramófono / Radio de Época 1920 (crepitar de aguja a 78 RPM y tono analógico)
  let vCtx = null;
  let vNoiseNode = null;
  let vNoiseGain = null;
  let vActive = false;

  function initVintageAtmosphere() {
    if (vCtx) return true;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      vCtx = new AC();

      // Buffer de 3 segundos con ruido rosa + pops aleatorios de aguja de gramófono
      const bufferSize = vCtx.sampleRate * 3;
      const buffer = vCtx.createBuffer(1, bufferSize, vCtx.sampleRate);
      const data = buffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        let pink = b0 + b1 + b2 + white * 0.1;
        // Crackle & pops aleatorios de disco antiguo
        if (Math.random() < 0.0008) {
          pink += (Math.random() > 0.5 ? 1 : -1) * (0.5 + Math.random() * 0.4);
        }
        data[i] = pink * 0.07;
      }

      vNoiseNode = vCtx.createBufferSource();
      vNoiseNode.buffer = buffer;
      vNoiseNode.loop = true;

      // Filtro pasa-banda para dar textura de radio AM / tubo antiguo
      const filter = vCtx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1600;
      filter.Q.value = 1.0;

      vNoiseGain = vCtx.createGain();
      vNoiseGain.gain.value = 0.0;

      vNoiseNode.connect(filter);
      filter.connect(vNoiseGain);
      vNoiseGain.connect(vCtx.destination);
      vNoiseNode.start(0);

      return true;
    } catch (e) {
      return false;
    }
  }

  function toggleVintageAudio() {
    if (!initVintageAtmosphere()) return;
    if (vCtx.state === 'suspended') vCtx.resume();
    vActive = !vActive;
    const now = vCtx.currentTime;
    if (vActive) {
      vNoiseGain.gain.setTargetAtTime(!frAudio.paused ? 0.35 : 0, now, 0.05);
      rabVintage?.classList.add('active');
      if (rabVintage) rabVintage.style.background = 'var(--gold, #d9a870)';
      if (rabVintage) rabVintage.style.color = '#000';
    } else {
      vNoiseGain.gain.setTargetAtTime(0, now, 0.05);
      rabVintage?.classList.remove('active');
      if (rabVintage) rabVintage.style.background = '';
      if (rabVintage) rabVintage.style.color = '';
    }
  }

  rabVintage?.addEventListener('click', toggleVintageAudio);

  if (hasAudio(b) && frAudio && audioBar) {
    const audioKey = 'hojear-audio-v1:' + b.id;
    let packAudio = null;
    let audioReady = false;
    let trackIdx = 0;
    let seeking = false;
    let audioTick = 0;
    const speeds = [1, 1.25, 1.5, 2, 0.75];
    let speedIdx = 0;

    function saveAudioState() {
      try { localStorage.setItem(audioKey, JSON.stringify({ i: trackIdx, t: frAudio.currentTime || 0 })); } catch (_) {}
    }

    function loadTrack(n, autoPlay) {
      if (!packAudio || !packAudio.tracks.length) return;
      trackIdx = Math.max(0, Math.min(packAudio.tracks.length - 1, n));
      const tr = packAudio.tracks[trackIdx];
      frAudio.src = tr.u.replace('https://www.archive.org/', 'https://archive.org/');
      frAudio.playbackRate = speeds[speedIdx];
      if (rabInfo) rabInfo.innerHTML = `<strong>Cap. ${trackIdx + 1}/${packAudio.tracks.length}</strong> ${esc(tr.t)}`;
      if (rabDur) rabDur.textContent = fmtTime(tr.s);
      if (rabPrev) rabPrev.disabled = trackIdx <= 0;
      if (rabNext) rabNext.disabled = trackIdx + 1 >= packAudio.tracks.length;
      if (autoPlay) frAudio.play().catch(() => {});
      saveAudioState();
    }

    function initAudioPack(autoPlay) {
      if (audioReady) {
        if (autoPlay && frAudio.paused) frAudio.play().catch(() => {});
        return Promise.resolve();
      }
      if (rabInfo) rabInfo.innerHTML = '<strong>Audio</strong> Cargando capítulos…';
      return ensureAudioLoaded().then(() => {
        packAudio = audioPack(b.id);
        if (!packAudio || !packAudio.tracks || !packAudio.tracks.length) {
          if (rabInfo) rabInfo.innerHTML = '<strong>Audio</strong> No disponible';
          return;
        }
        audioReady = true;
        try {
          const savedA = JSON.parse(localStorage.getItem(audioKey) || 'null');
          if (savedA && typeof savedA.i === 'number') trackIdx = savedA.i;
          loadTrack(trackIdx, false);
          if (savedA && typeof savedA.t === 'number' && savedA.t > 2) {
            const jump = () => { frAudio.currentTime = savedA.t; frAudio.removeEventListener('loadedmetadata', jump); };
            frAudio.addEventListener('loadedmetadata', jump);
          }
        } catch (_) { loadTrack(0, false); }
        if (navigator.mediaSession) {
          try {
            navigator.mediaSession.metadata = new MediaMetadata({
              title: b.title,
              artist: b.author,
              album: 'Hojear'
            });
            navigator.mediaSession.setActionHandler('play', () => frAudio.play().catch(() => {}));
            navigator.mediaSession.setActionHandler('pause', () => frAudio.pause());
            navigator.mediaSession.setActionHandler('previoustrack', () => loadTrack(trackIdx - 1, true));
            navigator.mediaSession.setActionHandler('nexttrack', () => loadTrack(trackIdx + 1, true));
            navigator.mediaSession.setActionHandler('seekbackward', () => { frAudio.currentTime = Math.max(0, frAudio.currentTime - 15); saveAudioState(); });
            navigator.mediaSession.setActionHandler('seekforward', () => { frAudio.currentTime = Math.min(frAudio.duration || 0, frAudio.currentTime + 15); saveAudioState(); });
          } catch (_) {}
        }
        if (autoPlay) frAudio.play().catch(() => {});
      }).catch(() => {
        if (rabInfo) rabInfo.innerHTML = '<strong>Audio</strong> Error al cargar pistas';
      });
    }

    audioToggle?.addEventListener('click', () => {
      const isHidden = audioBar.hasAttribute('hidden');
      if (isHidden) {
        audioBar.removeAttribute('hidden');
        audioToggle.classList.add('active');
        initAudioPack(true);
      } else {
        audioBar.setAttribute('hidden', '');
        audioToggle.classList.remove('active');
      }
    });

    rabClose?.addEventListener('click', () => {
      audioBar.setAttribute('hidden', '');
      audioToggle?.classList.remove('active');
      frAudio.pause();
    });

    rabPlay?.addEventListener('click', () => {
      if (!audioReady) { initAudioPack(true); return; }
      if (frAudio.paused) frAudio.play().catch(() => {});
      else frAudio.pause();
    });

    rabPrev?.addEventListener('click', () => {
      if (!audioReady) return;
      if (frAudio.currentTime > 3) { frAudio.currentTime = 0; saveAudioState(); }
      else loadTrack(trackIdx - 1, true);
    });
    rabNext?.addEventListener('click', () => {
      if (!audioReady) return;
      loadTrack(trackIdx + 1, true);
    });

    frAudio.addEventListener('play', () => {
      if (rabPlay) rabPlay.textContent = '⏸';
      audioToggle?.classList.add('active');
      if (vActive && vNoiseGain && vCtx) vNoiseGain.gain.setTargetAtTime(0.35, vCtx.currentTime, 0.05);
    });
    frAudio.addEventListener('pause', () => {
      if (rabPlay) rabPlay.textContent = '▶';
      if (vNoiseGain && vCtx) vNoiseGain.gain.setTargetAtTime(0, vCtx.currentTime, 0.05);
      saveAudioState();
    });

    frAudio.addEventListener('timeupdate', () => {
      if (!packAudio) return;
      if (!seeking) {
        const d = frAudio.duration || packAudio.tracks[trackIdx].s || 0;
        if (rabSeek && d) rabSeek.value = String(Math.round((frAudio.currentTime / d) * 1000));
        if (rabCur) rabCur.textContent = fmtTime(frAudio.currentTime);
        if (rabDur && d) rabDur.textContent = fmtTime(d);
      }
      audioTick += 1;
      if (audioTick % 8 === 0) saveAudioState();
    });

    rabSeek?.addEventListener('input', () => { seeking = true; });
    rabSeek?.addEventListener('change', () => {
      if (!packAudio) { seeking = false; return; }
      const d = frAudio.duration || packAudio.tracks[trackIdx].s || 0;
      if (d) frAudio.currentTime = (parseInt(rabSeek.value, 10) / 1000) * d;
      seeking = false;
      saveAudioState();
    });

    rabBack15?.addEventListener('click', () => {
      frAudio.currentTime = Math.max(0, frAudio.currentTime - 15);
      saveAudioState();
    });
    rabFwd15?.addEventListener('click', () => {
      frAudio.currentTime = Math.min(frAudio.duration || 0, frAudio.currentTime + 15);
      saveAudioState();
    });

    rabSpeed?.addEventListener('click', () => {
      speedIdx = (speedIdx + 1) % speeds.length;
      const spd = speeds[speedIdx];
      frAudio.playbackRate = spd;
      rabSpeed.textContent = spd + 'x';
    });

    frAudio.addEventListener('ended', () => {
      if (packAudio && trackIdx + 1 < packAudio.tracks.length) loadTrack(trackIdx + 1, true);
      else saveAudioState();
    });
  }

  // Modo Pantalla Completa Zen
  const fsBtn = document.getElementById('fr-fullscreen');
  const fsSetBtn = document.getElementById('fr-fs-btn');
  const zenHint = document.getElementById('zen-exit-hint');

  function toggleZenMode() {
    const isZen = stage.classList.toggle('is-zen');
    fsBtn?.classList.toggle('active', isZen);
    fsSetBtn?.classList.toggle('active', isZen);

    if (isZen) {
      if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
    } else {
      if (document.exitFullscreen && document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
    }
  }

  document.addEventListener('fullscreenchange', () => {
    const isFS = !!document.fullscreenElement;
    if (!isFS && stage.classList.contains('is-zen')) {
      stage.classList.remove('is-zen');
      fsBtn?.classList.remove('active');
      fsSetBtn?.classList.remove('active');
    }
  });

  fsBtn?.addEventListener('click', toggleZenMode);
  fsSetBtn?.addEventListener('click', toggleZenMode);
  zenHint?.addEventListener('click', toggleZenMode);

  prevBtn?.addEventListener('click', () => { if (mode !== 'scroll') goPrev(); });
  nextBtn?.addEventListener('click', () => { if (mode !== 'scroll') goNext(); });
  document.getElementById('reader-side-prev')?.addEventListener('click', goPrev);
  document.getElementById('reader-side-next')?.addEventListener('click', goNext);
  document.getElementById('book-hit-left')?.addEventListener('click', goPrev);
  document.getElementById('book-hit-right')?.addEventListener('click', goNext);

  document.addEventListener('keydown', function kd(e) {
    if (view !== 'leer') return;
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    if (mode === 'page' || mode === 'book') {
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { goNext(); e.preventDefault(); }
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { goPrev(); e.preventDefault(); }
    }
    if (e.key === 'f' || e.key === 'F') {
      toggleZenMode();
      e.preventDefault();
    }
    if (e.key === 't' || e.key === 'T') {
      const order = ['paper', 'sepia', 'night'];
      theme = order[(order.indexOf(theme) + 1) % order.length];
      applyChrome();
      save();
    }
    if ((e.key === 'm' || e.key === 'M' || e.key === 'a' || e.key === 'A') && hasAudio(b)) {
      document.getElementById('fr-audio-toggle')?.click();
      e.preventDefault();
    }
    if (e.key === '+' || e.key === '=') {
      fr = Math.min(150, fr + 10); applyChrome(); save();
    }
    if (e.key === '-') {
      fr = Math.max(80, fr - 10); applyChrome(); save();
    }
    if (e.key === 'Escape') {
      if (settings && !settings.hasAttribute('hidden')) {
        closeSettings();
        e.preventDefault();
      } else if (audioBar && !audioBar.hasAttribute('hidden')) {
        audioBar.setAttribute('hidden', '');
        audioToggle?.classList.remove('active');
        e.preventDefault();
      } else if (stage.classList.contains('is-zen')) {
        toggleZenMode();
        e.preventDefault();
      }
    }
  });

  // swipe en móvil
  bookOpen?.addEventListener('touchstart', e => {
    touchX = e.changedTouches[0].clientX;
  }, { passive: true });
  art.addEventListener('touchstart', e => {
    if (mode === 'page') touchX = e.changedTouches[0].clientX;
  }, { passive: true });
  
  const handleTouchEnd = e => {
    if (touchX == null || mode === 'scroll') return;
    const dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) < 48) return;
    if (dx < 0) goNext();
    else goPrev();
  };
  bookOpen?.addEventListener('touchend', handleTouchEnd, { passive: true });
  art.addEventListener('touchend', handleTouchEnd, { passive: true });

  window.addEventListener('resize', () => {
    if (view === 'leer' && mode !== 'scroll') renderContent(idx, false);
  });

  window.addEventListener('scroll', () => {
    if (view !== 'leer') return;
    if (!scrollRaf) {
      scrollRaf = true;
      requestAnimationFrame(() => {
        scrollRaf = false;
        updateProgress();
      });
    }
    if (mode === 'scroll') saveDebounced();
    if (!topbar || !ctrl) return;
    clearTimeout(chromeTimer);
    topbar.classList.remove('is-hidden');
    ctrl.classList.remove('is-hidden');
    chromeTimer = setTimeout(() => {
      if (window.scrollY > 80 && mode === 'scroll') {
        topbar.classList.add('is-hidden');
        ctrl.classList.add('is-hidden');
      }
    }, 1800);
  }, { passive: true });

  document.addEventListener('mousemove', e => {
    if (view !== 'leer' || !topbar || !ctrl) return;
    const nearEdge = (e.clientY < 60 || e.clientY > window.innerHeight - 70);
    if (stage.classList.contains('is-zen')) {
      stage.classList.toggle('show-chrome', nearEdge);
    } else if (nearEdge) {
      topbar.classList.remove('is-hidden');
      ctrl.classList.remove('is-hidden');
    }
  });

  document.getElementById('fr-minus')?.addEventListener('click', () => { fr = Math.max(80, fr - 10); applyChrome(); save(); });
  document.getElementById('fr-plus')?.addEventListener('click', () => { fr = Math.min(150, fr + 10); applyChrome(); save(); });
  document.getElementById('fr-settings')?.addEventListener('click', () => {
    if (!settings) return;
    const open = settings.hasAttribute('hidden');
    if (open) { settings.removeAttribute('hidden'); settings.classList.add('open'); }
    else { settings.setAttribute('hidden', ''); settings.classList.remove('open'); }
    document.getElementById('fr-settings')?.classList.toggle('active', open);
  });
  document.querySelectorAll('.theme-choice-btn').forEach(pill => {
    pill.addEventListener('click', () => {
      const t = pill.dataset.theme;
      theme = (t === 'night' || t === 'sepia') ? t : 'paper';
      applyChrome();
      save();
    });
  });
  document.querySelectorAll('.mode-choice-btn').forEach(pill => {
    pill.addEventListener('click', () => {
      const m = pill.dataset.mode;
      mode = (m === 'book' || m === 'scroll' || m === 'page') ? m : 'page';
      applyChrome();
      showContent();
      save();
    });
  });
  document.getElementById('read-reset')?.addEventListener('click', () => {
    try { localStorage.removeItem(storageKey); } catch (_) {}
    fr = 100; lh = 178; measure = 42; theme = 'paper'; mode = 'page'; idx = 0;
    applyChrome();
    showContent();
    window.scrollTo(0, 0);
  });
  if (hint) {
    setTimeout(() => { if (hint) hint.hidden = true; }, 5000);
  }
}

function bindCatalogue() {
  const box = document.querySelector('#catalogue-books');
  const countEl = document.querySelector('#cat-count');
  const qEl = document.querySelector('#cat-q');
  const langSel = document.querySelector('#cat-lang');
  const genreSel = document.querySelector('#cat-genre');
  const placeSel = document.querySelector('#cat-place');
  if (!box) return;
  const params = new URLSearchParams(location.search);
  const state = { genre: 'Todos', place: 'todos', lang: 'todos', onlyText: false, onlyOer: false, onlyAudio: false, q: (params.get('q') || '').trim() };

  const match = b => {
    if (state.q && !bookHay(b).includes(fold(state.q))) return false;
    if (state.genre !== 'Todos' && bookGenre(b) !== state.genre) return false;
    if (state.place !== 'todos' && b.place !== state.place) return false;
    if (state.lang === 'otros') { if (bookLang(b) === 'es') return false; }
    else if (state.lang !== 'todos' && bookLang(b) !== state.lang) return false;
    if (state.onlyText && !b.hasText) return false;
    if (state.onlyOer && !(b.license && String(b.license).indexOf('CC') === 0)) return false;
    if (state.onlyAudio && !hasAudio(b)) return false;
    return true;
  };
  const paint = () => {
    document.querySelectorAll('.chip').forEach(btn => {
      const mode = btn.dataset.mode;
      const f = btn.dataset.filter;
      const on = mode === 'reset'
        ? state.genre === 'Todos' && state.place === 'todos' && state.lang === 'todos' && !state.onlyText && !state.onlyOer && !state.onlyAudio
        : mode === 'genre' ? state.genre === f
        : mode === 'place' ? state.place === f
        : mode === 'lang' ? state.lang === f
        : mode === 'text' ? state.onlyText
        : mode === 'license' ? state.onlyOer
        : mode === 'audio' ? state.onlyAudio
        : false;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (langSel) langSel.value = state.lang;
    if (genreSel) genreSel.value = state.genre;
    if (placeSel) placeSel.value = state.place;
  };
  const apply = () => {
    const list = catalogList().filter(match).sort((a, b) => String(a.title || '').localeCompare(String(b.title || ''), 'es', { sensitivity: 'base' }));
    if (!list.length) {
      box.innerHTML = '<p class="catalogue-note">No hay libros con eso. Prueba otra búsqueda o pulsa Todos.</p>';
    } else {
      const isGrouped = state.q === '' && state.genre === 'Todos' && state.place === 'todos' && state.lang === 'todos';
      if (isGrouped) {
        const grouped = {};
        list.forEach(b => {
           const g = bookGenre(b);
           if (!grouped[g]) grouped[g] = [];
           grouped[g].push(b);
        });
        const order = [...GENRE_ORDER.filter(g => grouped[g]), ...Object.keys(grouped).filter(g => !GENRE_ORDER.includes(g)).sort()];
        let html = '';
        for (const g of order) {
          html += `<div class="swiss-genre-group" style="margin-top: 48px; margin-bottom: 24px;">
            <div style="border-bottom: 1px solid var(--line-strong); padding-bottom: 10px; margin-bottom: 20px; display:flex; justify-content:space-between; align-items:flex-end">
              <h2 class="swiss-h2" style="font-size:1.8rem;margin:0">${g}</h2>
              <span style="font-family:var(--mono);font-size:.72rem;color:var(--ink3)">${grouped[g].length} ${grouped[g].length === 1 ? 'libro' : 'libros'}</span>
            </div>
            <div class="swiss-books-grid">${grouped[g].map(bookCard).join('')}</div>
          </div>`;
        }
        box.innerHTML = html;
      } else {
        box.innerHTML = `<div class="swiss-books-grid">${list.map(bookCard).join('')}</div>`;
      }
    }
    if (countEl) countEl.textContent = list.length + (list.length === 1 ? ' libro' : ' libros');
    paint();
  };

  document.querySelectorAll('.chip').forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.mode;
      const f = btn.dataset.filter;
      if (mode === 'reset') {
        state.genre = 'Todos'; state.place = 'todos'; state.lang = 'todos';
        state.onlyText = false; state.onlyOer = false; state.onlyAudio = false;
      } else if (mode === 'genre') state.genre = state.genre === f ? 'Todos' : f;
      else if (mode === 'place') state.place = state.place === f ? 'todos' : f;
      else if (mode === 'lang') state.lang = state.lang === f ? 'todos' : f;
      else if (mode === 'text') state.onlyText = !state.onlyText;
      else if (mode === 'license') state.onlyOer = !state.onlyOer;
      else if (mode === 'audio') state.onlyAudio = !state.onlyAudio;
      apply();
    });
  });
  langSel?.addEventListener('change', () => { state.lang = langSel.value; apply(); });
  genreSel?.addEventListener('change', () => { state.genre = genreSel.value; apply(); });
  placeSel?.addEventListener('change', () => { state.place = placeSel.value; apply(); });

  let t = 0;
  if (qEl) {
    qEl.value = state.q;
    qEl.addEventListener('input', () => {
      clearTimeout(t);
      t = setTimeout(() => { state.q = qEl.value.trim(); apply(); }, 80);
    });
    qEl.addEventListener('keydown', e => {
      if (e.key === 'Escape' && qEl.value) {
        qEl.value = '';
        state.q = '';
        apply();
        e.preventDefault();
      }
    });
  }

  const filtro = params.get('filtro');
  if (filtro) {
    if (filtro === 'Chile' || filtro === 'Latinoamérica' || filtro === 'Universal') state.place = filtro;
    else if (filtro === 'otros-idiomas' || filtro === 'otros') state.lang = 'otros';
    else if (LANG_LABEL[filtro]) state.lang = filtro;
    else if (filtro === 'hasText') state.onlyText = true;
    else if (filtro === 'audio') state.onlyAudio = true;
    else if (filtro === 'oer' || filtro === 'OER' || filtro === 'Educativo') {
      if (filtro === 'Educativo') state.genre = 'Educativo';
      else state.onlyOer = true;
    } else state.genre = filtro;
  }
  apply();
}

function listenPage(b) {
  if (!hasAudio(b)) {
    return `<main class="page"><div class="wrap">
      <div class="crumb"><a href="${link('catalogo')}">Libros</a> / ${esc(b.title)}</div>
      <span class="eyebrow">Audio</span>
      <h1 style="font-size:clamp(2.4rem,5vw,4rem);max-width:760px">Este libro todavía no se puede escuchar aquí.</h1>
      <p class="lead">Puedes leerlo, o elegir otro con audio.</p>
      <div class="actions">
        ${b.hasText ? `<a class="button" href="${link('leer', '&libro=' + b.id)}">Leer</a>` : ''}
        <a class="button alt" href="${link('catalogo')}">Ver los libros</a>
      </div>
    </div></main>`;
  }
  const pack = audioPack(b.id);
  const n = pack ? pack.tracks.length : 0;
  return `<main class="page listen-page"><div class="wrap">
    <div class="crumb"><a href="${link('inicio')}">Inicio</a> / <a href="${link('catalogo')}">Libros</a> / <a href="${link('libro', '&libro=' + b.id)}">${esc(b.title)}</a> / Escuchar</div>
    <span class="eyebrow">Escuchar</span>
    <h1 class="listen-h1">${esc(b.title)}</h1>
    <p class="lead">${esc(b.author)}${b.year ? ' · ' + esc(String(b.year)) : ''}</p>
    <p class="libro-hits" id="libro-hits" hidden></p>
    <div class="au-box">
      <audio id="au-el" preload="metadata"></audio>
      <button type="button" class="au-play" id="au-play">Escuchar</button>
      <p class="au-now" id="au-now">${pack ? '' : 'Cargando capítulos…'}</p>
      <input id="au-seek" class="au-seek" type="range" min="0" max="1000" value="0" aria-label="Avance">
      <div class="au-times"><span id="au-cur">0:00</span><span id="au-dur">0:00</span></div>
      <div class="au-skip">
        <button type="button" class="button alt" id="au-prev">« Anterior</button>
        <button type="button" class="button alt" id="au-back15">−15s</button>
        <button type="button" class="button alt" id="au-fwd15">+15s</button>
        <button type="button" class="button alt" id="au-next">Siguiente »</button>
        <button type="button" class="au-speed-btn" id="au-speed" title="Velocidad de reproducción">1x</button>
      </div>
    </div>
    <p class="au-count" id="au-count">${n ? (n + (n === 1 ? ' capítulo' : ' capítulos')) : 'Cargando capítulos…'}</p>
    <ol class="au-list" id="au-list"></ol>
    <p class="catalogue-note">Se escucha aquí. Lectura libre de voluntarios (LibriVox).</p>
    <div class="actions">
      ${b.hasText ? `<a class="button" href="${link('leer', '&libro=' + b.id)}">Leer el libro</a>` : ''}
      ${buyBtn(b)}
    </div>
  </div></main>`;
}

function bindListen(b) {
  if (!hasAudio(b)) return;
  const audio = document.getElementById('au-el');
  const playBtn = document.getElementById('au-play');
  const seek = document.getElementById('au-seek');
  const nowEl = document.getElementById('au-now');
  const curEl = document.getElementById('au-cur');
  const durEl = document.getElementById('au-dur');
  const countEl = document.getElementById('au-count');
  const list = document.getElementById('au-list');
  const back15 = document.getElementById('au-back15');
  const fwd15 = document.getElementById('au-fwd15');
  const speedBtn = document.getElementById('au-speed');
  if (!audio || !playBtn || !list) return;
  ensureAudioLoaded().then(() => {
    const pack = audioPack(b.id);
    if (!pack || !pack.tracks || !pack.tracks.length) {
      if (nowEl) nowEl.textContent = 'No se encontraron capítulos de audio.';
      return;
    }
    const tracks = pack.tracks;
    if (countEl) countEl.textContent = tracks.length + (tracks.length === 1 ? ' capítulo' : ' capítulos');
    const key = 'hojear-audio-v1:' + b.id;
    let i = 0;
    let seeking = false;
    const speeds = [1, 1.25, 1.5, 2, 0.75];
    let speedIdx = 0;

    function paintList() {
      list.innerHTML = tracks.map((tr, n) =>
        `<li><button type="button" class="au-item${n === i ? ' active' : ''}" data-i="${n}"><span class="au-item-n">${n + 1}</span><span class="au-item-t">${escapeHtml(tr.t)}</span><span class="au-item-d">${fmtTime(tr.s)}</span></button></li>`
      ).join('');
      list.querySelectorAll('.au-item').forEach(btn => {
        btn.addEventListener('click', () => load(parseInt(btn.dataset.i, 10), true));
      });
    }
    function save() {
      try { localStorage.setItem(key, JSON.stringify({ i, t: audio.currentTime || 0 })); } catch (_) {}
    }
    function label() {
      const tr = tracks[i];
      if (nowEl) nowEl.textContent = 'Capítulo ' + (i + 1) + ' de ' + tracks.length + ' · ' + tr.t;
      paintList();
    }
    function syncPlay() {
      playBtn.textContent = audio.paused ? 'Escuchar' : 'Pausa';
    }
    function load(n, autoplay) {
      i = Math.max(0, Math.min(tracks.length - 1, n));
      const tr = tracks[i];
      audio.src = tr.u;
      audio.playbackRate = speeds[speedIdx];
      audio.load();
      label();
      if (durEl) durEl.textContent = fmtTime(tr.s);
      if (autoplay) {
        audio.play().catch(() => {});
      }
      save();
      const activeItem = list.querySelector('.au-item.active');
      if (activeItem) activeItem.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    try {
      const saved = JSON.parse(localStorage.getItem(key) || 'null');
      if (saved && typeof saved.i === 'number') i = saved.i;
      load(i, false);
      if (saved && typeof saved.t === 'number' && saved.t > 2) {
        const jump = () => { audio.currentTime = saved.t; audio.removeEventListener('loadedmetadata', jump); };
        audio.addEventListener('loadedmetadata', jump);
      }
    } catch (_) {
      load(0, false);
    }

    playBtn.addEventListener('click', () => {
      if (audio.paused) {
        audio.play().catch(() => {});
        const V = window.etemenVisitas;
        if (V && V.ping) {
          try {
            if (!sessionStorage.getItem('hojear-escucho:' + b.id)) {
              sessionStorage.setItem('hojear-escucho:' + b.id, '1');
              V.ping({ kind: 'escuchar', libro: b.id, path: '/biblioteca', force: true }).then(d => {
                if (d) V.paintLibro(document.getElementById('libro-hits'), b.id);
              });
            }
          } catch (_) {}
        }
      } else audio.pause();
    });

    back15?.addEventListener('click', () => {
      audio.currentTime = Math.max(0, audio.currentTime - 15);
      save();
    });

    fwd15?.addEventListener('click', () => {
      audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 15);
      save();
    });

    speedBtn?.addEventListener('click', () => {
      speedIdx = (speedIdx + 1) % speeds.length;
      const spd = speeds[speedIdx];
      audio.playbackRate = spd;
      speedBtn.textContent = spd + 'x';
    });

    document.getElementById('au-prev')?.addEventListener('click', () => {
      if (audio.currentTime > 3) { audio.currentTime = 0; save(); }
      else load(i - 1, true);
    });
    document.getElementById('au-next')?.addEventListener('click', () => load(i + 1, true));
    audio.addEventListener('play', syncPlay);
    audio.addEventListener('pause', syncPlay);
    audio.addEventListener('ended', () => {
      if (i + 1 < tracks.length) load(i + 1, true);
      else { syncPlay(); save(); }
    });
    audio.addEventListener('timeupdate', () => {
      if (seeking) return;
      const d = audio.duration || tracks[i].s || 0;
      if (seek && d) seek.value = String(Math.round((audio.currentTime / d) * 1000));
      if (curEl) curEl.textContent = fmtTime(audio.currentTime);
      if (durEl && d) durEl.textContent = fmtTime(d);
    });
    audio.addEventListener('pause', save);
    let tick = 0;
    audio.addEventListener('timeupdate', () => {
      tick += 1;
      if (tick % 8 === 0) save();
    });
    if (seek) {
      seek.addEventListener('input', () => { seeking = true; });
      seek.addEventListener('change', () => {
        const d = audio.duration || tracks[i].s || 0;
        if (d) audio.currentTime = (parseInt(seek.value, 10) / 1000) * d;
        seeking = false;
        save();
      });
    }
    if (navigator.mediaSession) {
      try {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: b.title,
          artist: b.author,
          album: 'Hojear'
        });
        navigator.mediaSession.setActionHandler('play', () => audio.play());
        navigator.mediaSession.setActionHandler('pause', () => audio.pause());
        navigator.mediaSession.setActionHandler('previoustrack', () => load(i - 1, true));
        navigator.mediaSession.setActionHandler('nexttrack', () => load(i + 1, true));
        navigator.mediaSession.setActionHandler('seekbackward', () => { audio.currentTime = Math.max(0, audio.currentTime - 15); save(); });
        navigator.mediaSession.setActionHandler('seekforward', () => { audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 15); save(); });
      } catch (_) {}
    }
  }).catch(() => {
    if (nowEl) nowEl.textContent = 'No se pudo cargar el catálogo de audio. Intenta recargar.';
  });
}

function updateHeadMeta(meta) {
  document.title = meta.title;
  const setMeta = (selector, attrName, attrVal, content) => {
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attrName, attrVal);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };
  setMeta('meta[name="description"]', 'name', 'description', meta.desc);
  setMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', meta.desc);
  if (meta.canonical) {
    let can = document.head.querySelector('link[rel="canonical"]');
    if (!can) {
      can = document.createElement('link');
      can.setAttribute('rel', 'canonical');
      document.head.appendChild(can);
    }
    can.setAttribute('href', meta.canonical);
    setMeta('meta[property="og:url"]', 'property', 'og:url', meta.canonical);
  }
  const existingRobots = document.head.querySelector('meta[name="robots"]');
  if (meta.noindex) {
    setMeta('meta[name="robots"]', 'name', 'robots', 'noindex, follow');
  } else if (existingRobots) {
    existingRobots.remove();
  }
}

function render() {
  const visible = catalogList();
  const hiddenMatch = allBooks().find(x => x.id === selected && x.hidden);
  const isBookView = view === 'libro' || view === 'leer' || view === 'escuchar' || view === 'guia';
  const b = visible.find(x => x.id === selected) || visible[0];
  document.body.classList.remove('reading-mode');
  delete document.body.dataset.readerTheme;

  const page = (isBookView && hiddenMatch) ? unavailableBookPage(hiddenMatch) :
    view === 'catalogo' ? catalogue() :
    view === 'libro' ? bookPage(b) :
    view === 'leer' ? internalReader(b) :
    view === 'escuchar' ? listenPage(b) :
    view === 'guias' ? guideList() :
    view === 'guia' ? guidePage(b) :
    view === 'planes' ? plans() :
    view === 'checkout' ? checkout() :
    view === 'recursos' ? resources() :
    view === 'rutas' ? routes() :
    view === 'unete' ? join() :
    view === 'como-funciona' ? how() :
    home();
  document.querySelector('#app').innerHTML = nav() + page + footer();
  document.body.classList.toggle('lib-mode', view === 'catalogo');

  const base = 'https://etemen.cl/biblioteca/';
  const filtroParam = q.get('filtro');
  const qParam = q.get('q');
  let seo = {
    title: 'Hojear — Biblioteca digital | ETEMEN',
    desc: 'Lee clásicos gratis de dominio público. Busca un título o un autor, ábrelo y lee. Sin anuncios.',
    canonical: base,
    noindex: false
  };
  if (isBookView && hiddenMatch) {
    seo = {
      title: 'Obra no disponible — Hojear',
      desc: 'Esta obra no se encuentra disponible en el catálogo público de Hojear.',
      canonical: base + '?vista=catalogo',
      noindex: true
    };
  } else if (view === 'catalogo') {
    seo = {
      title: (filtroParam ? filtroParam + ' — ' : '') + 'Catálogo — Hojear',
      desc: 'Explora el catálogo completo de Hojear: clásicos, literatura chilena, revistas históricas, cómics y audiolibros en dominio público.',
      canonical: base + '?vista=catalogo' + (filtroParam && !qParam ? '&filtro=' + encodeURIComponent(filtroParam) : ''),
      noindex: Boolean(qParam)
    };
  } else if (view === 'leer' && b) {
    seo = {
      title: b.title + ' — ' + b.author + ' | Hojear',
      desc: (b.desc || ('Lee ' + b.title + ' de ' + b.author + ' gratis en Hojear.')),
      canonical: base + '?vista=leer&libro=' + encodeURIComponent(b.id)
    };
  } else if (view === 'libro' && b) {
    seo = {
      title: b.title + ' (' + b.author + ') — Ficha | Hojear',
      desc: (b.desc || ('Ficha y acceso de lectura a ' + b.title + ' de ' + b.author + ' en Hojear.')),
      canonical: base + '?vista=libro&libro=' + encodeURIComponent(b.id)
    };
  } else if (view === 'escuchar' && b) {
    seo = {
      title: 'Escuchar ' + b.title + ' — ' + b.author + ' | Hojear',
      desc: 'Escucha el audiolibro libre de ' + b.title + ' (' + b.author + ') dentro de Hojear.',
      canonical: base + '?vista=escuchar&libro=' + encodeURIComponent(b.id)
    };
  } else if (view === 'guias') {
    seo = {
      title: 'Guías de lectura — Hojear',
      desc: 'Guías de lectura y preguntas de comprensión para clásicos y literatura chilena en Hojear.',
      canonical: base + '?vista=guias'
    };
  } else if (view === 'guia' && b) {
    seo = {
      title: 'Guía de lectura: ' + b.title + ' — Hojear',
      desc: 'Claves de lectura y preguntas de análisis para ' + b.title + ' de ' + b.author + '.',
      canonical: base + '?vista=guia&libro=' + encodeURIComponent(b.id)
    };
  } else if (view === 'planes' || view === 'checkout' || view === 'unete' || view === 'como-funciona') {
    seo = {
      title: 'Hojear Plus — Para editoriales y publicaciones | ETEMEN',
      desc: 'Hojear es gratis para leer. Hojear Plus ofrece un visor marca blanca para editoriales, revistas y academias.',
      canonical: base + '?vista=planes'
    };
  } else if (view === 'recursos') {
    seo = {
      title: 'Fuentes y licencias — Hojear',
      desc: 'De dónde provienen las obras de dominio público y las guías CC BY 4.0 de Hojear.',
      canonical: base + '?vista=recursos'
    };
  } else if (view === 'rutas') {
    seo = {
      title: 'Rutas de lectura — Hojear',
      desc: 'Cuatro caminos recomendados para empezar a leer clásicos en Hojear.',
      canonical: base + '?vista=rutas'
    };
  }
  updateHeadMeta(seo);

  document.querySelectorAll('script[data-book-ld]').forEach(s => s.remove());
  if (!hiddenMatch && b && isBookView) {
    const s = document.createElement('script');
    s.type = 'application/ld+json';
    s.dataset.bookLd = '1';
    s.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Book',
      name: b.title,
      author: { '@type': 'Person', name: b.author },
      inLanguage: bookLang(b),
      datePublished: String(b.year || ''),
      license: b.license || 'Dominio público',
      url: 'https://etemen.cl/biblioteca/?vista=leer&libro=' + b.id
    });
    document.head.appendChild(s);
  }
  bindNav();
  if (!hiddenMatch) {
    if (view === 'leer') leerLoader(b);
    if (view === 'catalogo') bindCatalogue();
    if (view === 'escuchar') bindListen(b);
  }
  const V = window.etemenVisitas;
  if (V) {
    if (!hiddenMatch && view === 'leer' && b) V.ping({ kind: 'leer', libro: b.id, path: '/biblioteca' });
    else if (!hiddenMatch && view === 'libro' && b) V.ping({ kind: 'page', libro: b.id, path: '/biblioteca' });
    V.paintTotal();
    if (!hiddenMatch && b && (view === 'libro' || view === 'escuchar' || view === 'leer')) {
      V.paintLibro(document.getElementById('libro-hits'), b.id);
    }
  }
  const form = document.querySelector('#join-form');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    document.querySelector('#form-message').textContent = '¡Listo! Revisa tu correo para confirmar tu suscripción a Hojear.';
  });
}

render();

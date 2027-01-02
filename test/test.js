/* Contenido del test. Para cambiar un texto o una opción, se toca acá.
   tipo: "texto" (campos para escribir), "una" (una opción), "varias". Cada opción de "una" en las áreas vale de 0 a 3, en orden. */
const SECCIONES = [
  { id: "vos", nombre: "vos", fondo: "crema" },
  { id: "raiz", nombre: "raíz", fondo: "cafe" },
  { id: "voz", nombre: "voz e imagen", fondo: "citrino" },
  { id: "camino", nombre: "presencia y orden", fondo: "crema" },
  { id: "gustos", nombre: "lo que te gusta", fondo: "oliva" },
  { id: "sigue", nombre: "lo que viene", fondo: "crema" },
];
const PREGUNTAS = [
  { id: "nombre", sec: "vos", tipo: "texto", t: "¿Quién *sos*?", campos: [
    { id: "nombre", l: "Tu nombre" }, { id: "proyecto", l: "Tu marca o proyecto" }, { id: "link", l: "Instagram o web, si tenés", op: 1 }] },
  { id: "tam", sec: "vos", tipo: "una", t: "¿Cómo es tu proyecto *hoy*?", ops: ["Trabajo por mi cuenta o recién arranco", "Un negocio chico que ya vende", "Una empresa con equipo"] },
  { id: "tipo", sec: "vos", tipo: "una", t: "¿Qué tipo de *marca* es?", ops: ["Comercial: tengo un local", "De producto: vendo algo que se envía", "De servicios: vendo lo que sé hacer", "Personal: la marca soy yo"] },
  { id: "que", sec: "vos", tipo: "texto", t: "Contame qué *hacés*.", b: "Como se lo contarías a alguien que recién conocés.", campos: [{ id: "que", l: "Qué hacés, para quién y cómo empezó", largo: 1 }] },

  { id: "porque", sec: "raiz", tipo: "una", t: "Te preguntan *por qué* existe tu marca. ¿Qué te pasa?", ops: ["Me quedo en blanco", "Doy vueltas", "Lo sé, pero me cuesta decirlo", "Lo digo en una frase"] },
  { id: "quien", sec: "raiz", tipo: "una", t: "¿Sabés a *quién* le hablás?", ops: ["A cualquiera que compre", "Tengo una idea", "Lo tengo claro", "Nos conocemos y charlamos"] },
  { id: "historia", sec: "raiz", tipo: "texto", t: "¿Hay algo de tu marca que casi *nadie sabe*?", b: "Una historia, un detalle del proceso, algo que hacés distinto.", campos: [{ id: "historia", l: "Lo que quieras contar", largo: 1, op: 1 }] },

  { id: "voz", sec: "voz", tipo: "una", t: "¿Tus textos *suenan* a vos?", ops: ["Casi no escribo", "Miro lo que hacen otras marcas y sigo eso", "A veces", "Sí, se nota quién habla"] },
  { id: "tengo", sec: "voz", tipo: "varias", t: "¿Qué tenés *hecho*?", b: "Podés marcar varias.", ops: ["Un logo que me gusta", "Un logo, pero ya no me representa", "Colores y tipografías", "Manual de marca", "Fotos propias", "Una guía de cómo hablamos"], nada: "Todavía nada" },
  { id: "tapo", sec: "voz", tipo: "una", t: "Si tapo el logo, ¿se nota que es *tu marca*?", ops: ["No", "A veces", "Casi siempre", "Siempre"] },

  { id: "donde", sec: "camino", tipo: "varias", t: "¿Dónde te *encuentran*?", b: "Podés marcar varias.", ops: ["Instagram", "LinkedIn", "Web", "Tienda online", "Perfil de Google o Google Maps", "Local o ferias", "Me recomiendan"], nada: "Todavía en ningún lado" },
  { id: "cada", sec: "camino", tipo: "una", t: "¿Cada cuánto *publicás*?", ops: ["Nunca o casi nunca", "Cuando me acuerdo", "Casi todas las semanas", "Tengo un plan y lo sigo"] },
  { id: "publica", sec: "camino", tipo: "una", t: "¿Quién *hace* y sube el contenido hoy?", b: "Yo te lo entrego armado y lo publicás vos o alguien de tu equipo.", ops: ["Yo", "Una CM o alguien de mi equipo", "Alguien de afuera", "Todavía nadie"] },
  { id: "orden", sec: "camino", tipo: "una", t: "¿Dónde viven tus *ideas*, tus fechas y tus métricas?", ops: ["En mi cabeza", "En mil lugares", "En una planilla o una app", "En un sistema que usamos siempre"] },

  { id: "refs", sec: "gustos", tipo: "texto", t: "¿Qué marcas te *gustan*?", b: "Por cómo se ven, cómo hablan o cómo trabajan. Pueden ser de cualquier rubro.", campos: [{ id: "refs", l: "Nombres o links, y qué te gusta de cada una", largo: 1, op: 1 }, { id: "tablero", l: "Tablero de Pinterest o carpeta con imágenes", op: 1, ej: "Pegá el link" }] },
  { id: "nogusta", sec: "gustos", tipo: "texto", t: "¿Y a qué *no* te querés parecer?", campos: [{ id: "nogusta", l: "Un estilo, una palabra, algo que ves mucho y te cansa", largo: 1, op: 1 }] },

  { id: "busco", sec: "sigue", tipo: "varias", t: "¿Qué estás *buscando*?", b: "Podés marcar varias.", ops: ["Armar mi marca desde el principio", "Ordenar la que ya tengo", "Un manual de marca: logo, colores y tipografía", "Contenido para redes", "Que me encuentren en Google", "Una página web", "Publicidad en Meta y Google", "Email marketing", "Un sistema para organizar mi marketing"], nada: "No sé, por eso estoy acá" },
  { id: "probe", sec: "sigue", tipo: "texto", t: "¿Qué *probaste* ya?", b: "Qué funcionó, qué no, y qué te gustaría que pase en los próximos seis meses.", campos: [{ id: "probe", l: "Lo que probaste", largo: 1, op: 1 }, { id: "meses", l: "En seis meses me gustaría…", largo: 1, op: 1 }] },
  { id: "tiempo", sec: "sigue", tipo: "una", t: "¿Cuánto *tiempo* le podés dedicar por semana?", b: "Para juntarnos, responder preguntas y buscar en tus archivos.", ops: ["Nada, quiero delegar todo", "Una hora", "Dos o tres horas", "El que haga falta"] },
  { id: "decide", sec: "sigue", tipo: "una", t: "¿Quién *decide*?", ops: ["Yo", "Lo decido con alguien más", "Otra persona"] },
  { id: "cuando", sec: "sigue", tipo: "una", t: "¿Cuándo te gustaría *empezar*?", ops: ["Lo antes posible", "En uno o dos meses", "Más adelante, estoy mirando"] },
  { id: "plata", sec: "sigue", tipo: "una", t: "¿Cuánto pensaste *invertir* para empezar?", b: "Me sirve para proponerte algo que puedas hacer.", ops: ["Hasta USD 300", "De USD 300 a 800", "De USD 800 a 2.000", "De USD 2.000 a 4.000", "Más de USD 4.000", "Todavía no sé"] },
  { id: "algo", sec: "sigue", tipo: "texto", t: "¿Algo *más* que quieras contarme?", campos: [{ id: "algo", l: "Lo que se te ocurra", largo: 1, op: 1 }, { id: "docs", l: "Link a documentos, fotos o textos de tu marca", op: 1, ej: "Drive, Dropbox, WeTransfer…" }] },
];
const ESTADOS = ["semilla", "brote", "pimpollo", "flor"];
const AREAS = {
  raiz: { n: "Raíz", q: "quién sos y para quién", f: ["Está todo por contarse. Es el mejor lugar para empezar.", "Hay algo ahí, y falta ponerlo en palabras.", "Lo sabés. Falta decirlo más corto y repetirlo.", "Sabés qué hacés, por qué y para quién."],
    paso: "Escribí en un papel por qué empezaste con esto. Sin corregir, en diez minutos. Después subrayá la frase que más te guste." },
  voz: { n: "Voz", q: "cómo hablás", f: ["Tu marca todavía habla poco.", "Suena parecida a otras. Vamos a buscar cómo hablás vos.", "A veces aparecés. Falta que pase siempre.", "Se nota quién está del otro lado."],
    paso: "Grabate un audio contándole a alguien qué hacés. Escuchalo y anotá tres palabras que uses mucho. Por ahí arranca tu voz." },
  imagen: { n: "Imagen", q: "cómo te ven", f: ["Está casi todo por elegir.", "Tenés algunas piezas sueltas.", "Ya hay un estilo. Falta usarlo parejo.", "Se reconoce de lejos."],
    paso: "Juntá diez imágenes que te gusten, sin pensar en tu rubro. Mirá qué se repite: un color, una luz, un material." },
  presencia: { n: "Presencia", q: "dónde te encuentran", f: ["Todavía cuesta encontrarte.", "Aparecés de a ratos.", "Estás bastante seguido.", "Estás, y con un plan."],
    paso: "Elegí un solo lugar y un solo día de la semana. Publicá ese día durante un mes y fijate qué pasa." },
  orden: { n: "Orden", q: "cómo te organizás", f: ["Todo vive en tu cabeza.", "Está, repartido en mil lugares.", "Tenés dónde anotar. Falta que todo se conecte.", "Tenés un sistema y lo usás."],
    paso: "Abrí una sola nota en el celu y anotá ahí cada idea durante una semana, aunque te parezca chica." },
};


{
const ICO = {"semilla": "<path d=\"M12 18.5c-3 0-4.6-2.1-4.6-4.6 0-3.1 2.6-6 4.6-7.4 2 1.4 4.6 4.3 4.6 7.4 0 2.5-1.6 4.6-4.6 4.6z\"/><path d=\"M12 10.5v6\"/>", "brote": "<path d=\"M12 20.5v-7.5M12 13c.1-3.4 2.4-5.4 6-5.4 0 3.5-2.4 5.4-6 5.4zM12 15.2c-.1-2.6-1.9-4.2-4.9-4.2 0 2.7 1.9 4.2 4.9 4.2z\"/><path d=\"M8 20.5h8\"/>", "pimpollo": "<path d=\"M12 20.5v-7M12 13.5c-2.6 0-4.2-1.9-4.2-4.3 0-1.9 1.3-3.6 2.4-4.6L12 6.4l1.8-1.8c1.1 1 2.4 2.7 2.4 4.6 0 2.4-1.6 4.3-4.2 4.3z\"/><path d=\"M12 17c-1.6-1.6-3.4-1.9-4.8-1.4M12 17c1.6-1.6 3.4-1.9 4.8-1.4\"/>", "flor": "<circle class=\"acento\" cx=\"12\" cy=\"9.6\" r=\"2.2\"/><path d=\"M12 5.2c1.6-2 4-1 3.6 1.1 2.4-.4 3.2 2.3 1 3.3 2.2 1 1.4 3.7-1 3.3.4 2.1-2 3.1-3.6 1.1-1.6 2-4 1-3.6-1.1-2.4.4-3.2-2.3-1-3.3-2.2-1-1.4-3.7 1-3.3-.4-2.1 2-3.1 3.6-1.1z\"/><path d=\"M12 15.4v5.1\"/>"}, CLAVE = "cytrine-test-v2", MAIL = ["cytrine.studio", "gmail.com"].join("@");
const $ = (s) => document.querySelector(s), N = PREGUNTAS.length;
let st = { i: -1, r: {} };   // i: -1 portada, 0..N-1 preguntas, N resultado
const el = (t, p, ...k) => { const e = document.createElement(t); for (const [a, v] of Object.entries(p || {})) { if (v == null || v === false) continue; if (a === "text") e.textContent = v; else if (a.startsWith("on")) e.addEventListener(a.slice(2), v); else e.setAttribute(a, v === true ? "" : v); } e.append(...k.flat().filter((x) => x != null && x !== false)); return e; };
const marcado = (t) => t.split("*").map((x, i) => i % 2 ? el("mark", { text: x }) : x);
const planta = (n) => { const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("class", "pl"); s.setAttribute("aria-hidden", "true"); s.innerHTML = ICO[ESTADOS[n]]; return s; };
const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(st)); } catch { /* sin memoria */ } };
const txt = (id) => String(st.r[id] || "").trim();
const falta = (q) => q.tipo === "una" ? st.r[q.id] == null : q.tipo === "varias" ? !(st.r[q.id] || []).length : q.campos.some((c) => !c.op && !txt(c.id));

function ir(i, foco = true) {
  st.i = Math.max(-1, Math.min(N, i)); guardar();
  $("#portada").hidden = st.i !== -1; $("#pregunta").hidden = !(st.i >= 0 && st.i < N); $("#resultado").hidden = st.i !== N; $("#avance").hidden = $("#raya").hidden = st.i < 0 || st.i === N; $("#raya").style.setProperty("--va", `${Math.round((st.i + 1) / N * 100)}%`);
  if (st.i === -1) { document.body.dataset.fondo = "citrino"; portada(); }
  else if (st.i === N) { document.body.dataset.fondo = "citrino"; resultado(); }
  else pregunta(PREGUNTAS[st.i]);
  window.scrollTo(0, 0); const h = $("main>section:not([hidden]) :is(h1,h2)"); if (foco && h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
}
const hayAlgo = () => Object.values(st.r).some((v) => Array.isArray(v) ? v.length : v != null && v !== "");
function portada() { $("#retomar").hidden = !hayAlgo(); $("#empezar").classList.toggle("txt", hayAlgo()); $("#empezar").textContent = hayAlgo() ? "Empezar de nuevo" : "Empezar"; }

function pregunta(q) {
  const sec = SECCIONES.find((s) => s.id === q.sec); document.body.dataset.fondo = sec.fondo;
  $("#secNombre").textContent = sec.nombre; $("#planta").replaceChildren(planta(Math.min(3, Math.floor(st.i / N * 4))));
  const aviso = el("p", { class: "aviso", role: "status", hidden: true });
  const seguir = () => { if (falta(q)) { aviso.textContent = q.tipo === "texto" ? "Completá los campos que no dicen «si querés»." : "Elegí la que más se parezca."; aviso.hidden = false; return; } ir(st.i + 1); };
  let cuerpo;
  if (q.tipo === "texto") cuerpo = el("div", { class: "campos" }, q.campos.map((c) => {
    const f = el(c.largo ? "textarea" : "input", { id: "f-" + c.id, placeholder: c.ej, maxlength: c.largo ? 3000 : 300, autocomplete: c.id === "nombre" ? "given-name" : "off", oninput: (e) => { st.r[c.id] = e.target.value; aviso.hidden = true; guardar(); pie(); }, onkeydown: (e) => { if (e.key === "Enter" && !c.largo) { e.preventDefault(); seguir(); } } });
    f.value = st.r[c.id] || ""; return el("label", null, el("span", null, c.l, c.op ? el("small", { text: " · si querés" }) : ""), f);
  }));
  else {
    const varias = q.tipo === "varias", ops = q.nada ? [...q.ops, q.nada] : q.ops, bs = [];
    const pintar = () => bs.forEach((b, k) => b.setAttribute("aria-pressed", varias ? (st.r[q.id] || []).includes(k) : st.r[q.id] === k));
    let espera = 0;
    ops.forEach((o, k) => bs.push(el("button", { class: "op" + (varias ? " v" : ""), type: "button", text: o, onclick: () => {
      aviso.hidden = true;
      if (varias) { const nada = q.nada ? q.ops.length : -1; let v = st.r[q.id] || []; v = v.includes(k) ? v.filter((x) => x !== k) : k === nada ? [k] : [...v.filter((x) => x !== nada), k].sort((a, b) => a - b); st.r[q.id] = v; }
      else { st.r[q.id] = k; const en = st.i; clearTimeout(espera); espera = setTimeout(() => { if (st.i === en) ir(en + 1); }, 330); }
      pintar(); guardar(); pie(); } })));
    pintar(); cuerpo = el("div", { class: "ops", role: "group", "aria-label": q.t.replaceAll("*", "") }, bs);
  }
  const bSig = el("button", { class: "btn", type: "button", onclick: seguir });
  const pie = () => { const vacia = q.tipo === "texto" && q.campos.every((c) => c.op && !txt(c.id)); bSig.textContent = st.i === N - 1 ? "Ver cómo está" : vacia ? "Saltar" : "Seguir"; };
  pie();
  $("#pregunta").replaceChildren(el("div", { class: "entra" }, el("h2", null, marcado(q.t)), q.b ? el("p", { class: "bajada", text: q.b }) : "", cuerpo, aviso,
    el("div", { class: "pie" }, el("button", { class: "btn txt", type: "button", text: "Volver", onclick: () => ir(st.i - 1) }), bSig)));
}

/* ---------- Lectura ---------- */
function leer() {
  const r = st.r, bajo = (x) => Math.max(0, Math.min(3, Math.round(x - .01)));
  const tengo = (r.tengo || []).filter((k) => [0, 2, 3, 4].includes(k)).length, donde = (r.donde || []).filter((k) => k < 7);
  const a = { raiz: bajo(((r.porque || 0) + (r.quien || 0)) / 2), voz: r.voz || 0, imagen: bajo(([0, 1, 1, 2, 3][tengo] + (r.tapo || 0)) / 2), presencia: bajo(((r.cada || 0) + Math.min(3, donde.length)) / 2), orden: r.orden || 0 };
  const prioridad = ["raiz", "voz", "imagen", "orden", "presencia"], min = Math.min(...Object.values(a)), max = Math.max(...Object.values(a));
  const primero = min === 3 ? null : prioridad.find((k) => a[k] === min), firmes = max < 2 ? [] : prioridad.filter((k) => a[k] === max);
  const tam = r.tam || 0, base = a.raiz >= 2 && a.voz >= 2, web = donde.includes(2) || donde.includes(3), equipo = r.publica === 1 || r.publica === 2, ahora = [], espera = [];
  if (a.raiz < 2) ahora.push("Definir quién sos, a quién le hablás y qué querés decir.");
  if (a.voz < 2) ahora.push("Encontrar cómo habla tu marca y dejarlo escrito.");
  if (r.tipo === 0 && !donde.includes(4)) ahora.push("Un perfil de Google completo, con tus horarios y tus fotos.");
  if (a.imagen < 2) (a.raiz >= 2 ? ahora : espera).push(a.raiz >= 2 ? ["Un manual de marca: logo, colores, tipografía y voz.", "Un manual de marca que acompañe lo que ya sos.", "Un manual de marca completo, para todo tu equipo."][tam] : "El logo. Conviene definir antes qué tiene que contar.");
  if (a.orden < 2) (tam > 0 && base && equipo ? ahora : espera).push(tam > 0 && base && equipo ? "Un sistema donde vivan tus ideas, tu calendario y tus métricas." : "Un sistema completo de marketing. Por ahora alcanza con una planilla.");
  if (a.presencia < 2) (base ? ahora : espera).push(base ? "Un plan de contenido que puedas sostener." : "Publicar más seguido.");
  if (!web) (base && tam > 0 ? ahora : espera).push(base && tam > 0 ? "Una web propia." : "La web.");
  if (!base) espera.push("La publicidad paga.");
  if (!ahora.length) ahora.push("Tenés una base firme. Miraría qué afinar para dar el próximo paso.");
  if (!espera.length) espera.push("Empezar de cero. Hay mucho para aprovechar de lo que ya hiciste.");
  return { a, primero, firmes, ahora: ahora.slice(0, 3), espera: espera.slice(0, 3) };
}
function respuestas() {
  const L = leer(), out = [`Test de marca · ${txt("proyecto") || "sin nombre"}`, ""];
  for (const s of SECCIONES) for (const q of PREGUNTAS.filter((x) => x.sec === s.id)) {
    if (q.tipo === "texto") { for (const c of q.campos) if (txt(c.id)) out.push(c.largo ? `${q.t.replaceAll("*", "")} (${c.l})` : c.l, txt(c.id), ""); }
    else { const ops = q.nada ? [...q.ops, q.nada] : q.ops, v = [].concat(st.r[q.id] ?? []).map((k) => ops[k]).join(", "); if (v) out.push(q.t.replaceAll("*", ""), v, ""); }
  }
  out.push("Cómo está hoy", ...Object.entries(L.a).map(([k, n]) => `${AREAS[k].n}: ${ESTADOS[n]}`)); return out.join("\n");
}
const lista = (xs) => xs.length < 2 ? xs.join("") : xs.slice(0, -1).join(", ") + " y " + xs.at(-1);
async function copiar(t) { try { await navigator.clipboard.writeText(t); return true; } catch { return false; } }
function resultado() {
  const L = leer(), todo = respuestas(), P = L.primero && AREAS[L.primero];
  const msg = el("p", { class: "aviso", role: "status", hidden: true }), decir = (t) => { msg.textContent = t; msg.hidden = false; };
  const asunto = `Test de marca · ${txt("proyecto") || txt("nombre")}`, corto = encodeURIComponent(todo).length < 1800;
  const href = `mailto:${MAIL}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(corto ? todo : "¡Hola, Yen! Hice el test. Te pego acá mis respuestas:\n\n")}`;
  const det = el("details", null, el("summary", { text: "Ver mis respuestas" }), el("pre", { text: todo }));
  $("#resultado").replaceChildren(
    el("div", { class: "res-t entra" }, el("h2", null, "Así está ", el("mark", { text: txt("proyecto") || "tu marca" }), " hoy."),
      el("p", { class: "bajada", text: L.firmes.length === 5 ? "Tenés todo firme. Se nota el trabajo que hay detrás." : L.firmes.length ? `Lo más firme que tenés: ${lista(L.firmes.map((k) => AREAS[k].n.toLowerCase()))}.` : "Está todo por crecer, y es un lindo momento para hacerlo con tiempo." })),
    el("ul", { class: "areas" }, Object.entries(L.a).map(([k, n]) => el("li", null, planta(n), el("h3", { text: AREAS[k].n }), el("span", { class: "q", text: AREAS[k].q }), el("p", null, el("span", { class: "maq", text: ESTADOS[n] }), AREAS[k].f[n])))),
    el("div", { class: "aire" }),
    P && el("div", { class: "banda", "data-fondo": "cafe" }, el("h2", null, "Yo empezaría por ", el("mark", { text: L.primero === "raiz" ? "la raíz" : L.primero === "orden" ? "el orden" : "la " + P.n.toLowerCase() }), "."), el("p", { class: "paso" }, el("strong", { text: "Para esta semana: " }), P.paso)),
    el("div", { class: "banda", "data-fondo": "crema" }, el("div", { class: "dos-col" }, el("div", null, el("h3", { text: "Lo que necesitás ahora" }), el("ul", null, L.ahora.map((x) => el("li", { text: x })))), el("div", null, el("h3", { text: "Lo que puede esperar" }), el("ul", null, L.espera.map((x) => el("li", { text: x }))))), el("div", { class: "pdf" }, el("h3", { text: "Planes y precios" }), el("p", { text: "Descargá el PDF con los planes, lo que incluye cada uno y los precios." }), el("a", { class: "btn", href: "../servicios/Cytrine_servicios.pdf", download: "Cytrine_servicios.pdf", text: "Descargar el PDF" }))),
    el("div", { class: "banda envio", "data-fondo": "oliva" }, el("h2", { text: "¿Lo charlamos?" }),
      el("p", { text: "Mandame tus respuestas y te cuento qué veo. Las leo yo. Si tenés logo, fotos o textos, adjuntalos en el mismo mail." }),
      el("div", { class: "fila" }, el("button", { class: "btn", type: "button", text: "Copiar mis respuestas", onclick: async () => { if (await copiar(todo)) decir("Copiadas. Ahora pegalas en el mail."); else { det.open = true; decir("No pude copiarlas solas: están acá abajo para que las selecciones."); } } }), el("a", { class: "btn dos", href, text: "Abrir el mail" })),
      msg, el("p", null, "Mi mail: ", el("span", { class: "dir", text: MAIL })), det,
      el("div", { class: "fila" }, el("button", { class: "btn txt", type: "button", text: "Cambiar una respuesta", onclick: () => ir(N - 1) }), el("button", { class: "btn txt", type: "button", text: "Borrar todo y empezar de nuevo", onclick: () => { st.r = {}; ir(-1); } })),
      el("p", { class: "chico", text: "Lo que escribiste queda solo en este dispositivo hasta que lo borres o me lo mandes." })));
}
$("#empezar").onclick = () => { st.r = {}; ir(0); };
$("#retomar").onclick = () => ir(Math.max(0, PREGUNTAS.findIndex(falta) < 0 ? N : PREGUNTAS.findIndex(falta)));
try { const g = JSON.parse(localStorage.getItem(CLAVE)); if (g && g.r) st = { i: -1, r: g.r }; } catch { /* sin memoria */ }
window.claude?.hot?.snapshot(() => st);
const arrancar = (d) => { if (d && d.r) st = d; ir(st.i, false); };
if (window.claude?.hot?.ready) window.claude.hot.ready(arrancar); else arrancar(window.claude?.hot?.data);
}

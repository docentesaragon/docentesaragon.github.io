// Pestaña «Inicio» (v3.10): qué es Docentes Aragón, qué se puede hacer y cómo instalar la app (Android: apuntarse como tester; iPhone: pantalla de inicio).
import { h, llenar, fmtLarga } from "./util.js";
import { D } from "./datos.js";
import { CUENTA, miTester } from "./cuenta.js";

export const PAQUETE = "io.github.docentesaragon.twa";
export const URL_PLAY = `https://play.google.com/store/apps/details?id=${PAQUETE}`;
export const URL_UNIRSE = `https://play.google.com/apps/testing/${PAQUETE}`;
export const URL_TELEGRAM = "https://t.me/Docentes_Aragon";
/** La app está en prueba cerrada en Google Play: se pide el Gmail a quien quiera instalarla. Poner `playEnPruebas: false` en config.js al publicarla. */
export const enPruebas = () => (window.CONFIG || {}).playEnPruebas !== false;
const enLaApp = () => { try { return matchMedia("(display-mode: standalone)").matches || document.referrer.startsWith("android-app://"); } catch (e) { return false; } };
const urlWeb = () => (window.CONFIG || {}).urlWeb || location.origin + location.pathname.replace(/index\.html$/, "");

const ICONO = {
  semana: "M3 9.5h18M8 2.5v4M16 2.5v4M5.5 4.5h13a2.5 2.5 0 0 1 2.5 2.5v11.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18.5V7a2.5 2.5 0 0 1 2.5-2.5z",
  historico: "M3 20h18M5 16l4.5-5 3.5 3 6-7M15 7h4v4",
  vacantes: "M5.5 7h13A2.5 2.5 0 0 1 21 9.5v8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5v-8A2.5 2.5 0 0 1 5.5 7zM8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7M3 12.5h18",
  mapa: "M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11zM12 12.4a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8z",
  yo: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20.5c1.2-3.8 4.2-5.5 7.5-5.5s6.3 1.7 7.5 5.5",
};
const ico = (k) => {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  for (const [a, v] of Object.entries({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true", class: "ini-ico" })) svg.setAttribute(a, v);
  const p = document.createElementNS(ns, "path"); p.setAttribute("d", ICONO[k]); svg.append(p);
  return svg;
};

function ultimaNovedad() {
  const a = D.actos?.[0];
  if (!a) return null;
  const adj = D.actos.find((x) => x.tiene_adjudicadas);
  return h("p", { class: "ini-novedad", id: "ini-novedad" },
    h("span", { class: "punto-vivo", "aria-hidden": "true" }),
    `Última oferta: ${fmtLarga(a.fecha_oferta)}`, adj ? ` · última adjudicación: ${fmtLarga(adj.fecha_adjudicacion)}` : "", ".");
}

const funciones = () => [
  ["semana", "Semana", "La oferta y la adjudicación de cada semana, de Maestros y de Secundaria, por especialidad: cuántas plazas salieron, en qué centros y hasta dónde llegó cada lista."],
  ["historico", "Histórico", "Cómo ha avanzado cada lista a lo largo del curso, semana a semana."],
  ["vacantes", "Vacantes", "Todas las vacantes con su centro y localidad. Filtra por especialidad o por distancia a tu casa y descárgalas."],
  ["mapa", "Mapa", "Dónde están las vacantes de tu especialidad, en el mapa de Aragón."],
  ["yo", "Mi seguimiento", `Tu posición en tus listas comparada con el último llamado, tu probabilidad de plaza, centros favoritos y avisos en el móvil. ${(window.CONFIG || {}).diasPrueba || 15} días gratis; después, pase del curso.`],
];

function tarjetaAndroid() {
  const estado = h("div", { id: "ini-tester-estado" });
  if (CUENTA.activa && enPruebas()) {
    miTester().then((t) => {
      if (!t) return;
      llenar(estado, h("p", { class: "ini-estado " + (t.estado === "anadido" ? "ok" : ""), role: "status" },
        t.estado === "anadido"
          ? ["Ya te hemos añadido con ", h("strong", null, t.gmail), ". Pulsa «Unirme a la prueba» y luego instálala."]
          : ["Estás apuntado con ", h("strong", null, t.gmail), ". En uno o dos días te añadimos."]));
    });
  }
  if (!enPruebas()) {
    return h("article", { class: "bloque ini-tarjeta", id: "ini-android" },
      h("p", { class: "ini-plataforma" }, "Android"),
      h("h3", null, "Descarga la app desde Google Play"),
      h("p", { class: "tenue" }, "Gratis. Con los avisos en el móvil cuando salen vacantes en tus centros favoritos o el llamamiento se acerca a tu posición."),
      h("div", { class: "ini-botones" }, h("a", { class: "boton", id: "ini-play", href: URL_PLAY, target: "_blank", rel: "noopener" }, "Descargar en Google Play")));
  }
  return h("article", { class: "bloque ini-tarjeta", id: "ini-android" },
    h("p", { class: "ini-plataforma" }, "Android"),
    h("h3", null, "Descarga la app desde Google Play"),
    h("p", { class: "tenue" }, "La app está en fase de pruebas en Google Play: de momento solo pueden instalarla las personas apuntadas como testers. Apuntarse es gratis y tarda un minuto."),
    h("ol", { class: "ini-pasos" },
      h("li", null, "Entra en ", h("a", { href: "#/yo?tester=1", id: "ini-paso-cuenta" }, "Mi seguimiento"), " (o crea tu cuenta) y, en ", h("strong", null, "«Ayúdanos a llegar a Google Play»"), ", escribe tu cuenta de Google (tu Gmail)."),
      h("li", null, "En uno o dos días te añadimos. Entonces pulsa ", h("a", { href: URL_UNIRSE, target: "_blank", rel: "noopener", id: "ini-unirse" }, "Unirme a la prueba"), " con esa misma cuenta de Google."),
      h("li", null, "Instala la app desde Google Play con el botón de abajo.")),
    estado,
    h("div", { class: "ini-botones" },
      h("a", { class: "boton", id: "ini-play", href: URL_PLAY, target: "_blank", rel: "noopener" }, "Descargar en Google Play"),
      h("a", { class: "boton sec", id: "ini-tester", href: "#/yo?tester=1" }, "Apuntarme como tester")),
    h("p", { class: "tenue peq" }, "Si Google Play te dice que la app no está disponible, es que todavía no te hemos añadido como tester: espera un poco o revisa en Mi seguimiento que tu Gmail está bien escrito."));
}

function tarjetaIphone() {
  const msg = h("p", { class: "tenue peq", id: "ini-copiado", role: "status" });
  return h("article", { class: "bloque ini-tarjeta", id: "ini-iphone" },
    h("p", { class: "ini-plataforma" }, "iPhone y iPad"),
    h("h3", null, "Ponla en tu pantalla de inicio"),
    h("p", { class: "tenue" }, "Apple no deja descargar apps fuera de la App Store, pero puedes añadir la web a tu pantalla de inicio: se abre a pantalla completa, con su icono, como una app."),
    h("ol", { class: "ini-pasos" },
      h("li", null, "Abre esta página en ", h("strong", null, "Safari"), ". Si estás dentro de WhatsApp, Instagram o Telegram, pulsa «Abrir en Safari» o copia el enlace con el botón de abajo y pégalo en Safari."),
      h("li", null, "Pulsa el botón Compartir (el cuadrado con la flecha hacia arriba; abajo en el centro, en iPad arriba a la derecha)."),
      h("li", null, "Desliza el menú hacia abajo, elige ", h("strong", null, "«Añadir a pantalla de inicio»"), " y pulsa Añadir.")),
    h("p", { class: "tenue peq" }, "Ábrela siempre desde ese icono: así funciona como una app y podrás activar los avisos."),
    h("div", { class: "ini-botones" },
      h("button", { type: "button", class: "boton sec", id: "ini-copiar", onclick: async () => {
        const u = urlWeb();
        try { await navigator.clipboard.writeText(u); msg.textContent = "Enlace copiado. Pégalo en Safari."; } catch (e) { msg.textContent = u; }
      } }, "Copiar enlace de la web")),
    msg);
}

function instalar() {
  if (enLaApp()) {
    return h("section", { class: "ini-seccion", id: "ini-instalar" },
      h("div", { class: "bloque ini-en-app", id: "ini-en-app" },
        h("h3", null, "Ya estás usando la app"),
        h("p", null, "Gracias por probarla. Si algo falla o echas algo en falta, cuéntanoslo desde Mi seguimiento, en «Avisa a la administración».")));
  }
  return h("section", { class: "ini-seccion", id: "ini-instalar", "aria-labelledby": "ini-instalar-h" },
    h("h2", { id: "ini-instalar-h" }, "Llévala en el móvil"),
    h("div", { class: "ini-dos" }, tarjetaAndroid(), tarjetaIphone()));
}

export function inicio(raiz) {
  llenar(raiz,
    h("section", { class: "ini-portada", id: "ini-portada" },
      h("h1", { id: "ini-titulo" }, "Las adjudicaciones de interinos de Aragón, semana a semana"),
      h("p", { class: "ini-entrada" }, "Docentes Aragón ordena los listados que Educaragón publica cada semana para que veas de un vistazo qué plazas han salido, hasta dónde ha llegado tu lista y dónde están las vacantes. Sin nombres ni DNI de nadie."),
      ultimaNovedad(),
      h("div", { class: "ini-botones" },
        h("a", { class: "boton", id: "ini-ir-semana", href: "#/semana" }, "Ver esta semana"),
        h("a", { class: "boton sec", id: "ini-ir-yo", href: "#/yo" }, CUENTA.activa && CUENTA.estado !== "anonimo" ? "Mi seguimiento" : "Crear mi cuenta gratis"))),
    h("section", { class: "ini-seccion", id: "ini-que", "aria-labelledby": "ini-que-h" },
      h("h2", { id: "ini-que-h" }, "Qué puedes hacer"),
      h("ul", { class: "ini-funciones" },
        funciones().map(([k, t, d]) => h("li", null, h("a", { href: `#/${k}`, class: "ini-funcion", "data-ir": k }, ico(k), h("span", null, h("strong", null, t), h("span", { class: "tenue" }, d))))))),
    instalar(),
    h("section", { class: "bloque ini-telegram", id: "ini-telegram" },
      h("div", null,
        h("h3", null, "Canal de Telegram"),
        h("p", { class: "tenue" }, "Te avisamos de cada oferta y de cada adjudicación en cuanto Educaragón las publica.")),
      h("a", { class: "boton sec", id: "ini-telegram-ir", href: URL_TELEGRAM, target: "_blank", rel: "noopener" }, "Unirme al canal")),
    h("p", { class: "tenue peq ini-nota" }, "Docentes Aragón es un proyecto independiente y no oficial, hecho por un docente interino. Lo que ves es orientativo: la fuente válida son siempre los documentos oficiales de Educaragón."));
}

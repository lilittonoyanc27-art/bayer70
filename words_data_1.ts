export interface WordItem {
  id: string;
  arm: string;
  esp: string;
  part: number;
  category: string;
}

export const CATEGORIES = [
  "Բայեր (Verbs)",
  "Ուղղություններ և Դիրքեր (Directions & Locations)",
  "Առօրյա Իրեր և Գոյականներ (Everyday Nouns & Items)",
  "Ժամանակ, Օրեր և Եղանակներ (Time, Days & Seasons)",
  "Ողջույններ և Խոսակցական (Greetings & Phrases)",
  "Մարդիկ, Ընտանիք և Մասնագիտություններ (People & Occupations)",
  "Սնունդ և Ըմպելիքներ (Food & Drinks)",
  "Ածականներ և Նկարագրություններ (Adjectives & Descriptions)",
  "Թվեր և Չափեր (Numbers & Measurement)",
  "Քերականություն, Դերանուններ և Մասնիկներ (Grammar & Pronouns)",
  "Սպորտ և Ժամանց (Sports & Leisure)",
  "Ուսում և Աշխատանք (Education & Work)"
] as const;

// Helper to auto-categorize the words based on content
export function getCategory(arm: string, esp: string): string {
  const armLower = arm.toLowerCase();
  const espLower = esp.toLowerCase();

  // 1. Verbs (mostly end in -ել, -ալ, -ելը, -անալ in Armenian or end in -ar, -er, -ir, or contain "+ infinitivo" or "se" in Spanish)
  if (
    armLower.endsWith("ել") ||
    armLower.endsWith("ալ") ||
    armLower.includes("դառնալ") ||
    armLower.includes("անել") ||
    armLower.includes("զգալ") ||
    armLower.includes("լինել") ||
    armLower.includes("տալ") ||
    armLower.includes("տանել") ||
    armLower.includes("բերել") ||
    armLower.includes("գրել") ||
    armLower.includes("լսել") ||
    armLower.includes("խոսել") ||
    armLower.includes("խնդրել") ||
    espLower.endsWith("ar") ||
    espLower.endsWith("er") ||
    espLower.endsWith("ir") ||
    espLower.includes("+ infinitivo") ||
    espLower.includes("+ gerundio") ||
    espLower.startsWith("irse") ||
    espLower.startsWith("quedarse") ||
    espLower.startsWith("sentirse") ||
    espLower.startsWith("darse")
  ) {
    return "Բայեր (Verbs)";
  }

  // 2. Greetings & Conversation
  if (
    espLower.includes("hola") ||
    espLower.includes("buenos días") ||
    espLower.includes("buenas tardes") ||
    espLower.includes("buenas noches") ||
    espLower.includes("adiós") ||
    espLower.includes("hasta") ||
    espLower.includes("diga") ||
    espLower.includes("favor") ||
    espLower.includes("gracias") ||
    espLower.includes("suerte") ||
    espLower.includes("perdón") ||
    armLower.includes("ալո") ||
    armLower.includes("հաջողություն") ||
    armLower.includes("խնդրում եմ") ||
    armLower.includes("ցտեսություն") ||
    armLower.includes("ներեցեք")
  ) {
    return "Ողջույններ և Խոսակցական (Greetings & Phrases)";
  }

  // 3. Time, Days & Seasons
  if (
    espLower.includes("año") ||
    espLower.includes("mes") ||
    espLower.includes("semana") ||
    espLower.includes("tiempo") ||
    espLower.includes("invierno") ||
    espLower.includes("verano") ||
    espLower.includes("otoño") ||
    espLower.includes("primavera") ||
    espLower.includes("lunes") ||
    espLower.includes("martes") ||
    espLower.includes("miércoles") ||
    espLower.includes("jueves") ||
    espLower.includes("viernes") ||
    espLower.includes("sábado") ||
    espLower.includes("domingo") ||
    espLower.includes("hoy") ||
    espLower.includes("mañana") ||
    espLower.includes("ayer") ||
    espLower.includes("tarde") ||
    espLower.includes("temprano") ||
    espLower.includes("tardar") ||
    espLower.includes("enero") ||
    espLower.includes("febrero") ||
    espLower.includes("marzo") ||
    espLower.includes("abril") ||
    espLower.includes("mayo") ||
    espLower.includes("junio") ||
    espLower.includes("julio") ||
    espLower.includes("agosto") ||
    espLower.includes("septiembre") ||
    espLower.includes("octubre") ||
    espLower.includes("noviembre") ||
    espLower.includes("diciembre") ||
    armLower.includes("օր") ||
    armLower.includes("ամիս") ||
    armLower.includes("տարի") ||
    armLower.includes("ժամ") ||
    armLower.includes("կեսօր") ||
    armLower.includes("վաղը") ||
    armLower.includes("երեկ") ||
    armLower.includes("շաբաթ")
  ) {
    return "Ժամանակ, Օրեր և Եղանակներ (Time, Days & Seasons)";
  }

  // 4. Food & Drinks
  if (
    espLower.includes("café") ||
    espLower.includes("te") ||
    espLower.includes("té") ||
    espLower.includes("vino") ||
    espLower.includes("cerveza") ||
    espLower.includes("arroz") ||
    espLower.includes("sopa") ||
    espLower.includes("ensalada") ||
    espLower.includes("filete") ||
    espLower.includes("tarta") ||
    espLower.includes("carne") ||
    espLower.includes("platano") ||
    espLower.includes("plátano") ||
    espLower.includes("queso") ||
    espLower.includes("fruta") ||
    espLower.includes("tomate") ||
    espLower.includes("cebolla") ||
    espLower.includes("patata") ||
    espLower.includes("limón") ||
    espLower.includes("galleta") ||
    espLower.includes("mantequilla") ||
    espLower.includes("cena") ||
    espLower.includes("comida") ||
    espLower.includes("almuerzo") ||
    espLower.includes("desayun") ||
    espLower.includes("bebida") ||
    espLower.includes("champán") ||
    espLower.includes("mermelada") ||
    espLower.includes("espinaca") ||
    espLower.includes("fresa") ||
    espLower.includes("pepino") ||
    espLower.includes("gazpacho") ||
    armLower.includes("ճաշ") ||
    armLower.includes("ուտել") ||
    armLower.includes("ընթրիք") ||
    armLower.includes("նախաճաշ") ||
    armLower.includes("հաց") ||
    armLower.includes("ջուր")
  ) {
    return "Սնունդ և Ըմպելիքներ (Food & Drinks)";
  }

  // 5. Sports & Entertainment
  if (
    espLower.includes("deporte") ||
    espLower.includes("fútbol") ||
    espLower.includes("tenis") ||
    espLower.includes("baloncesto") ||
    espLower.includes("boxeo") ||
    espLower.includes("esquiar") ||
    espLower.includes("gimnas") ||
    espLower.includes("videojuego") ||
    espLower.includes("juego") ||
    espLower.includes("canción") ||
    espLower.includes("cantar") ||
    espLower.includes("música") ||
    espLower.includes("teatro") ||
    espLower.includes("cine") ||
    espLower.includes("baile") ||
    espLower.includes("bailar") ||
    espLower.includes("película") ||
    espLower.includes("discoteca") ||
    armLower.includes("խաղ") ||
    armLower.includes("պար") ||
    armLower.includes("սպորտ") ||
    armLower.includes("երգ")
  ) {
    return "Սպորտ և Ժամանց (Sports & Leisure)";
  }

  // 6. People, Family & Occupations
  if (
    espLower.includes("amigo") ||
    espLower.includes("adulto") ||
    espLower.includes("adolescente") ||
    espLower.includes("padre") ||
    espLower.includes("madre") ||
    espLower.includes("abuelo") ||
    espLower.includes("abuela") ||
    espLower.includes("hijo") ||
    espLower.includes("hija") ||
    espLower.includes("niño") ||
    espLower.includes("niña") ||
    espLower.includes("esposo") ||
    espLower.includes("esposa") ||
    espLower.includes("novio") ||
    espLower.includes("novia") ||
    espLower.includes("tío") ||
    espLower.includes("tía") ||
    espLower.includes("primo") ||
    espLower.includes("prima") ||
    espLower.includes("cuñado") ||
    espLower.includes("cuñada") ||
    espLower.includes("jefe") ||
    espLower.includes("jefa") ||
    espLower.includes("taxista") ||
    espLower.includes("conductor") ||
    espLower.includes("peluquero") ||
    espLower.includes("enfermero") ||
    espLower.includes("ingeniero") ||
    espLower.includes("dentista") ||
    espLower.includes("chófer") ||
    espLower.includes("empresario") ||
    espLower.includes("abogado") ||
    espLower.includes("vendedor") ||
    espLower.includes("cliente") ||
    espLower.includes("persona") ||
    espLower.includes("gente") ||
    espLower.includes("vecino") ||
    espLower.includes("socio") ||
    espLower.includes("estudiante") ||
    armLower.includes("ուսանող") ||
    armLower.includes("ընկեր") ||
    armLower.includes("ծնող") ||
    armLower.includes("փեսա") ||
    armLower.includes("հարս") ||
    armLower.includes("տատիկ") ||
    armLower.includes("պապիկ")
  ) {
    return "Մարդիկ, Ընտանիք և Մասնագիտություններ (People & Occupations)";
  }

  // 7. Travel, Places & Directions
  if (
    espLower.includes("aeropuerto") ||
    espLower.includes("vuelo") ||
    espLower.includes("viaje") ||
    espLower.includes("destino") ||
    espLower.includes("derecha") ||
    espLower.includes("izquierda") ||
    espLower.includes("lado") ||
    espLower.includes("dentro") ||
    espLower.includes("fuera") ||
    espLower.includes("encima") ||
    espLower.includes("debajo") ||
    espLower.includes("delante") ||
    espLower.includes("detrás") ||
    espLower.includes("alrededor") ||
    espLower.includes("camino") ||
    espLower.includes("ruta") ||
    espLower.includes("estación") ||
    espLower.includes("parada") ||
    espLower.includes("calle") ||
    espLower.includes("ciudad") ||
    espLower.includes("pueblo") ||
    espLower.includes("país") ||
    espLower.includes("hotel") ||
    espLower.includes("albergue") ||
    espLower.includes("hostal") ||
    espLower.includes("habitación") ||
    espLower.includes("coche") ||
    espLower.includes("avión") ||
    espLower.includes("autobús") ||
    espLower.includes("tren") ||
    espLower.includes("bici") ||
    espLower.includes("metro") ||
    espLower.includes("maleta") ||
    espLower.includes("equipaje") ||
    espLower.includes("costa") ||
    espLower.includes("playa") ||
    espLower.includes("sur") ||
    espLower.includes("norte") ||
    espLower.includes("este") ||
    espLower.includes("oeste") ||
    espLower.includes("alemania") ||
    espLower.includes("españa") ||
    espLower.includes("francia") ||
    espLower.includes("ecuador") ||
    espLower.includes("argentina") ||
    espLower.includes("estados unidos") ||
    espLower.includes("chile") ||
    armLower.includes("կողմ") ||
    armLower.includes("ներս") ||
    armLower.includes("վայր") ||
    armLower.includes("տեղ") ||
    armLower.includes("քաղաք") ||
    armLower.includes("գյուղ") ||
    armLower.includes("ճանապարհ") ||
    armLower.includes("մեկնում") ||
    armLower.includes("ժամանում")
  ) {
    return "Ուղղություններ և Վայրեր (Directions & Locations)";
  }

  // 8. Education, Work & Business
  if (
    espLower.includes("clase") ||
    espLower.includes("curso") ||
    espLower.includes("asignatura") ||
    espLower.includes("examen") ||
    espLower.includes("escuela") ||
    espLower.includes("aula") ||
    espLower.includes("facultad") ||
    espLower.includes("universidad") ||
    espLower.includes("oficina") ||
    espLower.includes("despacho") ||
    espLower.includes("trabajo") ||
    espLower.includes("negocio") ||
    espLower.includes("empresa") ||
    espLower.includes("presupuesto") ||
    espLower.includes("sueldo") ||
    espLower.includes("tarjeta") ||
    espLower.includes("anuncio") ||
    espLower.includes("contabilidad") ||
    espLower.includes("carpeta") ||
    espLower.includes("expediente") ||
    espLower.includes("apuntes") ||
    armLower.includes("դաս") ||
    armLower.includes("աշխատ") ||
    armLower.includes("գործ")
  ) {
    return "Ուսում և Աշխատանք (Education & Work)";
  }

  // 9. Adjectives & Descriptions
  if (
    espLower.includes("agradable") ||
    espLower.includes("antipático") ||
    espLower.includes("divertido") ||
    espLower.includes("aburrido") ||
    espLower.includes("antiguo") ||
    espLower.includes("nuevo") ||
    espLower.includes("viejo") ||
    espLower.includes("bonito") ||
    espLower.includes("guapo") ||
    espLower.includes("feo") ||
    espLower.includes("barato") ||
    espLower.includes("caro") ||
    espLower.includes("difícil") ||
    espLower.includes("fácil") ||
    espLower.includes("triste") ||
    espLower.includes("alegre") ||
    espLower.includes("contento") ||
    espLower.includes("bajo") ||
    espLower.includes("alto") ||
    espLower.includes("gordo") ||
    espLower.includes("delgado") ||
    espLower.includes("moreno") ||
    espLower.includes("rubio") ||
    espLower.includes("malo") ||
    espLower.includes("bueno") ||
    espLower.includes("suizo") ||
    espLower.includes("alemán") ||
    espLower.includes("español") ||
    espLower.includes("francés") ||
    espLower.includes("italiano") ||
    espLower.includes("inglés") ||
    espLower.includes("árabe") ||
    espLower.includes("chino") ||
    espLower.includes("checo") ||
    espLower.includes("ruso") ||
    espLower.includes("vacío") ||
    espLower.includes("lleno") ||
    espLower.includes("rico") ||
    espLower.includes("pobre") ||
    espLower.includes("gratis") ||
    espLower.includes("claro") ||
    espLower.includes("oscuro") ||
    espLower.includes("blanco") ||
    espLower.includes("azul") ||
    espLower.includes("gris") ||
    espLower.includes("verde") ||
    espLower.includes("rosa") ||
    espLower.includes("rojo") ||
    espLower.includes("amarillo") ||
    espLower.includes("naranja") ||
    armLower.includes("լավ") ||
    armLower.includes("վատ") ||
    armLower.includes("գեղեցիկ") ||
    armLower.includes("տգեղ") ||
    armLower.includes("հեշտ") ||
    armLower.includes("դժվար")
  ) {
    return "Ածականներ և Նկարագրություններ (Adjectives & Descriptions)";
  }

  // 10. Numbers and size
  if (
    espLower.includes("cien") ||
    espLower.includes("ciento") ||
    espLower.includes("cinco") ||
    espLower.includes("quinientos") ||
    espLower.includes("cincuenta") ||
    espLower.includes("diez") ||
    espLower.includes("doce") ||
    espLower.includes("trece") ||
    espLower.includes("treinta") ||
    espLower.includes("veinte") ||
    espLower.includes("sesenta") ||
    espLower.includes("setenta") ||
    espLower.includes("ocho") ||
    espLower.includes("nueve") ||
    espLower.includes("dos") ||
    espLower.includes("tres") ||
    espLower.includes("primero") ||
    espLower.includes("segundo") ||
    espLower.includes("tercero") ||
    espLower.includes("quinto") ||
    espLower.includes("octavo") ||
    espLower.includes("noveno") ||
    espLower.includes("décimo") ||
    espLower.includes("talla") ||
    espLower.includes("tamaño") ||
    espLower.includes("grado") ||
    espLower.includes("kilómetro") ||
    espLower.includes("metro") ||
    armLower.includes("հարյուր") ||
    armLower.includes("հիսուն") ||
    armLower.includes("տասն") ||
    armLower.includes("քսան") ||
    armLower.includes("երեք") ||
    armLower.includes("երկու") ||
    armLower.includes("ութ") ||
    armLower.includes("հինգ") ||
    armLower.includes("առաջին") ||
    armLower.includes("երրորդ")
  ) {
    return "Թվեր և Չափեր (Numbers & Measurement)";
  }

  // 11. Grammar & Pronouns
  if (
    espLower === "yo" ||
    espLower === "tú" ||
    espLower === "él" ||
    espLower === "ella" ||
    espLower.includes("nosotros") ||
    espLower.includes("vosotros") ||
    espLower.includes("ellos") ||
    espLower.match(/\b(mi|mis|tu|tus|su|sus|mío|mía|míos|mías|tuyo|tuya|tuyos|tuyas)\b/) ||
    espLower.match(/\b(un|una|unos|unas|este|esta|ese|esa|aquel|aquella|esto|eso|aquello)\b/) ||
    espLower === "sí" ||
    espLower === "no" ||
    espLower === "y" ||
    espLower === "o" ||
    espLower === "que" ||
    espLower === "con" ||
    espLower === "de" ||
    espLower === "en" ||
    espLower === "sobre" ||
    espLower === "para" ||
    espLower === "hasta" ||
    espLower === "como" ||
    espLower === "cuánto" ||
    espLower === "dónde" ||
    espLower === "ya" ||
    espLower === "todavía" ||
    armLower === "ես" ||
    armLower === "դու" ||
    armLower === "դուք" ||
    armLower === "իմ" ||
    armLower === "քո" ||
    armLower === "այո" ||
    armLower === "ոչ" ||
    armLower === "և" ||
    armLower === "կամ" ||
    armLower === "եթե"
  ) {
    return "Քերականություն, Դերանուններ և Մասնիկներ (Grammar & Pronouns)";
  }

  // 12. Everyday Items & Household
  if (
    espLower.includes("armario") ||
    espLower.includes("silla") ||
    espLower.includes("mesa") ||
    espLower.includes("escritorio") ||
    espLower.includes("sofá") ||
    espLower.includes("cama") ||
    espLower.includes("mueble") ||
    espLower.includes("lámpara") ||
    espLower.includes("funda") ||
    espLower.includes("llave") ||
    espLower.includes("aparato") ||
    espLower.includes("pantalla") ||
    espLower.includes("teclado") ||
    espLower.includes("impresora") ||
    espLower.includes("reloj") ||
    espLower.includes("botella") ||
    espLower.includes("vaso") ||
    espLower.includes("plato") ||
    espLower.includes("cubiertos") ||
    espLower.includes("toalla") ||
    espLower.includes("lavadora") ||
    espLower.includes("ventana") ||
    espLower.includes("puerta") ||
    espLower.includes("patio") ||
    espLower.includes("jardín") ||
    espLower.includes("boca") ||
    espLower.includes("brazo") ||
    espLower.includes("pierna") ||
    espLower.includes("cuerpo") ||
    espLower.includes("cabeza") ||
    espLower.includes("pelo") ||
    espLower.includes("camisa") ||
    espLower.includes("blusa") ||
    espLower.includes("chaqueta") ||
    espLower.includes("pantalones") ||
    espLower.includes("zapatos") ||
    espLower.includes("zapato") ||
    espLower.includes("calcetines") ||
    espLower.includes("vestido") ||
    espLower.includes("bolso") ||
    espLower.includes("bolsa") ||
    espLower.includes("prenda") ||
    espLower.includes("ropa") ||
    espLower.includes("gato") ||
    espLower.includes("perro") ||
    espLower.includes("animal") ||
    espLower.includes("caballo") ||
    espLower.includes("mosca") ||
    espLower.includes("ratón") ||
    espLower.includes("árbol") ||
    espLower.includes("flor") ||
    espLower.includes("sol") ||
    espLower.includes("viento") ||
    espLower.includes("lluvia") ||
    espLower.includes("nube") ||
    espLower.includes("dinero") ||
    espLower.includes("multa") ||
    espLower.includes("cigarrillo") ||
    espLower.includes("billete") ||
    espLower.includes("D.N.I.") ||
    espLower.includes("pasaporte")
  ) {
    return "Առօրյա Իրեր և Գոյականներ (Everyday Nouns & Items)";
  }

  // Default fallback is Everyday Nouns
  return "Առօրյա Իրեր և Գոյականներ (Everyday Nouns & Items)";
}

// Raw parsed database items
export const RAW_WORDS: Omit<WordItem, "id" | "category">[] = [
  // --- Part 1 ---
  { arm: "դեպի / -ում", esp: "a / en", part: 1 },
  { arm: "մինչ հետո", esp: "hasta luego", part: 1 },
  { arm: "կողքին", esp: "al lado", part: 1 },
  { arm: "դեպի նպատակակետ", esp: "con destino a", part: 1 },
  { arm: "աջ կողմում", esp: "a la derecha", part: 1 },
  { arm: "ձախ կողմում", esp: "a la izquierda", part: 1 },
  { arm: "նախօրոք", esp: "con antelación", part: 1 },
  { arm: "ներսում", esp: "dentro de", part: 1 },
  { arm: "վերջում", esp: "al final", part: 1 },
  { arm: "հարմար / լավ զգալ", esp: "a gusto", part: 1 },
  { arm: "կեսօրին", esp: "al mediodía", part: 1 },
  { arm: "ոտքով", esp: "a pie", part: 1 },
  { arm: "ի դեպ", esp: "por cierto", part: 1 },
  { arm: "մինչ հիմա / շուտով կհանդիպենք", esp: "hasta ahora", part: 1 },
  { arm: "միջոցով", esp: "a través de", part: 1 },
  { arm: "բոլորովին ոչ", esp: "en absoluto", part: 1 },
  { arm: "ընդունել", esp: "aceptar", part: 1 },
  { arm: "ընդունել / դիմավորել", esp: "acoger", part: 1 },
  { arm: "ավարտել", esp: "acabar", part: 1 },
  { arm: "գնել", esp: "comprar", part: 1 },
  { arm: "գործողություն", esp: "acción", part: 1 },
  { arm: "դեռահաս", esp: "adolescente", part: 1 },
  { arm: "շատ սիրել / հիանալ", esp: "encantar", part: 1 },
  { arm: "հասցե", esp: "dirección", part: 1 },
  { arm: "մեծահասակ", esp: "adulto", part: 1 },
  { arm: "օդանավակայան", esp: "aeropuerto", part: 1 },
  { arm: "բիզնես / գործ", esp: "negocio", part: 1 },
  { arm: "գործակալություն", esp: "agencia", part: 1 },
  { arm: "հաճելի", esp: "agradable", part: 1 },
  { arm: "օգնել", esp: "ayudar", part: 1 },
  { arm: "սիրել / դուր գալ", esp: "gustar / querer", part: 1 },
  { arm: "ավագ", esp: "mayor", part: 1 },
  { arm: "ինչպես նաև", esp: "así como", part: 1 },
  { arm: "ավելացնել", esp: "añadir", part: 1 },
  { arm: "շրջակայք", esp: "afueras", part: 1 },
  { arm: "Գերմանիա", esp: "Alemania", part: 1 },
  { arm: "գերմաներեն / գերմանացի", esp: "alemán", part: 1 },
  { arm: "գնալ", esp: "ir", part: 1 },
  { arm: "գնալ դասի", esp: "ir a clase", part: 1 },
  { arm: "լավ / վատ ստացվել", esp: "ir / salir bien / mal", part: 1 },
  { arm: "գնալ վերցնելու ինչ-որ մեկին", esp: "recoger a alguien", part: 1 },
  { arm: "գնալ քեֆի / զվարճանալու", esp: "irse de fiesta", part: 1 },
  { arm: "գնալ-վերադառնալ", esp: "ida y vuelta", part: 1 },
  { arm: "գնալ անհրաժեշտ գնումների", esp: "ir a la compra", part: 1 },
  { arm: "գնալ շոփինգի", esp: "ir de compras", part: 1 },
  { arm: "գնալ խմելու մի բան", esp: "ir de copas / ir a tomar algo", part: 1 },
  { arm: "գնալ արձակուրդ / ճանապարհորդություն", esp: "irse de vacaciones / de viaje", part: 1 },
  { arm: "ալո՞", esp: "¿diga? / ¿dígame?", part: 1 },
  { arm: "միացնել", esp: "encender", part: 1 },
  { arm: "ուրեմն / այդ դեպքում", esp: "entonces", part: 1 },
  { arm: "մթնոլորտ", esp: "ambiente", part: 1 },
  { arm: "տուգանք", esp: "multa", part: 1 },
  { arm: "բերել", esp: "traer", part: 1 },
  { arm: "տանել ինչ-որ մեկին", esp: "llevar a alguien", part: 1 },
  { arm: "ամերիկացի", esp: "americano", part: 1 },
  { arm: "Լատինական Ամերիկա", esp: "América Latina", part: 1 },
  { arm: "ընկեր", esp: "amigo / colega", part: 1 },
  { arm: "ընկերուհի", esp: "amiga", part: 1 },
  { arm: "զվարճալի", esp: "divertido", part: 1 },
  { arm: "հաջորդ տարի", esp: "el año que viene", part: 1 },
  { arm: "տարի", esp: "año", part: 1 },
  { arm: "հին", esp: "antiguo", part: 1 },
  { arm: "անդալուզյան", esp: "andaluz", part: 1 },
  { arm: "անգլերեն / անգլիացի", esp: "inglés", part: 1 },
  { arm: "Անգլիա", esp: "Inglaterra", part: 1 },
  { arm: "կենդանի", esp: "animal", part: 1 },
  { arm: "ուսումնական տարի / դասընթաց", esp: "curso", part: 1 },
  { arm: "ծննդյան օր", esp: "cumpleaños", part: 1 },
  { arm: "հայտարարություն", esp: "anuncio", part: 1 },
  { arm: "չեղարկել", esp: "cancelar", part: 1 },
  { arm: "անհաճո / հակակրելի", esp: "antipático", part: 1 },
  { arm: "օգոստոս", esp: "agosto", part: 1 },
  { arm: "երևալ / հայտնվել", esp: "aparecer", part: 1 },
  { arm: "լուսանկարչական ապարատ", esp: "cámara de fotos", part: 1 },
  { arm: "երևում է / կարծես թե", esp: "por lo visto", part: 1 },
  { arm: "բնակարան", esp: "piso", part: 1 },
  { arm: "զանգել / կանչել", esp: "llamar", part: 1 },
  { arm: "բերել", esp: "traer", part: 1 },
  { arm: "սովորել", esp: "aprender", part: 1 },
  { arm: "սովորեցնել", esp: "enseñar", part: 1 },
  { arm: "հետո", esp: "después de", part: 1 },
  { arm: "վաղը չէ մյուս օրը", esp: "pasado mañana", part: 1 },
  { arm: "կեսօրից հետո / երեկո", esp: "tarde", part: 1 },
  { arm: "արաբ / արաբերեն", esp: "árabe", part: 1 },
  { arm: "ծառ", esp: "árbol", part: 1 },
  { arm: "փող", esp: "dinero", part: 1 },
  { arm: "Արգենտինա", esp: "Argentina", part: 1 },
  { arm: "արգենտինացի", esp: "argentino", part: 1 },
  { arm: "պահարան", esp: "armario", part: 1 },
  { arm: "կարգավորել / վերանորոգել", esp: "arreglar", part: 1 },
  { arm: "կանգառ", esp: "parada", part: 1 },
  { arm: "կանգնեցնել", esp: "parar", part: 1 },
  { arm: "դաղարել անել", esp: "dejar de + infinitivo", part: 1 },
  { arm: "ժամանում", esp: "llegada", part: 1 },
  { arm: "հասնել", esp: "llegar", part: 1 },
  { arm: "կարողանալ / հաջողել անել", esp: "conseguir + infinitivo", part: 1 },
  { arm: "արվեստ", esp: "arte", part: 1 },
  { arm: "մարտարվեստներ", esp: "artes marciales", part: 1 },
  { arm: "արվեստագետ", esp: "artista", part: 1 },
  { arm: "բավական", esp: "bastante", part: 1 },
  { arm: "բավական շատ", esp: "bastantes", part: 1 },
  { arm: "ափսե", esp: "plato", part: 1 },
  { arm: "միություն / ասոցիացիա", esp: "asociación", part: 1 },
  { arm: "գործընկեր / համասեփականատեր", esp: "socio", part: 1 },
  { arm: "սպասել", esp: "esperar", part: 1 },
  { arm: "զգույշ", esp: "¡cuidado!", part: 1 },
  { arm: "գրավել", esp: "atraer", part: 1 },
  { arm: "ուշադրություն գրավել", esp: "llamar la atención", part: 1 },

  // --- Part 2 ---
  { arm: "եթե / այն դեպքում, երբ", esp: "en caso de que + verbo", part: 2 },
  { arm: "սկզբում", esp: "al principio", part: 2 },
  { arm: "փոխարենը", esp: "en vez de", part: 2 },
  { arm: "առավելագույնը", esp: "como máximo", part: 2 },
  { arm: "նվազագույնը", esp: "como mínimo", part: 2 },
  { arm: "ժամանակ / պահին", esp: "a la hora de", part: 2 },
  { arm: "ցտեսություն", esp: "adiós", part: 2 },
  { arm: "հոսթել / երիտասարդական հանրակացարան", esp: "albergue juvenil", part: 2 },
  { arm: "ոչ մի", esp: "ninguno", part: 2 },
  { arm: "գաղափար չունեմ", esp: "¡ni idea!", part: 2 },
  { arm: "վերևում / վրա", esp: "encima de", part: 2 },
  { arm: "ավելացնել / մեծացնել", esp: "aumentar", part: 2 },
  { arm: "այսօր", esp: "hoy", part: 2 },
  { arm: "նաև", esp: "también", part: 2 },
  { arm: "այնքան… որքան", esp: "tanto… como", part: 2 },
  { arm: "աշուն", esp: "otoño", part: 2 },
  { arm: "ինքնավարություն / տարածաշրջան", esp: "autonomía", part: 2 },
  { arm: "մայրուղի", esp: "autopista", part: 2 },
  { arm: "շուրջը", esp: "alrededor de", part: 2 },
  { arm: "ուրիշ / մեկ ուրիշ", esp: "otro", part: 2 },
  { arm: "մնացածները", esp: "los demás", part: 2 },
  { arm: "առաջ", esp: "antes de", part: 2 },
  { arm: "առավելություն", esp: "ventaja", part: 2 },
  { arm: "երեկ չէ առաջին օրը", esp: "anteayer", part: 2 },
  { arm: "հետ", esp: "con", part: 2 },
  { arm: "ինձ հետ / քեզ հետ", esp: "conmigo / contigo", part: 2 },
  { arm: "ինքնաթիռ", esp: "avión", part: 2 },
  { arm: "կարծիք", esp: "opinión", part: 2 },
  { arm: "փաստաբան", esp: "abogado", part: 2 },
  { arm: "ունենալ", esp: "tener", part: 2 },
  { arm: "օժանդակ բայ՝ haber", esp: "haber", part: 2 },
  { arm: "շատ բան ունենալ անելու", esp: "tener mucho que + infinitivo", part: 2 },
  { arm: "կարիք ունենալ անել", esp: "necesitar + infinitivo", part: 2 },
  { arm: "վստահել", esp: "confiar en", part: 2 },
  { arm: "դաս ունենալ", esp: "tener clase", part: 2 },
  { arm: "անավարտ գործեր ունենալ", esp: "tener cosas pendientes", part: 2 },
  { arm: "ցանկություն ունենալ", esp: "tener ganas de", part: 2 },
  { arm: "տեսք ունենալ / կարծես լինել", esp: "tener pinta de", part: 2 },
  { arm: "պարզ հասկանալ", esp: "tenerlo claro", part: 2 },
  { arm: "սովորություն ունենալ", esp: "soler + infinitivo", part: 2 },
  { arm: "ցավել", esp: "doler", part: 2 },
  { arm: "ապրիլ", esp: "abril", part: 2 },
  { arm: "ուղեբեռ", esp: "equipaje", part: 2 },
  { arm: "լոգանք / բաղնիք", esp: "baño", part: 2 },
  { arm: "համբույր", esp: "beso", part: 2 },
  { arm: "բանան", esp: "plátano", part: 2 },
  { arm: "արվարձան", esp: "afueras", part: 2 },
  { arm: "բար / սրճարան", esp: "bar", part: 2 },
  { arm: "ցածրահասակ", esp: "bajo", part: 2 },
  { arm: "բասկետբոլ", esp: "baloncesto", part: 2 },
  { arm: "սպորտային կոշիկներ", esp: "zapatillas de deporte / deportivas", part: 2 },
  { arm: "բասկյան", esp: "vasco", part: 2 },
  { arm: "շենք", esp: "edificio", part: 2 },
  { arm: "զրուցել", esp: "charlar", part: 2 },
  { arm: "գեղեցիկ մարդ", esp: "guapo", part: 2 },
  { arm: "գեղեցիկ իր", esp: "bonito", part: 2 },
  { arm: "շատ", esp: "mucho", part: 2 },
  { arm: "փեսա / քենակալ / տեգր", esp: "cuñado", part: 2 },
  { arm: "երեխա / բալիկ", esp: "bebé", part: 2 },
  { arm: "բելգիացի", esp: "belga", part: 2 },
  { arm: "Բելգիա", esp: "Bélgica", part: 2 },
  { arm: "հարս / տալ / քույր ամուսնու կողմից", esp: "cuñada", part: 2 },
  { arm: "հիմար", esp: "tonto", part: 2 },
  { arm: "հիմարություն", esp: "tontería", part: 2 },
  { arm: "կարագ", esp: "mantequilla", part: 2 },
  { arm: "գրադարան", esp: "biblioteca", part: 2 },
  { arm: "լավ", esp: "bien", part: 2 },
  { arm: "լավ / վատ հարաբերություններ ունենալ", esp: "llevarse bien / mal con alguien", part: 2 },
  { arm: "իհարկե", esp: "desde luego / por supuesto / claro", part: 2 },
  { arm: "շուտով", esp: "pronto", part: 2 },
  { arm: "գարեջուր", esp: "cerveza", part: 2 },
  { arm: "տոմս / մուտքի տոմս", esp: "billete", part: 2 },
  { arm: "թխվածքաբլիթ", esp: "galleta", part: 2 },
  { arm: "տարօրինակ", esp: "raro", part: 2 },
  { arm: "սպիտակ", esp: "blanco", part: 2 },
  { arm: "կապույտ", esp: "azul", part: 2 },
  { arm: "շիկահեր", esp: "rubio", part: 2 },
  { arm: "խմել", esp: "beber", part: 2 },
  { arm: "ըմպելիք", esp: "bebida", part: 2 },
  { arm: "էժան", esp: "barato", part: 2 },
  { arm: "լավ / բարի", esp: "bueno", part: 2 },
  { arm: "բարի լույս / բարև առավոտյան", esp: "hola / buenos días", part: 2 },
  { arm: "բարի օր / բարև կեսօրից հետո", esp: "buenas tardes / hola", part: 2 },
  { arm: "հաջողություն", esp: "¡suerte!", part: 2 },
  { arm: "բարի գիշեր", esp: "buenas noches", part: 2 },
  { arm: "բարի երեկո", esp: "buenas noches", part: 2 },
  { arm: "բերան", esp: "boca", part: 2 },
  { arm: "շարժվել", esp: "moverse", part: 2 },
  { arm: "շիշ", esp: "botella", part: 2 },
  { arm: "բռնցքամարտ", esp: "boxeo", part: 2 },
  { arm: "ձեռք / թև", esp: "brazo", part: 2 },
  { arm: "կարճ ասած", esp: "¡total!", part: 2 },
  { arm: "արևայրուք ստանալ", esp: "ponerse moreno", part: 2 },
  { arm: "աղմուկ", esp: "ruido", part: 2 },
  { arm: "շագանակագույն", esp: "marrón", part: 2 },
  { arm: "մուգ մազերով", esp: "moreno", part: 2 },
  { arm: "բյուջե", esp: "presupuesto", part: 2 },
  { arm: "աշխատասենյակ / գրասենյակ", esp: "despacho / oficina", part: 2 },
  { arm: "գրասեղան", esp: "mesa / escritorio", part: 2 },
  { arm: "ավտոբուս", esp: "autobús", part: 2 },
  { arm: "ափսոս է", esp: "¡qué pena!", part: 2 },
  { arm: "նույն բանն է", esp: "es lo mismo", part: 2 },
  { arm: "նա լավ է / լավ է", esp: "está bien", part: 2 },
  { arm: "վերջ, ավարտվեց", esp: "¡ya está!", part: 2 },
  { arm: "ճիշտ է", esp: "es verdad", part: 2 },
  { arm: "ինձ / քեզ / նրան խանգարում է", esp: "me / te / le importa", part: 2 },
  { arm: "ինձ / քեզ / նրան միևնույն է", esp: "me / te / le da igual", part: 2 },
  { arm: "ինձ / քեզ / նրան ցանկալի է", esp: "me / te / le apetece", part: 2 },
  { arm: "ինձ / քեզ / նրան հարմար է", esp: "me / te / le viene bien", part: 2 },
  { arm: "ինձ / քեզ / նրան զարմացնում է", esp: "me / te / le extraña", part: 2 },
  { arm: "ինչպե՞ս ես", esp: "¿qué tal?", part: 2 },
  { arm: "արժե", esp: "merece la pena", part: 2 },
  { arm: "նվեր", esp: "regalo", part: 2 },
  { arm: "սուրճ", esp: "café", part: 2 },
  { arm: "սև սուրճ", esp: "café solo", part: 2 },
  { arm: "հաշվել", esp: "calcular", part: 2 },
  { arm: "հանգիստ", esp: "tranquilo", part: 2 },
  { arm: "գյուղ / դաշտ / բնություն", esp: "campo", part: 2 },
  { arm: "գովազդային արշավ", esp: "campaña publicitaria", part: 2 },
  { arm: "վիրտուալ կամպուս", esp: "campus virtual", part: 2 },
  { arm: "Կանադա", esp: "Canadá", part: 2 },
  { arm: "կանադացի", esp: "canadiense", part: 2 },
  { arm: "բազմոց", esp: "sofá", part: 2 },
  { arm: "բնավորություն", esp: "carácter", part: 2 },
  { arm: "կառնավալ", esp: "carnaval", part: 2 },
  { arm: "գազար", esp: "zanahoria", part: 2 },
  { arm: "քարտ", esp: "tarjeta", part: 2 },
  { arm: "քարտեզ", esp: "mapa", part: 2 },
  { arm: "անձը հաստատող փաստաթուղթ", esp: "D.N.I.", part: 2 },
  { arm: "կաստիլերեն", esp: "castellano", part: 2 },
  { arm: "կատալաներեն / կատալոնացի", esp: "catalán", part: 2 },
  { arm: "այս / այդ / այն", esp: "este / ese / aquel", part: 2 },
  { arm: "սա / դա / այն", esp: "esto / eso / aquello", part: 2 },
  { arm: "ոչինչ страшного / խնդիր չկա", esp: "no pasa nada", part: 2 },

  // --- Part 3 ---
  { arm: "պարզ է / ակնհայտ է", esp: "está claro que", part: 3 },
  { arm: "ավելի լավ է", esp: "es mejor que + subjuntivo", part: 3 },
  { arm: "հարյուր", esp: "cien / ciento", part: 3 },
  { arm: "կենտրոն", esp: "centro", part: 3 },
  { arm: "սակայն / այնուամենայնիվ", esp: "sin embargo", part: 3 },
  { arm: "հացահատիկներ / փաթիլներ", esp: "cereales", part: 3 },
  { arm: "դադարել", esp: "dejar de", part: 3 },
  { arm: "յուրաքանչյուրը", esp: "cada uno", part: 3 },
  { arm: "աթոռ", esp: "silla", part: 3 },
  { arm: "ջերմություն / շոգ", esp: "calor", part: 3 },
  { arm: "ննջասենյակ", esp: "dormitorio / cuarto de dormir", part: 3 },
  { arm: "շամպայն", esp: "champán", part: 3 },
  { arm: "հաջողություն", esp: "suerte", part: 3 },
  { arm: "փոխել", esp: "cambiar", part: 3 },
  { arm: "երգ", esp: "canción", part: 3 },
  { arm: "երգել", esp: "cantar", part: 3 },
  { arm: "երգիչ", esp: "cantante", part: 3 },
  { arm: "յուրաքանչյուր", esp: "cada", part: 3 },
  { arm: "կատու", esp: "gato", part: 3 },
  { arm: "չաթ", esp: "chat", part: 3 },
  { arm: "չաթով գրել", esp: "chatear", part: 3 },
  { arm: "շագանակագույն մազերով", esp: "castaño", part: 3 },
  { arm: "վարորդ", esp: "chófer", part: 3 },
  { arm: "տաքսու վարորդ", esp: "taxista", part: 3 },
  { arm: "գուլպաներ", esp: "calcetines", part: 3 },
  { arm: "կոշիկներ", esp: "zapatos", part: 3 },
  { arm: "ղեկավար / պետ", esp: "jefe", part: 3 },
  { arm: "կին ղեկավար / պետ", esp: "jefa", part: 3 },
  { arm: "գործարար / ձեռնարկատեր", esp: "empresario", part: 3 },
  { arm: "ճանապարհ", esp: "camino", part: 3 },
  { arm: "վերնաշապիկ", esp: "camisa", part: 3 },
  { arm: "բլուզ", esp: "blusa", part: 3 },
  { arm: "թանկ", esp: "caro", part: 3 },
  { arm: "փնտրել", esp: "buscar", part: 3 },
  { arm: "ձի", esp: "caballo", part: 3 },
  { arm: "մազեր", esp: "pelo", part: 3 },
  { arm: "տանը / մեկի տանը", esp: "en / a casa de", part: 3 },
  { arm: "շուն", esp: "perro", part: 3 },
  { arm: "Չիլի", esp: "Chile", part: 3 },
  { arm: "չիլիացի", esp: "chileno", part: 3 },
  { arm: "քիմիա", esp: "química", part: 3 },
  { arm: "Չինաստան", esp: "China", part: 3 },
  { arm: "չինացի / չինարեն", esp: "chino", part: 3 },
  { arm: "չիպսեր", esp: "patatas fritas", part: 3 },
  { arm: "ընտրել", esp: "elegir", part: 3 },
  { arm: "գործազրկություն", esp: "paro", part: 3 },
  { arm: "բան / իր", esp: "cosa", part: 3 },
  { arm: "իրեր / անձնական իրեր", esp: "cosas", part: 3 },
  { arm: "երկինք", esp: "cielo", part: 3 },
  { arm: "ծխախոտ", esp: "cigarrillo", part: 3 },
  { arm: "կինոթատրոն", esp: "cine", part: 3 },
  { arm: "հինգ", esp: "cinco", part: 3 },
  { arm: "հինգ հարյուր", esp: "quinientos", part: 3 },
  { arm: "հիսուն", esp: "cincuenta", part: 3 },
  { arm: "հինգերորդ", esp: "quinto", part: 3 },
  { arm: "կիտրոն", esp: "limón", part: 3 },
  { arm: "պարզ / բաց գույնի", esp: "claro", part: 3 },
  { arm: "ստեղնաշար", esp: "teclado", part: 3 },
  { arm: "բանալի", esp: "llave", part: 3 },
  { arm: "հաճախորդ", esp: "cliente", part: 3 },
  { arm: "ակումբ", esp: "club", part: 3 },
  { arm: "կոդ", esp: "código", part: 3 },
  { arm: "սիրտ", esp: "corazón", part: 3 },
  { arm: "վարսավիր", esp: "peluquero", part: 3 },
  { arm: "գործընկեր", esp: "colega / compañero de trabajo", part: 3 },
  { arm: "բնակակից", esp: "compañero de piso", part: 3 },
  { arm: "որքան / քանի", esp: "cuánto / cuánta / cuántos / cuántas", part: 3 },
  { arm: "կատակերգություն", esp: "comedia", part: 3 },
  { arm: "ինչպես", esp: "como", part: 3 },
  { arm: "այսպես / այդպես", esp: "así", part: 3 },
  { arm: "որպես աղանդեր", esp: "de postre", part: 3 },
  { arm: "սկսել", esp: "empezar", part: 3 },
  { arm: "ինչպես / ոնց", esp: "cómo", part: 3 },
  { arm: "ինչպե՞ս եք", esp: "¿cómo está usted?", part: 3 },
  { arm: "մեկնաբանել", esp: "comentar", part: 3 },
  { arm: "ընկերություն", esp: "compañía", part: 3 },
  { arm: "լրացնել", esp: "completar", part: 3 },
  { arm: "բարդ", esp: "complicado", part: 3 },
  { arm: "հասկանալ", esp: "entender", part: 3 },
  { arm: "հաշվապահություն", esp: "contabilidad", part: 3 },
  { arm: "հաշվապահ", esp: "contable", part: 3 },
  { arm: "հույս դնել / հաշվել մեկի վրա", esp: "contar con", part: 3 },
  { arm: "վարունգ", esp: "pepino", part: 3 },
  { arm: "կոնկրետ", esp: "concreto", part: 3 },
  { arm: "վարել", esp: "conducir", part: 3 },
  { arm: "մուրաբա", esp: "mermelada", part: 3 },
  { arm: "հարմարավետ", esp: "cómodo", part: 3 },
  { arm: "ճանաչել / իմանալ", esp: "conocer", part: 3 },
  { arm: "ծանոթանալ մեկի հետ", esp: "conocer a alguien", part: 3 },
  { arm: "միացնել / կապել", esp: "conectar", part: 3 },
  { arm: "խորհուրդ", esp: "consejo", part: 3 },
  { arm: "խորհուրդ տալ", esp: "aconsejar", part: 3 },
  { arm: "խորհրդակցել", esp: "consultar", part: 3 },
  { arm: "կոնտակտ / կապ", esp: "contacto", part: 3 },
  { arm: "ուրախ / գոհ", esp: "contento", part: 3 },
  { arm: "շարունակել ուղիղ", esp: "seguir todo recto", part: 3 },
  { arm: "շարունակել անել", esp: "seguir + gerundio", part: 3 },
  { arm: "ընկեր / ծանոթ", esp: "colega", part: 3 },
  { arm: "հեռախոսի պատյան", esp: "funda", part: 3 },
  { arm: "մարմին", esp: "cuerpo", part: 3 },
  { arm: "սեղանի պարագաներ", esp: "cubiertos", part: 3 },
  { arm: "ուղղել / շտկել", esp: "corregir", part: 3 },
  { arm: "կոստյում", esp: "traje", part: 3 },
  { arm: "ափ / ծովափ", esp: "costa", part: 3 },
  { arm: "մայրամուտ", esp: "puesta del sol", part: 3 },
  { arm: "գույն", esp: "color", part: 3 },
  { arm: "միջանցք", esp: "pasillo", part: 3 },
  { arm: "ժամացույցի զարկեր", esp: "campanadas", part: 3 },
  { arm: "բակ", esp: "patio", part: 3 },
  { arm: "քաջություն / դե՛ առաջ", esp: "¡ánimo!", part: 3 },
  { arm: "քաջ", esp: "valiente", part: 3 },
  { arm: "վազել", esp: "correr", part: 3 },
  { arm: "փոստ", esp: "correo", part: 3 },
  { arm: "դաս", esp: "clase", part: 3 },
  { arm: "առարկա", esp: "asignatura", part: 3 },
  { arm: "չհանձնված առարկա", esp: "asignatura pending (asignatura pendiente)", part: 3 },
  { arm: "մրցավազք", esp: "carrera", part: 3 },
  { arm: "կարճ", esp: "corto", part: 3 },
  { arm: "զարմիկ", esp: "primo", part: 3 },
  { arm: "զարմուհի", esp: "prima", part: 3 },
  { arm: "արժենալ", esp: "costar", part: 3 },
  { arm: "փողկապ", esp: "corbata", part: 3 },
  { arm: "ստեղծել", esp: "crear", part: 3 },
  { arm: "հավատալ / կարծել", esp: "creer", part: 3 },
  { arm: "խոհանոց", esp: "cocina", part: 3 },
  { arm: "եփել / պատրաստել", esp: "cocinar", part: 3 },
  { arm: "մշակութային", esp: "cultural", part: 3 },

  // --- Part 4 ---
  { arm: "նախ", esp: "primero", part: 4 },
  { arm: "համաձայն / լավ", esp: "de acuerdo", part: 4 },
  { arm: "տիկին", esp: "señora", part: 4 },
  { arm: "վտանգավոր", esp: "peligroso", part: 4 },
  { arm: "մեջ / -ում", esp: "en", part: 4 },
  { arm: "որոշ ժամանակից հետո", esp: "dentro de + tiempo", part: 4 },
  { arm: "պար", esp: "baile", part: 4 },
  { arm: "պարել", esp: "bailar", part: 4 },
  { arm: "այս շրջանում / այս կողմերում", esp: "en esta zona", part: 4 },
  { arm: "ամսաթիվ", esp: "fecha", part: 4 },
  { arm: "-ից / պատկանելություն", esp: "de", part: 4 },
  { arm: "չարժե շնորհակալություն / ոչինչ", esp: "de nada", part: 4 },
  { arm: "ժամանակ առ ժամանակ", esp: "de vez en cuando", part: 4 },
  { arm: "ամեն դեպքում", esp: "de todos modos", part: 4 },
  { arm: "սկիզբ", esp: "principio", part: 4 },
  { arm: "ամսվա սկզբին", esp: "a principios de + mes", part: 4 },
  { arm: "դեկտեմբեր", esp: "diciembre", part: 4 },
  { arm: "որոշել", esp: "decidir", part: 4 },
  { arm: "զեղչ", esp: "descuento", part: 4 },
  { arm: "անջատել կապը", esp: "desconectar", part: 4 },
  { arm: "բացահայտված", esp: "descubierto", part: 4 },
  { arm: "բացահայտել", esp: "descubrir", part: 4 },
  { arm: "աստիճան", esp: "grado", part: 4 },
  { arm: "արդեն", esp: "ya", part: 4 },
  { arm: "ճաշել / կեսօրվա ուտել", esp: "comer", part: 4 },
  { arm: "ճաշ / կեսօրվա ուտելիք", esp: "almuerzo / comida", part: 4 },
  { arm: "վաղը", esp: "mañana", part: 4 },
  { arm: "խնդրել / պահանջել", esp: "pedir", part: 4 },
  { arm: "թույլտվություն խնդրել", esp: "pedir permiso", part: 4 },
  { arm: "խնդրել, որ ինչ-որ մեկը անի", esp: "pedir que + subjuntivo", part: 4 },
  { arm: "հարցնել", esp: "preguntar", part: 4 },
  { arm: "կես", esp: "medio / media", part: 4 },
  { arm: "օրիորդ", esp: "señorita", part: 4 },
  { arm: "ատամնաբույժ", esp: "dentista", part: 4 },
  { arm: "մեկնում / ելք", esp: "salida", part: 4 },
  { arm: "կախված լինել", esp: "depender", part: 4 },
  { arm: "ծախսեր", esp: "gastos", part: 4 },
  { arm: "ծախսել", esp: "gastar", part: 4 },
  { arm: "սկսած / ի վեր", esp: "desde", part: 4 },
  { arm: "արդեն ինչքան ժամանակ է", esp: "desde hace", part: 4 },
  { arm: "խանգարել", esp: "molestar", part: 4 },
  { arm: "վերջին", esp: "último", part: 4 },
  { arm: "հետևում", esp: "detrás de", part: 4 },
  { arm: "անհաճելի", esp: "desagradable", part: 4 },
  { arm: "իջնել", esp: "bajar", part: 4 },
  { arm: "որքան հնարավոր է շուտ", esp: "cuanto antes", part: 4 },
  { arm: "աղանդեր", esp: "postre", part: 4 },
  { arm: "նկար", esp: "dibujo", part: 4 },
  { arm: "նկարել", esp: "dibujar", part: 4 },
  { arm: "նպատակակետ", esp: "destino", part: 4 },
  { arm: "երկու", esp: "dos", part: 4 },
  { arm: "առջևում", esp: "delante de", part: 4 },
  { arm: "զարգացնել", esp: "desarrollar", part: 4 },
  { arm: "դառնալ / վերածվել", esp: "volverse + adjetivo", part: 4 },
  { arm: "պետք է / պարտավոր լինել", esp: "tener que", part: 4 },
  { arm: "երկխոսություն", esp: "diálogo", part: 4 },
  { arm: "տարբերություն", esp: "diferencia", part: 4 },
  { arm: "տարբեր", esp: "diferente", part: 4 },
  { arm: "դժվար", esp: "difícil", part: 4 },
  { arm: "կիրակի", esp: "domingo", part: 4 },
  { arm: "ընթրել", esp: "cenar", part: 4 },
  { arm: "ընթրիք", esp: "cena", part: 4 },
  { arm: "ասել", esp: "decir", part: 4 },
  { arm: "տնօրեն", esp: "director", part: 4 },
  { arm: "տնօրենուհի", esp: "directora", part: 4 },
  { arm: "դիսկոտեկ", esp: "discoteca", part: 4 },
  { arm: "զրուցել", esp: "charlar", part: 4 },
  { arm: "ասված", esp: "dicho", part: 4 },
  { arm: "բազմոց", esp: "sofá", part: 4 },
  { arm: "տասը", esp: "diez", part: 4 },
  { arm: "տասներորդ", esp: "décimo", part: 4 },
  { arm: "փաստաթուղթ", esp: "documento", part: 4 },
  { arm: "անձը հաստատող փաստաթուղթ", esp: "D.N.I.", part: 4 },
  { arm: "ոլորտ / բնագավառ", esp: "campo", part: 4 },
  { arm: "ուրեմն", esp: "así que", part: 4 },
  { arm: "տալ", esp: "dar", part: 4 },
  { arm: "դաս տալ", esp: "dar clase", part: 4 },
  { arm: "հանդիպել / պայմանավորվել հանդիպման համար", esp: "quedar con alguien", part: 4 },
  { arm: "օգնել / ձեռք մեկնել", esp: "echar una mano", part: 4 },
  { arm: "քնել", esp: "dormir", part: 4 },
  { arm: "թղթապանակ / գործ", esp: "carpeta / expediente", part: 4 },
  { arm: "տասներկու", esp: "doce", part: 4 },
  { arm: "աջ կողմ", esp: "derecha", part: 4 },
  { arm: "զվարճալի / ծիծաղելի", esp: "gracioso", part: 4 },
  { arm: "ջուր", esp: "agua", part: 4 },
  { arm: "գազավորված ջուր", esp: "agua con gas", part: 4 },
  { arm: "ոչ գազավորված ջուր", esp: "agua sin gas", part: 4 },
  { arm: "փոխանակում", esp: "intercambio", part: 4 },
  { arm: "շարֆ", esp: "bufanda", part: 4 },
  { arm: "անհաջողություն քննության մեջ", esp: "suspenso", part: 4 },
  { arm: "դպրոց", esp: "escuela", part: 4 },
  { arm: "լսել", esp: "escuchar", part: 4 },
  { arm: "էկրան", esp: "pantalla", part: 4 },
  { arm: "գրել", esp: "escribir", part: 4 },
  { arm: "գրված", esp: "escrito", part: 4 },
  { arm: "ձեռագիր", esp: "letra", part: 4 },
  { arm: "հավասար / նույն", esp: "igual", part: 4 },
  { arm: "դե / ուրեմն", esp: "pues", part: 4 },
  { arm: "էլեկտրականություն / լույսի վճար", esp: "luz", part: 4 },
  { arm: "էլեկտրոնային", esp: "electrónico", part: 4 },
  { arm: "ձանձրացնել / խանգարել", esp: "molestar", part: 4 },
  { arm: "հաղորդում / ծրագիր", esp: "programa", part: 4 },
  { arm: "տանել", esp: "llevar", part: 4 },
  { arm: "տանել ինչ-որ մեկին", esp: "llevar a alguien", part: 4 },
  { arm: "աշխատող", esp: "empleado", part: 4 },
  { arm: "վերցնել իր հետ / տանել իր հետ", esp: "llevarse", part: 4 },
  { arm: "անելիս / -ելով", esp: "al + infinitivo", part: 4 },
  { arm: "հոգնել ինչ-որ բանից", esp: "estar harto de", part: 4 },
  { arm: "ներքևում", esp: "abajo", part: 4 },
  { arm: "կաշվե", esp: "de piel", part: 4 },
  { arm: "որպես առաջին ուտեստ", esp: "de primero", part: 4 },
  { arm: "դիմացը", esp: "enfrente de", part: 4 },
  { arm: "վերևում", esp: "arriba", part: 4 },
  { arm: "որպես հիմնական ուտեստ", esp: "de segundo", part: 4 },
  { arm: "ձմռան կեսին", esp: "en pleno invierno", part: 4 },
  { arm: "բացի այդ", esp: "ademas (además)", part: 4 },
  { arm: "իրականում", esp: "en realidad", part: 4 },
  { arm: "գանձել / գումար վերցնել", esp: "cobrar", part: 4 },
  { arm: "դեռ", esp: "todavía", part: 4 },
  { arm: "տակ / ներքևում", esp: "debajo de", part: 4 },
  { arm: "տեղ", esp: "sitio", part: 4 },
  { arm: "երեխաներ", esp: "niños", part: 4 },
  { arm: "վերջապես", esp: "por fin", part: 4 },
  { arm: "հանել / հեռացնել", esp: "quitar", part: 4 },
  { arm: "ձանձրալի", esp: "aburrido", part: 4 },
  { arm: "շատ-շատ", esp: "un montón", part: 4 },
  { arm: "ձայնագրել / տեսագրել", esp: "grabar", part: 4 },
  { arm: "ուղեբեռը հանձնել", esp: "facturar el equipaje", part: 4 },
  { arm: "սովորեցնել / դասավանդել", esp: "enseñar", part: 4 },
  { arm: "միասին", esp: "juntos / juntas", part: 4 },
  { arm: "հետո", esp: "luego", part: 4 },
  { arm: "լսել / լսողությամբ ընկալել", esp: "oír", part: 4 },
  { arm: "մարզվել", esp: "entrenarse", part: 4 },
  { arm: "միջև", esp: "entre", part: 4 },
  { arm: "մուտք", esp: "entrada", part: 4 },
  { arm: "առաջին ուտեստ", esp: "primer plato", part: 4 },
  { arm: "ընկերություն / ձեռնարկություն", esp: "empresa", part: 4 },
  { arm: "մտնել", esp: "entrar en / pasar", part: 4 },
  { arm: "հարցազրույց", esp: "entrevista", part: 4 },
  { arm: "շրջակայք", esp: "afueras", part: 4 },
  { arm: "ուղարկել", esp: "mandar", part: 4 },
  { arm: "սպանախ", esp: "espinacas", part: 4 },
  { arm: "կին / ամուսինուհի", esp: "esposa", part: 4 },
  { arm: "Էկվադոր", esp: "Ecuador", part: 4 },
  { arm: "էկվադորցի", esp: "ecuatoriano", part: 4 },
  { arm: "թիմ", esp: "equipo", part: 4 },
  { arm: "Իսպանիա", esp: "España", part: 4 },
  { arm: "իսպաներեն / իսպանացի", esp: "español", part: 4 },
  { arm: "հուսալ / սպասել", esp: "esperar", part: 4 },
  { arm: "փորձել հագուստ / փորձել ինչ-որ բան", esp: "probarse / probar algo", part: 4 },
  { arm: "փորձել անել", esp: "intentar + infinitivo", part: 4 },
  { arm: "բենզին", esp: "gasolina", part: 4 },
  { arm: "սրբիչ", esp: "toalla", part: 4 },
  { arm: "արևելք", esp: "este", part: 4 },
  { arm: "և", esp: "y", part: 4 },
  { arm: "հաստատել / հիմնել", esp: "establecer", part: 4 },
  { arm: "հարկ", esp: "piso / planta", part: 4 },
  { arm: "ցուցափեղկ", esp: "escaparate", part: 4 },
  { arm: "ԱՄՆ", esp: "Estados Unidos / EE.UU.", part: 4 },
  { arm: "և այլն", esp: "y tal", part: 4 },
  { arm: "ամառ", esp: "verano", part: 4 }
];

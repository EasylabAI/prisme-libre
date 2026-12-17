var isLower = (u) => u >= 97 && u <= 122, isUpper = (u) => u >= 65 && u <= 90, isDigit = (u) => u >= 48 && u <= 57, isLetter = (u) => isLower(u) || isUpper(u), isHexDigit = (u) => isDigit(u) || u >= 65 && u <= 70 || u >= 97 && u <= 102, foldUnit = (u) => isUpper(u) ? u + 32 : u;
function foldAscii(name) {
  let out = "";
  for (let j = 0; j < name.length; j++) out += String.fromCharCode(foldUnit(name.charCodeAt(j)));
  return out;
}
var shown = (name, max = 30) => name.length > max ? `${name.slice(0, max - 1)}\u2026` : name;

var LIBRE_FLOOR = {
  bytes: 6e4,
  elements: 5e3,
  depth: 32,
  attributesPerTag: 32,
  attributeChars: 8e3,
  styleSheets: 16,
  cssDepth: 8,
  issuesMax: 20,
  cssBrackets: 32,
  linksListed: 50,
  svgFileBytes: 262144,
  packImagesBytes: 1048576
};

var HTML_TAGS = new Set([
  "a",
  "abbr",
  "address",
  "article",
  "aside",
  "b",
  "blockquote",
  "br",
  "caption",
  "cite",
  "code",
  "col",
  "colgroup",
  "data",
  "dd",
  "del",
  "details",
  "dfn",
  "div",
  "dl",
  "dt",
  "em",
  "figcaption",
  "figure",
  "footer",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "header",
  "hgroup",
  "hr",
  "i",
  "img",
  "ins",
  "kbd",
  "li",
  "main",
  "mark",
  "meter",
  "nav",
  "ol",
  "p",
  "pre",
  "progress",
  "q",
  "s",
  "samp",
  "section",
  "small",
  "span",
  "strong",
  "sub",
  "summary",
  "sup",
  "svg",
  "table",
  "tbody",
  "td",
  "tfoot",
  "th",
  "thead",
  "time",
  "tr",
  "u",
  "ul",
  "var",
  "wbr"
]), HTML_VOID = new Set(["br", "col", "hr", "img", "wbr"]), HEAD_TAGS = new Set(["meta", "title", "style"]), SVG_TAGS = new Set([
  "a",
  "circle",
  "clipPath",
  "defs",
  "desc",
  "ellipse",
  "g",
  "line",
  "linearGradient",
  "marker",
  "mask",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "radialGradient",
  "rect",
  "stop",
  "svg",
  "symbol",
  "text",
  "title",
  "tspan"
]), GLOBAL_ATTRIBUTES = new Set([
  "class",
  "dir",
  "hidden",
  "id",
  "lang",
  "role",
  "style",
  "title",
  "translate"
]), set = (...names) => new Set(names), TAG_ATTRIBUTES = Object.assign( Object.create(null), {
  a: set("href"),
  img: set("src", "alt", "width", "height", "decoding", "loading"),
  ol: set("start", "reversed", "type"),
  li: set("value"),
  td: set("colspan", "rowspan", "headers"),
  th: set("colspan", "rowspan", "headers", "scope", "abbr"),
  col: set("span"),
  colgroup: set("span"),
  time: set("datetime"),
  del: set("datetime"),
  ins: set("datetime"),
  data: set("value"),
  details: set("open"),
  meter: set("value", "min", "max", "low", "high", "optimum"),
  progress: set("value", "max"),
  html: set("lang", "dir"),
  head: set()
}), SVG_ATTRIBUTES = new Set([
  "clip-path",
  "clip-rule",
  "clipPathUnits",
  "cx",
  "cy",
  "d",
  "dominant-baseline",
  "dx",
  "dy",
  "fill",
  "fill-opacity",
  "fill-rule",
  "filter",
  "font-family",
  "font-size",
  "font-weight",
  "fx",
  "fy",
  "gradientTransform",
  "gradientUnits",
  "height",
  "lengthAdjust",
  "letter-spacing",
  "marker-end",
  "marker-mid",
  "marker-start",
  "markerHeight",
  "markerUnits",
  "markerWidth",
  "mask",
  "maskContentUnits",
  "maskUnits",
  "offset",
  "opacity",
  "orient",
  "pathLength",
  "patternContentUnits",
  "patternTransform",
  "patternUnits",
  "points",
  "preserveAspectRatio",
  "r",
  "refX",
  "refY",
  "rotate",
  "rx",
  "ry",
  "spreadMethod",
  "stop-color",
  "stop-opacity",
  "stroke",
  "stroke-dasharray",
  "stroke-dashoffset",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-miterlimit",
  "stroke-opacity",
  "stroke-width",
  "text-anchor",
  "textLength",
  "transform",
  "vector-effect",
  "viewBox",
  "visibility",
  "width",
  "x",
  "x1",
  "x2",
  "xmlns",
  "xmlns:xlink",
  "y",
  "y1",
  "y2"
]), CSS_AT_RULES = new Set(["container", "keyframes", "layer", "media", "supports"]), CSS_LOADING_FUNCTIONS = new Set([
  "url",
  "src",
  "image",
  "image-set",
  "-webkit-image-set",
  "cross-fade",
  "-webkit-cross-fade",
  "element",
  "-moz-element",
  "paint",
  "expression",
  "-webkit-named-image",
  "-webkit-canvas"
]), CSS_FORBIDDEN_PROPERTIES = new Set([
  "behavior",
  "-moz-binding",
  "-webkit-user-modify",
  "user-modify"
]), IMAGE_DATA_TYPES = new Set(["png", "jpeg", "gif", "webp"]), ARIA_OR_DATA = /^(?:aria-[a-z]+|data-[a-z0-9]+(?:-[a-z0-9]+)*)$/;
function isAriaOrData(name) {
  return ARIA_OR_DATA.test(name);
}

var BACKSLASH = 92, QUOTE = 34, APOSTROPHE = 39, SLASH = 47, STAR = 42, AT = 64, HASH = 35, OPEN_PAREN = 40, CLOSE_PAREN = 41, OPEN_BRACKET = 91, CLOSE_BRACKET = 93, OPEN_BRACE = 123, CLOSE_BRACE = 125, SEMICOLON = 59, HYPHEN = 45, UNDERSCORE = 95, LF = 10, CR = 13, FF = 12, VIEWPORT_HEIGHT_UNITS = new Set(["vh", "svh", "lvh", "dvh", "vmin", "vmax", "vb", "svb", "lvb", "dvb"]);
function isViewportHeight(name) {
  let j = name.charCodeAt(0) === HYPHEN ? 1 : 0, digits = j;
  for (; j < name.length && isDigit(name.charCodeAt(j)); ) j++;
  if (j === digits) return !1;
  if (name.charCodeAt(j) === 101) {
    let k = j + 1;
    name.charCodeAt(k) === HYPHEN && k++;
    let exponent = k;
    for (; k < name.length && isDigit(name.charCodeAt(k)); ) k++;
    k > exponent && (j = k);
  }
  return VIEWPORT_HEIGHT_UNITS.has(name.slice(j));
}
var ID_MAX = 64, isNewline = (u) => u === LF || u === CR || u === FF, isCssSpace = (u) => u === 32 || u === 9 || isNewline(u), isNameUnit = (u) => isLetter(u) || isDigit(u) || u === HYPHEN || u === UNDERSCORE || u >= 128;
function isLocalReference(text2) {
  if (text2.length < 2 || text2.length > ID_MAX + 1 || text2.charCodeAt(0) !== HASH || !isLetter(text2.charCodeAt(1)))
    return !1;
  for (let j = 2; j < text2.length; j++) {
    let u = text2.charCodeAt(j);
    if (!isLetter(u) && !isDigit(u) && u !== HYPHEN && u !== UNDERSCORE) return !1;
  }
  return !0;
}
function cssNameAt(text2, offset) {
  let j = offset;
  for (; j < text2.length && isNameUnit(text2.charCodeAt(j)); ) j++;
  return foldAscii(text2.slice(offset, j));
}
var Stop = class {
  constructor(issue2) {
    this.issue = issue2;
  }
  issue;
}, stop = (code, offset) => {
  throw new Stop({ code, offset });
};
function readString(text2, start) {
  let quote = text2.charCodeAt(start), i = start + 1;
  for (; i < text2.length; ) {
    let u = text2.charCodeAt(i);
    if (u === quote) return i + 1;
    if (isNewline(u) && stop("css-malformed", start), u === BACKSLASH) {
      i + 1 >= text2.length && stop("css-malformed", start), isHexDigit(text2.charCodeAt(i + 1)) && stop("css-escape-forbidden", i), i += 2;
      continue;
    }
    i++;
  }
  return stop("css-malformed", start);
}
var skipSpaces = (text2, i) => {
  for (; i < text2.length && isCssSpace(text2.charCodeAt(i)); ) i++;
  return i;
};
function readUrl(text2, start, open) {
  let i = skipSpaces(text2, open + 1), content, u = text2.charCodeAt(i);
  if (u === QUOTE || u === APOSTROPHE) {
    let end = readString(text2, i);
    content = text2.slice(i + 1, end - 1), i = end;
  } else {
    let from = i;
    for (; i < text2.length && text2.charCodeAt(i) !== CLOSE_PAREN && !isCssSpace(text2.charCodeAt(i)); )
      text2.charCodeAt(i) === BACKSLASH && stop("css-escape-forbidden", i), i++;
    content = text2.slice(from, i);
  }
  return i = skipSpaces(text2, i), i >= text2.length && stop("css-malformed", start), (text2.charCodeAt(i) !== CLOSE_PAREN || !isLocalReference(content)) && stop("css-url-not-allowed", start), i + 1;
}
function readAttr(text2, start, open) {
  let i = skipSpaces(text2, open + 1), from = i;
  for (; i < text2.length && isNameUnit(text2.charCodeAt(i)); ) i++;
  let named = i > from;
  return i = skipSpaces(text2, i), (!named || text2.charCodeAt(i) !== CLOSE_PAREN) && stop("css-function-not-allowed", start), i + 1;
}
function checkCss(text2, mode) {
  try {
    return read(text2, mode), null;
  } catch (e) {
    if (e instanceof Stop) return e.issue;
    throw e;
  }
}
function read(text2, mode) {
  let stack = [], braces = 0, brackets = 0, i = 0;
  for (; i < text2.length; ) {
    let u = text2.charCodeAt(i);
    if (u === SLASH && text2.charCodeAt(i + 1) === STAR) {
      let end = text2.indexOf("*/", i + 2);
      end < 0 && stop("css-malformed", i), i = end + 2;
    } else if (u === QUOTE || u === APOSTROPHE)
      i = readString(text2, i);
    else if (u === BACKSLASH)
      stop("css-escape-forbidden", i);
    else if (u === AT && i + 1 < text2.length && isNameUnit(text2.charCodeAt(i + 1))) {
      let j = i + 1;
      for (; j < text2.length && isNameUnit(text2.charCodeAt(j)); ) j++;
      CSS_AT_RULES.has(foldAscii(text2.slice(i + 1, j))) || stop("css-at-rule-not-allowed", i), i = j;
    } else if (isNameUnit(u)) {
      let j = i + 1;
      for (; j < text2.length && isNameUnit(text2.charCodeAt(j)); ) j++;
      let name = foldAscii(text2.slice(i, j));
      if (text2.charCodeAt(i - 1) !== HASH && isViewportHeight(name) && stop("css-unit-not-allowed", i), text2.charCodeAt(j) === OPEN_PAREN) {
        if (name === "url") {
          i = readUrl(text2, i, j);
          continue;
        }
        if (name === "attr") {
          i = readAttr(text2, i, j);
          continue;
        }
        CSS_LOADING_FUNCTIONS.has(name) && stop("css-function-not-allowed", i);
      } else CSS_FORBIDDEN_PROPERTIES.has(name) && stop("css-property-not-allowed", i);
      i = j;
    } else if (u === OPEN_PAREN || u === OPEN_BRACKET)
      ++brackets > LIBRE_FLOOR.cssBrackets && stop("css-too-deep", i), stack.push({ closer: u === OPEN_PAREN ? CLOSE_PAREN : CLOSE_BRACKET, offset: i }), i++;
    else if (u === OPEN_BRACE)
      mode !== "sheet" && stop("css-malformed", i), ++braces > LIBRE_FLOOR.cssDepth && stop("css-too-deep", i), stack.push({ closer: CLOSE_BRACE, offset: i }), i++;
    else if (u === CLOSE_PAREN || u === CLOSE_BRACKET || u === CLOSE_BRACE) {
      let top = stack.pop();
      (top === void 0 || top.closer !== u) && stop("css-malformed", i), u === CLOSE_BRACE ? braces-- : brackets--, i++;
    } else u === SEMICOLON && mode === "value" ? stop("css-malformed", i) : i++;
  }
  let unclosed = stack.pop();
  unclosed !== void 0 && stop("css-malformed", unclosed.offset);
}

var LANG_UI = "prisme-ui", LANG_DATA = "prisme-data", LANG_CMD = "prisme-cmd", LANG_PAGE = "prisme-page", LIMITS = {
  messageChars: 95e3,
  designChars: 6e4,
  dataChars: 9e4,
  pageBytes: 6e4,
  messageBytes: 65536,
  titleChars: 80,
  idMaxLength: 40,
  tableRows: 500,
  sourcesMax: 8,
  chartsMax: 12,
  elementsMax: 2e3,
  viewTableRowsMax: 5e3,
  viewTableCellsMax: 2e4,
  viewChartPointsMax: 2e4,
  viewTextCharsMax: 5e5,
  viewTextRunMax: 1e3,
  selectOptionsMax: 500,
  evalWorkMax: 2e5,
  evalDeadlineMs: 250,
  validateDeadlineMs: 250,
  nestingMax: 32,
  fieldPathSegmentsMax: 8,
  clockSkewSeconds: 300
}, ID_PATTERN = /^[a-z0-9][a-z0-9-]*$/, PUBKEY_PATTERN = /^[0-9a-f]{64}$/, PACK_REF_PATTERN = /^[a-z0-9][a-z0-9-]{0,39}@[0-9a-f]{12}$/, SINGLE_LINE_SAFE = /^[^`\[\]\\\r\n\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]*$/;
function isValidId(id) {
  return id.length <= LIMITS.idMaxLength && ID_PATTERN.test(id);
}

function isHighSurrogate(unit) {
  return unit >= 55296 && unit <= 56319;
}
function isLowSurrogate(unit) {
  return unit >= 56320 && unit <= 57343;
}
function pairCodePoint(high, low) {
  return (high - 55296 << 10) + (low - 56320) + 65536;
}
function isForbiddenCodePoint(cp) {
  return cp < 0 || cp > 1114111 || cp <= 8 || cp >= 11 && cp <= 31 || cp >= 127 && cp <= 159 || cp === 847 || cp === 1564 || cp === 6068 || cp === 6069 || cp >= 6155 && cp <= 6159 || cp === 8203 || cp === 8206 || cp === 8207 || cp >= 8234 && cp <= 8238 || cp >= 8288 && cp <= 8303 || cp === 8232 || cp === 8233 || cp === 65279 || cp >= 65529 && cp <= 65531 || cp === 4447 || cp === 4448 || cp === 12644 || cp === 65440 || cp >= 65024 && cp <= 65037 || cp >= 119155 && cp <= 119162 || cp >= 113824 && cp <= 113827 || cp >= 917504 && cp <= 917631 || cp >= 917760 && cp <= 917999 || cp >= 64976 && cp <= 65007 || (cp & 65534) === 65534 || cp >= 55296 && cp <= 57343;
}
function firstForbiddenCodePoint(text2) {
  for (let i = 0; i < text2.length; i++) {
    let unit = text2.charCodeAt(i), low = i + 1 < text2.length ? text2.charCodeAt(i + 1) : -1, cp = isHighSurrogate(unit) && isLowSurrogate(low) ? pairCodePoint(unit, low) : unit;
    if (isForbiddenCodePoint(cp)) return cp;
    cp > 65535 && i++;
  }
  return -1;
}
function isBlankUnit(unit) {
  return unit === 32 || unit === 9 || unit === 10;
}
function isBlank(text2) {
  for (let i = 0; i < text2.length; i++) if (!isBlankUnit(text2.charCodeAt(i))) return !1;
  return !0;
}
function isInvisibleUnit(unit) {
  return isBlankUnit(unit) || unit === 160 || unit === 5760 || unit >= 8192 && unit <= 8202 || unit === 8239 || unit === 8287 || unit === 12288 || unit === 10240 || unit === 173 || unit === 8204 || unit === 8205 || unit === 65038 || unit === 65039;
}
function isVisuallyEmpty(text2) {
  for (let i = 0; i < text2.length; i++) if (!isInvisibleUnit(text2.charCodeAt(i))) return !1;
  return !0;
}

function utf8Length(text2) {
  let bytes = 0;
  for (let i = 0; i < text2.length; i++) {
    let unit = text2.charCodeAt(i);
    unit < 128 ? bytes += 1 : unit < 2048 ? bytes += 2 : isHighSurrogate(unit) && i + 1 < text2.length && isLowSurrogate(text2.charCodeAt(i + 1)) ? (bytes += 4, i++) : bytes += 3;
  }
  return bytes;
}

var FENCE = "```", LANGS = [LANG_UI, LANG_DATA, LANG_CMD, LANG_PAGE], VERSION_PATTERN = /^[1-9][0-9]*$/;
function issue(code, message, line) {
  return line === void 0 ? { code, message } : { code, message, line };
}
function splitLines(text2) {
  return text2.split(/\r\n|\n|\r/);
}
var HTML_ENDS = [
  { start: /^<(script|pre|style|textarea)(\s|>|$)/i, end: /<\/(script|pre|style|textarea)>/i },
  { start: /^<!--/, end: /-->/ },
  { start: /^<\?/, end: /\?>/ },
  { start: /^<![A-Za-z]/, end: />/ },
  { start: /^<!\[CDATA\[/, end: /\]\]>/ }
], HTML_BLOCK_NAMES = new Set("address article aside base basefont blockquote body caption center col colgroup dd details dialog dir div dl dt fieldset figcaption figure footer form frame frameset h1 h2 h3 h4 h5 h6 head header hr html iframe legend li link main menu menuitem nav noframes ol optgroup option p param search section summary table tbody td tfoot th thead title tr track ul".split(" ")), HTML_TYPE_6 = /^<\/?([A-Za-z][A-Za-z0-9-]*)(\s|\/?>|$)/, HTML_TYPE_7 = new RegExp(`^(<[A-Za-z][A-Za-z0-9-]*(\\s+[A-Za-z_:][A-Za-z0-9_.:-]*(\\s*=\\s*([^\\s"'=<>\`]+|'[^']*'|"[^"]*"))?)*\\s*\\/?>|<\\/[A-Za-z][A-Za-z0-9-]*\\s*>)\\s*$`);
function indentOf(line) {
  let n = 0;
  for (let c of line)
    if (c === " ") n++;
    else {
      if (c === "	") return 4;
      break;
    }
  return n;
}
function fenceOpen(line) {
  let indent = indentOf(line);
  if (indent > 3) return null;
  let rest = line.slice(indent), char = rest[0];
  if (char !== "`" && char !== "~") return null;
  let length = 0;
  for (; rest[length] === char; ) length++;
  if (length < 3) return null;
  let info = rest.slice(length);
  return char === "`" && info.includes("`") ? null : { char, length, info };
}
function closesFence(line, char, length) {
  let indent = indentOf(line);
  if (indent > 3) return !1;
  let rest = line.slice(indent), n = 0;
  for (; rest[n] === char; ) n++;
  return n >= length && /^[ \t]*$/.test(rest.slice(n));
}
function htmlOpen(line) {
  let indent = indentOf(line);
  if (indent > 3) return null;
  let rest = line.slice(indent);
  if (!rest.startsWith("<")) return null;
  for (let { start, end } of HTML_ENDS) if (start.test(rest)) return end;
  let tag = HTML_TYPE_6.exec(rest);
  return tag && HTML_BLOCK_NAMES.has((tag[1] ?? "").toLowerCase()) || HTML_TYPE_7.test(rest) ? "blank" : null;
}
function extractBlocks(messageText) {
  if (messageText.length > LIMITS.messageChars)
    return { blocks: [], issues: [issue(
      "message-too-large",
      `message of ${messageText.length} characters, limit ${LIMITS.messageChars}`
    )] };
  let blocks = [], issues = [], lines = splitLines(messageText), i = 0;
  for (; i < lines.length; ) {
    let line = lines[i] ?? "", html = htmlOpen(line);
    if (html !== null) {
      let end2 = i;
      if (html === "blank") {
        for (; end2 < lines.length && !/^[ \t]*$/.test(lines[end2] ?? ""); ) end2++;
        if (lines.slice(i + 1, end2).some((l) => fenceOpen(l) !== null) || lines.slice(i + 1, end2).some((l) => htmlOpen(l) instanceof RegExp)) break;
      } else {
        if (indentOf(line) > 0) break;
        for (; end2 < lines.length && !html.test(lines[end2] ?? ""); ) end2++;
      }
      i = end2 + 1;
      continue;
    }
    let fence = fenceOpen(line);
    if (fence === null) {
      i++;
      continue;
    }
    if (indentOf(line) > 0) break;
    let lang = LANGS.find((l) => l === line.slice(3));
    if (line.startsWith(FENCE) && fence.length === 3 && lang !== void 0) {
      let openLine = i + 1, end2 = i + 1;
      for (; end2 < lines.length && !closesFence(lines[end2] ?? "", "`", 3); ) end2++;
      if (end2 >= lines.length) {
        issues.push(issue("fence-unclosed", `${FENCE}${lang} block is never closed`, openLine));
        break;
      }
      if (lines[end2] === FENCE) {
        let raw = lines.slice(i + 1, end2).join(`
`), parsed = parseBlock(lang, raw);
        for (let it of parsed.issues) {
          let at2 = issue(it.code, it.message, openLine + (it.line ?? 1));
          issues.push(it.column === void 0 ? at2 : { ...at2, column: it.column });
        }
        parsed.block && blocks.push(parsed.block);
      }
      i = end2 + 1;
      continue;
    }
    let end = i + 1;
    for (; end < lines.length && !closesFence(lines[end] ?? "", fence.char, fence.length); ) end++;
    i = end + 1;
  }
  return { blocks, issues };
}
function parseBlock(lang, raw) {
  if (lang === LANG_UI) {
    let r = parseDesign(raw);
    return r.design ? { block: { kind: "design", value: r.design, raw }, issues: r.issues } : { issues: r.issues };
  }
  if (lang === LANG_DATA) {
    let r = parseData(raw);
    return r.data ? { block: { kind: "data", value: r.data, raw }, issues: r.issues } : { issues: r.issues };
  }
  if (lang === LANG_PAGE) {
    let r = parsePage(raw);
    return r.page ? { block: { kind: "page", value: r.page, raw }, issues: r.issues } : { issues: r.issues };
  }
  if (lang === LANG_CMD) {
    let r = parseCommand(raw);
    return r.command ? { block: { kind: "command", value: r.command, raw }, issues: r.issues } : { issues: r.issues };
  }
  return lang;
}
var DESIGN_KEYS = ["id", "titre", "v", "pour", "sources"], DUPLICATE_CODE = {
  id: "id-invalid",
  titre: "title-invalid",
  v: "version-invalid",
  pour: "for-invalid",
  sources: "sources-invalid",
  pack: "pack-ref-invalid"
};
function readHeader(lines, keys, unknownKeys) {
  let issues = [], values = new Map(), sep = 0;
  for (; sep < lines.length; sep++) {
    let line = lines[sep] ?? "";
    if (!line.startsWith("@")) break;
    let space = line.indexOf(" "), key5 = space === -1 ? line.slice(1) : line.slice(1, space), value = space === -1 ? "" : line.slice(space + 1), k = keys.find((known) => known === key5);
    if (k === void 0) {
      unknownKeys === "refuse" && issues.push(issue(
        "header-key-unknown",
        `@${key5} is not a header key of a page: use @id, @titre, @v, @pour and @pack only`,
        sep + 1
      ));
      continue;
    }
    if (values.has(k)) {
      issues.push(issue(DUPLICATE_CODE[k], `@${k} appears twice`, sep + 1));
      continue;
    }
    values.set(k, { value, line: sep + 1 });
  }
  return { values, sep, issues };
}
function checkCommonKeys(values, issues) {
  for (let k of ["id", "titre", "v"])
    values.has(k) || issues.push(issue("header-missing", `@${k} is required`));
  let id = values.get("id");
  id && !isValidId(id.value) && issues.push(issue("id-invalid", `@id must match ^[a-z0-9][a-z0-9-]*$ and have at most ${LIMITS.idMaxLength} characters`, id.line));
  let title = values.get("titre");
  title && !isSafeLine(title.value) && issues.push(issue("title-invalid", `@titre must be 1 to ${LIMITS.titleChars} characters on one line, without \` [ ] or \\`, title.line));
  let v = values.get("v");
  v && !(VERSION_PATTERN.test(v.value) && Number.isSafeInteger(Number(v.value))) && issues.push(issue("version-invalid", "@v must be an integer of at least 1", v.line));
  let pour = values.get("pour");
  pour && !PUBKEY_PATTERN.test(pour.value) && issues.push(issue("for-invalid", "@pour must be a public key of 64 lowercase hexadecimal characters", pour.line));
}
function parseDesign(code) {
  let lines = splitLines(code), read2 = readHeader(lines, DESIGN_KEYS, "ignore"), { values, sep } = read2, issues = read2.issues;
  if (lines[sep] !== "---")
    return issues.push(issue("separator-missing", "the header must end with a --- line", sep + 1)), { issues };
  let source = lines.slice(sep + 1).join(`
`), common = [];
  checkCommonKeys(values, common), issues.push(...common);
  let sourcesLine = values.get("sources"), sources;
  sourcesLine && (sources = sourcesLine.value.split(",").map((s) => s.trim()), sources.length >= 1 && sources.length <= LIMITS.sourcesMax && sources.every((s) => PUBKEY_PATTERN.test(s)) && new Set(sources).size === sources.length || issues.push(issue(
    "sources-invalid",
    `@sources must list 1 to ${LIMITS.sourcesMax} distinct public keys separated by commas`,
    sourcesLine.line
  ))), source.length > LIMITS.designChars && issues.push(issue("design-too-large", `source of ${source.length} characters, limit ${LIMITS.designChars}`));
  let id = values.get("id"), title = values.get("titre"), v = values.get("v");
  if (issues.length > 0 || !id || !title || !v) return { issues };
  let header = { id: id.value, title: title.value, version: Number(v.value) }, pour = values.get("pour");
  return pour && (header.for = pour.value), sources && (header.sources = sources), { design: { header, source }, issues };
}
var PAGE_KEYS = ["id", "titre", "v", "pour", "sources", "pack"], CR2 = 13, LF2 = 10;
function isSeparatorLine(line) {
  return /^[ \t]*---[ \t]*$/.test(line);
}
function parsePage(code) {
  if (code.charCodeAt(0) === 65279)
    return { issues: [{
      code: "char-forbidden",
      message: "the file starts with U+FEFF: remove the byte order mark",
      line: 1,
      column: 1
    }] };
  let line = 1, lineStart = 0;
  for (let i = 0; i < code.length; i++) {
    let unit = code.charCodeAt(i);
    if (unit === CR2 && code.charCodeAt(i + 1) !== LF2)
      return { issues: [{ code: "char-forbidden", message: "the carriage return U+000D alone is not allowed: end lines with \\n (or \\r\\n in the file)", line, column: i - lineStart + 1 }] };
    unit === LF2 && (line++, lineStart = i + 1);
  }
  let lines = splitLines(code), { values, sep, issues } = readHeader(lines, PAGE_KEYS, "refuse");
  if (lines[sep] !== "---")
    return issues.push(issue("separator-missing", "the header must end with a --- line", sep + 1)), { issues };
  let bodyLine = sep + 2, bodyLines = lines.slice(sep + 1), body = bodyLines.join(`
`);
  checkCommonKeys(values, issues);
  let pageTitle = values.get("titre");
  pageTitle && isSafeLine(pageTitle.value) && !isPageTitle(pageTitle.value) && issues.push(issue("title-invalid", "@titre of a page shows a visible character and holds no control, bidi or invisible character", pageTitle.line));
  let sources = values.get("sources");
  sources && issues.push(issue("sources-invalid", "a page has no data", sources.line));
  let packLine = values.get("pack"), pack;
  if (packLine) {
    let at2 = packLine.value.indexOf("@");
    PACK_REF_PATTERN.test(packLine.value) ? pack = { name: packLine.value.slice(0, at2), fingerprint: packLine.value.slice(at2 + 1) } : issues.push(issue("pack-ref-invalid", "@pack must be name@fingerprint: a name of 1 to 40 characters [a-z0-9-] starting with a letter or digit, then 12 lowercase hexadecimal characters", packLine.line));
  }
  let second = bodyLines.findIndex(isSeparatorLine);
  second !== -1 && issues.push(issue("separator-duplicate", "a page has one --- line, between the header and the body: remove this one", bodyLine + second));
  let bytes = utf8Length(body);
  bytes > LIMITS.pageBytes && issues.push(issue("page-too-large", `the page has ${bytes} bytes in UTF-8, ${LIMITS.pageBytes} at most: shorten it or split it into several pages`, bodyLine));
  let id = values.get("id"), title = values.get("titre"), v = values.get("v");
  if (issues.length > 0 || !id || !title || !v) return { issues };
  let header = { id: id.value, title: title.value, version: Number(v.value) }, pour = values.get("pour");
  return pour && (header.for = pour.value), pack && (header.pack = pack), { page: { header, body, bodyLine }, issues };
}
function isPageTitle(text2) {
  return isSafeLine(text2) && firstForbiddenCodePoint(text2) < 0 && !isVisuallyEmpty(text2);
}
function isSafeLine(text2) {
  return text2.length >= 1 && text2.length <= LIMITS.titleChars && SINGLE_LINE_SAFE.test(text2);
}
function isPlainObject(value) {
  return typeof value == "object" && value !== null && !Array.isArray(value);
}
function parseData(code) {
  if (code.length > LIMITS.dataChars)
    return { issues: [issue("data-too-large", `data of ${code.length} characters, limit ${LIMITS.dataChars}`)] };
  let value;
  try {
    value = JSON.parse(code);
  } catch (e) {
    return { issues: [issue("data-json-invalid", `not valid JSON: ${e instanceof Error ? e.message : String(e)}`)] };
  }
  return !isPlainObject(value) || typeof value.id != "string" || typeof value.at != "number" || !Number.isFinite(value.at) || value.at < 0 || !isPlainObject(value.data) ? { issues: [issue(
    "data-json-invalid",
    'expected { "id": string, "at": Unix seconds, "data": object }'
  )] } : isValidId(value.id) ? { data: { id: value.id, at: value.at, data: value.data }, issues: [] } : { issues: [issue("id-invalid", `id must match ^[a-z0-9][a-z0-9-]*$ and have at most ${LIMITS.idMaxLength} characters`)] };
}
var VERBS = { ouvrir: "open", fermer: "close" };
function parseCommand(code) {
  let parts = code.trim().split(" "), action = parts.length === 2 ? VERBS[parts[0] ?? ""] : void 0, id = parts[1] ?? "";
  return action ? isValidId(id) ? { command: { action, id }, issues: [] } : { issues: [issue("id-invalid", `id must match ^[a-z0-9][a-z0-9-]*$ and have at most ${LIMITS.idMaxLength} characters`)] } : { issues: [issue("command-invalid", "expected \xAB ouvrir <id> \xBB or \xAB fermer <id> \xBB")] };
}
function parseTarget(target) {
  if (!target.startsWith("prisme:")) return null;
  let rest = target.slice(7);
  if (rest === "") return { kind: "list" };
  let at2 = rest.indexOf("@"), id = at2 === -1 ? rest : rest.slice(0, at2);
  if (!isValidId(id)) return null;
  if (at2 === -1) return { kind: "artifact", id };
  let signer = rest.slice(at2 + 1);
  return PUBKEY_PATTERN.test(signer) ? { kind: "artifact", id, signer } : null;
}

var LIST_TARGET = "prisme:";
function artifactTarget(id, signer) {
  return signer === void 0 ? `${LIST_TARGET}${id}` : `${LIST_TARGET}${id}@${signer}`;
}

var NAMED_ENTITIES = [
  ["&amp;", "&"],
  ["&lt;", "<"],
  ["&gt;", ">"],
  ["&quot;", '"'],
  ["&apos;", "'"],
  ["&nbsp;", "\xA0"]
], NAME_MAX = 40, HASH2 = 35, SEMICOLON2 = 59, SMALL_X = 120, hexValue = (u) => isDigit(u) ? u - 48 : u >= 97 && u <= 102 ? u - 87 : u >= 65 && u <= 70 ? u - 55 : -1, unitAt = (text2, index) => index < text2.length ? text2.charCodeAt(index) : -1;
function readEntity(text2, start) {
  for (let [name, value] of NAMED_ENTITIES)
    if (text2.startsWith(name, start)) return { ok: !0, value, end: start + name.length };
  let stop2 = start + 1;
  if (unitAt(text2, start + 1) === HASH2) {
    let isHex2 = unitAt(text2, start + 2) === SMALL_X, first = start + (isHex2 ? 3 : 2), maxDigits = isHex2 ? 6 : 7, j = first, cp = 0;
    for (; j - first <= maxDigits; ) {
      let u = unitAt(text2, j), d = isHex2 ? hexValue(u) : isDigit(u) ? u - 48 : -1;
      if (d < 0) break;
      cp = cp * (isHex2 ? 16 : 10) + d, j++;
    }
    let digits = j - first;
    if (digits >= 1 && digits <= maxDigits && unitAt(text2, j) === SEMICOLON2)
      return isForbiddenCodePoint(cp) ? { ok: !1, reason: "forbidden", end: j + 1, codePoint: cp } : { ok: !0, value: String.fromCodePoint(cp), end: j + 1 };
    stop2 = j;
  } else
    for (; stop2 - start <= NAME_MAX && (isLetter(unitAt(text2, stop2)) || isDigit(unitAt(text2, stop2))); ) stop2++;
  return { ok: !1, reason: "invalid", end: stop2 };
}

var NAME_MAX2 = 40, LT = 60, GT = 62, AMP = 38, SLASH2 = 47, BANG = 33, QUESTION = 63, EQUALS = 61, QUOTE2 = 34, APOSTROPHE2 = 39, HYPHEN2 = 45, COLON = 58, LF3 = 10, CR3 = 13, HASH3 = 35, CAPITAL_X = 88, CLOSE_BRACKET2 = 93, DOCTYPE = "<!doctype html>", XML_PROLOGUE = "<?xml", VOID_ELEMENTS = new Set([
  "area",
  "base",
  "br",
  "col",
  "embed",
  "hr",
  "img",
  "input",
  "link",
  "meta",
  "source",
  "track",
  "wbr"
]), SKELETON = new Set(["html", "head", "body"]), STYLE_END = "</style", MSG_LITERAL_LT = "write &lt; for a literal <", MSG_LOWERCASE = "outside svg, tag names are lowercase", MSG_ENTITY = "only &amp; &lt; &gt; &quot; &apos; &nbsp; and numeric entities: write the character itself, or &amp; for a literal &", MSG_ONE_LINE = "a value fits on one line, with no line break (not even &#10; or &#13;)", MSG_ATTRIBUTE = 'write each attribute as name="value" (or a bare name), after a space, with double quotes and no space around =', MSG_SKELETON = "a free page is <!doctype html><html><head>\u2026</head><body>\u2026</body></html>", MSG_XML = "the XML prologue <?xml \u2026?> is not allowed: remove it (a free page starts with <!doctype html>, an svg file with <svg)", MSG_NO_TAG = "is not allowed in a free page, which runs no script and loads nothing (no form, frame, object, media, link or base)", MSG_NO_SVG_TAG = "is not allowed in svg: shapes, text, gradients, masks and links only (no html, style, script, use, image or foreignObject)", MSG_STYLE_TEXT = "a style sheet holds no <!--, no --> and no < before a letter or /, not even in a CSS string: remove them", hex = (cp) => `U+${cp.toString(16).toUpperCase().padStart(4, "0")}`, Stop2 = class {
  constructor(issue2) {
    this.issue = issue2;
  }
  issue;
}, Reader = class {
  constructor(text2, firstLine, xml) {
    this.text = text2;
    this.xml = xml;
    this.line = firstLine;
  }
  text;
  xml;
  i = 0;
  line;
  lineStart = 0;
  stack = [];
  elements = 0;
  depth = 0;
  textParts = [];
  textAt = null;
  html = null;
  head = null;
  body = null;
  htmlClosed = !1;
  read() {
    this.doctype();
    let n = this.text.length;
    for (; this.i < n; ) {
      let unit = this.text.charCodeAt(this.i);
      unit === LT ? (this.flushText(), this.markup()) : this.textAllowed() ? (this.textAt ??= this.here(), this.xml && unit === CLOSE_BRACKET2 && this.text.startsWith("]]>", this.i) && this.fail("markup-forbidden", "an svg file is read as XML, where ]]> ends nothing: write ]]&gt;", this.here()), unit === AMP ? this.textParts.push(this.entity(!1)) : this.textParts.push(this.rawChar())) : (isBlankUnit(unit) || this.unexpected(this.i, "structure-invalid", this.noTextHere(), this.here()), this.skipBlanks());
    }
    this.flushText();
    let last = this.stack[this.stack.length - 1];
    if (last !== void 0) {
      let n2 = shown(last.name, 30);
      this.fail("tag-unclosed", `<${n2}> is never closed: add </${n2}>`, last.at);
    }
    let { html, head, body } = this;
    return html === null || head === null || body === null ? this.fail("structure-invalid", `the page has no <html> after its doctype: ${MSG_SKELETON}`, this.here()) : { html, head, body, elements: this.elements, depth: this.depth };
  }
  here() {
    return { line: this.line, column: this.i - this.lineStart + 1 };
  }
  posAt(index) {
    return { line: this.line, column: index - this.lineStart + 1 };
  }
  fail(code, message, at2) {
    throw new Stop2({ code, message, line: at2.line, column: at2.column });
  }
  unit(index) {
    return index < this.text.length ? this.text.charCodeAt(index) : -1;
  }
  doctype() {
    this.skipBlanks();
    let start = this.i;
    this.isXmlPrologue(start) && this.fail("markup-forbidden", MSG_XML, this.here());
    let same = this.text.length - start >= DOCTYPE.length;
    for (let k = 0; same && k < DOCTYPE.length; k++)
      foldUnit(this.text.charCodeAt(start + k)) !== DOCTYPE.charCodeAt(k) && (same = !1);
    same || this.unexpected(start, "doctype-missing", `a free page starts with ${DOCTYPE} (one space, nothing else in it); ` + MSG_SKELETON, this.here()), this.i += DOCTYPE.length;
  }
  isXmlPrologue(index) {
    for (let k = 0; k < XML_PROLOGUE.length; k++)
      if (foldUnit(this.unit(index + k)) !== XML_PROLOGUE.charCodeAt(k)) return !1;
    return !0;
  }
  textAllowed() {
    let top = this.stack[this.stack.length - 1];
    return top !== void 0 && top !== this.html && top !== this.head;
  }
  noTextHere() {
    let top = this.stack[this.stack.length - 1];
    return top === this.head ? "head holds only meta, title and style, no text: put the text in body" : top === this.html ? `html holds only head and body, no text: ${MSG_SKELETON}` : this.htmlClosed ? "nothing comes after </html> but blanks" : `after <!doctype html> comes <html>: ${MSG_SKELETON}`;
  }
  rawChar() {
    let start = this.i, unit = this.text.charCodeAt(start);
    if (unit === LF3)
      return this.i++, this.line++, this.lineStart = this.i, `
`;
    if (isHighSurrogate(unit) && isLowSurrogate(this.unit(start + 1))) {
      let cp = pairCodePoint(unit, this.text.charCodeAt(start + 1));
      return isForbiddenCodePoint(cp) && this.forbidden(cp, start), this.i += 2, this.text.slice(start, start + 2);
    }
    return isForbiddenCodePoint(unit) && this.forbidden(unit, start), this.i++, this.text.charAt(start);
  }
  forbidden(cp, index) {
    let what = cp >= 55296 && cp <= 57343 ? `the lone surrogate ${hex(cp)}` : cp === CR3 ? "the carriage return U+000D (write lines with \\n only)" : `the character ${hex(cp)}`;
    return this.fail(
      "char-forbidden",
      `${what} is not allowed (control, bidi or invisible character): remove it`,
      this.posAt(index)
    );
  }
  unexpected(index, code, message, at2) {
    let unit = this.unit(index);
    if (unit >= 0) {
      let low = this.unit(index + 1), cp = isHighSurrogate(unit) && isLowSurrogate(low) ? pairCodePoint(unit, low) : unit;
      isForbiddenCodePoint(cp) && this.forbidden(cp, index);
    }
    return this.fail(code, message, at2);
  }
  skipBlanks() {
    let start = this.i;
    for (; this.i < this.text.length; ) {
      let unit = this.text.charCodeAt(this.i);
      if (!isBlankUnit(unit)) break;
      this.i++, unit === LF3 && (this.line++, this.lineStart = this.i);
    }
    return this.i > start;
  }
  entity(inAttribute) {
    let start = this.i, at2 = this.here(), read2 = readEntity(this.text, start);
    if (read2.ok && this.xml && this.text.startsWith("&nbsp;", start) && this.fail("entity-invalid", "an svg file is read as XML, which knows only &lt; &gt; &amp; &quot; &apos; and numeric entities: write &#160; for a no-break space", at2), read2.ok)
      return inAttribute && (read2.value === `
` || read2.value === "\r") && this.fail("attribute-malformed", `${MSG_ONE_LINE}; ${MSG_ATTRIBUTE}`, at2), this.i = read2.end, read2.value;
    if (read2.reason === "forbidden")
      return this.fail("char-forbidden", `${this.text.slice(start, read2.end)} is the character ${hex(read2.codePoint)}, which is not allowed: remove it`, at2);
    if (this.unit(start + 1) === HASH3 && this.unit(start + 2) === CAPITAL_X) {
      let digits = "";
      for (let j = start + 3; digits.length < 6 && isHexDigit(this.unit(j)); j++) digits += this.text.charAt(j);
      if (digits.length > 0)
        return this.unexpected(
          read2.end,
          "entity-invalid",
          `write a hexadecimal entity with a lowercase x: &#x${digits};`,
          at2
        );
    }
    return this.unexpected(read2.end, "entity-invalid", MSG_ENTITY, at2);
  }
  name(tagAt, svg, closing) {
    let start = this.i, first = this.unit(start), lt = closing ? "</" : "<";
    !svg && isUpper(first) && this.lowercase(start, lt, tagAt), isLetter(first) || this.unexpected(start, "tag-malformed", MSG_LITERAL_LT, tagAt);
    let u = first;
    for (; (isLetter(u) || isDigit(u) || u === HYPHEN2) && !(u === HYPHEN2 && this.unit(this.i - 1) === HYPHEN2); )
      !svg && isUpper(u) && this.lowercase(start, lt, tagAt), this.i++, u = this.unit(this.i);
    let name = this.text.slice(start, this.i);
    if (u === HYPHEN2 || name.charCodeAt(name.length - 1) === HYPHEN2) {
      let stop2 = u === HYPHEN2 ? this.i + 1 : this.i;
      this.unexpected(stop2, "tag-malformed", "a tag name is letters and digits, with single hyphens inside", tagAt);
    }
    return name.length > NAME_MAX2 && this.unexpected(this.i, "tag-malformed", `a tag name has ${NAME_MAX2} characters at most`, tagAt), name;
  }
  lowercase(start, lt, tagAt) {
    let lower = this.lowerName(start);
    return !HTML_TAGS.has(lower) && !HEAD_TAGS.has(lower) && !SKELETON.has(lower) && this.fail("tag-not-allowed", `<${shown(lower, 30)}> ${MSG_NO_TAG}: remove it`, tagAt), this.fail("tag-malformed", `${MSG_LOWERCASE}: write ${lt}${lower}>`, tagAt);
  }
  isKnown(name) {
    return HTML_TAGS.has(name) || HEAD_TAGS.has(name) || SKELETON.has(name) || SVG_TAGS.has(name);
  }
  allowedHere(name, parent, inSvg, at2) {
    let n = shown(name, 30);
    if (inSvg) {
      SVG_TAGS.has(name) || this.fail("tag-not-allowed", `<${n}> ${MSG_NO_SVG_TAG}: remove it`, at2);
      return;
    }
    HTML_TAGS.has(name) || SKELETON.has(name) || (HEAD_TAGS.has(name) || this.fail("tag-not-allowed", `<${n}> ${MSG_NO_TAG}: remove it`, at2), parent !== void 0 && parent !== this.html && parent !== this.head && this.fail("tag-not-allowed", `<${n}> goes only in head, never in body: move it to head, or remove it`, at2));
  }
  lowerName(start) {
    let out = "";
    for (let j = start; j < this.text.length && j - start < NAME_MAX2; j++) {
      let u = this.text.charCodeAt(j);
      if (isLetter(u) || isDigit(u) || u === HYPHEN2) out += String.fromCharCode(foldUnit(u));
      else break;
    }
    return out;
  }
  markup() {
    let at2 = this.here(), next = this.unit(this.i + 1);
    if (next === QUESTION && this.isXmlPrologue(this.i) && this.fail("markup-forbidden", MSG_XML, at2), (next === BANG || next === QUESTION) && this.fail("markup-forbidden", "comments, CDATA, processing instructions and a second doctype are not allowed: remove them (a CSS comment /* \u2026 */ is allowed inside a style), or write &lt; for a literal <", at2), next === SLASH2) {
      this.closeTag(at2);
      return;
    }
    this.i++, this.openTag(at2);
  }
  isVoid(name, svg) {
    return !svg && VOID_ELEMENTS.has(name);
  }
  closeTag(at2) {
    this.i += 2;
    let top = this.stack[this.stack.length - 1], name = this.name(at2, top?.svg === !0, !0);
    if (this.unit(this.i) !== GT && this.unexpected(this.i, "tag-malformed", `a closing tag has no space and no attribute: write </${name}>`, at2), this.i++, this.isKnown(name) || this.fail("tag-not-allowed", `</${shown(name, 30)}> closes a tag no free page allows: remove it`, at2), this.isVoid(name, top?.svg === !0) && this.fail("close-mismatch", `<${name}> has no closing tag: remove </${name}>`, at2), top === void 0 && (this.htmlClosed && this.fail("structure-invalid", "nothing comes after </html> but blanks", at2), this.fail("close-mismatch", `</${shown(name, 30)}> closes no open tag: remove it`, at2)), top.name !== name) {
      let o = shown(top.name, 20);
      this.fail("close-mismatch", `expected </${o}> to close <${o}> opened at ${top.at.line}:${top.at.column}, found </${shown(name, 20)}>; tags close in reverse order of opening`, at2);
    }
    top === this.html && (this.body === null && this.fail("structure-invalid", `the page has no body: ${MSG_SKELETON}`, at2), this.htmlClosed = !0), this.stack.pop();
  }
  openTag(at2) {
    let parent = this.stack[this.stack.length - 1], inSvg = parent?.svg === !0, name = this.name(at2, inSvg, !1);
    this.allowedHere(name, parent, inSvg, at2);
    let attrs = new Map(), attrAt = new Map(), folded = new Set(), selfClosing = !1;
    for (; ; ) {
      let blank = this.skipBlanks(), u = this.unit(this.i);
      if (u === GT) {
        this.i++;
        break;
      }
      if (u === SLASH2) {
        this.unit(this.i + 1) !== GT && this.unexpected(this.i + 1, "tag-malformed", "end the tag with /> or >", at2), this.i += 2, selfClosing = !0;
        break;
      }
      u < 0 && this.fail("tag-malformed", `the tag <${shown(name, 30)} is not finished: end it with >`, at2), blank || (attrs.size === 0 && this.unexpected(this.i, "tag-malformed", `<${shown(name, 30)} must be followed by a space, > or />`, at2), this.unexpected(this.i, "attribute-malformed", `put a space between attributes: ${MSG_ATTRIBUTE}`, this.here())), this.attribute(name, attrs, attrAt, folded);
    }
    this.element(name, attrs, attrAt, at2, selfClosing, inSvg);
  }
  attribute(tag, attrs, attrAt, folded) {
    let at2 = this.here(), start = this.i, u = this.unit(this.i);
    for (isLetter(u) || this.unexpected(this.i, "attribute-malformed", MSG_ATTRIBUTE, at2); isLetter(u) || isDigit(u) || u === HYPHEN2 || u === COLON; )
      this.i++, u = this.unit(this.i);
    this.i - start > NAME_MAX2 && this.unexpected(this.i, "attribute-malformed", `an attribute name has ${NAME_MAX2} characters at most; ` + MSG_ATTRIBUTE, at2);
    let name = this.text.slice(start, this.i), value = "";
    if (u === EQUALS) {
      this.i++;
      let quote = this.unit(this.i);
      if (quote !== QUOTE2) {
        let hint = quote === APOSTROPHE2 ? "single quotes are not allowed" : isBlankUnit(quote) ? "no space around =" : "the value must be in double quotes";
        this.unexpected(this.i, "attribute-malformed", `${hint}: ${MSG_ATTRIBUTE}`, at2);
      }
      this.i++, value = this.value(name, at2);
    } else isBlankUnit(u) && this.hasEqualsAfterBlanks() ? this.unexpected(this.i, "attribute-malformed", `no space around =: ${MSG_ATTRIBUTE}`, at2) : u !== GT && u !== SLASH2 && !isBlankUnit(u) ? (u < 0 && this.fail("tag-malformed", `the tag <${shown(tag, 30)} is not finished: end it with >`, at2), this.unexpected(this.i, "attribute-malformed", MSG_ATTRIBUTE, at2)) : this.xml && this.fail("attribute-malformed", `an svg file is read as XML, where every attribute has a value: write ${shown(name, 30)}="\u2026"`, at2);
    let key5 = foldAscii(name);
    folded.has(key5) && this.fail("attribute-duplicate", `${shown(name, 30)} is written twice on <${shown(tag, 30)}> (the browser ignores case in attribute names): keep one`, at2), attrs.size >= LIBRE_FLOOR.attributesPerTag && this.fail("too-many-attributes", `a tag has ${LIBRE_FLOOR.attributesPerTag} attributes at most`, at2), value.length > LIBRE_FLOOR.attributeChars && this.fail("attribute-too-long", `the value of ${name} has ${value.length} characters, ${LIBRE_FLOOR.attributeChars} at most: shorten it`, at2), folded.add(key5), attrs.set(name, value), attrAt.set(name, at2);
  }
  value(name, at2) {
    let parts = [];
    for (; ; ) {
      let v = this.unit(this.i);
      if (v === QUOTE2) break;
      v < 0 && this.fail("attribute-malformed", `the value of ${shown(name, 30)} is not closed: ${MSG_ATTRIBUTE}`, at2), v === LT && this.fail("attribute-malformed", `a value cannot hold <, write &lt;; ${MSG_ATTRIBUTE}`, this.here()), v === LF3 && this.fail("attribute-malformed", `${MSG_ONE_LINE}; ${MSG_ATTRIBUTE}`, this.here()), parts.push(v === AMP ? this.entity(!0) : this.rawChar());
    }
    return this.i++, parts.join("");
  }
  hasEqualsAfterBlanks() {
    let j = this.i;
    for (; isBlankUnit(this.unit(j)); ) j++;
    return this.unit(j) === EQUALS;
  }
  place(name, parent, at2) {
    if (parent === void 0) {
      this.htmlClosed && this.fail("structure-invalid", "nothing comes after </html> but blanks", at2), name !== "html" && this.fail("structure-invalid", `after <!doctype html> comes <html>: ${MSG_SKELETON}`, at2);
      return;
    }
    if (parent === this.html) {
      if (name === "head" && this.head === null || name === "body" && this.head !== null && this.body === null) return;
      this.fail("structure-invalid", `html holds <head>\u2026</head> then <body>\u2026</body>, nothing else: ${MSG_SKELETON}`, at2);
    }
    (name === "html" || name === "head" || name === "body") && this.fail("structure-invalid", `<${name}> is written once, in its place: ${MSG_SKELETON}`, at2), parent === this.head && !HEAD_TAGS.has(name) && this.fail("structure-invalid", "head holds only meta, title and style: put the page content in body", at2);
  }
  element(name, attrs, attrAt, at2, selfClosing, inSvg) {
    let parent = this.stack[this.stack.length - 1];
    this.place(name, parent, at2);
    let svg = inSvg || name === "svg", isVoid = this.isVoid(name, svg);
    if (selfClosing && !svg && !HTML_VOID.has(name)) {
      let n = shown(name, 30);
      this.fail(
        "self-closing-not-allowed",
        `outside svg, only br, col, hr, img and wbr may end with />: write <${n}></${n}>`,
        at2
      );
    }
    let depth = this.stack.length + 1;
    depth > LIBRE_FLOOR.depth && this.fail("too-deep", `elements nest ${LIBRE_FLOOR.depth} deep at most, html included: flatten the page`, at2), this.elements++, this.elements > LIBRE_FLOOR.elements && this.fail("too-many-elements", `a page has ${LIBRE_FLOOR.elements} elements at most, html, head and body included: shorten it`, at2), depth > this.depth && (this.depth = depth);
    let element = { kind: "element", name, svg, attrs, attrAt, children: [], at: at2 };
    parent === void 0 ? this.html = element : parent.children.push(element), parent === this.html && name === "head" && (this.head = element), parent === this.html && name === "body" && (this.body = element), !(selfClosing || isVoid) && (this.stack.push(element), !svg && name === "style" && this.styleText(element));
  }
  styleText(style) {
    let parts = [], at2 = this.here();
    for (; ; ) {
      let u = this.unit(this.i);
      if (u < 0 && this.fail("tag-unclosed", "<style> is never closed: add </style>", style.at), u === LT) {
        if (this.isStyleEnd()) break;
        let next = this.unit(this.i + 1);
        (next === SLASH2 || isLetter(next) || this.text.startsWith("<!--", this.i)) && this.fail("style-text-forbidden", MSG_STYLE_TEXT, this.here());
      }
      u === HYPHEN2 && this.text.startsWith("-->", this.i) && this.fail("style-text-forbidden", MSG_STYLE_TEXT, this.here()), parts.push(this.rawChar());
    }
    parts.length > 0 && style.children.push({ kind: "text", text: parts.join(""), at: at2 });
    let endAt = this.here();
    this.i += STYLE_END.length, this.skipBlanks(), this.unit(this.i) !== GT && this.unexpected(this.i, "tag-malformed", "write </style>", endAt), this.i++, this.stack.pop();
  }
  isStyleEnd() {
    for (let k = 0; k < STYLE_END.length; k++)
      if (foldUnit(this.unit(this.i + k)) !== STYLE_END.charCodeAt(k)) return !1;
    let after = this.unit(this.i + STYLE_END.length);
    return after === GT || after === SLASH2 || isBlankUnit(after);
  }
  flushText() {
    if (this.textAt === null) return;
    this.stack[this.stack.length - 1]?.children.push({ kind: "text", text: this.textParts.join(""), at: this.textAt }), this.textParts = [], this.textAt = null;
  }
};
function parseLibreBody(body, firstLine = 1) {
  return readLibre(body, firstLine, !1);
}
function readLibre(body, firstLine, xml, maxBytes = LIBRE_FLOOR.bytes) {
  let bytes = utf8Length(body);
  if (bytes > maxBytes)
    return { ok: !1, issue: { code: "page-too-large", message: `the page has ${bytes} bytes in UTF-8, ${maxBytes} at most: shorten it or split it into several pages`, line: firstLine, column: 1 } };
  if (isBlank(body))
    return { ok: !1, issue: { code: "page-empty", message: "the page is empty: write its HTML after the --- line, " + MSG_SKELETON, line: firstLine, column: 1 } };
  try {
    let { html, head, body: bodyElement, elements, depth } = new Reader(body, firstLine, xml).read();
    return { ok: !0, tree: { html, head, body: bodyElement, elements, depth, bytes } };
  } catch (e) {
    if (e instanceof Stop2) return { ok: !1, issue: e.issue };
    throw e;
  }
}

var PAGE_FLOOR = {
  bytes: LIMITS.pageBytes,
  elements: LIMITS.elementsMax,
  depth: 12,
  attributeChars: 2e3,
  attributesPerTag: 16,
  textChars: LIMITS.viewTextCharsMax,
  textRun: LIMITS.viewTextRunMax,
  articleLinks: 5,
  chartRows: LIMITS.tableRows,
  issuesMax: 20
};

var BASE_BLOCKS = [
  "x-section",
  "x-grid",
  "x-card",
  "x-metric",
  "x-badge",
  "x-callout",
  "x-article",
  "x-chart",
  "x-image"
], TONES = ["neutral", "success", "warning", "danger"], COLORS = ["blue", "green", "amber", "purple", "red", "teal", "pink", "gray"], PHRASE = ["strong", "em", "code", "a", "br"], FLOW = ["h1", "h2", "h3", "h4", "p", "ul", "ol", "pre", "blockquote", "hr", "table"], LISTS = ["p", "ul", "ol"], phrase = { text: !0, tags: PHRASE }, none = { text: !1, tags: [] }, noAttrs = {}, text = (required) => ({ kind: "text", required }), tone = { kind: "enum", required: !1, values: TONES }, color = { kind: "enum", required: !1, values: COLORS };
function plain(children, role) {
  return { attrs: noAttrs, children, selfClosing: !1, role };
}
var TAGS = {
  h1: plain(phrase, "Titre principal."),
  h2: plain(phrase, "Titre de partie."),
  h3: plain(phrase, "Sous-titre."),
  h4: plain(phrase, "Petit intertitre."),
  p: plain(phrase, "Paragraphe de texte."),
  ul: plain({ text: !1, tags: ["li"] }, "Liste \xE0 puces."),
  ol: plain({ text: !1, tags: ["li"] }, "Liste num\xE9rot\xE9e."),
  li: plain({ text: !0, tags: [...PHRASE, ...LISTS] }, "\xC9l\xE9ment d'une liste ; peut contenir un paragraphe ou une sous-liste."),
  strong: plain({ text: !0, tags: ["strong", "em", "code", "a", "br"] }, "Texte mis en valeur, en gras."),
  em: plain({ text: !0, tags: ["strong", "em", "code", "a", "br"] }, "Texte en italique."),
  code: plain({ text: !0, tags: [] }, "Code ou identifiant technique, en chasse fixe."),
  pre: plain({ text: !0, tags: ["code"] }, "Bloc de texte pr\xE9format\xE9, espaces et sauts de ligne gard\xE9s."),
  blockquote: plain({ text: !1, tags: LISTS }, "Citation, faite de paragraphes ou de listes."),
  br: { attrs: noAttrs, children: none, selfClosing: !0, role: "Saut de ligne dans un texte, \xE9crit <br> ou <br/>, sans balise fermante." },
  hr: { attrs: noAttrs, children: none, selfClosing: !0, role: "Trait de s\xE9paration entre deux parties, \xE9crit <hr> ou <hr/>, sans balise fermante." },
  table: plain({ text: !1, tags: ["thead", "tbody"] }, "Tableau : un thead facultatif puis un tbody, dans cet ordre."),
  thead: plain({ text: !1, tags: ["tr"] }, "En-t\xEAte du tableau, fait de lignes."),
  tbody: plain({ text: !1, tags: ["tr"] }, "Corps du tableau, fait de lignes."),
  tr: plain({ text: !1, tags: ["th", "td"] }, "Ligne du tableau."),
  th: {
    attrs: { align: { kind: "enum", required: !1, values: ["left", "center", "right"] } },
    children: phrase,
    selfClosing: !1,
    role: "Cellule d'en-t\xEAte ; align vaut left, center ou right."
  },
  td: {
    attrs: { align: { kind: "enum", required: !1, values: ["left", "center", "right"] } },
    children: phrase,
    selfClosing: !1,
    role: "Cellule du tableau ; align vaut left, center ou right."
  },
  a: {
    attrs: { href: { kind: "link-url", required: !0 } },
    children: { text: !0, tags: ["strong", "em", "code"] },
    selfClosing: !1,
    role: "Lien ; son adresse href suit la grammaire de lien."
  },
  "x-section": {
    attrs: { title: text(!0) },
    children: { text: !1, tags: [
      ...FLOW,
      "x-grid",
      "x-card",
      "x-metric",
      "x-badge",
      "x-callout",
      "x-article",
      "x-chart",
      "x-image"
    ] },
    selfClosing: !0,
    role: "Section titr\xE9e qui regroupe du texte et des Blocs."
  },
  "x-grid": {
    attrs: { columns: { kind: "integer", required: !0, min: 1, max: 4 } },
    children: { text: !1, tags: ["x-card", "x-metric", "x-chart", "table"] },
    selfClosing: !0,
    role: "Grille de 1 \xE0 4 colonnes pour des cartes, des chiffres cl\xE9s, des graphiques ou des tableaux."
  },
  "x-card": { attrs: { title: text(!0) }, children: { text: !1, tags: [
    ...FLOW,
    "x-metric",
    "x-badge",
    "x-callout",
    "x-article",
    "x-chart",
    "x-image"
  ] }, selfClosing: !0, role: "Carte titr\xE9e qui encadre un contenu." },
  "x-metric": {
    attrs: {
      label: text(!0),
      value: text(!0),
      unit: text(!1),
      delta: { kind: "decimal", required: !1 },
      tone
    },
    children: none,
    selfClosing: !0,
    role: "Chiffre cl\xE9 : libell\xE9, valeur, unit\xE9, \xE9cart d\xE9cimal et ton facultatifs."
  },
  "x-badge": {
    attrs: { label: text(!0), tone, color },
    children: none,
    selfClosing: !0,
    role: "\xC9tiquette courte, color\xE9e par un ton ou une couleur."
  },
  "x-callout": {
    attrs: { title: text(!1), tone },
    children: { text: !1, tags: LISTS },
    selfClosing: !0,
    role: "Encadr\xE9 d'alerte ou de remarque, fait de paragraphes ou de listes."
  },
  "x-article": {
    attrs: { title: text(!0), category: text(!1), color, rank: {
      kind: "integer",
      required: !1,
      min: 1,
      max: 999
    }, image: { kind: "media-url", required: !1 } },
    children: { text: !1, tags: [...LISTS, "blockquote"] },
    selfClosing: !0,
    role: "Article de veille : un paragraphe de r\xE9sum\xE9 d'abord, puis cinq liens au plus."
  },
  "x-chart": {
    attrs: { type: { kind: "enum", required: !0, values: ["bar", "line", "pie"] }, title: text(!0) },
    children: { text: !1, tags: ["table"] },
    selfClosing: !0,
    role: "Graphique en barres, en courbe ou en secteurs, tir\xE9 d'un seul tableau de libell\xE9s et de nombres."
  },
  "x-image": {
    attrs: { src: { kind: "media-url", required: !0 }, alt: text(!0) },
    children: none,
    selfClosing: !0,
    role: "Image h\xE9berg\xE9e sur le serveur Buzz, avec un texte de remplacement."
  }
}, ROOT_CHILDREN = { text: !1, tags: [...FLOW, ...BASE_BLOCKS] };

var isLower2 = (u) => u >= 97 && u <= 122, isUpper2 = (u) => u >= 65 && u <= 90, isDigit2 = (u) => u >= 48 && u <= 57, isLowerHex = (u) => isDigit2(u) || u >= 97 && u <= 102, isHex = (u) => isLowerHex(u) || u >= 65 && u <= 70;
function isPathUnit(u) {
  return isLower2(u) || isUpper2(u) || isDigit2(u) || u === 45 || u === 46 || u === 95 || u === 126 || u === 33 || u === 36 || u >= 38 && u <= 44 || u === 59 || u === 61 || u === 58 || u === 64 || u === 47 || u === 63;
}
var MSG_SCHEME = "a link starts with http:// or https://, such as https://exemple.test/page", MSG_LOWERCASE2 = "write the host name in lowercase, such as https://exemple.test", MSG_IDN = "international host names are not allowed: write the host name in ASCII letters a to z", MSG_XN = "a label of a host name never starts with xn--: international host names are not allowed", MSG_IP = "a link names a host such as exemple.test, not an IP address", MSG_PORT = "the port is a number from 1 to 65535, without leading zero", SHOWN_MAX = 60;
function at(text2, index) {
  let u = text2.charCodeAt(index), low = text2.charCodeAt(index + 1), cp = u >= 55296 && u <= 56319 && low >= 56320 && low <= 57343 ? (u - 55296 << 10) + (low - 56320) + 65536 : u;
  return `character ${index + 1} (U+${cp.toString(16).toUpperCase().padStart(4, "0")})`;
}
var wrong = (message) => ({ ok: !1, message });
function startsWithXn(text2, from, to) {
  return to - from >= 4 && (text2.charCodeAt(from) | 32) === 120 && (text2.charCodeAt(from + 1) | 32) === 110 && text2.charCodeAt(from + 2) === 45 && text2.charCodeAt(from + 3) === 45;
}
function readHost(text2, from, to) {
  let n = to - from;
  if (n === 0) return wrong("a link names a host after //, such as https://exemple.test");
  if (n > 253) return wrong("a host name has 253 characters at most");
  let labels = 0, labelStart = from;
  for (let i = from; i <= to; i++) {
    let u = i < to ? text2.charCodeAt(i) : 46;
    if (u === 46) {
      let length = i - labelStart;
      if (length === 0) return wrong("a host name has no empty label: remove the extra dot");
      if (length > 63) return wrong("each label of a host name has 63 characters at most");
      if (text2.charCodeAt(labelStart) === 45 || text2.charCodeAt(i - 1) === 45)
        return wrong("a label of a host name neither starts nor ends with -");
      if (startsWithXn(text2, labelStart, i)) return wrong(MSG_XN);
      if (labels++, i === to && !isLower2(text2.charCodeAt(labelStart))) return wrong(MSG_IP);
      labelStart = i + 1;
      continue;
    }
    if (isUpper2(u)) return wrong(MSG_LOWERCASE2);
    if (u >= 128) return wrong(MSG_IDN);
    if (!isLower2(u) && !isDigit2(u) && u !== 45)
      return wrong(`${at(text2, i)} is not allowed in a host name: letters a to z, digits, - and dots only`);
  }
  return labels >= 2 ? { ok: !0 } : wrong("a host name has two labels at least, such as exemple.test");
}
function isPlainHost(host) {
  return readHost(host, 0, host.length).ok;
}
function isPort(text2, from, to) {
  let length = to - from;
  if (length < 1 || length > 5 || text2.charCodeAt(from) === 48) return !1;
  let value = 0;
  for (let i = from; i < to; i++) {
    let u = text2.charCodeAt(i);
    if (!isDigit2(u)) return !1;
    value = value * 10 + (u - 48);
  }
  return value >= 1 && value <= 65535;
}
function readAuthority(text2, from) {
  let end = from, colon = -1;
  for (; end < text2.length; ) {
    let u = text2.charCodeAt(end);
    if (u === 47 || u === 63 || u === 35) break;
    if (u === 64) return { ok: !1, message: "a link carries no user name or password: remove what comes before @" };
    if (u === 91) return { ok: !1, message: MSG_IP };
    u === 58 && colon < 0 && (colon = end), end++;
  }
  let hostEnd = colon < 0 ? end : colon, reading = readHost(text2, from, hostEnd);
  return reading.ok ? colon >= 0 && !isPort(text2, colon + 1, end) ? { ok: !1, message: MSG_PORT } : { ok: !0, authority: { host: text2.slice(from, hostEnd), hasPort: colon >= 0, end, portFrom: colon + 1 } } : reading;
}
function readPathTail(text2, from) {
  let fragment = !1;
  for (let i = from; i < text2.length; i++) {
    let u = text2.charCodeAt(i);
    if (u === 37) {
      if (!isHex(text2.charCodeAt(i + 1)) || !isHex(text2.charCodeAt(i + 2)))
        return wrong(`character ${i + 1} is a %, which is followed by two hexadecimal digits: write %25 for a literal %`);
      i += 2;
    } else if (u === 35) {
      if (fragment) return wrong(`character ${i + 1} is a second #: a link holds one # at most`);
      fragment = !0;
    } else if (!isPathUnit(u))
      return wrong(`${at(text2, i)} is not allowed in a link: escape it as %XX`);
  }
  return { ok: !0 };
}
function schemeEnd(text2, secureOnly) {
  return text2.startsWith("https://") ? 8 : !secureOnly && text2.startsWith("http://") ? 7 : -1;
}
function shownSites(sites, max) {
  let all = sites.join(", ");
  return all.length <= max ? all : `${all.slice(0, max - 1)}\u2026 (${sites.length} sites in all)`;
}
function linkVerdict(href, rule, sitesShown = SHOWN_MAX) {
  let raw = rule, mode = typeof raw == "object" && raw !== null && "mode" in raw ? raw.mode : void 0, sites = mode === "sites" && "sites" in rule && Array.isArray(rule.sites) ? rule.sites : null;
  if (mode !== "all" && sites === null)
    return { ok: !1, code: "links-disabled", message: mode === "none" ? "links are closed by the rules of this pack: write the text without <a>" : "the link rule of this pack is malformed, so no link is allowed: write the text without <a>" };
  let refused = (message) => ({ ok: !1, code: "link-url-not-allowed", message });
  if (href.length === 0) return refused("the link is empty: write an http:// or https:// address");
  if (href.length > 2e3) return refused("a link has 2 000 characters at most");
  let start = schemeEnd(href, !1);
  if (start < 0) {
    let head = href.slice(0, 8).replace(/[A-Z]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 32));
    return refused(head.startsWith("http://") || head === "https://" ? "write the scheme in lowercase: http:// or https://" : MSG_SCHEME);
  }
  let read2 = readAuthority(href, start);
  if (!read2.ok) return refused(read2.message);
  let { host, hasPort, end } = read2.authority, tail = readPathTail(href, end);
  return tail.ok ? sites !== null && (hasPort || !sites.includes(host)) ? { ok: !1, code: "link-site-not-allowed", message: `this site is not in the list of the rules: link only to ${shownSites(sites, sitesShown)}, without a port or a subdomain` } : { ok: !0, host } : refused(tail.message);
}

var FLOOR_RULES = {
  activeBlocks: BASE_BLOCKS,
  links: { mode: "all" },
  images: "relay",
  limits: { bytes: PAGE_FLOOR.bytes, elements: PAGE_FLOOR.elements, depth: PAGE_FLOOR.depth }
};

var MIX_PERCENT = Math.round(0.65 * 100), BACKGROUND_PERCENT = Math.round(0.16 * 100);

var ANSWER_PREFIX = "reponse-", ANSWER_VALUE_MAX = 32, ANSWERS_MAX = 20, REFRESH_VALUE = "actualiser", RESERVED_ATTRIBUTE_PREFIX = "data-prisme-", OLD_READER_ATTRIBUTE = "data-prisme-ancien";
var VALUE_PATTERN = new RegExp(`^[a-z0-9][a-z0-9-]{0,${ANSWER_VALUE_MAX - 1}}$`), VERSION_PATTERN2 = /^[1-9][0-9]*$/, EVENT_ID_PATTERN = /^[0-9a-f]{64}$/, ANSWER_HREF_PREFIX = `#${ANSWER_PREFIX}`, MARKER_OPEN = "[prisme-libre:reponse ", MARKER_CLOSE = "]", NO_DATA = "-", LF4 = `
`, CR4 = 13;
function isAnswerHref(href) {
  return href.startsWith(ANSWER_HREF_PREFIX);
}
function answerOf(href) {
  if (!isAnswerHref(href)) return null;
  let value = href.slice(ANSWER_HREF_PREFIX.length);
  return VALUE_PATTERN.test(value) ? value : null;
}
function answerValues(body) {
  let values = [], stack = [body];
  for (let node = stack.pop(); node !== void 0; node = stack.pop())
    if (node.kind === "element") {
      if (node.name === "a" && !node.svg) {
        let href = node.attrs.get("href"), value = href === void 0 ? null : answerOf(href);
        value !== null && values.push(value);
      }
      for (let i = node.children.length - 1; i >= 0; i--) {
        let child = node.children[i];
        child !== void 0 && stack.push(child);
      }
    }
  return values;
}
function answerMarker(marker) {
  let data = marker.dataEventId ?? NO_DATA, text2 = `${MARKER_OPEN}${marker.id} v${marker.version} ${marker.value} ${marker.pageEventId} ${data}${MARKER_CLOSE}`, read2 = parseAnswerMarker(text2);
  if (read2 === null || read2.id !== marker.id || read2.version !== marker.version || read2.value !== marker.value || read2.pageEventId !== marker.pageEventId || read2.dataEventId !== marker.dataEventId)
    throw new Error("answer marker does not read back as its fields: id, version, value, page or data id is malformed");
  return text2;
}
function answerMessageText(marker) {
  return `${`R\xE9ponse \xAB ${marker.value} \xBB \xE0 la page ${marker.id}, version ${marker.version}.`}${LF4}${answerMarker(marker)}`;
}
function isTrailingBlank(unit) {
  return isBlankUnit(unit) || unit === CR4;
}
function parseAnswerMarker(text2) {
  let end = text2.length;
  for (; end > 0 && isTrailingBlank(text2.charCodeAt(end - 1)); ) end--;
  let line = text2.slice(text2.lastIndexOf(LF4, end - 1) + 1, end);
  if (!line.startsWith(MARKER_OPEN) || !line.endsWith(MARKER_CLOSE)) return null;
  let fields = line.slice(MARKER_OPEN.length, line.length - MARKER_CLOSE.length).split(" ");
  if (fields.length !== 5) return null;
  let [id = "", v = "", value = "", pageEventId = "", data = ""] = fields;
  if (id.length > LIMITS.idMaxLength || !ID_PATTERN.test(id) || !v.startsWith("v") || !VERSION_PATTERN2.test(v.slice(1))) return null;
  let version2 = Number(v.slice(1));
  return !Number.isSafeInteger(version2) || !VALUE_PATTERN.test(value) || !EVENT_ID_PATTERN.test(pageEventId) || data !== NO_DATA && !EVENT_ID_PATTERN.test(data) ? null : { id, version: version2, value, pageEventId, dataEventId: data === NO_DATA ? null : data };
}
function isOldReaderNotice(element, parent) {
  return parent.name === "body" && !parent.svg && parent.children.includes(element) && element.name === "p" && !element.svg && element.attrs.size === 1 && element.attrs.get(OLD_READER_ATTRIBUTE) === "" && element.children.every((child) => child.kind === "text");
}

var HTTPS = "https://", PACK2 = "pack:", LOCALHOST_SUFFIX = ".localhost", MSG_LOCALHOST = "a link never names localhost nor a host under .localhost: those are the viewer's own machine", MSG_ANSWER = "an answer is #reponse- then a value: a lowercase letter or digit, then lowercase letters, digits or -, 32 characters at most", ID_MAX2 = 64, IMAGE_NAME_MAX = 40, HYPHEN3 = 45, UNDERSCORE2 = 95, PLUS = 43, SLASH3 = 47, EQUALS2 = 61, COLON2 = 58;
function isPageId(text2) {
  if (text2.length < 1 || text2.length > ID_MAX2 || !isLetter(text2.charCodeAt(0))) return !1;
  for (let j = 1; j < text2.length; j++) {
    let u = text2.charCodeAt(j);
    if (!isLetter(u) && !isDigit(u) && u !== HYPHEN3 && u !== UNDERSCORE2) return !1;
  }
  return !0;
}
function isImageName(text2) {
  if (text2.length < 1 || text2.length > IMAGE_NAME_MAX) return !1;
  for (let j = 0; j < text2.length; j++) {
    let u = text2.charCodeAt(j);
    if (!isLower(u) && !isDigit(u) && (u !== HYPHEN3 || j === 0)) return !1;
  }
  return !0;
}
function isStrictBase64(text2) {
  if (text2.length === 0 || text2.length % 4 !== 0) return !1;
  let pad = 0;
  text2.charCodeAt(text2.length - 1) === EQUALS2 && (pad = text2.charCodeAt(text2.length - 2) === EQUALS2 ? 2 : 1);
  for (let j = 0; j < text2.length - pad; j++) {
    let u = text2.charCodeAt(j);
    if (!isLetter(u) && !isDigit(u) && u !== PLUS && u !== SLASH3) return !1;
  }
  return !0;
}
function readLink(href, rule) {
  if (isAnswerHref(href))
    return answerOf(href) !== null ? { ok: !0, kind: "anchor" } : {
      ok: !1,
      code: "link-url-not-allowed",
      message: MSG_ANSWER
    };
  if (href.charCodeAt(0) === 35)
    return isPageId(href.slice(1)) ? { ok: !0, kind: "anchor" } : {
      ok: !1,
      code: "link-url-not-allowed",
      message: "an anchor is # then an id of the page: a letter, then letters, digits, _ or -, 64 characters at most"
    };
  if (!href.startsWith(HTTPS)) {
    let head = "";
    for (let j = 0; j < HTTPS.length && j < href.length; j++) {
      let u = href.charCodeAt(j);
      head += String.fromCharCode(isUpper(u) ? u + 32 : u);
    }
    return { ok: !1, code: "link-url-not-allowed", message: head === HTTPS ? "write the scheme in lowercase: https://" : "links must use https:// (or #id for a place in this page); nothing relative, no other scheme" };
  }
  let form = linkVerdict(href, { mode: "all" });
  if (!form.ok) return { ok: !1, code: form.code, message: form.message };
  if (form.host.endsWith(LOCALHOST_SUFFIX))
    return { ok: !1, code: "link-url-not-allowed", message: MSG_LOCALHOST };
  let verdict = linkVerdict(href, rule);
  return verdict.ok ? { ok: !0, kind: "external", host: verdict.host, port: portOf(href, HTTPS.length + verdict.host.length) } : { ok: !1, code: verdict.code, message: verdict.message };
}
function portOf(href, at2) {
  if (href.charCodeAt(at2) !== COLON2) return null;
  let port = 0;
  for (let j = at2 + 1; j < href.length && isDigit(href.charCodeAt(j)); j++) port = port * 10 + href.charCodeAt(j) - 48;
  return port;
}
function libreLinkVerdict(href, rule) {
  let read2 = readLink(href, rule);
  return read2.ok ? read2.kind === "anchor" ? { ok: !0, kind: "anchor" } : { ok: !0, kind: "external", host: read2.host, port: read2.port } : { ok: !1, code: read2.code };
}
var MSG_IMAGE = "an image is data:image/png|jpeg|gif|webp;base64,\u2026 (strict base64, no blank) or pack:<name> of the design system; nothing else";
function imageSrcVerdict(src, images) {
  let refused = { ok: !1, code: "image-src-not-allowed", message: MSG_IMAGE };
  if (src.startsWith(PACK2)) {
    let name = src.slice(PACK2.length);
    return isImageName(name) ? images.has(name) ? { ok: !0 } : {
      ok: !1,
      code: "pack-image-unknown",
      message: `pack:${name} is not an image of this design system: use one of its images, or data:image/\u2026;base64,\u2026`
    } : refused;
  }
  let prefix = "data:image/";
  if (!src.startsWith(prefix)) return refused;
  let marker = src.indexOf(";base64,", prefix.length);
  return marker < 0 || !IMAGE_DATA_TYPES.has(src.slice(prefix.length, marker)) ? refused : isStrictBase64(src.slice(marker + 8)) ? { ok: !0 } : refused;
}

var LANG_LIBRE = "prisme-libre", LIBRE_TARGET_PREFIX = "prisme-libre:", INERT_LANG = "inerte", FENCE2 = "```", LIBRE_OPEN = FENCE2 + LANG_LIBRE, PAGE_OPEN = FENCE2 + LANG_PAGE, INERT_OPEN = FENCE2 + INERT_LANG, PRISME_OPENS = [LANG_UI, LANG_DATA, LANG_CMD, LANG_PAGE].map((lang) => FENCE2 + lang);
function libreTarget(id, signer) {
  return signer === void 0 ? `${LIBRE_TARGET_PREFIX}${id}` : `${LIBRE_TARGET_PREFIX}${id}@${signer}`;
}
function parseLibreTarget(target) {
  return target.startsWith(LIBRE_TARGET_PREFIX) ? artifactOf(LIST_TARGET + target.slice(LIBRE_TARGET_PREFIX.length)) : null;
}
function libreTargetFromPrisme(target) {
  let parsed = artifactOf(target);
  return parsed === null ? null : libreTarget(parsed.id, parsed.signer);
}
function artifactOf(prismeTarget) {
  let parsed = parseTarget(prismeTarget);
  return parsed === null || parsed.kind !== "artifact" ? null : parsed.signer === void 0 ? { id: parsed.id } : { id: parsed.id, signer: parsed.signer };
}
function asPageDialect(content) {
  if (content.length > LIMITS.messageChars) return content;
  let parts = content.split(/(\r\n|\n|\r)/);
  for (let i = 0; i < parts.length; i += 2) {
    let line = parts[i] ?? "";
    line === LIBRE_OPEN ? parts[i] = PAGE_OPEN : PRISME_OPENS.includes(line) && (parts[i] = INERT_OPEN);
  }
  return parts.join("");
}

var DATA_KEYS_MAX = 200, DATA_TEXT_MAX = 500, DATA_NUMBER_MAX = 1e9, DATA_STATE_PATTERN = /^[a-z0-9-]{1,32}$/, DATA_ROWS_MAX = 200, DATA_ROW_KEYS_MAX = 32, DATA_PLACE_ATTRIBUTES = {
  valeur: "data-valeur",
  mesure: "data-mesure",
  etat: "data-etat-de"
}, KINDS = ["valeur", "mesure", "etat"], TO_FIXED_MAX = 1e21, POUR = "data-pour";
function isDataKey(text2) {
  return text2.length <= LIMITS.idMaxLength && ID_PATTERN.test(text2);
}
function placesOf(el) {
  let out = [];
  for (let kind of KINDS) {
    let key5 = el.attrs.get(DATA_PLACE_ATTRIBUTES[kind]);
    key5 !== void 0 && isDataKey(key5) && out.push([kind, key5]);
  }
  return out;
}
function gather(el, into, deep) {
  for (let [kind, key5] of placesOf(el)) {
    let set2 = into.get(key5);
    set2 === void 0 ? into.set(key5, new Set([kind])) : set2.add(kind);
  }
  if (deep) for (let child of el.children) child.kind === "element" && gather(child, into, !0);
}
function dataPlaces(body) {
  let keys = new Map(), rows = new Map(), visit = (el) => {
    gather(el, keys, !1);
    let pour = el.attrs.get(POUR);
    if (pour === void 0) {
      for (let child of el.children) child.kind === "element" && visit(child);
      return;
    }
    if (!isDataKey(pour)) return;
    let template = rows.get(pour);
    template === void 0 && rows.set(pour, template = new Map());
    let first = el.children.find((c) => c.kind === "element");
    first !== void 0 && gather(first, template, !0);
  };
  return visit(body), { keys, rows };
}
function formatDataNumber(n) {
  if (!Number.isFinite(n)) throw new RangeError(`formatDataNumber: ${String(n)} is not finite`);
  if (Math.abs(n) >= TO_FIXED_MAX) throw new RangeError(`formatDataNumber: ${String(n)} needs an exponent`);
  let text2 = n.toFixed(4);
  return text2.includes(".") && (text2 = text2.replace(/0+$/, "").replace(/\.$/, "")), text2 === "-0" ? "0" : text2;
}
var numberIssue = (n) => Number.isFinite(n) && Math.abs(n) <= DATA_NUMBER_MAX ? null : "number-out-of-range";
function kindIssue(kind, value) {
  return kind === "etat" ? typeof value == "boolean" || typeof value == "string" && DATA_STATE_PATTERN.test(value) ? null : "wrong-type" : typeof value == "number" ? numberIssue(value) : kind === "mesure" || typeof value != "string" ? "wrong-type" : value.length > DATA_TEXT_MAX ? "text-too-long" : firstForbiddenCodePoint(value) >= 0 ? "char-forbidden" : null;
}
function dataValueIssue(kinds, value) {
  if (kinds.size === 0) return "unknown-key";
  for (let kind of KINDS) {
    if (!kinds.has(kind)) continue;
    let issue2 = kindIssue(kind, value);
    if (issue2 !== null) return issue2;
  }
  return null;
}
function dataRowsIssue(value) {
  if (!Array.isArray(value)) return "wrong-type";
  if (value.length > DATA_ROWS_MAX) return "too-many-rows";
  for (let row3 of value) {
    if (typeof row3 != "object" || row3 === null || Array.isArray(row3)) return "row-not-flat";
    let values = Object.values(row3);
    if (values.some((v) => typeof v != "string" && typeof v != "number" && typeof v != "boolean"))
      return "row-not-flat";
    if (values.length > DATA_ROW_KEYS_MAX) return "row-too-many-keys";
  }
  return null;
}

function frozenRule(rule) {
  return rule.mode === "sites" ? Object.freeze({ mode: "sites", sites: Object.freeze([...rule.sites]) }) : Object.freeze({ mode: rule.mode });
}
function libreContext(links, images = []) {
  let sizes = new Map();
  for (let [name, bytes] of images) sizes.set(name, bytes);
  return Object.freeze({
    links: frozenRule(links),
    images: Object.freeze({
      has: (name) => sizes.has(name),
      size: (name) => sizes.get(name) ?? 0
    })
  });
}
var LIBRE_DEFAULT_CONTEXT = libreContext(FLOOR_RULES.links);
function designContext(design) {
  return libreContext(
    design?.links ?? LIBRE_DEFAULT_CONTEXT.links,
    design?.images.map((image) => [image.name, image.bytes.length]) ?? []
  );
}

var SVG_GLOBAL = new Set(["id", "class", "style", "role", "lang"]), XMLNS = {
  xmlns: "http://www.w3.org/2000/svg",
  "xmlns:xlink": "http://www.w3.org/1999/xlink"
}, LANG = /^[a-z]{2,3}(?:-[A-Za-z0-9]{1,8})*$/, DIRS = new Set(["ltr", "rtl", "auto"]), HEADINGS = new Set(["h1", "h2", "h3", "h4", "h5", "h6"]), P_CLOSERS = new Set([
  "address",
  "article",
  "aside",
  "blockquote",
  "details",
  "div",
  "dl",
  "figcaption",
  "figure",
  "footer",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "header",
  "hgroup",
  "hr",
  "main",
  "nav",
  "ol",
  "p",
  "pre",
  "section",
  "table",
  "ul",
  "summary",
  "li",
  "dd",
  "dt"
]), TABLE_CHILDREN = Object.assign( Object.create(null), {
  table: new Set(["caption", "colgroup", "thead", "tbody", "tfoot"]),
  thead: new Set(["tr"]),
  tbody: new Set(["tr"]),
  tfoot: new Set(["tr"]),
  tr: new Set(["td", "th"]),
  colgroup: new Set(["col"])
}), TABLE_PARENT = Object.assign( Object.create(null), {
  td: new Set(["tr"]),
  th: new Set(["tr"]),
  tr: new Set(["thead", "tbody", "tfoot"]),
  thead: new Set(["table"]),
  tbody: new Set(["table"]),
  tfoot: new Set(["table"]),
  caption: new Set(["table"]),
  colgroup: new Set(["table"]),
  col: new Set(["colgroup"])
}), PACK3 = "pack:", MSG_META = 'only <meta charset="utf-8"> is allowed in head', MSG_CHARSET = 'write <meta charset="utf-8">, in lowercase, with double quotes', MSG_TEXT_ONLY = "<title> holds text only: remove the tags inside it", MSG_LINK_IN_LINK = "a link holds no other link, even through a table or an svg: close the first link before the next one", MSG_ANSWER_ID = 'ids starting with reponse- are reserved for answers (<a href="#reponse-\u2026">): rename this id', MSG_ANSWER_SVG = "an answer is an HTML <a>, not an svg <a>: move it out of the svg", MSG_TOO_MANY_ANSWERS = `a page holds ${ANSWERS_MAX} answers at most, actualiser included: remove some`, MSG_ANSWER_IN_POUR = "an answer cannot be inside a data-pour container: its rows are copied, and each copy would be another button", MSG_RESERVED = "data-prisme- attributes are written by Prisme Libre, never by the page: remove it", MSG_OLD_READER = "data-prisme-ancien is inserted by the publishing script, once, as a direct child of body holding text only: remove it", POUR2 = "data-pour", DATA_KEY_ATTRIBUTES = new Set(Object.values(DATA_PLACE_ATTRIBUTES)), MSG_DATA_KEY = "data-valeur, data-mesure and data-etat-de name a data key: a lowercase letter or digit, then lowercase letters, digits or -, 40 characters at most", MSG_DATA_STATE = "data-etat-de needs a data-etat on the same element, the starting state: lowercase letters, digits or -, 32 characters at most, such as ok", MSG_DATA_NOT_TEXT = "a data-valeur element holds text only, which the data replace: remove the tags inside it", msgDataNoText = (name) => `<${name}> cannot hold the text of a data-valeur: the frame would drop it or the browser would move it; put data-valeur on a <span> or a <td>`, MSG_DATA_KEYS = `a page holds ${DATA_KEYS_MAX} distinct data keys at most, data-valeur, data-mesure and data-etat-de together: remove some`, SI_VIDE = "data-si-vide", MSG_ROWS_KEY = "data-pour and data-si-vide name a data key: a lowercase letter or digit, then lowercase letters, digits or -, 40 characters at most", MSG_ROWS_NESTED = "a data-pour container holds no other data-pour: rows have one level only; move the inner list out of the row", MSG_LINK_IN_ROW = "a link to a site cannot be inside a data-pour container: its rows are copied, and the link zones would no longer match the page; put the link outside the rows", MSG_ID_IN_ROW = "an id cannot be inside a data-pour container: its rows are copied, and each copy would repeat the id; remove it", MSG_EMPTY_IN_ROW = "data-si-vide cannot be inside a data-pour container: it is shown when there are no rows, so it goes outside them", MSG_ROWS_TEXT = "a data-pour container holds elements only, blanks between them: its first element is the row copied for each line of data; put the text in an element", MSG_EMPTY_UNKNOWN = "data-si-vide names the key of a data-pour of this page, and none has this key: fix the key or remove data-si-vide", MSG_KEY_CONFLICT = "this key names a data-pour and a data-valeur, data-mesure or data-etat-de of the page: the data give a key either rows or one value, never both; rename one of them", MSG_EMPTY_AROUND = "data-si-vide cannot be on a data-pour container nor around one: it is hidden as soon as there are rows, and the rows with it; put it next to the container", MSG_ROWS_NO_TEMPLATE = "a data-pour container holds at least one element, the row copied for each line of data: write a starting row", MSG_ROW_KEYS = `the row of a data-pour holds ${DATA_ROW_KEYS_MAX} distinct data keys at most, the rows of containers of the same key together: remove some`, CSS_MESSAGES = {
  "css-url-not-allowed": "url() is allowed only as url(#id), a place in this page: the frame loads nothing",
  "css-escape-forbidden": "a backslash escape is not allowed in CSS: write the character itself",
  "css-at-rule-not-allowed": "only @media, @container, @supports, @keyframes and @layer are allowed",
  "css-function-not-allowed": "this CSS function loads a resource, and the frame loads nothing: remove it",
  "css-property-not-allowed": "behavior and -moz-binding run code: these words are forbidden anywhere in a style sheet, even as a class name or a value; remove them or rename the class",
  "css-malformed": "this CSS is malformed: close every string, comment and bracket (a value attribute holds one value, no ; and no braces)",
  "css-too-deep": `CSS blocks nest ${LIBRE_FLOOR.cssDepth} deep at most: flatten the style sheet`,
  "css-unit-not-allowed": "the page is shown in a frame as tall as its content, so a height relative to the screen (vh, svh, lvh, dvh, vmin, vmax, vb, svb, lvb, dvb) would make it grow: write a height in px or rem, or set none"
}, MSG_EDITABLE = "-webkit-user-modify and user-modify would make the page editable, and a free page is never edited: these words are forbidden anywhere in a style sheet, even as a class name or a value; remove them", MSG_ATTR = "attr() takes one attribute name and nothing else, such as attr(data-label): no type, no unit and no fallback, which can load a resource", MSG_BRACKETS = `CSS brackets ( and [ nest ${LIBRE_FLOOR.cssBrackets} deep at most, functions included: simplify the value`;
function cssMessage(issue2, css) {
  let name = cssNameAt(css, issue2.offset);
  return issue2.code === "css-property-not-allowed" ? name === "behavior" || name === "-moz-binding" ? `${name} runs code: this word is forbidden anywhere in a style sheet, even as a class name or a value; remove it or rename the class` : MSG_EDITABLE : issue2.code === "css-function-not-allowed" && name === "attr" ? MSG_ATTR : issue2.code === "css-too-deep" && css.charCodeAt(issue2.offset) !== 123 ? MSG_BRACKETS : CSS_MESSAGES[issue2.code];
}
var hasUpper = (name) => {
  for (let j = 0; j < name.length; j++) {
    let u = name.charCodeAt(j);
    if (u >= 65 && u <= 90) return !0;
  }
  return !1;
}, isEventName = (name) => name.length >= 2 && (name.charCodeAt(0) | 32) === 111 && (name.charCodeAt(1) | 32) === 110, isHtml = (el, ...names) => el !== void 0 && !el.svg && names.includes(el.name), holdsPour = (el) => el.attrs.has(POUR2) || el.children.some((c) => c.kind === "element" && holdsPour(c)), Full = class {
};
function positionIn(text2, offset) {
  let { line, column } = text2.at;
  for (let j = 0; j < offset && j < text2.text.length; j++)
    text2.text.charCodeAt(j) === 10 ? (line++, column = 1) : column++;
  return { line, column };
}
function packCitationBytes(el, images) {
  if (el.svg || el.name !== "img") return 0;
  let src = el.attrs.get("src");
  return src !== void 0 && src.startsWith(PACK3) ? images.size(src.slice(PACK3.length)) : 0;
}
var Checker = class {
  constructor(context) {
    this.context = context;
  }
  context;
  issues = [];
  packBytes = 0;
  answers = 0;
  oldReaderNotices = 0;
  dataKeys = new Set();
  rowsKeys = new Set();
  pageKeys = new Set();
  containers = [];
  emptyPlaces = [];
  add(code, message, at2) {
    if (this.issues.push({ code, message, line: at2.line, column: at2.column }), this.issues.length >= LIBRE_FLOOR.issuesMax) throw new Full();
  }
  tree(tree) {
    this.attributes(tree.html), this.attributes(tree.head), this.head(tree.head), this.attributes(tree.body), this.children(
      tree.body,
      [tree.html, tree.body],
      { p: !1, a: !1, heading: !1, pour: tree.body.attrs.has(POUR2) }
    ), this.containersEnd();
    for (let { el, key: key5, at: at2 } of this.emptyPlaces)
      this.rowsKeys.has(key5) || this.add("data-empty-unknown", MSG_EMPTY_UNKNOWN, el.at), holdsPour(el) && this.add("content-not-allowed", MSG_EMPTY_AROUND, at2);
  }
  containersEnd() {
    let templates = new Map();
    for (let { el, key: key5, at: at2 } of this.containers) {
      let first = el.children.find((c) => c.kind === "element");
      if (first === void 0 && this.add("content-not-allowed", MSG_ROWS_NO_TEMPLATE, at2), this.pageKeys.has(key5) && this.add("data-key-conflict", MSG_KEY_CONFLICT, at2), first === void 0) continue;
      let union = templates.get(key5);
      union === void 0 && templates.set(key5, union = new Set());
      let before = union.size;
      for (let k of dataPlaces(first).keys.keys()) union.add(k);
      before <= DATA_ROW_KEYS_MAX && union.size > DATA_ROW_KEYS_MAX && this.add("data-row-keys-too-many", MSG_ROW_KEYS, at2);
    }
  }
  head(head) {
    let meta = !1, title = !1, styles = 0;
    for (let child of head.children)
      if (child.kind === "element")
        if (child.name === "meta")
          meta && this.add("structure-invalid", 'head holds one <meta charset="utf-8"> at most: remove the others', child.at), meta = !0, this.meta(child);
        else if (child.name === "title") {
          title && this.add("structure-invalid", "head holds one <title> at most: remove the others", child.at), title = !0, this.bareAttributes(child);
          let tag = child.children.find((c) => c.kind === "element");
          tag !== void 0 && this.add("tag-not-allowed", MSG_TEXT_ONLY, tag.at);
        } else if (child.name === "style") {
          styles++, styles > LIBRE_FLOOR.styleSheets && this.add("too-many-styles", `head holds ${LIBRE_FLOOR.styleSheets} <style> at most: merge them`, child.at), this.bareAttributes(child);
          let text2 = child.children[0];
          text2?.kind === "text" && this.css(text2.text, checkCss(text2.text, "sheet"), (offset) => positionIn(text2, offset));
        } else
          this.add("tag-not-allowed", `<${shown(child.name)}> is not allowed in head, which holds only meta, title and style: remove it`, child.at);
  }
  meta(meta) {
    let refused = !1;
    for (let [name, value] of meta.attrs) {
      let at2 = meta.attrAt.get(name) ?? meta.at;
      isEventName(name) ? (this.add("event-handler-forbidden", "a free page runs no script: remove every on\u2026 attribute", at2), refused = !0) : name !== "charset" ? (this.add("attribute-not-allowed", MSG_META, at2), refused = !0) : value !== "utf-8" && (this.add("attribute-invalid", MSG_CHARSET, at2), refused = !0);
    }
    !refused && !meta.attrs.has("charset") && this.add("attribute-invalid", MSG_CHARSET, meta.at);
  }
  bareAttributes(el) {
    for (let name of el.attrs.keys()) {
      let at2 = el.attrAt.get(name) ?? el.at;
      isEventName(name) ? this.add("event-handler-forbidden", "a free page runs no script: remove every on\u2026 attribute", at2) : this.add("attribute-not-allowed", `<${el.name}> in head takes no attribute: remove ${name}`, at2);
    }
  }
  children(parent, stack, within) {
    let first = parent.children[0];
    !parent.svg && parent.name === "pre" && first?.kind === "text" && first.text.charCodeAt(0) === 10 && this.add("content-not-allowed", "the browser drops a line feed right after <pre>: start the text on the line of <pre>", first.at);
    for (let child of parent.children)
      child.kind === "text" ? (parent.svg ? void 0 : TABLE_CHILDREN[parent.name]) !== void 0 && !isBlank(child.text) ? this.add("content-not-allowed", `text is not allowed directly in <${parent.name}>: the browser would move it out of the table; put it in a <td> or a <caption>`, child.at) : parent.attrs.has(POUR2) && !isBlank(child.text) && this.add("content-not-allowed", MSG_ROWS_TEXT, child.at) : this.element(child, stack, within);
  }
  element(el, stack, within) {
    if (!(el.svg ? SVG_TAGS : HTML_TAGS).has(el.name)) {
      this.add("tag-not-allowed", el.svg ? `<${el.name}> is not allowed in svg: shapes, text, gradients, masks and links only (no html, style, script, use, image or foreignObject)` : `<${el.name}> is not allowed in a free page: no script, style or title in body, no form, frame, media or embedded content`, el.at);
      return;
    }
    let placement = this.placement(el, stack, within);
    if (placement !== null) {
      this.add("content-not-allowed", placement, el.at);
      return;
    }
    this.attributes(el, within.pour, stack[stack.length - 1]);
    let html = !el.svg;
    this.children(el, [...stack, el], {
      p: within.p || html && el.name === "p",
      a: within.a || el.name === "a",
      heading: within.heading || html && HEADINGS.has(el.name),
      pour: within.pour || el.attrs.has(POUR2)
    });
  }
  placement(el, stack, within) {
    let parent = stack[stack.length - 1];
    if (parent !== void 0 && parent.svg && (parent.name === "title" || parent.name === "desc"))
      return `<${parent.name}> in svg holds text only: the browser would read its tags as html`;
    let holds = parent === void 0 || parent.svg ? void 0 : TABLE_CHILDREN[parent.name];
    if (holds !== void 0 && !holds.has(el.name))
      return `<${shown(el.name)}> is not allowed directly in <${parent?.name ?? ""}>, which holds only ${[...holds].map((n) => `<${n}>`).join(", ")}: the browser would move it`;
    if (el.svg) return within.a && el.name === "a" ? MSG_LINK_IN_LINK : null;
    let homes = TABLE_PARENT[el.name];
    return homes !== void 0 && (parent === void 0 || parent.svg || !homes.has(parent.name)) ? `<${el.name}> goes directly in ${[...homes].map((n) => `<${n}>`).join(" or ")}: elsewhere the browser drops or wraps it` : el.name === "li" && !isHtml(parent, "ul", "ol") ? "<li> goes directly in a <ul> or an <ol>: write <ul><li>\u2026</li></ul>" : (el.name === "dd" || el.name === "dt") && !isHtml(parent, "dl") && !(isHtml(parent, "div") && isHtml(stack[stack.length - 2], "dl")) ? `<${el.name}> goes directly in a <dl>, or in a <div> directly in a <dl>` : within.p && P_CLOSERS.has(el.name) ? `<${el.name}> cannot be inside a <p>: the browser would close the paragraph before it; use a <div> instead of the <p>` : within.heading && HEADINGS.has(el.name) ? "a heading holds no other heading: close the first heading before the next one" : within.a && el.name === "a" ? MSG_LINK_IN_LINK : null;
  }
  allowed(el, name) {
    return el.svg ? SVG_ATTRIBUTES.has(name) || SVG_GLOBAL.has(name) || isAriaOrData(name) || name === "href" && el.name === "a" : el.name === "html" || el.name === "head" ? TAG_ATTRIBUTES[el.name]?.has(name) === !0 : GLOBAL_ATTRIBUTES.has(name) || isAriaOrData(name) || TAG_ATTRIBUTES[el.name]?.has(name) === !0;
  }
  attributes(el, pour = !1, parent) {
    for (let [name, value] of el.attrs) {
      let at2 = el.attrAt.get(name) ?? el.at;
      isEventName(name) ? this.add("event-handler-forbidden", `${name}: a free page runs no script: remove every on\u2026 attribute`, at2) : !el.svg && hasUpper(name) ? this.add("attribute-not-allowed", "write attribute names in lowercase", at2) : this.allowed(el, name) ? name.startsWith(RESERVED_ATTRIBUTE_PREFIX) ? this.reserved(el, name, at2, parent) : this.value(el, name, value, at2, pour) : this.add("attribute-not-allowed", name === "target" ? "the viewer opens links itself; remove target" : name === "name" ? "name is not allowed on any element: use id" : `${shown(name)} is not allowed on <${shown(el.name)}>`, at2);
    }
  }
  value(el, name, value, at2, pour) {
    let cssAt = () => at2;
    if (name === "id")
      value.startsWith(ANSWER_PREFIX) && this.add("attribute-invalid", MSG_ANSWER_ID, at2), pour && this.add("content-not-allowed", MSG_ID_IN_ROW, at2);
    else if (DATA_KEY_ATTRIBUTES.has(name))
      this.dataPlace(el, name, value, at2), !pour && isDataKey(value) && this.pageKeys.add(value);
    else if (name === POUR2 || name === SI_VIDE)
      this.rows(el, name, value, at2, pour);
    else if (name === "href" && el.svg && isAnswerHref(value))
      this.add("link-url-not-allowed", MSG_ANSWER_SVG, at2);
    else if (name === "style")
      this.css(value, checkCss(value, "declarations"), cssAt);
    else if (el.svg && (name === "xmlns" || name === "xmlns:xlink")) {
      let expected = XMLNS[name];
      value !== expected && this.add("attribute-invalid", `${name} is exactly ${expected ?? ""}, or absent`, at2);
    } else if (el.svg && SVG_ATTRIBUTES.has(name))
      this.css(value, checkCss(value, "value"), cssAt);
    else if (name === "lang")
      LANG.test(value) || this.add("attribute-invalid", "lang is a language tag such as fr, en or pt-BR", at2);
    else if (name === "dir")
      DIRS.has(value) || this.add("attribute-invalid", "dir is ltr, rtl or auto", at2);
    else if (name === "href") {
      let link = readLink(value, this.context.links);
      link.ok ? !el.svg && answerOf(value) !== null ? this.answer(at2, pour) : link.kind === "external" && pour && this.add("content-not-allowed", MSG_LINK_IN_ROW, at2) : this.add(link.code, link.message, at2);
    } else if (name === "src" && !el.svg && el.name === "img") {
      let image = imageSrcVerdict(value, this.context.images);
      image.ok ? value.startsWith(PACK3) && this.packImage(el, at2) : this.add(image.code, image.message, at2);
    }
  }
  packImage(el, at2) {
    let before = this.packBytes;
    this.packBytes += packCitationBytes(el, this.context.images), before <= LIBRE_FLOOR.packImagesBytes && this.packBytes > LIBRE_FLOOR.packImagesBytes && this.add("pack-images-too-heavy", `the pack images cited by this page weigh ${this.packBytes} bytes, each citation counted, ${LIBRE_FLOOR.packImagesBytes} at most: cite each image fewer times`, at2);
  }
  answer(at2, pour) {
    pour && this.add("content-not-allowed", MSG_ANSWER_IN_POUR, at2), this.answers++, this.answers === ANSWERS_MAX + 1 && this.add("too-many-answers", MSG_TOO_MANY_ANSWERS, at2);
  }
  dataPlace(el, name, key5, at2) {
    if (isDataKey(key5) ? this.dataKeys.has(key5) || (this.dataKeys.add(key5), this.dataKeys.size === DATA_KEYS_MAX + 1 && this.add("data-keys-too-many", MSG_DATA_KEYS, at2)) : this.add("data-key-invalid", MSG_DATA_KEY, at2), name === DATA_PLACE_ATTRIBUTES.etat) {
      let state = el.attrs.get("data-etat");
      (state === void 0 || !DATA_STATE_PATTERN.test(state)) && this.add("data-state-missing", MSG_DATA_STATE, at2);
    } else name === DATA_PLACE_ATTRIBUTES.valeur && (!el.svg && (HTML_VOID.has(el.name) || TABLE_CHILDREN[el.name] !== void 0 || el.name === "pre") ? this.add("data-value-not-text", msgDataNoText(el.name), at2) : el.children.some((c) => c.kind === "element") && this.add("data-value-not-text", MSG_DATA_NOT_TEXT, at2));
  }
  rows(el, name, key5, at2, pour) {
    isDataKey(key5) || this.add("data-key-invalid", MSG_ROWS_KEY, at2), name === POUR2 ? (pour && this.add("data-rows-nested", MSG_ROWS_NESTED, at2), isDataKey(key5) && this.rowsKeys.add(key5), !pour && isDataKey(key5) && this.containers.push({ el, key: key5, at: at2 })) : pour ? this.add("content-not-allowed", MSG_EMPTY_IN_ROW, at2) : isDataKey(key5) && this.emptyPlaces.push({ el, key: key5, at: at2 });
  }
  reserved(el, name, at2, parent) {
    if (name !== OLD_READER_ATTRIBUTE) {
      this.add("attribute-not-allowed", MSG_RESERVED, at2);
      return;
    }
    this.oldReaderNotices++, (this.oldReaderNotices > 1 || parent === void 0 || !isOldReaderNotice(el, parent)) && this.add("attribute-not-allowed", MSG_OLD_READER, at2);
  }
  css(text2, issue2, position) {
    issue2 !== null && this.add(issue2.code, cssMessage(issue2, text2), position(issue2.offset));
  }
};
function checkLibreTree(tree, context) {
  let checker = new Checker(context);
  try {
    checker.tree(tree);
  } catch (e) {
    if (!(e instanceof Full)) throw e;
  }
  return checker.issues;
}
var SVG_BEFORE = "<!doctype html><html><head></head><body>", SVG_AFTER = "</body></html>", SVG_FILE_CONTEXT = libreContext({ mode: "none" });
function checkSvgFile(text2, maxBytes) {
  let bytes = utf8Length(text2);
  if (bytes > maxBytes)
    return [{ code: "page-too-large", message: `the svg file has ${bytes} bytes in UTF-8, ${maxBytes} at most: simplify its paths or remove what is not drawn`, line: 1, column: 1 }];
  let shift = (issue2) => issue2.line === 1 ? { ...issue2, column: Math.max(1, issue2.column - SVG_BEFORE.length) } : issue2, parsed = readLibre(SVG_BEFORE + text2 + SVG_AFTER, 1, !0, maxBytes + SVG_BEFORE.length + SVG_AFTER.length);
  if (!parsed.ok) return [shift(parsed.issue)];
  let { body } = parsed.tree, elements = body.children.filter((c) => c.kind === "element"), svg = elements[0];
  if (svg === void 0 || elements.length !== 1 || svg.name !== "svg" || body.children.some((c) => c.kind === "text" && !isBlank(c.text)))
    return [{
      code: "content-not-allowed",
      message: "an svg file holds one <svg> element and nothing else",
      line: 1,
      column: 1
    }];
  let checker = new Checker(SVG_FILE_CONTEXT);
  try {
    svg.attrs.has("xmlns") || checker.add(
      "attribute-invalid",
      `an svg file is read as XML: its <svg> carries xmlns="${XMLNS.xmlns ?? ""}"`,
      svg.at
    ), checker.element(svg, [parsed.tree.html, body], { p: !1, a: !1, heading: !1, pour: !1 });
  } catch (e) {
    if (!(e instanceof Full)) throw e;
  }
  return checker.issues.map(shift);
}
function checkDesignSvg(text2) {
  return checkSvgFile(text2, LIBRE_FLOOR.svgFileBytes);
}

var BACKTICK = 96, TILDE = 126, SPACE = 32, MSG_FENCE = "a line of the page starts with ``` or ~~~: the page travels inside a code block, which such a line could open or close; write these characters as &#96; or &#126;, or put a character before them";
function fenceLine(text2, firstLine) {
  let line = firstLine;
  for (let start = 0; start <= text2.length; line++) {
    let i = start;
    for (; i < start + 3 && text2.charCodeAt(i) === SPACE; ) i++;
    let u = text2.charCodeAt(i);
    if ((u === BACKTICK || u === TILDE) && text2.charCodeAt(i + 1) === u && text2.charCodeAt(i + 2) === u)
      return { code: "code-fence-forbidden", message: MSG_FENCE, line, column: i - start + 1 };
    let next = text2.indexOf(`
`, start);
    if (next < 0) break;
    start = next + 1;
  }
  return null;
}
function validateBody(body, context, firstLine) {
  let fence = fenceLine(body, firstLine);
  if (fence !== null) return { ok: !1, issues: [fence] };
  let parsed = parseLibreBody(body, firstLine);
  if (!parsed.ok) return { ok: !1, issues: [parsed.issue] };
  let { tree } = parsed, issues = checkLibreTree(tree, context);
  if (issues.length > 0) return { ok: !1, issues };
  let styles = [];
  for (let child of tree.head.children) {
    if (child.kind !== "element" || child.name !== "style") continue;
    let text2 = child.children[0];
    styles.push(text2?.kind === "text" ? text2.text : "");
  }
  return {
    ok: !0,
    document: { htmlAttrs: tree.html.attrs, styles, body: tree.body },
    counts: { bytes: tree.bytes, elements: tree.elements, depth: tree.depth, styles: styles.length },
    issues: []
  };
}
function validateLibre(body, context) {
  return validateBody(body, context, 1);
}

var LIBRE_DATA_LANG = "prisme-libre-donnees", FENCE3 = "```", DATA_OPEN = FENCE3 + LIBRE_DATA_LANG, PRISME_DATA_OPEN = FENCE3 + LANG_DATA, PAGE_OPENS = [FENCE3 + LANG_LIBRE, FENCE3 + LANG_PAGE], INERT_OPEN2 = FENCE3 + INERT_LANG;
function readLibreData(content) {
  if (content.length > LIMITS.messageChars || content.split(/\r\n|\n|\r/).some((line) => PAGE_OPENS.includes(line))) return null;
  let parts = asPageDialect(content).split(/(\r\n|\n|\r)/);
  for (let i = 0; i < parts.length; i += 2) {
    let line = parts[i] ?? "";
    line === PRISME_DATA_OPEN || PAGE_OPENS.includes(line) ? parts[i] = INERT_OPEN2 : line === DATA_OPEN && (parts[i] = PRISME_DATA_OPEN);
  }
  let { blocks, issues } = extractBlocks(parts.join(""));
  if (issues.length > 0) return null;
  for (let block of blocks)
    if (block.kind === "data") return { id: block.value.id, at: block.value.at, data: block.value.data };
  return null;
}
var FUTURE_TOLERANCE_SECONDS = LIMITS.clockSkewSeconds;
function later(a, b) {
  return a.createdAt > b.createdAt || a.createdAt === b.createdAt && a.id > b.id;
}
function pickLibreData(page, messages, nowSeconds) {
  let limit = nowSeconds + FUTURE_TOLERANCE_SECONDS, believable = [], nextBelievableAt = null;
  for (let message of messages) {
    if (message.signer !== page.signer || message.id === page.eventId || message.createdAt < page.createdAt) continue;
    let block = readLibreData(message.content);
    if (!(block === null || block.id !== page.id))
      if (message.createdAt <= limit) believable.push({ message, block });
      else {
        let at2 = message.createdAt - FUTURE_TOLERANCE_SECONDS;
        (nextBelievableAt === null || at2 < nextBelievableAt) && (nextBelievableAt = at2);
      }
  }
  return believable.sort((a, b) => later(a.message, b.message) ? -1 : later(b.message, a.message) ? 1 : 0), { current: believable[0] ?? null, previous: believable[1] ?? null, nextBelievableAt };
}

var DATA_CHANGED_ATTRIBUTE = "data-prisme-modifie", KINDS2 = ["valeur", "mesure", "etat"], POUR3 = "data-pour", EMPTY = "data-si-vide", HIDDEN = "hidden", NOT_IN_ROWS = ["id", EMPTY, POUR3], LINK_ATTRIBUTES = ["href", "xlink:href"], HEAD_ELEMENTS = 4, STATE = "data-etat", STYLE = "style", MEASURE = "--mesure", MEASURE_DECLARATION = /(?:^|;)[ \t\n\r\f]*--mesure[ \t\n\r\f]*:([^;]*)/g;
function written(kind, value) {
  if (typeof value == "number") return formatDataNumber(value);
  if (typeof value == "boolean") return value ? "true" : "false";
  if (typeof value == "string") return value;
  throw new TypeError(`a ${kind} value that dataValueIssue refuses`);
}
var textOf = (el) => el.children.map((c) => c.kind === "text" ? c.text : "").join("");
function startingMeasure(style) {
  if (style === void 0) return null;
  let last = null;
  for (let match of style.matchAll(MEASURE_DECLARATION)) last = (match[1] ?? "").trim();
  if (last === null || last === "") return last;
  let n = Number(last);
  return Number.isFinite(n) && Math.abs(n) < 1e21 ? formatDataNumber(n) : last;
}
function shown2(el, places, data) {
  let out = { valeur: null, mesure: null, etat: null };
  for (let [kind, key5] of places)
    data.has(key5) ? out[kind] = written(kind, data.get(key5)) : kind === "valeur" ? out[kind] = textOf(el) : kind === "mesure" ? out[kind] = startingMeasure(el.attrs.get(STYLE)) : out[kind] = el.attrs.get(STATE) ?? null;
  return out;
}
function withMeasure(style, measure) {
  let declaration = `${MEASURE}:${measure}`;
  return style === void 0 || style.trim() === "" ? declaration : /;[ \t\n\r\f]*$/.test(style) ? `${style}${declaration}` : `${style};${declaration}`;
}
var hasOwn = (row3, key5) => Object.prototype.hasOwnProperty.call(row3, key5), elementChildren = (el) => el.children.filter((c) => c.kind === "element"), countElements = (el) => 1 + elementChildren(el).reduce((sum, child) => sum + countElements(child), 0), escapedText = (text2) => text2.replace(/&/g, "&amp;").replace(/</g, "&lt;"), escapedValue = (value) => escapedText(value).replace(/"/g, "&#34;");
function nodeBytes(node) {
  if (node.kind === "text") return utf8Length(escapedText(node.text));
  let bytes = utf8Length(`<${node.name}`);
  for (let [name, value] of node.attrs) bytes += utf8Length(value === "" ? ` ${name}` : ` ${name}="${escapedValue(value)}"`);
  if (!node.svg && HTML_VOID.has(node.name)) return bytes + 1;
  if (node.svg && node.children.length === 0) return bytes + 2;
  for (let child of node.children) bytes += nodeBytes(child);
  return bytes + 1 + utf8Length(`</${node.name}>`);
}
function libreDocumentBytes(doc) {
  let html = {
    kind: "element",
    name: "html",
    svg: !1,
    attrs: doc.htmlAttrs,
    attrAt: new Map(),
    at: doc.body.at,
    children: []
  };
  return utf8Length("<!doctype html><head></head>") + nodeBytes(html) + doc.styles.reduce((sum, sheet) => sum + utf8Length(`<style>${sheet}</style>`), 0) + nodeBytes(doc.body);
}
function placeElements(body) {
  let out = new Map(), visit = (el) => {
    for (let key5 of new Set(placesOf(el).map(([, k]) => k))) {
      let list = out.get(key5);
      list === void 0 ? out.set(key5, [el]) : list.push(el);
    }
    if (!el.attrs.has(POUR3))
      for (let child of elementChildren(el)) visit(child);
  };
  return visit(body), out;
}
function ownBytes(el) {
  let bytes = 0;
  for (let [name, value] of el.attrs) bytes += utf8Length(value === "" ? ` ${name}` : ` ${name}="${escapedValue(value)}"`);
  for (let child of el.children) child.kind === "text" && (bytes += nodeBytes(child));
  return bytes;
}
function withValues(el, values) {
  let places = placesOf(el), now = shown2(el, places, values), attrs = new Map(el.attrs), text2 = null;
  for (let [kind, key5] of places)
    values.has(key5) && (kind === "valeur" ? text2 = now.valeur : kind === "mesure" ? attrs.set(STYLE, withMeasure(el.attrs.get(STYLE), now.mesure ?? "")) : attrs.set(STATE, now.etat ?? ""));
  return { ...el, attrs, children: text2 === null ? el.children : textChildren(el, text2) };
}
var packBytes = (el, context) => packCitationBytes(el, context.images) + elementChildren(el).reduce((sum, child) => sum + packBytes(child, context), 0);
function containersOf(body) {
  let out = [], visit = (el) => {
    let key5 = el.attrs.get(POUR3);
    if (key5 !== void 0) {
      isDataKey(key5) && out.push(el);
      return;
    }
    for (let child of elementChildren(el)) visit(child);
  };
  return visit(body), out;
}
function rowsForbidden(container) {
  let forbidden = (el) => {
    if (NOT_IN_ROWS.some((name) => el.attrs.has(name))) return !0;
    for (let name of LINK_ATTRIBUTES) {
      let href = el.attrs.get(name);
      if (href !== void 0 && (href.charCodeAt(0) !== 35 || answerOf(href) !== null)) return !0;
    }
    return elementChildren(el).some(forbidden);
  };
  return elementChildren(container).some(forbidden);
}
function rowCell(row3, template) {
  return (kind, key5) => {
    let value = hasOwn(row3, key5) ? row3[key5] : void 0;
    return value !== void 0 && dataValueIssue(template.get(key5) ?? new Set(), value) === null ? written(kind, value) : kind === "mesure" ? "0" : "";
  };
}
function startingCell(row3) {
  let shownBy = new Map(), visit = (el) => {
    let places = placesOf(el), now = shown2(el, places, new Map());
    for (let [kind, key5] of places) shownBy.has(`${kind} ${key5}`) || shownBy.set(`${kind} ${key5}`, now[kind]);
    for (let child of elementChildren(el)) visit(child);
  };
  return row3 !== void 0 && visit(row3), (kind, key5) => shownBy.get(`${kind} ${key5}`) ?? null;
}
function rowIssues(key5, rows, template) {
  let out = [];
  return rows.forEach((row3, i) => {
    let at2 = (name) => `${key5}[${String(i)}].${name}`;
    for (let [name, kinds] of template) {
      let reason = hasOwn(row3, name) ? dataValueIssue(kinds, row3[name]) : "missing-in-row";
      reason !== null && out.push({ key: at2(name), reason, row: i });
    }
    for (let name of Object.keys(row3)) template.has(name) || out.push({ key: at2(name), reason: "unknown-key", row: i });
  }), out;
}
function rowsWeight(containers, table, template, context, room) {
  let bytes = 0, pack = 0;
  for (let container of containers)
    for (let child of container.children)
      bytes -= nodeBytes(child), child.kind === "element" && (pack -= packBytes(child, context));
  for (let container of containers) {
    let first = elementChildren(container)[0];
    if (first !== void 0)
      for (let row3 of table) {
        let cell = rowCell(row3, template), copy = copied(first, cell, cell);
        if (bytes += nodeBytes(copy), pack += packBytes(copy, context), bytes > room.bytes || pack > room.pack) return { bytes, pack };
      }
  }
  return { bytes, pack };
}
function accepted(doc, data, places, context, counted) {
  let { keys, rows } = places, containers = containersOf(doc.body), values = new Map(), tables = new Map(), issues = new Map(), simple = [];
  for (let [key5, value] of Object.entries(data)) {
    if (rows.get(key5) === void 0) {
      let reason2 = dataValueIssue(keys.get(key5) ?? new Set(), value);
      reason2 === null ? simple.push([key5, value]) : issues.set(key5, [{ key: key5, reason: reason2 }]);
      continue;
    }
    let reason = dataRowsIssue(value) ?? (containers.some((c) => c.attrs.get(POUR3) === key5 && rowsForbidden(c)) ? "rows-not-allowed" : null);
    reason !== null ? issues.set(key5, [{ key: key5, reason }]) : tables.set(key5, value);
  }
  let total = HEAD_ELEMENTS + doc.styles.length + countElements(doc.body), delta = (key5, table) => containers.filter((c) => c.attrs.get(POUR3) === key5).reduce((sum, c) => {
    let template = elementChildren(c)[0], starting = elementChildren(c).reduce((n, child) => n + countElements(child), 0);
    return sum + table.length * (template === void 0 ? 0 : countElements(template)) - starting;
  }, 0), bytes = tables.size === 0 && simple.length === 0 ? 0 : libreDocumentBytes(doc), pack = tables.size === 0 ? 0 : packBytes(doc.body, context);
  if (simple.length > 0) {
    let elementsOf2 = placeElements(doc.body);
    for (let [key5, value] of simple) {
      let next = new Map(values).set(key5, value), grown = (elementsOf2.get(key5) ?? []).reduce((sum, el) => sum + ownBytes(withValues(el, next)) - ownBytes(withValues(el, values)), 0);
      bytes + grown > LIBRE_FLOOR.bytes ? issues.set(key5, [{ key: key5, reason: "too-large" }]) : (values.set(key5, value), bytes += grown);
    }
  }
  let seen = new Set();
  for (let container of containers) {
    let key5 = container.attrs.get(POUR3) ?? "", table = tables.get(key5);
    if (table === void 0 || seen.has(key5)) continue;
    seen.add(key5);
    let next = total + delta(key5, table), ignore = (reason) => {
      tables.delete(key5), issues.set(key5, [{ key: key5, reason }]);
    };
    if (next > LIBRE_FLOOR.elements) {
      ignore("too-many-elements");
      continue;
    }
    let weight = rowsWeight(
      containers.filter((c) => c.attrs.get(POUR3) === key5),
      table,
      rows.get(key5) ?? new Map(),
      context,
      { bytes: LIBRE_FLOOR.bytes - bytes, pack: LIBRE_FLOOR.packImagesBytes - pack }
    );
    if (bytes + weight.bytes > LIBRE_FLOOR.bytes || pack + weight.pack > LIBRE_FLOOR.packImagesBytes) {
      ignore("too-large");
      continue;
    }
    total = next, bytes += weight.bytes, pack += weight.pack;
  }
  let ignored = [];
  if (counted)
    for (let key5 of Object.keys(data)) {
      let table = tables.get(key5);
      table !== void 0 ? ignored.push(...rowIssues(key5, table, rows.get(key5) ?? new Map())) : ignored.push(...issues.get(key5) ?? []);
    }
  return { accepted: { values, tables }, ignored };
}
function textChildren(el, text2) {
  return text2 === "" ? [] : [{ kind: "text", text: text2, at: el.children[0]?.at ?? el.at }];
}
function copied(el, now, base) {
  let children = null;
  el.children.forEach((child, i) => {
    if (child.kind !== "element") return;
    let next = copied(child, now, base);
    next !== child && (children ??= [...el.children], children[i] = next);
  });
  let places = placesOf(el);
  if (places.length === 0) return children === null ? el : { ...el, children };
  let attrs = new Map(el.attrs), text2 = null, changed = !1;
  for (let [kind, key5] of places) {
    let value = now(kind, key5) ?? "";
    value !== base(kind, key5) && (changed = !0), kind === "valeur" ? text2 = value : kind === "mesure" ? attrs.set(STYLE, withMeasure(el.attrs.get(STYLE), value)) : attrs.set(STATE, value);
  }
  return changed && attrs.set(DATA_CHANGED_ATTRIBUTE, ""), { ...el, attrs, children: text2 === null ? children ?? el.children : textChildren(el, text2) };
}
function rowsFor(container, table, template, previous) {
  let starting = elementChildren(container), first = starting[0];
  return first === void 0 ? [] : table.map((row3, i) => {
    let before = previous?.[i], base = previous === void 0 ? startingCell(starting[i]) : before === void 0 ? () => null : rowCell(before, template);
    return copied(first, rowCell(row3, template), base);
  });
}
function applied(el, context) {
  let current2 = context.current.values, previous = context.previous.values, children = null, reverted = !1, pour = el.attrs.get(POUR3);
  if (pour === void 0)
    for (let i = 0; i < el.children.length; i++) {
      let child = el.children[i];
      if (child === void 0 || child.kind !== "element") continue;
      let next = applied(child, context);
      next !== child && (children ??= [...el.children], children[i] = next);
    }
  else {
    let table2 = context.current.tables.get(pour);
    table2 !== void 0 ? children = rowsFor(el, table2, context.rows.get(pour) ?? new Map(), context.previous.tables.get(pour)) : reverted = context.previous.tables.has(pour);
  }
  let empty = el.attrs.get(EMPTY), table = empty === void 0 ? void 0 : context.current.tables.get(empty), hide = null;
  table !== void 0 && table.length > 0 !== el.attrs.has(HIDDEN) && (hide = table.length > 0);
  let places = placesOf(el);
  if (places.length === 0 && hide === null && !reverted) return children === null ? el : { ...el, children };
  let writes = places.filter(([, key5]) => current2.has(key5)), now = shown2(el, places, current2), before = shown2(el, places, previous), changed = reverted || KINDS2.some((kind) => now[kind] !== before[kind]);
  if (writes.length === 0 && !changed && hide === null) return children === null ? el : { ...el, children };
  let attrs = new Map(el.attrs), text2 = null;
  for (let [kind] of writes)
    kind === "valeur" ? text2 = now.valeur : kind === "mesure" ? attrs.set(STYLE, withMeasure(el.attrs.get(STYLE), now.mesure ?? "")) : attrs.set(STATE, now.etat ?? "");
  if (hide === !0 ? attrs.set(HIDDEN, "") : hide === !1 && attrs.delete(HIDDEN), changed && attrs.set(DATA_CHANGED_ATTRIBUTE, ""), text2 !== null) {
    let node = { kind: "text", text: text2, at: el.children[0]?.at ?? el.at };
    return { ...el, attrs, children: [node] };
  }
  return { ...el, attrs, children: children ?? el.children };
}
function applyLibreData(doc, data, previous, context) {
  let places = dataPlaces(doc.body), current2 = accepted(doc, data, places, context, !0), before = previous === null ? { values: new Map(), tables: new Map() } : accepted(doc, previous, places, context, !1).accepted, body = applied(doc.body, { current: current2.accepted, previous: before, rows: places.rows });
  return {
    document: body === doc.body ? doc : { ...doc, body },
    applied: current2.accepted.values.size + current2.accepted.tables.size,
    ignored: current2.ignored
  };
}

var AT_TOLERANCE_SECONDS = LIMITS.clockSkewSeconds, FUTURE_TOLERANCE_SECONDS2 = LIMITS.clockSkewSeconds, MAX_PENDING_FUTURE = 8;
function key(channelId, signer, id) {
  return `${channelId}\0${signer}\0${id}`;
}
function later2(a, b) {
  return a.createdAt > b.createdAt || a.createdAt === b.createdAt && a.eventId > b.eventId;
}
function latest(entries) {
  let best;
  for (let e of entries) (!best || later2(e, best)) && (best = e);
  return best;
}
function callAll(listeners, value) {
  for (let l of [...listeners])
    try {
      l(value);
    } catch (e) {
      console.error("prisme: artifact index listener failed", e);
    }
}
var ArtifactIndex = class {
  entries = new Map();
  data = new Map();
  seen = new Set();
  listeners = new Set();
  commandListeners = new Set();
  now;
  constructor(options = {}) {
    this.now = options.now ?? (() => Math.floor(Date.now() / 1e3));
  }
  ingest(message) {
    if (!this.seen.has(message.id)) {
      this.seen.add(message.id);
      for (let block of extractBlocks(message.content).blocks)
        block.kind === "design" ? this.ingestEntry(message, { kind: "design", value: block.value }) : block.kind === "page" ? this.ingestEntry(message, { kind: "page", value: block.value }) : block.kind === "data" ? this.ingestData(message, block.value) : block.kind === "command" && this.ingestCommand(message, block.value);
    }
  }
  owners(channelId, id) {
    let found = [];
    for (let e of this.entries.values())
      e.channelId === channelId && e.value.header.id === id && found.push(e.owner);
    return found;
  }
  entry(channelId, owner, id) {
    let e = this.entries.get(key(channelId, owner, id));
    if (e !== void 0)
      return e.kind === "design" ? { kind: "design", artifact: this.state(e) } : { kind: "page", page: this.pageState(e) };
  }
  find(channelId, id) {
    let found = [];
    for (let d of this.designs())
      d.channelId === channelId && d.value.header.id === id && found.push(this.state(d));
    return found;
  }
  get(channelId, owner, id) {
    let e = this.entries.get(key(channelId, owner, id));
    return e?.kind === "design" ? this.state(e) : void 0;
  }
  getPage(channelId, owner, id) {
    let e = this.entry(channelId, owner, id);
    return e?.kind === "page" ? e.page : void 0;
  }
  list(channelId) {
    return [...this.entries.values()].filter((e) => e.channelId === channelId).sort((a, b) => later2(a, b) ? -1 : later2(b, a) ? 1 : 0).map((e) => e.kind === "design" ? { kind: "design", ...this.state(e) } : { kind: "page", ...this.pageState(e) });
  }
  subscribe(listener) {
    return this.listeners.add(listener), () => {
      this.listeners.delete(listener);
    };
  }
  subscribeCommands(listener) {
    return this.commandListeners.add(listener), () => {
      this.commandListeners.delete(listener);
    };
  }
  designs() {
    return [...this.entries.values()].filter((e) => e.kind === "design");
  }
  ingestEntry(message, block) {
    let { header } = block.value, k = key(message.channelId, message.signer, header.id), current2 = this.entries.get(k), incoming = { createdAt: message.createdAt, eventId: message.id };
    if (!(!current2 || header.version > current2.value.header.version || header.version === current2.value.header.version && later2(incoming, current2))) return;
    let base = { channelId: message.channelId, owner: message.signer, eventId: message.id, createdAt: message.createdAt };
    this.entries.set(k, block.kind === "design" ? { ...base, kind: "design", value: block.value } : { ...base, kind: "page", value: block.value }), this.notify({ channelId: message.channelId, owner: message.signer, id: header.id });
  }
  ingestData(message, value) {
    let k = key(message.channelId, message.signer, value.id), incoming = { value, eventId: message.id, signer: message.signer, createdAt: message.createdAt }, limit = this.now() + FUTURE_TOLERANCE_SECONDS2, entries = [...this.data.get(k) ?? [], incoming], best = latest(entries.filter((e) => e.createdAt <= limit)), future = entries.filter((e) => e.createdAt > limit).sort((a, b) => a.createdAt - b.createdAt).slice(0, MAX_PENDING_FUTURE), kept2 = best ? [best, ...future] : future;
    if (!kept2.includes(incoming)) return;
    let before = this.find(message.channelId, value.id).filter((a) => this.allowedSigners(a).includes(message.signer)).map((a) => ({ a, eventId: a.data?.eventId }));
    this.data.set(k, kept2);
    for (let { a, eventId } of before)
      this.get(a.channelId, a.owner, a.id)?.data?.eventId !== eventId && this.notify({ channelId: a.channelId, owner: a.owner, id: a.id });
  }
  ingestCommand(message, command) {
    if (!this.entries.has(key(message.channelId, message.signer, command.id))) return;
    let event = { command, channelId: message.channelId, owner: message.signer, createdAt: message.createdAt };
    callAll(this.commandListeners, event);
  }
  allowedSigners(a) {
    return [a.owner, ...a.design.value.header.sources ?? []];
  }
  state(d) {
    let id = d.value.header.id, state = {
      id,
      channelId: d.channelId,
      owner: d.owner,
      design: { value: d.value, eventId: d.eventId, createdAt: d.createdAt }
    }, limit = this.now() + FUTURE_TOLERANCE_SECONDS2, candidates = [];
    for (let signer of this.allowedSigners({ owner: d.owner, design: { value: d.value } }))
      for (let e of this.data.get(key(d.channelId, signer, id)) ?? []) e.createdAt <= limit && candidates.push(e);
    let best = latest(candidates);
    if (best) {
      let at2 = best.value.at > best.createdAt + AT_TOLERANCE_SECONDS ? best.createdAt : best.value.at;
      state.data = { ...best, value: { ...best.value, at: at2 } };
    }
    return state;
  }
  pageState(e) {
    return {
      id: e.value.header.id,
      channelId: e.channelId,
      owner: e.owner,
      page: { value: e.value, eventId: e.eventId, createdAt: e.createdAt }
    };
  }
  notify(change) {
    callAll(this.listeners, change);
  }
};

var FRESHNESS_SECONDS = LIMITS.clockSkewSeconds, MARK_TTL_SECONDS = 5, MIN_INTERVAL_SECONDS = 60, MAX_OPENS_PER_CHANNEL = 3;
function key2(channelId, owner, id) {
  return `${channelId}\0${owner}\0${id}`;
}
function current(index, channelId, owner, id) {
  let entry = index.entry(channelId, owner, id);
  if (entry === void 0) return;
  let { header, eventId, createdAt } = entry.kind === "design" ? { header: entry.artifact.design.value.header, eventId: entry.artifact.design.eventId, createdAt: entry.artifact.design.createdAt } : { header: entry.page.page.value.header, eventId: entry.page.page.eventId, createdAt: entry.page.page.createdAt };
  return { channelId, owner, id, for: header.for, eventId, createdAt };
}
function installAutoOpen(deps) {
  let { index, source, requestOpen, startedAt } = deps, now = deps.now ?? (() => Math.floor(Date.now() / 1e3)), handled = new Set(), marks = new Map(), lastOpen = new Map(), channelOpens = new Map(), recent = (createdAt) => {
    let t2 = now();
    return createdAt > startedAt && createdAt >= t2 - FRESHNESS_SECONDS && createdAt <= t2 + FRESHNESS_SECONDS;
  }, addressedToViewer = (artifact) => {
    let viewer = source.viewerPubkey();
    return viewer !== void 0 && artifact.for === viewer;
  }, open = (artifact) => {
    let k = key2(artifact.channelId, artifact.owner, artifact.id), t2 = now(), last = lastOpen.get(k);
    if (last !== void 0 && t2 - last < MIN_INTERVAL_SECONDS) return;
    let opens = (channelOpens.get(artifact.channelId) ?? []).filter((at2) => t2 - at2 < MIN_INTERVAL_SECONDS);
    if (opens.length >= MAX_OPENS_PER_CHANNEL) {
      channelOpens.set(artifact.channelId, opens);
      return;
    }
    channelOpens.set(artifact.channelId, [...opens, t2]), lastOpen.set(k, t2);
    let shared = index.owners(artifact.channelId, artifact.id).length > 1;
    shared || marks.set(k, t2);
    let opened = !1;
    try {
      opened = requestOpen({
        target: shared ? artifactTarget(artifact.id) : artifactTarget(artifact.id, artifact.owner),
        channelId: artifact.channelId
      });
    } catch (error) {
      console.error("prisme: automatic panel open failed", error);
    }
    opened || marks.delete(k);
  }, unsubscribeChanges = index.subscribe((change) => {
    let artifact = current(index, change.channelId, change.owner, change.id);
    if (!artifact) return;
    let seen = `${artifact.eventId}\0${artifact.id}`;
    handled.has(seen) || (handled.add(seen), recent(artifact.createdAt) && addressedToViewer(artifact) && open(artifact));
  }), unsubscribeCommands = index.subscribeCommands((event) => {
    if (event.command.action !== "open" || !recent(event.createdAt)) return;
    let artifact = current(index, event.channelId, event.owner, event.command.id);
    artifact && addressedToViewer(artifact) && open(artifact);
  });
  return {
    wasAutoOpened: (channelId, owner, id) => {
      let k = key2(channelId, owner, id), markedAt = marks.get(k);
      return marks.delete(k), markedAt !== void 0 && now() - markedAt <= MARK_TTL_SECONDS;
    },
    dispose: () => {
      unsubscribeChanges(), unsubscribeCommands();
    }
  };
}

var MESSAGE_KINDS = [9, 40002], PAGE_LIMIT = 100, MAX_PAGES = 10;
function fromRow(row3) {
  if (!(row3.edited || row3.editId !== void 0 || row3.signerId !== void 0))
    return {
      id: row3.id,
      channelId: row3.channelId,
      signer: row3.authorId,
      createdAt: row3.createdAt,
      content: row3.sourceContent ?? row3.content
    };
}
function channelOf(event) {
  let h = event.tags.filter((t2) => t2[0] === "h");
  return h.length === 1 ? h[0]?.[1] : void 0;
}
var HEX64 = /^[0-9a-f]{64}$/;
function attributedToAnother(event) {
  let actor = event.tags.find((t2) => t2[0] === "actor" && HEX64.test(t2[1] ?? ""))?.[1];
  if (actor !== void 0) return actor !== event.pubkey;
  let [name, value] = event.tags[0] ?? [];
  return name === "p" && value !== void 0 && HEX64.test(value) && value !== event.pubkey && event.tags.some((t2) => t2[0] === "h");
}
function fromEvent(event) {
  if (!MESSAGE_KINDS.includes(event.kind)) return;
  let channelId = channelOf(event);
  if (!channelId || attributedToAnother(event)) return;
  let content = event.content;
  if (event.kind === 40002)
    try {
      let body = JSON.parse(content);
      if (typeof body == "object" && body !== null && !Array.isArray(body)) {
        let inner = body.content;
        typeof inner == "string" && (content = inner);
      }
    } catch {
    }
  return { id: event.id, channelId, signer: event.pubkey, createdAt: event.created_at, content };
}
function cursorOf(events, relayCount, live) {
  let sorted = events.filter((e) => !live.has(e.id)).sort((a, b) => b.created_at - a.created_at || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)), last = sorted[Math.min(relayCount, sorted.length) - 1];
  return last && { createdAt: last.created_at, eventId: last.id };
}
function createRelaySource(ctx) {
  let session = () => ctx.relay.snapshot().session ?? void 0;
  return {
    session,
    viewerPubkey: () => ctx.relay.snapshot().viewer,
    loadedMessages: (channelId) => {
      let messages = [];
      for (let row3 of session()?.channels.window(channelId).rows ?? []) {
        let m = fromRow(row3);
        m && messages.push(m);
      }
      return messages;
    },
    readPage: async (channelId, before) => {
      let s = session();
      if (!s) return { messages: [], hasMore: !1, eventIds: [] };
      let filter = {
        kinds: MESSAGE_KINDS,
        "#h": [channelId],
        limit: PAGE_LIMIT,
        ...before ? { until: before.createdAt, before_id: before.eventId } : {}
      }, live = new Set(), stopLive = s.subscribeLive((batch) => {
        for (let e of batch.events) live.add(e.id);
      }, { replay: !0 }), page;
      try {
        page = await s.readPage([filter]);
      } finally {
        stopLive();
      }
      let messages = [];
      for (let event of page.events) {
        let m = fromEvent(event);
        m && m.channelId === channelId && messages.push(m);
      }
      let oldest = cursorOf(page.events, page.relayCount, live);
      return {
        messages,
        hasMore: page.relayCount >= PAGE_LIMIT,
        eventIds: page.events.map((e) => e.id),
        ...oldest ? { oldest } : {}
      };
    },
    subscribe: (listener) => {
      let seen = new Set(), current2, unsubscribeLive = () => {
      }, attach = () => {
        let s = session();
        s !== current2 && (unsubscribeLive(), unsubscribeLive = () => {
        }, current2 = s, s && (unsubscribeLive = s.subscribeLive((batch) => {
          for (let event of batch.events) {
            let m = fromEvent(event);
            if (!(!m || seen.has(m.id))) {
              seen.add(m.id);
              try {
                listener(m);
              } catch (e) {
                console.error("prisme: relay listener failed", e);
              }
            }
          }
        }, { replay: !0 })));
      };
      attach();
      let unsubscribeRelay = ctx.relay.subscribe(attach);
      return () => {
        unsubscribeRelay(), unsubscribeLive(), current2 = void 0;
      };
    }
  };
}
async function loadHistory(index, source, channelId, until, maxPages = MAX_PAGES, before) {
  let pages = 0, oldest = before, exhausted = !1, seen = new Set();
  for (; !until() && pages < maxPages; ) {
    let page = await source.readPage(channelId, oldest);
    pages += 1;
    for (let m of page.messages) index.ingest(m);
    let fresh = !1;
    for (let id of page.eventIds)
      seen.has(id) || (fresh = !0, seen.add(id));
    if (page.oldest && (oldest = page.oldest), !page.hasMore) {
      exhausted = !0;
      break;
    }
    if (!fresh) {
      console.warn("prisme: history page brought no new event, reading stopped", channelId);
      break;
    }
  }
  return oldest === void 0 ? { pages, exhausted } : { pages, exhausted, oldest };
}

var R = null, Activity, Children, Component, Fragment, Profiler, PureComponent, StrictMode, Suspense, act, cache, cacheSignal, captureOwnerStack, cloneElement, createContext, createElement, createRef, forwardRef, isValidElement, lazy, memo, startTransition, unstable_useCacheRefresh, use, useActionState, useCallback, useContext, useDebugValue, useDeferredValue, useEffect, useEffectEvent, useId, useImperativeHandle, useInsertionEffect, useLayoutEffect, useMemo, useOptimistic, useReducer, useRef, useState, useSyncExternalStore, useTransition, version;
function setHostReact(react) {
  if (react === null || typeof react != "object" || typeof react.createElement != "function")
    throw new Error("[prisme] ctx.react is missing");
  let r = react;
  R = r, Activity = r.Activity, Children = r.Children, Component = r.Component, Fragment = r.Fragment, Profiler = r.Profiler, PureComponent = r.PureComponent, StrictMode = r.StrictMode, Suspense = r.Suspense, act = r.act, cache = r.cache, cacheSignal = r.cacheSignal, captureOwnerStack = r.captureOwnerStack, cloneElement = r.cloneElement, createContext = r.createContext, createElement = r.createElement, createRef = r.createRef, forwardRef = r.forwardRef, isValidElement = r.isValidElement, lazy = r.lazy, memo = r.memo, startTransition = r.startTransition, unstable_useCacheRefresh = r.unstable_useCacheRefresh, use = r.use, useActionState = r.useActionState, useCallback = r.useCallback, useContext = r.useContext, useDebugValue = r.useDebugValue, useDeferredValue = r.useDeferredValue, useEffect = r.useEffect, useEffectEvent = r.useEffectEvent, useId = r.useId, useImperativeHandle = r.useImperativeHandle, useInsertionEffect = r.useInsertionEffect, useLayoutEffect = r.useLayoutEffect, useMemo = r.useMemo, useOptimistic = r.useOptimistic, useReducer = r.useReducer, useRef = r.useRef, useState = r.useState, useSyncExternalStore = r.useSyncExternalStore, useTransition = r.useTransition, version = r.version;
}

var REFRESH_REOPEN_MS = 3e4, SEND_TIMEOUT_MS = 3e4, SKEW_MS = LIMITS.clockSkewSeconds * 1e3, PUBKEY = /^[0-9a-f]{64}$/i;
function key3(channelId, signer, pageEventId) {
  return `${channelId}\0${signer.toLowerCase()}\0${pageEventId}`;
}
function earlier(a, b) {
  return a.createdAt < b.createdAt || a.createdAt === b.createdAt && a.eventId < b.eventId;
}
function statusAt(send, nowMs) {
  return send.status === "sending" && nowMs - send.atMs >= SEND_TIMEOUT_MS ? "failed" : send.status;
}
function createAnswerStore(deps) {
  let read2 = new Map(), seen = new Set(), local = new Map(), listeners = new Set(), nextToken = 0;
  function notify() {
    for (let listener of [...listeners])
      try {
        listener();
      } catch (e) {
        console.error("prisme-libre: answer store listener failed", e);
      }
  }
  function believed(answer, nowMs) {
    return answer.createdAt * 1e3 <= nowMs + SKEW_MS;
  }
  function remember(k, answer) {
    if (seen.has(answer.eventId)) return !1;
    seen.add(answer.eventId);
    let list = read2.get(k) ?? [];
    return list.push(answer), read2.set(k, list), !0;
  }
  function readOf(page, viewer) {
    return (read2.get(key3(page.channelId, viewer, page.eventId)) ?? []).filter((a) => a.id === page.id && a.version === page.version);
  }
  function localOf(page, viewer) {
    return local.get(key3(page.channelId, viewer, page.eventId));
  }
  function oldest(answers, nowMs) {
    let best;
    for (let a of answers) {
      if (best === void 0) {
        best = a;
        continue;
      }
      let aBelieved = believed(a, nowMs), bestBelieved = believed(best, nowMs);
      (aBelieved !== bestBelieved ? aBelieved : earlier(a, best)) && (best = a);
    }
    return best;
  }
  function newest(answers, nowMs) {
    let best;
    for (let a of answers) {
      if (best === void 0) {
        best = a;
        continue;
      }
      let aBelieved = believed(a, nowMs), bestBelieved = believed(best, nowMs);
      (aBelieved !== bestBelieved ? aBelieved : earlier(best, a)) && (best = a);
    }
    return best;
  }
  function decisionFor(page, viewer, nowMs) {
    let first = oldest(readOf(page, viewer).filter((a) => a.value !== REFRESH_VALUE), nowMs);
    if (first !== void 0) return { value: first.value, status: "sent" };
    let mine = localOf(page, viewer)?.decision;
    return mine === void 0 ? void 0 : { value: mine.value, status: statusAt(mine, nowMs) };
  }
  function refreshLockedFor(page, viewer, nowMs, drawn) {
    let mine = localOf(page, viewer)?.refresh;
    return mine !== void 0 && mine.dataEventId === drawn && statusAt(mine, nowMs) !== "failed" && nowMs - mine.atMs < REFRESH_REOPEN_MS ? !0 : readOf(page, viewer).some((a) => a.value === REFRESH_VALUE && a.dataEventId === drawn && believed(a, nowMs) && nowMs - a.heldFromMs < REFRESH_REOPEN_MS);
  }
  function latestFor(page, viewer, nowMs) {
    let decided = decisionFor(page, viewer, nowMs);
    if (decided?.status === "failed") return decided;
    let answers = readOf(page, viewer), last = newest(answers, nowMs), sends = localOf(page, viewer), lastDecision = sends?.decision, refresh = sends?.refresh, mine = refresh !== void 0 && (lastDecision === void 0 || refresh.token > lastDecision.token) ? refresh : lastDecision, readWins = last !== void 0 && (mine === void 0 || believed(last, nowMs) && last.createdAt * 1e3 >= mine.atMs || mine.eventId !== void 0 && answers.some((a) => a.eventId === mine.eventId)), value = readWins ? last?.value : mine?.value;
    if (value !== void 0)
      return value !== REFRESH_VALUE ? decisionFor(page, viewer, nowMs) : readWins || mine === void 0 ? { value, status: "sent" } : { value, status: statusAt(mine, nowMs) };
  }
  return {
    ingest(message) {
      if (seen.has(message.id)) return;
      let marker = parseAnswerMarker(message.content);
      if (marker === null) return;
      let answer = {
        eventId: message.id,
        createdAt: message.createdAt,
        heldFromMs: Math.min(message.createdAt * 1e3, deps.nowMs()),
        id: marker.id,
        version: marker.version,
        value: marker.value,
        dataEventId: marker.dataEventId
      };
      remember(key3(message.channelId, message.signer, marker.pageEventId), answer) && notify();
    },
    decision(page) {
      let viewer = deps.viewer();
      return viewer === void 0 ? void 0 : decisionFor(page, viewer, deps.nowMs());
    },
    latest(page) {
      let viewer = deps.viewer();
      return viewer === void 0 ? void 0 : latestFor(page, viewer, deps.nowMs());
    },
    refreshLocked(page, nowMs, drawnDataEventId) {
      let viewer = deps.viewer();
      return viewer !== void 0 && refreshLockedFor(page, viewer, nowMs, drawnDataEventId);
    },
    send(page, value, dataEventId) {
      let viewer = deps.viewer();
      if (viewer === void 0) return "no-viewer";
      let nowMs = deps.nowMs(), kind = value === REFRESH_VALUE ? "refresh" : "decision";
      if (kind === "refresh") {
        if (refreshLockedFor(page, viewer, nowMs, dataEventId)) return "locked";
      } else {
        let current2 = decisionFor(page, viewer, nowMs);
        if (current2 !== void 0 && current2.status !== "failed") return "locked";
      }
      let k = key3(page.channelId, viewer, page.eventId), sends = local.get(k) ?? {};
      local.set(k, sends);
      let token = ++nextToken, text2;
      try {
        text2 = answerMessageText({ id: page.id, version: page.version, value, pageEventId: page.eventId, dataEventId });
      } catch (e) {
        console.error("prisme-libre: answer not sent, malformed field", e);
      }
      if (text2 === void 0 || !PUBKEY.test(page.owner))
        return sends[kind] = { value, status: "failed", atMs: nowMs, token, dataEventId }, notify(), null;
      let session = deps.session();
      if (sends[kind] = { value, status: session === void 0 ? "failed" : "sending", atMs: nowMs, token, dataEventId }, notify(), session === void 0) return null;
      let message = {
        channelId: page.channelId,
        text: text2,
        recipients: [page.owner.toLowerCase()],
        references: [],
        attachments: [],
        picks: {}
      }, settle = (eventId) => {
        let current2 = sends[kind], own = current2 !== void 0 && current2.token === token;
        own && (sends[kind] = eventId === void 0 ? { ...current2, status: "failed" } : { ...current2, status: "sent", eventId });
        let kept2 = eventId !== void 0 && remember(k, {
          eventId,
          createdAt: Math.floor(nowMs / 1e3),
          heldFromMs: nowMs,
          id: page.id,
          version: page.version,
          value,
          dataEventId
        });
        (own || kept2) && notify();
      }, published;
      try {
        published = deps.publish(session, message);
      } catch (e) {
        return console.error("prisme-libre: answer not sent", e), settle(void 0), null;
      }
      return published.then(
        (eventId) => {
          settle(eventId);
        },
        (e) => {
          console.error("prisme-libre: answer not sent", e), settle(void 0);
        }
      ), null;
    },
    subscribe(listener) {
      return listeners.add(listener), () => {
        listeners.delete(listener);
      };
    }
  };
}

var DATA_KEPT = 16, DATA_PENDING = 8, MAX_TIMER_MS = 2147483647;
function key4(channelId, signer, id) {
  return `${channelId}\0${signer}\0${id}`;
}
function later3(a, b) {
  return a.createdAt > b.createdAt || a.createdAt === b.createdAt && a.id > b.id;
}
function believableAtMs(message) {
  return (message.createdAt - LIMITS.clockSkewSeconds) * 1e3;
}
function createDataStore(deps) {
  let buckets = new Map(), seen = new Set(), listeners = new Map(), timer = null;
  function notify(touched) {
    for (let [listener, page] of [...listeners])
      if (!(page !== null && !touched.has(page)))
        try {
          listener();
        } catch (e) {
          console.error("prisme-libre: data store listener failed", e);
        }
  }
  function settle(bucket, nowMs) {
    let still = [];
    for (let message of bucket.pending) (believableAtMs(message) <= nowMs ? bucket.believable : still).push(message);
    let moved = still.length < bucket.pending.length;
    return bucket.pending = still, bucket.believable.sort((a, b) => later3(a, b) ? -1 : later3(b, a) ? 1 : 0), bucket.believable.length = Math.min(bucket.believable.length, DATA_KEPT), bucket.pending.sort((a, b) => later3(b, a) ? -1 : later3(a, b) ? 1 : 0), bucket.pending.length = Math.min(bucket.pending.length, DATA_PENDING), moved;
  }
  function arm() {
    let atMs = null;
    for (let bucket of buckets.values()) {
      let first = bucket.pending[0];
      first !== void 0 && (atMs === null || believableAtMs(first) < atMs) && (atMs = believableAtMs(first));
    }
    if (timer !== null && timer.atMs === atMs || (timer !== null && deps.clearTimeout(timer.handle), timer = null, atMs === null)) return;
    timer = { handle: deps.setTimeout(ring, Math.min(MAX_TIMER_MS, Math.max(0, atMs - deps.nowMs()))), atMs };
  }
  function ring() {
    timer = null;
    let nowMs = deps.nowMs(), moved = new Set();
    for (let [k, bucket] of buckets) settle(bucket, nowMs) && moved.add(k);
    arm(), moved.size > 0 && notify(moved);
  }
  return {
    ingest(message) {
      if (seen.has(message.id)) return;
      seen.add(message.id);
      let block = readLibreData(message.content);
      if (block === null) return;
      let k = key4(message.channelId, message.signer, block.id), bucket = buckets.get(k) ?? { believable: [], pending: [] };
      buckets.set(k, bucket);
      let kept2 = {
        id: message.id,
        signer: message.signer,
        createdAt: message.createdAt,
        content: message.content
      }, moved = settle(bucket, deps.nowMs());
      bucket.pending.push(kept2), settle(bucket, deps.nowMs()), arm(), (moved || bucket.believable.includes(kept2) || bucket.pending.includes(kept2)) && notify( new Set([k]));
    },
    choice(page, nowMs) {
      let bucket = buckets.get(key4(page.channelId, page.signer, page.id)), messages = bucket === void 0 ? [] : [...bucket.believable, ...bucket.pending];
      return pickLibreData(page, messages, Math.floor(nowMs / 1e3));
    },
    subscribe(listener, page) {
      return listeners.set(listener, page === void 0 ? null : key4(page.channelId, page.signer, page.id)), () => {
        listeners.delete(listener);
      };
    }
  };
}

var ADVISED_PAIRS_MAX = 64, ADVISED_NAME = /^[a-z0-9][a-z0-9-]{0,63}$/, TEXT_CHUNK_UNITS = 32, HEX_CHUNK_CHARS = 4e3, DESIGN_BYTES_MAX = 1024 * 1024, TOKENS_CHARS_MAX = 64 * 1024, DESIGN_FONTS_MAX = 16, THEME_LABEL_MAX = 40, FONT_FAMILY = /^[A-Za-z0-9 -]{1,64}$/, DESIGN_NAME = /^[a-z0-9][a-z0-9-]{0,39}$/, FONT_WEIGHT = /^[1-9][0-9]{0,2}( [1-9][0-9]{0,2})?$/, FINGERPRINT = /^[0-9a-f]{12}$/, DIGEST = /^[0-9a-f]{64}$/, TEXT_CHUNK = /^(0|[1-9][0-9]{0,4})(,(0|[1-9][0-9]{0,4}))*$/, HEX_CHUNK = /^[0-9a-f]+$/, IMAGE_TYPES = new Set(["png", "jpeg", "gif", "webp", "svg"]), FONT_STYLES = new Set(["normal", "italic"]), SLASH4 = 47;
function hasForbiddenChar(text2) {
  for (let char of text2)
    if (isForbiddenCodePoint(char.codePointAt(0) ?? -1)) return !0;
  return !1;
}
function isRawStyleText(text2) {
  if (text2.includes("<!--") || text2.includes("-->")) return !1;
  for (let i = text2.indexOf("<"); i >= 0; i = text2.indexOf("<", i + 1)) {
    let next = text2.charCodeAt(i + 1), letter = next >= 65 && next <= 90 || next >= 97 && next <= 122;
    if (next === SLASH4 || letter) return !1;
  }
  return !0;
}
function isSafeTokens(tokens) {
  return !hasForbiddenChar(tokens) && isRawStyleText(tokens) && checkCss(tokens, "sheet") === null;
}
function isRecord(value) {
  return typeof value == "object" && value !== null && !Array.isArray(value);
}
function readText(chunks) {
  if (!Array.isArray(chunks)) return null;
  let text2 = "";
  for (let chunk of chunks) {
    if (typeof chunk != "string" || !TEXT_CHUNK.test(chunk)) return null;
    let units = chunk.split(",").map(Number);
    if (units.length > TEXT_CHUNK_UNITS || units.some((u) => u > 65535)) return null;
    text2 += String.fromCharCode(...units);
  }
  return text2;
}
function readBytes(chunks) {
  if (!Array.isArray(chunks) || chunks.length === 0) return null;
  let bytes = [];
  for (let chunk of chunks) {
    if (typeof chunk != "string" || !HEX_CHUNK.test(chunk) || chunk.length % 2 !== 0 || chunk.length > HEX_CHUNK_CHARS) return null;
    for (let i = 0; i < chunk.length; i += 2) bytes.push(Number.parseInt(chunk.slice(i, i + 2), 16));
  }
  return Uint8Array.from(bytes);
}
function isSafeSvg(bytes) {
  let text2;
  try {
    text2 = new TextDecoder("utf-8", { fatal: !0, ignoreBOM: !0 }).decode(bytes);
  } catch {
    return !1;
  }
  return checkDesignSvg(text2).length === 0;
}
function readLinks(links) {
  if (!isRecord(links) || !Array.isArray(links.sites)) return null;
  let sites = [];
  for (let chunks of links.sites) {
    let site = readText(chunks);
    if (site === null || !isPlainHost(site)) return null;
    sites.push(site);
  }
  return links.mode === "sites" ? { mode: "sites", sites } : (links.mode === "all" || links.mode === "none") && sites.length === 0 ? { mode: links.mode } : null;
}
function readEmbeddedDesign(embedded) {
  if (!isRecord(embedded)) return null;
  let name = embedded.name === void 0 ? void 0 : readText(embedded.name);
  if (name === null || name !== void 0 && !DESIGN_NAME.test(name)) return null;
  let budget = { chars: 0, fonts: 0, weight: 0 }, tokens = readTokens(embedded.tokens, budget), fonts = readFonts(embedded.fonts, budget);
  if (tokens === null || fonts === null || !Array.isArray(embedded.images)) return null;
  let themes;
  if (embedded.themes !== void 0 && (tokens !== "" || fonts.length > 0 || (themes = readThemes(embedded.themes, budget) ?? void 0, themes === void 0)))
    return null;
  let { weight } = budget, images = [], names = new Set();
  for (let i of embedded.images) {
    if (!isRecord(i)) return null;
    let bytes = readBytes(i.hex), name2 = readText(i.name), { type } = i;
    if (bytes === null || name2 === null || !isImageName(name2) || names.has(name2) || typeof type != "string" || !isImageType(type) || (weight += bytes.length, weight > DESIGN_BYTES_MAX) || type === "svg" && !isSafeSvg(bytes)) return null;
    names.add(name2), images.push({ name: name2, type, bytes });
  }
  let links = embedded.links === void 0 ? void 0 : readLinks(embedded.links);
  if (links === null) return null;
  let { fingerprint, digest } = embedded;
  if (fingerprint === void 0 != (digest === void 0) || fingerprint !== void 0 && (typeof fingerprint != "string" || !FINGERPRINT.test(fingerprint) || typeof digest != "string" || !DIGEST.test(digest) || !digest.startsWith(fingerprint)))
    return null;
  let common = embedded.common === void 0 ? void 0 : readText(embedded.common);
  if (common === null || common !== void 0 && (themes === void 0 || common.length > TOKENS_CHARS_MAX || !isSafeTokens(common)))
    return null;
  let advised = embedded.advised === void 0 ? void 0 : readAdvised(embedded.advised);
  if (advised === null) return null;
  let first = themes?.[0];
  return {
    ...name === void 0 ? {} : { name },
    tokens: first?.tokens ?? tokens,
    fonts: first?.fonts ?? fonts,
    images,
    ...links === void 0 ? {} : { links },
    ...fingerprint === void 0 ? {} : { fingerprint },
    ...typeof digest == "string" ? { digest } : {},
    ...themes === void 0 ? {} : { themes },
    ...common === void 0 ? {} : { common },
    ...advised === void 0 ? {} : { advised }
  };
}
function readAdvised(chunks) {
  let text2 = readText(chunks);
  if (text2 === null) return null;
  if (text2 === "") return [];
  let lines = text2.split(`
`);
  if (lines.length > ADVISED_PAIRS_MAX) return null;
  let pairs = [];
  for (let line of lines) {
    let [t2 = "", b = "", ...rest] = line.split(" ");
    if (rest.length > 0 || !ADVISED_NAME.test(t2) || !ADVISED_NAME.test(b)) return null;
    pairs.push([t2, b]);
  }
  return pairs;
}
function readTokens(chunks, budget) {
  let tokens = readText(chunks);
  return tokens === null ? null : (budget.chars += tokens.length, budget.chars <= TOKENS_CHARS_MAX && isSafeTokens(tokens) ? tokens : null);
}
function readFonts(list, budget) {
  if (!Array.isArray(list) || (budget.fonts += list.length, budget.fonts > DESIGN_FONTS_MAX)) return null;
  let fonts = [];
  for (let f of list) {
    if (!isRecord(f)) return null;
    let bytes = readBytes(f.hex), family = readText(f.family), { weight: fontWeight, style } = f;
    if (bytes === null || family === null || !FONT_FAMILY.test(family) || typeof fontWeight != "string" || !FONT_WEIGHT.test(fontWeight) || typeof style != "string" || !FONT_STYLES.has(style) || (budget.weight += bytes.length, budget.weight > DESIGN_BYTES_MAX)) return null;
    fonts.push({ family, weight: fontWeight, style: style === "italic" ? "italic" : "normal", bytes });
  }
  return fonts;
}
function isThemeLabel(label) {
  return label.length >= 1 && label.length <= THEME_LABEL_MAX && label.trim() === label && !/[\t\n]/.test(label) && !hasForbiddenChar(label);
}
function readThemes(list, budget) {
  if (!Array.isArray(list) || list.length === 0) return null;
  let themes = [];
  for (let theme2 of list) {
    if (!isRecord(theme2)) return null;
    let name = readText(theme2.name), label = readText(theme2.label);
    if (name === null || !DESIGN_NAME.test(name) || themes.some((t2) => t2.name === name) || label === null || !isThemeLabel(label))
      return null;
    let tokens = readTokens(theme2.tokens, budget), fonts = readFonts(theme2.fonts, budget);
    if (tokens === null || fonts === null) return null;
    themes.push({ name, label, tokens, fonts });
  }
  return themes;
}
function themed(design, name) {
  let theme2 = design.themes?.find((t2) => t2.name === name);
  if (theme2 === void 0) return design;
  let { themes: _themes, ...rest } = design;
  return { ...rest, tokens: theme2.tokens, fonts: theme2.fonts };
}
function isImageType(type) {
  return IMAGE_TYPES.has(type);
}
var BASE64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function base64(bytes) {
  let out = "";
  for (let i = 0; i < bytes.length; i += 3) {
    let a = bytes[i] ?? 0, b = bytes[i + 1] ?? 0, c = bytes[i + 2] ?? 0, n = a << 16 | b << 8 | c;
    out += BASE64.charAt(n >> 18 & 63) + BASE64.charAt(n >> 12 & 63) + (i + 1 < bytes.length ? BASE64.charAt(n >> 6 & 63) : "=") + (i + 2 < bytes.length ? BASE64.charAt(n & 63) : "=");
  }
  return out;
}
function dataUrl(image) {
  return `data:image/${image.type === "svg" ? "svg+xml" : image.type};base64,${base64(image.bytes)}`;
}

var EMBEDDED_DESIGN = {
  name: [
    "101,97,115,121,108,97,98"
  ],
  tokens: [],
  fonts: [],
  images: [
    {
      name: [
        "102,105,111,108,101,45,99,111,110,116,111,117,114"
      ],
      type: "svg",
      hex: [
        "3c73766720786d6c6e733d22687474703a2f2f7777772e77332e6f72672f323030302f737667222077696474683d223337332e3722206865696768743d223434332e36222076696577426f783d223435322e3920313632203337332e37203434332e36223e3c706174682066696c6c3d22233163313033332220643d224d383233203439392e38203634372e38203630332e3034762d32342e34316c3134382e32382d38382e30372d3130332e382d3137352e3634563230322e38346c32322e31352d342e3139763131352e30315a6d2d3139302e382037382e38327632342e34314c343537203439392e38316c3130382e35372d3138362e3134563139382e36356c32322e313420342e3139563331342e394c3438332e3434203439312e35355a6d302030222f3e3c706174682066696c6c3d22233163313033332220643d226d3536352e3537203139382e36352032322e313420342e31387632322e38356c2d32322e31342d332e35345a6d3134382e383620307632332e30366c2d32322e313420332e3536762d32322e34345a6d302030222f3e3c706174682066696c6c3d22233163313033332220643d226d3534312e3136203136352e39372039372e34392031332e38203130302e322d31332e387633322e386c2d39392e39382031362e30352d39372e372d31352e365a6d302030222f3e3c2f7376673e"
      ]
    },
    {
      name: [
        "102,105,111,108,101"
      ],
      type: "svg",
      hex: [
        "3c73766720786d6c6e733d22687474703a2f2f7777772e77332e6f72672f323030302f737667222077696474683d223337332e3722206865696768743d223434332e36222076696577426f783d223435322e3920313632203337332e37203434332e36223e3c646566733e3c636c6970506174682069643d2261223e3c7061746820643d224d35373820333439683537763830682d35375a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2262223e3c7061746820643d226d3538312e3237203432382e32352035332e33342d33362e39342d35362e35382d34312e33345a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2264223e3c7061746820643d224d36333920333136683638763733682d36385a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2265223e3c7061746820643d226d3633392e3737203338382e33342036362e39362d33382e362d32302e34332d33332e36312d34362e35332031342e36325a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2267223e3c7061746820643d224d35373820333330683632763632682d36325a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2268223e3c7061746820643d226d3537382e3033203334392e39372035362e35382034312e333420352e31362d322e3937762d35372e35395a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d226a223e3c7061746820643d224d35373820323931683632763539682d36325a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d226b223e3c7061746820643d226d3633392e3737203239312e33332d36312e37342035382e36342036312e37342d31392e32325a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d226d223e3c7061746820643d224d36333920323434683438763837682d34385a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d226e223e3c7061746820643d224d3633392e3737203239312e33337633392e34326c34362e35332d31342e3632563234342e325a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2270223e3c7061746820643d224d36333920333634683638763932682d36385a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2271223e3c7061746820643d226d373031203435352e343820352e37332d39302e392d36362e39362033382e36397633362e35335a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2273223e3c7061746820643d224d3531312034303368313239763833483531315a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2274223e3c7061746820643d224d3633392e3737203433392e38762d33362e35336c2d3132372e37392038322e3639203132312e32342d33392e39335a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2276223e3c7061746820643d224d353131203434366831323976313234483531315a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2277223e3c7061746820643d226d3630332e3437203437342e33352032392e37352d32382e33322d3132312e32342033392e39336837362e36386c35312e31312038332e3037563435312e325a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2279223e3c7061746820643d224d3633392034343368363376313237682d36335a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d227a223e3c7061746820643d226d3638312e3536203437372e35342d34312e37392d32362e3334763131372e38336c35302e322d38342e38312031312e33322d32342e33382d35372e31382d31352e39375a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2242223e3c7061746820643d224d37303520343237683737763532682d37375a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2243223e3c7061746820643d226d3730352e3436203435362e35372037352e36332032322d37342e30322d35312e35355a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2245223e3c7061746820643d224d3730372033363268373576313137682d37355a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2246223e3c7061746820643d226d3730372e3037203432372e30322037342e30322035312e35352d37302e34382d3131362e34325a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2248223e3c7061746820643d224d36363120343836683637763534682d36375a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2249223e3c7061746820643d226d3732372e3634203438362e34382d33352e342e33312d2e32342e34392d33302e36382035325a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d224b223e3c7061746820643d224d36393220343630683930763237682d39305a6d302030222f3e3c2f636c69",
        "70506174683e3c636c6970506174682069643d224c223e3c7061746820643d226d3732372e3634203438362e34382035332e36352d2e34382d37352e38332d32352e37382d31332e32312032362e35375a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d224e223e3c7061746820643d224d3634352034383668313337763830483634355a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d224f223e3c7061746820643d226d3738312e33203438362d35332e36362e34382d36362e33322035322e382d31362e31392032362e36325a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2251223e3c7061746820643d224d3531342033353968363576313137682d36355a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2252223e3c7061746820643d226d3537342e3738203335392e313420332e32352037302e32382d36332e37352034362e3134222f3e3c2f636c6970506174683e3c6c696e6561724772616469656e742069643d2263222078313d222e3135222078323d22312e3336222079313d2230222079323d223022206772616469656e745472616e73666f726d3d22726f74617465283435202d3135332e3034203834372e3837297363616c652837382e39373134322922206772616469656e74556e6974733d227573657253706163654f6e557365223e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383842384545222f3e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383942384545222f3e3c73746f70206f66667365743d222e3031222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3031222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3032222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3032222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3032222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3033222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3033222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3035222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3035222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223384242304546222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223384242304630222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3038222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3038222073746f702d636f6c6f723d2223384241444630222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223384341444630222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223384341414630222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223384341414631222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223384341394631222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223384441394631222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d222338",
        "4441364631222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384541324632222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384639464632222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223384639464633222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223384639454633222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223393039454633222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223393239344634222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223393239344635222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223393239334635222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223393339334635222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393438464635222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223393438454635222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223393438454636222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d",
        "2223393438434636222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223393638384637222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393638344637222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223393638344637222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223393738334637222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393738334638222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393738304638222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223393838304638222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223394137384639222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223394137384641222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223394137354641222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223394237354641222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223394237324641222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c",
        "6f723d2223394237324642222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223394237314642222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223394337314642222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223394436414643222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223394536414643222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223394536374643222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223394536374644222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223394536364644222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223394636364644222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223413036324644222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223413036324644222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223413135434645222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223413135434646222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223413135424646222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223413235424646222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3735222073746f70",
        "2d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d2231222073746f702d636f6c6f723d2223413235394646222f3e3c2f6c696e6561724772616469656e743e3c6c696e6561724772616469656e742069643d2266222078313d222d2e3033222078323d22312e3131222079313d2230222079323d223022206772616469656e745472616e73666f726d3d22726f74617465283930203137372e3637203439352e3538297363616c652836332e35393632352922206772616469656e74556e6974733d227573657253706163654f6e557365223e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3033222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223383443384542222f3e3c73746f70206f66667365743d222e3035222073746f702d636f6c6f723d2223383543374542222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383543364543222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383543354543222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223383543344543222f3e3c73746f70206f66667365743d222e3038222073746f702d636f6c6f723d2223383643334543222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383643324543222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383842434544222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223384245222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223383942384545222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384242304546222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223384341444630222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384341414631222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223384441394631222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223384541324632222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3336222073746f702d63",
        "6f6c6f723d2223384639464633222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223393039454633222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393239344634222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393239334635222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393438464635222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223393438454636222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393638344637222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223393738334637222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393838304638222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223394137384639222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223394137354641222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223394237324641222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223394337314642222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3734222073",
        "746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3736222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223394436414643222f3e3c73746f70206f66667365743d222e3738222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e3739222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e38222073746f702d636f6c6f723d2223394536374643222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223394536364644222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3832222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3833222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223394636324644222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e3835222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3836222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3837222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223413135434645222f3e3c73746f70206f66667365743d222e3839222073746f702d636f6c6f723d2223413135424646222f3e3c73746f70206f66667365743d222e39222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e3931222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3934222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d2231222073746f702d636f6c6f723d2223413235394646222f3e3c2f6c696e6561724772616469656e743e3c6c696e6561724772616469656e742069643d2269222078313d222e3037222078323d22312e3136222079313d2230222079323d223022206772616469656e745472616e73666f726d3d22726f74617465282d393020353032202d3130362e39297363616c652835352e333036382922206772616469656e74556e6974733d227573657253706163654f6e557365223e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3031222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3032222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3032222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3033222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e3035222073746f702d636f6c6f723d2223383742434544222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383842424544222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3038222073746f702d636f6c6f723d2223383842384545222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223384242314546222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223384242304630222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e313622207374",
        "6f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223384341444630222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384341414631222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384441394631222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223384541324632222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223384639464632222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223384639454633222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223393039414633222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393239344634222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393339334635222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393438464635222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223393438454636222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393638344637222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223393738344637222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393738334638222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393838304638222f3e3c73746f70206f66667365743d222e353522",
        "2073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223394137384639222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223394137354641222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223394237324641222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223394237314642222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223394436444643222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223394536414643222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3734222073746f702d636f6c6f723d2223394536374644222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223394636364644222f3e3c73746f70206f66667365743d222e3736222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e3738222073746f702d636f6c6f723d2223413036324644222f3e3c73746f70206f66667365743d222e3739222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e38222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3832222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3833222073746f702d636f6c6f723d2223413135434645222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223413135424646222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d2231222073746f702d636f6c6f723d2223413235394646222f3e3c2f6c696e6561724772616469656e743e3c6c696e6561724772616469656e742069643d226c222078313d222d2e3035222078323d22312e3536222079313d2230222079323d223022206772616469656e745472616e73666f726d3d22726f74617465282d313335203339302e37322034322e3434297363616c652835322e36323733352922206772616469656e74556e6974733d227573657253706163654f6e557365223e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3033222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223383443384542222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223383443384542222f3e3c73746f70206f66667365743d22",
        "2e3034222073746f702d636f6c6f723d2223383443374542222f3e3c73746f70206f66667365743d222e3035222073746f702d636f6c6f723d2223383543374542222f3e3c73746f70206f66667365743d222e3035222073746f702d636f6c6f723d2223383543364543222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383543354543222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383543344543222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383543344543222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223383643334543222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223383643324543222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223383643324543222f3e3c73746f70206f66667365743d222e3038222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3038222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223383742434544222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223383842424544222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223384245222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383842384545222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383942384545222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223384242314546222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223384242304546222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223384241444630222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384341414630222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384341414631222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384441394631222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d22",
        "2e3233222073746f702d636f6c6f723d2223384541354632222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223384541324632222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223384641324632222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384639464633222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384639454633222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223393239344634222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223393239344635222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223393239334635222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393338464635222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393438464635222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223393438454636222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393638384637222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393638344637222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223393738334637222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223393738334638222f3e3c73746f70206f66667365",
        "743d222e3433222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393738304638222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393838304638222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223394137394639222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223394137384639222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223394137354641222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223394237324641222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223394237324642222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223394337314642222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223394436414643222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223394536374643222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223394536364644222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223394636364644222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223413036324644222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66",
        "667365743d222e3632222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223413135464645222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223413135434645222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223413135434646222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223413135424646222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d2231222073746f702d636f6c6f723d2223413235394646222f3e3c2f6c696e6561724772616469656e743e3c6c696e6561724772616469656e742069643d226f222078313d222d2e3033222078323d22312e3034222079313d2230222079323d223022206772616469656e745472616e73666f726d3d22726f74617465283930203230382e3038203435342e3935297363616c652838302e38393633372922206772616469656e74556e6974733d227573657253706163654f6e557365223e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3033222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223383443384542222f3e3c73746f70206f66667365743d222e3035222073746f702d636f6c6f723d2223383443384542222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383543374542222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383543364543222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223383543354543222f3e3c73746f70206f66667365743d222e3038222073746f702d636f6c6f723d2223383543344543222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383643334543222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383643324543222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223383742434544222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223383842424544222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223383942384545222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223384242304546222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384241444630222f3e3c73746f70",
        "206f66667365743d222e3237222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223384341414631222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223384441394631222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223384541324632222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223384639464632222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223384639454633222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393239344634222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393239334635222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393338464635222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393438454635222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223393438454636222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223393638344637222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223393738334637222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223393738304638222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223393837464638222f3e3c",
        "73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223394137384639222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223394137354641222f3e3c73746f70206f66667365743d222e3734222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3736222073746f702d636f6c6f723d2223394237324641222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223394237314642222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3738222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3739222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e38222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3832222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e3833222073746f702d636f6c6f723d2223394436414643222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3835222073746f702d636f6c6f723d2223394536374643222f3e3c73746f70206f66667365743d222e3836222073746f702d636f6c6f723d2223394536364644222f3e3c73746f70206f66667365743d222e3837222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e3839222073746f702d636f6c6f723d2223394636324644222f3e3c73746f70206f66667365743d222e39222073746f702d636f6c6f723d2223413036324644222f3e3c73746f70206f66667365743d222e3931222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e3931222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3932222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3933222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3934222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3934222073746f702d636f6c6f723d2223413135434645222f3e3c73746f70206f66667365743d222e3935222073746f702d636f6c6f723d2223413135424646222f3e3c73746f70206f66667365743d222e3936222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e3937222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d2231222073746f702d636f6c6f723d2223413235394646222f3e3c2f6c696e6561724772616469656e743e3c6c696e6561724772616469656e742069643d2272222078313d222e3038222078323d22312e3336222079313d2230222079323d223022206772616469656e745472616e73666f726d3d22726f74617465282d3435203837362e3835202d3533382e3134297363616c652838372e30363833332922206772616469656e74556e6974733d227573657253706163654f6e557365223e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3031222073746f702d636f6c6f723d2223383742464544222f",
        "3e3c73746f70206f66667365743d222e3031222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3032222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e3032222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e3032222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e3033222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e3033222073746f702d636f6c6f723d2223383742434544222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223383842424544222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223384245222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3035222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3035222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383942384545222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383942384545222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3038222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3038222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223384242304546222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223384242304630222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223384241444630222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223384341444630222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384341414631222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384341394631222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384441394631222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d222338454134463222",
        "2f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384541324632222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384641324632222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384639464632222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384639464633222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223384639454633222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223393039454633222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223393039414633222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223393239344634222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223393239344635222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223393239334635222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393338464635222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393438464635222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393438454636222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d22233935",
        "38384637222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223393638344637222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223393638344637222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393738334637222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393738334638222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393838304638222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223394137394639222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223394137384639222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223394137384641222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223394137354641222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223394237354641222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223394237324642222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223394237314642222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223394337314642222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d22",
        "23394436444642222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223394436414643222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223394536414643222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223394536374643222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223394536374644222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223394536364644222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223394636364644222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223413036324644222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223413036324644222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223413135434645222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223413135434646222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223413135424646222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d2231222073746f702d636f6c6f723d2223413235394646222f3e3c2f6c696e6561724772616469656e743e3c6c696e6561724772616469656e742069643d2275222078313d222d2e3331222078323d22312e3035222079313d2230222079323d223022206772616469656e745472616e73666f726d3d227472616e736c617465283534312e3231203434342e3631297363616c652839332e39363836342922206772616469656e74556e6974733d227573657253706163654f6e557365223e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223383443384542222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223383543374542222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d",
        "2223383543364542222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223383543364543222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223383543354543222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223383543354543222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223383543344543222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223383643334543222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223383643334543222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223383643324543222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223383643324543222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223383742434544222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223383842434544222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223383842424544222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223383942384545222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223384242304546222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223384242304630222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223384241444630222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223384341444630222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223384341414630222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223384341414631222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c",
        "6f723d2223384441394631222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223384441394631222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223384541324632222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223384639464632222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223384639454633222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223393039454633222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393039414633222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393239344634222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223393239344635222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223393239334635222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393339334635222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223393438464635222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223393438454635222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223393438454636222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3633222073746f702d",
        "636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393438424636222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223393638344637222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223393738344637222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223393738334637222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223393738334638222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223393838304638222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223393838304638222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3734222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3734222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e3736222073746f702d636f6c6f723d2223394137384639222f3e3c73746f70206f66667365743d222e3736222073746f702d636f6c6f723d2223394137384639222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e3738222073746f702d636f6c6f723d2223394137354641222f3e3c73746f70206f66667365743d222e3738222073746f702d636f6c6f723d2223394237354641222f3e3c73746f70206f66667365743d222e3739222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3739222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3739222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e38222073746f702d636f6c6f723d2223394237324641222f3e3c73746f70206f66667365743d222e38222073746f702d636f6c6f723d2223394237324642222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223394237314642222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223394337314642222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3832222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e38322220",
        "73746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3832222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3833222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3833222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223394436444643222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e3835222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e3835222073746f702d636f6c6f723d2223394436414643222f3e3c73746f70206f66667365743d222e3835222073746f702d636f6c6f723d2223394536414643222f3e3c73746f70206f66667365743d222e3836222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e3836222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3837222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3837222073746f702d636f6c6f723d2223394536374643222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223394536374644222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223394636364644222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3839222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3839222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e39222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e39222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e39222073746f702d636f6c6f723d2223394636324644222f3e3c73746f70206f66667365743d222e3931222073746f702d636f6c6f723d2223413036324644222f3e3c73746f70206f66667365743d222e3931222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e3931222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e3932222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3932222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3933222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3933222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3933222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3934222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3934222073746f702d636f6c6f723d2223413135434645222f3e3c73746f70206f66667365743d222e3934222073746f702d636f6c6f723d2223413135434645222f3e3c73746f70206f66667365743d222e3935222073746f702d636f6c6f723d2223413135424646222f3e3c73746f70206f66667365743d222e3935222073746f702d636f6c6f723d2223413235424646222f3e3c73746f70206f66667365743d222e3936222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e3936222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3937222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d2231222073746f702d636f6c6f723d2223413235394646222f3e3c2f6c696e6561724772616469656e743e3c6c696e6561724772616469656e742069643d2278222078313d222d2e3038222078323d22322e31222079313d2230222079323d223022206772616469656e745472616e73666f726d3d22726f7461746528313335203232362e3734203336332e3131297363616c652838312e33393534332922206772616469656e74556e6974733d227573657253706163654f6e557365223e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3033222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223383443384542222f3e3c73746f70206f66667365743d222e3035222073746f702d636f6c6f723d2223383543374542222f3e3c73746f70206f66667365743d222e3035222073746f702d636f6c6f723d2223383543364543222f3e3c73746f70206f66667365743d222e30",
        "36222073746f702d636f6c6f723d2223383543354543222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383543344543222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383643334543222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223383643324543222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3038222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3038222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383742434544222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383842424544222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223383842384545222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223384242304546222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223384241444630222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384341414631222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223384441394631222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384641324632222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384639464633222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223393039454633222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d",
        "222e3235222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223393239344634222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223393239334635222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223393338464635222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223393438464635222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223393438454636222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223393638344637222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223393738334637222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393738304638222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223394137394639222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223394137384641222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223394237354641222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223394237324642222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223394337314642222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223394436414643222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f666673",
        "65743d222e3434222073746f702d636f6c6f723d2223394536374643222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223394536364644222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223394636364644222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223413036324644222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223413135434645222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223413135424646222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d2231222073746f702d636f6c6f723d2223413235394646222f3e3c2f6c696e6561724772616469656e743e3c6c696e6561724772616469656e742069643d2241222078313d222d2e3534222078323d22312e3037222079313d2230222079323d223022206772616469656e745472616e73666f726d3d22726f74617465282d3930203539382e39202d37312e3633297363616c652837372e373135362922206772616469656e74556e6974733d227573657253706163654f6e557365223e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223383443384542222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223383443374542222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223383543364542222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223383543364543222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223383543354543222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223383543344543222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223383543344543222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223383643334543222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223383643324543222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223383643324543222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223383842434544222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223383842424544222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223384245222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d",
        "222e3433222073746f702d636f6c6f723d2223383842384545222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223383942384545222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223384242314546222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223384242304546222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223384241444630222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223384341414630222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223384341414631222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223384441394631222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223384541324632222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223384639464632222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223384639454633222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393039454633222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393139394633222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223393239374634222f3e3c73746f70206f666673",
        "65743d222e3632222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393239344634222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393239344635222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393239334635222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223393438464635222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223393438454636222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223393638344637222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223393738344637222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223393738334638222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3734222073746f702d636f6c6f723d2223393838304638222f3e3c73746f70206f66667365743d222e3734222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3736222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3736222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3738222073746f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e3738222073746f702d636f6c6f723d2223394137384639222f3e3c73746f70206f66667365743d222e3739222073746f702d636f6c6f723d2223394137384641222f3e3c73746f70206f66667365743d222e3739222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3739222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e38222073746f702d636f6c6f723d2223394137354641222f3e3c73746f70206f66667365743d222e38222073746f702d636f6c6f723d2223394237354641222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70",
        "206f66667365743d222e3831222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3832222073746f702d636f6c6f723d2223394237324642222f3e3c73746f70206f66667365743d222e3832222073746f702d636f6c6f723d2223394337314642222f3e3c73746f70206f66667365743d222e3832222073746f702d636f6c6f723d2223394337314642222f3e3c73746f70206f66667365743d222e3833222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3833222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3835222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3835222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3835222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e3836222073746f702d636f6c6f723d2223394436414643222f3e3c73746f70206f66667365743d222e3836222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e3837222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e3837222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223394536374643222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223394536374644222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223394636364644222f3e3c73746f70206f66667365743d222e3839222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3839222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e39222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e39222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e39222073746f702d636f6c6f723d2223394636324644222f3e3c73746f70206f66667365743d222e3931222073746f702d636f6c6f723d2223413036324644222f3e3c73746f70206f66667365743d222e3931222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e3931222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3932222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3932222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3933222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3933222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3933222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3934222073746f702d636f6c6f723d2223413135434645222f3e3c73746f70206f66667365743d222e3934222073746f702d636f6c6f723d2223413135424646222f3e3c73746f70206f66667365743d222e3934222073746f702d636f6c6f723d2223413235424646222f3e3c73746f70206f66667365743d222e3935222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e3935222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3937222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d2231222073746f702d636f6c6f723d2223413235394646222f3e3c2f6c696e6561724772616469656e743e3c6c696e6561724772616469656e742069643d2244222078313d222e3031222078323d22312e3733222079313d2230222079323d223022206772616469656e745472616e73666f726d3d22726f74617465283435202d3136342e363720313036332e3136297363616c652835322e343432322922206772616469656e74556e6974733d227573657253706163654f6e557365223e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383443374542222f3e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383543374542222f3e3c73746f70206f66667365743d222e3031222073746f702d636f6c6f723d2223383543364543222f3e3c73746f70206f66667365743d222e3031222073746f702d636f6c6f723d2223383543354543222f3e3c73746f70206f66667365743d222e3032222073746f702d636f6c6f723d2223383543344543222f3e3c73746f",
        "70206f66667365743d222e3032222073746f702d636f6c6f723d2223383543344543222f3e3c73746f70206f66667365743d222e3032222073746f702d636f6c6f723d2223383643334543222f3e3c73746f70206f66667365743d222e3033222073746f702d636f6c6f723d2223383643324543222f3e3c73746f70206f66667365743d222e3033222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3035222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e3035222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383742434544222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383842424544222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223384245222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3038222073746f702d636f6c6f723d2223383842384545222f3e3c73746f70206f66667365743d222e3038222073746f702d636f6c6f723d2223383942384545222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223384242304546222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223384241444630222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223384341414631222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384341394631222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384441394631222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384541324632222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384641304632222f3e3c73746f",
        "70206f66667365743d222e3231222073746f702d636f6c6f723d2223384639464633222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384639454633222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223393039414633222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223393239344634222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223393239344635222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223393339334635222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223393438464635222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393438454635222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393438454636222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223393638384637222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393738344637222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393738334637222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223393838304638222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393937424639222f3e",
        "3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223394137394639222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223394137384639222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223394237354641222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223394237324642222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223394337314642222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223394436444643222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223394436414643222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223394536414643222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223394536374643222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223394536374644222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223394636364644222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223413036324644222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223413135434645222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223413135424646222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223413235424646222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d2231222073746f702d636f6c6f723d2223413235394646",
        "222f3e3c2f6c696e6561724772616469656e743e3c6c696e6561724772616469656e742069643d2247222078313d222d2e3437222078323d22312e3437222079313d2230222079323d223022206772616469656e745472616e73666f726d3d22726f74617465282d313335203437352e30322036362e36297363616c652836392e35363536342922206772616469656e74556e6974733d227573657253706163654f6e557365223e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223383443384542222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223383443374542222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223383543374542222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223383543364543222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223383543354543222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223383543344543222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223383643334543222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223383643324543222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223383643324543222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223383742434544222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223383842434544222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223384245222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223383842384545222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223384242314546222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223384242304630222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223384241444630222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223384341414631222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223384441394631222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d22233844413846",
        "31222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223384541324632222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223384639464633222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393039454633222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223393239344634222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223393239334635222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223393438464635222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393438454636222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393738344637222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393738334638222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223393738304638222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d222339",
        "3837464638222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223394137394639222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223394137384639222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223394137354641222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223394237324642222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223394337314642222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223394436414643222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223394536374644222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223394536364644222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223413036324644222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3734222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3734222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223413135434645222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223413135424646222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e3736222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3738222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d2231222073746f702d636f6c6f723d22",
        "23413235394646222f3e3c2f6c696e6561724772616469656e743e3c6c696e6561724772616469656e742069643d224a222078313d222d2e3135222078323d22312e3136222079313d2230222079323d223022206772616469656e745472616e73666f726d3d22726f74617465282d3435203937332e3436202d3533382e3635297363616c652836342e35303632332922206772616469656e74556e6974733d227573657253706163654f6e557365223e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223383443384542222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383443374542222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383543374542222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383543364543222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223383543354543222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223383543354543222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223383543344543222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223383543344543222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223383643334543222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223383643334543222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223383643324543222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223383742434544222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223383842434544222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223383842424544222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384245222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223383842384545222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223383942384545222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223383942354545222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c",
        "6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223384242304546222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223384242304630222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223384241444630222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223384341444630222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223384341414631222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223384341394631222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223384441394631222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223384541324632222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223384639464632222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223384639464633222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393039454633222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393139394633222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3437222073746f702d",
        "636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393239344634222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393239344635222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393239334635222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393339334635222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223393338464635222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223393438464635222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393438454636222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223393638344637222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393738344637222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393738334637222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393738334638222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223393738304638222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223393838304638222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393837444638222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e363622207374",
        "6f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223394137384639222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223394137384641222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223394137354641222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223394237354641222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223394237324642222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223394237314642222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223394337314642222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3734222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3734222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e3736222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e3736222073746f702d636f6c6f723d2223394436414643222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3738222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3738222073746f702d636f6c6f723d2223394536374643222f3e3c73746f70206f66667365743d222e3739222073746f702d636f6c6f723d2223394536374644222f3e3c73746f70206f66667365743d222e3739222073746f702d636f6c6f723d2223394636364644222f3e3c73746f70206f66667365743d222e3739222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e38222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e38222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e3832222073746f702d636f6c6f723d2223413036324644222f3e3c73746f70206f66667365743d222e3832222073746f702d636f6c6f723d2223413036314644222f3e3c73746f70206f66667365743d222e3832222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e3833222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3833222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e38",
        "35222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3835222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3835222073746f702d636f6c6f723d2223413135434645222f3e3c73746f70206f66667365743d222e3836222073746f702d636f6c6f723d2223413135434646222f3e3c73746f70206f66667365743d222e3836222073746f702d636f6c6f723d2223413135424646222f3e3c73746f70206f66667365743d222e3837222073746f702d636f6c6f723d2223413235424646222f3e3c73746f70206f66667365743d222e3837222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d2231222073746f702d636f6c6f723d2223413235394646222f3e3c2f6c696e6561724772616469656e743e3c6c696e6561724772616469656e742069643d224d222078313d222e3037222078323d22312e3231222079313d2230222079323d223022206772616469656e745472616e73666f726d3d227472616e736c617465283638362e3935203437332e35297363616c652837382e33323638342922206772616469656e74556e6974733d227573657253706163654f6e557365223e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3031222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3032222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3032222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3033222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e3035222073746f702d636f6c6f723d2223383742434544222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223384245222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3038222073746f702d636f6c6f723d2223383942384545222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223384242304546222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384241444630222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223384341414631222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384441394631222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223384541324632222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384639464632222f3e3c73746f70206f66667365743d222e323822",
        "2073746f702d636f6c6f723d2223384639454633222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223393239344634222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223393239334635222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393338464635222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393438454635222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393638344637222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223393738334637222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393738304638222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223394137384639222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223394137354641222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223394237324641222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223394237314642222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d22",
        "2e3636222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223394436414643222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223394536374643222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223394536364644222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3734222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223394636324644222f3e3c73746f70206f66667365743d222e3736222073746f702d636f6c6f723d2223413036314644222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3738222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3739222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e38222073746f702d636f6c6f723d2223413135434645222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223413135424646222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d2231222073746f702d636f6c6f723d2223413235394646222f3e3c2f6c696e6561724772616469656e743e3c6c696e6561724772616469656e742069643d2250222078313d222d2e3137222078323d22312e35222079313d2230222079323d223022206772616469656e745472616e73666f726d3d22726f7461746528313335203237372e3438203339362e3138297363616c652839312e35313632352922206772616469656e74556e6974733d227573657253706163654f6e557365223e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223383443384542222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223383443374542222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223383543364542222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223383543364543222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223383543354543222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383543344543222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383543344543222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383643334543222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223383643324543222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223383742434544222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223383842434544222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384245222f3e3c73746f70206f66667365743d222e",
        "3138222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223383942384545222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384242314546222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384242304546222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223384341444630222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384341414631222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384341394631222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384441394631222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223384541324632222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223384639464632222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223384639454633222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223393039454633222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f6666736574",
        "3d222e3337222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393239344634222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223393239334635222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223393339334635222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393438464635222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393438454635222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223393438454636222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393638344637222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393738334637222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393738334638222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223393738304638222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223393838304638222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393837444638222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223394137384639222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223394137384641222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223394137354641222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223394237354641222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f6666",
        "7365743d222e3536222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223394237324642222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223394337314642222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223394436414643222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223394536414643222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223394536374644222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223394536364644222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223394636324644222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223413036324644222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223413135434645222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223413135424646222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d2231222073746f702d636f6c6f723d2223413235394646222f3e3c2f6c696e6561724772616469656e743e3c6c696e6561724772616469656e742069643d2253222078313d222d2e3232222078323d22312e3232222079313d2230222079323d223022206772616469656e745472616e73666f726d3d22726f74617465282d3435203830352e3139202d3339392e3533297363616c652838382e34343232332922206772616469656e74556e6974733d227573657253706163654f6e557365223e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223383443384542222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223383543374542222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223383543364542222f3e3c73746f70",
        "206f66667365743d222e3137222073746f702d636f6c6f723d2223383543364543222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223383543354543222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223383543344543222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223383543344543222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223383643334543222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223383643334543222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223383643324543222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223383742434544222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223383842434544222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223383842424544222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223383842384545222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223383942384545222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223384242304546222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223384242304630222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223384241444630222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223384341444630222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223384341414631222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223384341394631222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223384441394631222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223384441374631222f3e3c73",
        "746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223384541324632222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223384541324632222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223384639464632222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223384639464633222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223393039454633222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393239344634222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393239334635222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223393339334635222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223393438464635222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393438454635222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393438454636222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223393538394637222f",
        "3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223393638344637222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223393738344637222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393738334638222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393738304638222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393838304638222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223394137384639222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223394137384641222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223394137354641222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223394237324642222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223394237314642222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223394337314642222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e3734222073746f702d636f6c6f723d2223394436414643222f3e3c73746f70206f66667365743d222e3734222073746f702d636f6c6f723d222339453641",
        "4643222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3736222073746f702d636f6c6f723d2223394536374643222f3e3c73746f70206f66667365743d222e3736222073746f702d636f6c6f723d2223394536374644222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223394636364644222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3738222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3738222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e3739222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e3739222073746f702d636f6c6f723d2223413036324644222f3e3c73746f70206f66667365743d222e3739222073746f702d636f6c6f723d2223413036324644222f3e3c73746f70206f66667365743d222e38222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e38222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3832222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3832222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3832222073746f702d636f6c6f723d2223413135434645222f3e3c73746f70206f66667365743d222e3833222073746f702d636f6c6f723d2223413135434645222f3e3c73746f70206f66667365743d222e3833222073746f702d636f6c6f723d2223413135424646222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223413235424646222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d2231222073746f702d636f6c6f723d2223413235394646222f3e3c2f6c696e6561724772616469656e743e3c2f646566733e3c706174682066696c6c3d22233163313033332220643d224d383233203439392e38203634372e38203630332e3034762d32342e34316c3134382e32382d38382e30372d3130332e382d3137352e3634563230322e38346c32322e31352d342e3139763131352e30315a6d2d3139302e382037382e38327632342e34314c343537203439392e38316c3130382e35372d3138362e3134563139382e36356c32322e313420342e3139563331342e394c3438332e3434203439312e35355a6d302030222f3e3c706174682066696c6c3d22233163313033332220643d226d3536352e3537203139382e36352032322e313420342e31387632322e38356c2d32322e31342d332e35345a6d3134382e383620307632332e30366c2d32322e313420332e3536762d32322e34345a6d302030222f3e3c706174682066696c6c3d22233163313033332220643d226d3534312e3136203136352e39372039372e34392031332e38203130302e322d31332e387633322e386c2d39392e39382031362e30352d39372e372d31352e365a6d302030222f3e3c6720636c69702d706174683d2275726c28236129223e3c6720636c69702d706174683d2275726c28236229223e3c706174682066696c6c3d2275726c282363292220643d226d3630362e3332203332312e36382d36372e34332036372e34332036372e34332036372e34332036372e34332d36372e34335a6d302030222f3e3c2f673e3c2f673e3c6720636c69702d706174683d2275726c28236429223e3c6720636c69702d706174683d2275726c28236529223e3c706174682066696c6c3d2275726c282366292220643d224d3730362e3733203331362e3133682d36362e39367637322e326836362e39365a6d302030222f3e3c2f673e3c2f673e3c6720636c69702d706174683d2275726c28236729223e3c6720636c69702d706174683d2275726c28236829223e3c706174682066696c6c3d2275726c282369292220643d224d3537382e3033203339312e33316836312e3734762d36302e3536682d36312e37345a6d302030222f3e3c2f673e3c2f673e3c6720636c69702d706174683d2275726c28236a29223e3c6720636c69702d706174683d2275726c28236b29223e3c70617468",
        "2066696c6c3d2275726c28236c292220643d226d3630382e39203338302e38342036302e31392d36302e322d36302e322d36302e31382d36302e31382036302e31395a6d302030222f3e3c2f673e3c2f673e3c6720636c69702d706174683d2275726c28236d29223e3c6720636c69702d706174683d2275726c28236e29223e3c706174682066696c6c3d2275726c28236f292220643d224d3638362e33203234342e32682d34362e35337638362e35356834362e35335a6d302030222f3e3c2f673e3c2f673e3c6720636c69702d706174683d2275726c28237029223e3c6720636c69702d706174683d2275726c28237129223e3c706174682066696c6c3d2275726c282372292220643d226d3539342e3332203431302e30332037382e39332037382e39332037382e39332d37382e39332d37382e39332d37382e39335a6d302030222f3e3c2f673e3c2f673e3c6720636c69702d706174683d2275726c28237329223e3c6720636c69702d706174683d2275726c28237429223e3c706174682066696c6c3d2275726c282375292220643d224d3531312e3938203430332e32377638322e3639683132372e3739762d38322e36395a6d302030222f3e3c2f673e3c2f673e3c6720636c69702d706174683d2275726c28237629223e3c6720636c69702d706174683d2275726c28237729223e3c706174682066696c6c3d2275726c282378292220643d226d3730312e3237203530372e35332d3132352e342d3132352e33392d3132352e3338203132352e34203132352e3339203132352e33385a6d302030222f3e3c2f673e3c2f673e3c6720636c69702d706174683d2275726c28237929223e3c6720636c69702d706174683d2275726c28237a29223e3c706174682066696c6c3d2275726c282341292220643d224d3633392e3737203536392e30336836312e3532563434332e3837682d36312e35325a6d302030222f3e3c2f673e3c2f673e3c6720636c69702d706174683d2275726c28234229223e3c6720636c69702d706174683d2275726c28234329223e3c706174682066696c6c3d2275726c282344292220643d226d3734332e3238203338392e322d36332e362036332e362036332e362036332e362036332e362d36332e365a6d302030222f3e3c2f673e3c2f673e3c6720636c69702d706174683d2275726c28234529223e3c6720636c69702d706174683d2275726c28234629223e3c706174682066696c6c3d2275726c282347292220643d226d3734342e3039203531352e35392039352e32312d39352e32332d39352e32312d39352e32322d39352e32332039352e32325a6d302030222f3e3c2f673e3c2f673e3c6720636c69702d706174683d2275726c28234829223e3c6720636c69702d706174683d2275726c28234929223e3c706174682066696c6c3d2275726c28234a292220643d226d3633342e3932203531322e38382035392e35362035392e35372035392e35372d35392e35372d35392e35372d35392e35365a6d302030222f3e3c2f673e3c2f673e3c6720636c69702d706174683d2275726c28234b29223e3c6720636c69702d706174683d2275726c28234c29223e3c706174682066696c6c3d2275726c28234d292220643d224d3639322e3235203436302e32327632362e35376838392e3034762d32362e35375a6d302030222f3e3c2f673e3c2f673e3c6720636c69702d706174683d2275726c28234e29223e3c6720636c69702d706174683d2275726c28234f29223e3c706174682066696c6c3d2275726c282350292220643d224d3832312e3234203532352e3935203731332e3232203431372e3933203630352e3139203532352e39356c3130382e3033203130382e30335a6d302030222f3e3c2f673e3c2f673e3c6720636c69702d706174683d2275726c28235129223e3c6720636c69702d706174683d2275726c28235229223e3c706174682066696c6c3d2275726c282353292220643d226d3435362e3037203431372e33352039302e30382039302e30392039302e312d39302e30392d39302e312d39302e30395a6d302030222f3e3c2f673e3c2f673e3c2f7376673e"
      ]
    },
    {
      name: [
        "108,111,103,111"
      ],
      type: "svg",
      hex: [
        "3c73766720786d6c6e733d22687474703a2f2f7777772e77332e6f72672f323030302f737667222077696474683d223538362e3822206865696768743d223136312e35222076696577426f783d223334362e34203330332e35203538362e38203136312e35223e3c646566733e3c636c6970506174682069643d2261223e3c7061746820643d224d3533322e3134203334372e37356833322e397631302e3638682d33322e395a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2263223e3c7061746820643d224d38363020333437683537763633682d35375a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2264223e3c7061746820643d226d3838342e3037203334372e35372d32342036312e393468372e31356c32312e31382d35352e32332032312e30382035352e323368372e31346c2d32332e392d36312e39345a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2266223e3c7061746820643d224d3932322e3435203334352e363468362e3776392e3434682d362e375a6d302031362e313468362e36327634372e3733682d362e36325a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2268223e3c7061746820643d224d33393320333732683231763238682d32315a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2269223e3c7061746820643d226d3339342e3532203339392e38382031382e37352d31322e39382d31392e392d31342e35345a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d226b223e3c7061746820643d224d34313520333630683234763236682d32345a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d226c223e3c7061746820643d224d3431352e3037203336352e36317632302e32346c32332e35342d31332e35372d372e31382d31312e385a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d226e223e3c7061746820643d224d33393320333635683233763232682d32335a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d226f223e3c7061746820643d226d3339332e3338203337322e33362031392e38392031342e353320312e382d312e3034563336352e365a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2271223e3c7061746820643d224d33393320333531683233763232682d32335a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2272223e3c7061746820643d226d3339332e3338203337322e33362032312e372d362e3735762d31332e38365a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2274223e3c7061746820643d224d34313520333335683137763331682d31375a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2275223e3c7061746820643d224d3431352e3037203335312e37357631332e38366c31362e33362d352e3134563333352e325a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2277223e3c7061746820643d224d34313520333737683234763333682d32345a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2278223e3c7061746820643d224d3431352e3037203339312e317631322e38346c32312e353320352e3520322d33312e39345a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d227a223e3c7061746820643d224d33373020333931683436763330682d34365a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2241223e3c7061746820643d226d3337302e3136203432302e31362034322e36322d31342e303420322e332d322e3138762d31322e38355a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2243223e3c7061746820643d224d33373020343036683436763434682d34365a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2244223e3c7061746820643d224d3337302e3136203432302e31366832362e39356c31372e39362032392e32762d34312e34326c2d31322e373520382e31342031302e34362d392e39355a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2246223e3c7061746820643d224d34313520343035683232763435682d32325a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2247223e3c7061746820643d226d3432392e3736203431372e322d31342e36392d392e32367634312e34316c31372e36352d32392e3820332e39382d382e35372d32302e312d352e36315a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2249223e3c7061746820643d224d34333820333939683237763139682d32375a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d224a223e3c7061746820643d226d3433382e3136203430392e38332032362e353920372e37332d32362e30322d31382e31325a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d224c223e3c7061746820643d224d343338203337",
        "36683237763432682d32375a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d224d223e3c7061746820643d226d3433382e3733203339392e34342032362e30322031382e31322d32342e37372d34302e39315a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d224f223e3c7061746820643d224d34323220343230683234763139682d32345a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2250223e3c7061746820643d226d3433332e3532203432302e34352d2e30392e31372d31302e37382031382e32382032332e33312d31382e35365a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2252223e3c7061746820643d224d34333320343131683332763130682d33325a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2253223e3c7061746820643d226d3433332e3532203432302e34352031322e34342d2e31312031382e38362d2e31362d32362e36362d392e30375a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2255223e3c7061746820643d224d34313620343230683439763239682d34395a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2256223e3c7061746820643d226d3434352e3936203432302e33342d32332e332031382e35362d352e3720392e33352034372e38362d32382e30375a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2258223e3c7061746820643d224d33373020333735683234763432682d32345a6d302030222f3e3c2f636c6970506174683e3c636c6970506174682069643d2259223e3c7061746820643d226d3337302e3937203431362e352032322e342d31362e32312d312e31332d32342e375a6d302030222f3e3c2f636c6970506174683e3c6c696e6561724772616469656e742069643d2262222078313d222e3038222078323d222e3932222079313d2230222079323d223022206772616469656e745472616e73666f726d3d22726f7461746528313830203238342e3038203137362e3535297363616c652833392e31373439382922206772616469656e74556e6974733d227573657253706163654f6e557365223e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3031222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3032222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3032222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e3033222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e3035222073746f702d636f6c6f723d2223383742434544222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383842424544222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223384245222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3038222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383842384545222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383942384545222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223383942354545222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223384242304546222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384242304630222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384241444630222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d222338434144463022",
        "2f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384341414630222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223384341414631222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223384441394631222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223384541354632222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223384541324632222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223384641324632222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223384639464632222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223384639464633222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223393039454633222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393239374634222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393239344634222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393239344635222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393239334635222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393338464635222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223393438454635222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393438454636222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d22233935",
        "38394636222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223393638344637222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223393738334637222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223393738334638222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223393838304638222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3734222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3736222073746f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223394137384639222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223394137384641222f3e3c73746f70206f66667365743d222e3738222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3739222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e38222073746f702d636f6c6f723d2223394137354641222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223394237354641222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3832222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3833222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223394237324642222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223394337314642222f3e3c73746f70206f66667365743d222e3835222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3836222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3837222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3839222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e39222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3931222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e3931222073746f702d636f6c6f723d2223394436414643222f3e3c73746f70206f66667365743d222e3932222073746f702d636f6c6f723d2223394536414643222f3e3c73746f70206f66667365743d222e3933222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e3934222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3934222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3935222073746f702d636f6c6f723d2223394536374644222f3e3c73746f70206f66667365743d222e3936222073746f702d636f6c6f723d2223394536364644222f3e3c73746f70206f66667365743d222e3937222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3938222073746f702d636f6c6f72",
        "3d2223394636354644222f3e3c73746f70206f66667365743d222e3938222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3939222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d2231222073746f702d636f6c6f723d2223394636324644222f3e3c2f6c696e6561724772616469656e743e3c6c696e6561724772616469656e742069643d2265222078313d222e3036222078323d222e3834222079313d2230222079323d223022206772616469656e745472616e73666f726d3d22726f74617465283930203237322e3737203631352e3533297363616c652837392e32363933392922206772616469656e74556e6974733d227573657253706163654f6e557365223e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383643324543222f3e3c73746f70206f66667365743d222e3031222073746f702d636f6c6f723d2223383643324543222f3e3c73746f70206f66667365743d222e3032222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3032222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3033222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3035222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223383742434544222f3e3c73746f70206f66667365743d222e3038222073746f702d636f6c6f723d2223383842434544222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383842424544222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223383842384545222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383942384545222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384242304546222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223384241444630222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223384341444630222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223384341414631222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223384341394631222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223384441394631222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d",
        "2223384441374631222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223384541324632222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223384641324632222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223384639464632222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223384639454633222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223393039454633222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223393239344634222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393239334635222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223393339334635222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393338464635222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393438464635222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393438454636222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e37222073746f702d63",
        "6f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223393638344637222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223393738344637222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223393738334638222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3734222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3736222073746f702d636f6c6f723d2223393738304638222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223393838304638222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3738222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3739222073746f702d636f6c6f723d2223393837444638222f3e3c73746f70206f66667365743d222e38222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3832222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3833222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223394137394639222f3e3c73746f70206f66667365743d222e3835222073746f702d636f6c6f723d2223394137384639222f3e3c73746f70206f66667365743d222e3836222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3837222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223394137354641222f3e3c73746f70206f66667365743d222e3839222073746f702d636f6c6f723d2223394237354641222f3e3c73746f70206f66667365743d222e39222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3931222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3931222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3932222073746f702d636f6c6f723d2223394237324642222f3e3c73746f70206f66667365743d222e3933222073746f702d636f6c6f723d2223394337314642222f3e3c73746f70206f66667365743d222e3934222073746f702d636f6c6f723d2223394337314642222f3e3c73746f70206f66667365743d222e3934222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3935222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3936222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3937222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3938222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3938222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3939222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d2231222073746f702d636f6c6f723d2223394436424643222f3e3c2f6c696e6561724772616469656e743e3c6c696e6561724772616469656e742069643d2267222078313d222e3034222078323d222e3834222079313d2230222079323d223022206772616469656e745472616e73666f726d3d22726f74617465283930203239312e3535203633342e3331297363616c652837392e32363933392922206772616469656e74556e6974733d227573657253706163654f6e557365223e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383543354543222f3e3c73746f70206f66667365743d222e3031222073746f702d636f6c6f723d2223383543354543222f3e3c73746f70206f66667365743d222e3032222073746f702d636f6c6f723d2223383543344543222f3e3c73746f70206f66667365743d222e3032222073746f702d636f6c6f723d2223383643334543222f3e3c73746f70206f66667365743d222e3033222073746f702d636f6c6f723d2223383643324543222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223383643324543222f3e3c73746f70206f66667365743d222e3035222073746f70",
        "2d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3038222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223383742434544222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223383842424544222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223384245222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223383942384545222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384242304546222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384241444630222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384341444630222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223384341414630222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223384341414631222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223384441394631222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223384541324632222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223384639464632222f3e3c73746f70206f66667365743d222e3433222073746f70",
        "2d636f6c6f723d2223384639464633222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393039454633222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223393239344634222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393239334635222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393339334635222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393438464635222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223393438454635222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223393438454636222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223393438424636222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223393638344637222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223393738344637222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223393738334637222f3e3c73746f70206f66667365743d222e3734222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3736222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223393738304638222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3738222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3739222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e38222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e383122",
        "2073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3832222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3833222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e3835222073746f702d636f6c6f723d2223394137384639222f3e3c73746f70206f66667365743d222e3836222073746f702d636f6c6f723d2223394137384641222f3e3c73746f70206f66667365743d222e3837222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e3839222073746f702d636f6c6f723d2223394237354641222f3e3c73746f70206f66667365743d222e39222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3931222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3931222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3932222073746f702d636f6c6f723d2223394237324642222f3e3c73746f70206f66667365743d222e3933222073746f702d636f6c6f723d2223394237314642222f3e3c73746f70206f66667365743d222e3934222073746f702d636f6c6f723d2223394337314642222f3e3c73746f70206f66667365743d222e3934222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3935222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3936222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3937222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3938222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3938222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3939222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d2231222073746f702d636f6c6f723d2223394436424643222f3e3c2f6c696e6561724772616469656e743e3c6c696e6561724772616469656e742069643d226a222078313d222e3135222078323d22312e3336222079313d2230222079323d223022206772616469656e745472616e73666f726d3d22726f74617465283435202d3235392e3638203635322e33297363616c652832372e373534352922206772616469656e74556e6974733d227573657253706163654f6e557365223e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383842384545222f3e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383942384545222f3e3c73746f70206f66667365743d222e3031222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3031222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3032222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3032222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3032222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3033222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3033222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3035222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3035222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223384242304546222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223384242304630222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3038",
        "222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3038222073746f702d636f6c6f723d2223384241444630222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223384341444630222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223384341414630222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223384341414631222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223384341394631222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223384441394631222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384541324632222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384639464632222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223384639464633222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223384639454633222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223393039454633222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223393239344634222f3e3c73746f70206f66667365743d22",
        "2e3237222073746f702d636f6c6f723d2223393239344635222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223393239334635222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223393339334635222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393438464635222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223393438454635222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223393438454636222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223393638384637222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393638344637222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223393638344637222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223393738334637222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393738334638222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393738304638222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223393838304638222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365",
        "743d222e3436222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223394137384639222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223394137384641222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223394137354641222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223394237354641222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223394237324641222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223394237324642222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223394237314642222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223394337314642222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223394436414643222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223394536414643222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223394536374643222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223394536374644222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223394536364644222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223394636364644222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223413036324644222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223413036324644222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66",
        "667365743d222e3635222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223413135434645222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223413135434646222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223413135424646222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223413235424646222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d2231222073746f702d636f6c6f723d2223413235394646222f3e3c2f6c696e6561724772616469656e743e3c6c696e6561724772616469656e742069643d226d222078313d222d2e3033222078323d22312e3131222079313d2230222079323d223022206772616469656e745472616e73666f726d3d22726f746174652839302033322e3837203339332e3937297363616c652832322e333530392922206772616469656e74556e6974733d227573657253706163654f6e557365223e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3033222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223383443384542222f3e3c73746f70206f66667365743d222e3035222073746f702d636f6c6f723d2223383543374542222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383543364543222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383543354543222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223383543344543222f3e3c73746f70206f66667365743d222e3038222073746f702d636f6c6f723d2223383643334543222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383643324543222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383842434544222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223384245222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223383942384545222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384242304546222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f6666736574",
        "3d222e3234222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223384341444630222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384341414631222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223384441394631222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223384541324632222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223384639464633222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223393039454633222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393239344634222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393239334635222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393438464635222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223393438454636222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393638344637222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223393738334637222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393838304638222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66",
        "667365743d222e3633222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223394137384639222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223394137354641222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223394237324641222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223394337314642222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3734222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3736222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223394436414643222f3e3c73746f70206f66667365743d222e3738222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e3739222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e38222073746f702d636f6c6f723d2223394536374643222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223394536364644222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3832222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3833222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223394636324644222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e3835222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3836222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3837222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223413135434645222f3e3c73746f70206f66667365743d222e3839222073746f702d636f6c6f723d2223413135424646222f3e3c73746f70206f66667365743d222e39222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e3931222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3934222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d2231222073746f702d636f6c6f723d2223413235394646222f3e3c2f6c696e6561724772616469656e743e3c6c696e6561724772616469656e742069643d2270222078313d222e3037222078323d22312e3136222079313d2230222079323d223022206772616469656e745472616e73666f726d3d22726f74617465282d3930203339362e3233202d38297363616c652831392e34333735372922206772616469656e74556e6974733d227573657253706163654f6e557365223e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3031222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3032222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3032222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3033222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f6666",
        "7365743d222e3035222073746f702d636f6c6f723d2223383742434544222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383842424544222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3038222073746f702d636f6c6f723d2223383842384545222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223384242314546222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223384242304630222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223384341444630222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384341414631222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384441394631222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223384541324632222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223384639464632222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223384639454633222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223393039414633222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393239344634222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393339334635222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393438464635222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223393438454636222f3e3c73746f7020",
        "6f66667365743d222e3433222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393638344637222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223393738344637222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393738334638222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393838304638222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223394137384639222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223394137354641222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223394237324641222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223394237314642222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223394436444643222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223394536414643222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3734222073746f702d636f6c6f723d2223394536374644222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223394636364644222f3e3c73746f70206f66667365743d222e3736222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e3738222073746f702d636f6c6f723d2223413036324644222f3e3c73746f70206f66667365743d222e3739222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e38222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223413035464645222f3e3c",
        "73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3832222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3833222073746f702d636f6c6f723d2223413135434645222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223413135424646222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d2231222073746f702d636f6c6f723d2223413235394646222f3e3c2f6c696e6561724772616469656e743e3c6c696e6561724772616469656e742069643d2273222078313d222d2e3035222078323d22312e3536222079313d2230222079323d223022206772616469656e745472616e73666f726d3d22726f74617465282d313335203238342e3038203130302e32297363616c652831382e34393538382922206772616469656e74556e6974733d227573657253706163654f6e557365223e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3033222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223383443384542222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223383443384542222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223383443374542222f3e3c73746f70206f66667365743d222e3035222073746f702d636f6c6f723d2223383543374542222f3e3c73746f70206f66667365743d222e3035222073746f702d636f6c6f723d2223383543364543222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383543354543222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383543344543222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383543344543222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223383643334543222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223383643324543222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223383643324543222f3e3c73746f70206f66667365743d222e3038222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3038222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223383742434544222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223383842424544222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223384245222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383842384545222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383942384545222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223384242314546222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223384242304546222f3e",
        "3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223384241444630222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384341414630222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384341414631222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384441394631222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384541354632222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223384541324632222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223384641324632222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384639464633222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384639454633222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223393239344634222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223393239344635222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223393239334635222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393338464635222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393438464635222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223393438454636222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223393438444636",
        "222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393638384637222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393638344637222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223393738334637222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223393738334638222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393738304638222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393838304638222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223394137394639222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223394137384639222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223394137354641222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223394237324641222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223394237324642222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223394337314642222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223394436",
        "424643222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223394436414643222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223394536374643222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223394536364644222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223394636364644222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223413036324644222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223413135464645222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223413135434645222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223413135434646222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223413135424646222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d2231222073746f702d636f6c6f723d2223413235394646222f3e3c2f6c696e6561724772616469656e743e3c6c696e6561724772616469656e742069643d2276222078313d222d2e3033222078323d22312e3034222079313d2230222079323d223022206772616469656e745472616e73666f726d3d22726f746174652839302034332e3536203337392e37297363616c652832382e34333130322922206772616469656e74556e6974733d227573657253706163654f6e557365223e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3033222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223383443384542222f3e3c73746f70206f66667365743d222e3035222073746f702d636f6c6f723d2223383443384542222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383543374542222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383543364543222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223383543354543222f3e3c73746f70206f66667365743d222e3038222073746f702d636f6c6f723d2223383543344543222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383643334543222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383643324543222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223383742434544222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223383842",
        "424544222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223383942384545222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223384242304546222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384241444630222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223384341414631222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223384441394631222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223384541324632222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223384639464632222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223384639454633222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393239344634222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393239334635222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393338464635222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393438454635222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223",
        "393438454636222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223393638344637222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223393738334637222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223393738304638222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223394137384639222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223394137354641222f3e3c73746f70206f66667365743d222e3734222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3736222073746f702d636f6c6f723d2223394237324641222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223394237314642222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3738222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3739222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e38222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3832222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e3833222073746f702d636f6c6f723d2223394436414643222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3835222073746f702d636f6c6f723d2223394536374643222f3e3c73746f70206f66667365743d222e3836222073746f702d636f6c6f723d2223394536364644222f3e3c73746f70206f66667365743d222e3837222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e3839222073746f702d636f6c6f723d2223394636324644222f3e3c73746f70206f66667365743d222e39222073746f702d636f6c6f723d2223413036324644222f3e3c73746f70206f66667365743d222e3931222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e3931222073746f702d636f6c",
        "6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3932222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3933222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3934222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3934222073746f702d636f6c6f723d2223413135434645222f3e3c73746f70206f66667365743d222e3935222073746f702d636f6c6f723d2223413135424646222f3e3c73746f70206f66667365743d222e3936222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e3937222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d2231222073746f702d636f6c6f723d2223413235394646222f3e3c2f6c696e6561724772616469656e743e3c6c696e6561724772616469656e742069643d2279222078313d222e3038222078323d22312e3336222079313d2230222079323d223022206772616469656e745472616e73666f726d3d22726f74617465282d3435203730342e33202d3239342e3037297363616c652833302e36303031352922206772616469656e74556e6974733d227573657253706163654f6e557365223e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3031222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3031222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3032222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e3032222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e3032222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e3033222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e3033222073746f702d636f6c6f723d2223383742434544222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223383842424544222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223384245222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3035222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3035222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383942384545222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383942384545222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3038222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3038222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223384242304546222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223384242304630222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223384241444630222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223384341444630222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f72",
        "3d2223384341434630222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384341414631222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384341394631222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384441394631222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384541324632222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384641324632222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384639464632222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384639464633222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223384639454633222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223393039454633222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223393039414633222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223393239344634222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223393239344635222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223393239334635222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223393339334635222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e3333222073746f702d636f",
        "6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393338464635222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393438464635222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393438454636222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223393638344637222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223393638344637222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393738334637222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393738334638222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393838304638222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223394137394639222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223394137384639222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223394137384641222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e3532222073746f70",
        "2d636f6c6f723d2223394137354641222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223394237354641222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223394237324642222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223394237314642222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223394337314642222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223394436414643222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223394536414643222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223394536374643222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223394536374644222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223394536364644222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223394636364644222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223413036324644222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223413036324644222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223413135434645222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223413135434646222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223413135424646222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e37312220",
        "73746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d2231222073746f702d636f6c6f723d2223413235394646222f3e3c2f6c696e6561724772616469656e743e3c6c696e6561724772616469656e742069643d2242222078313d222d2e3331222078323d22312e3035222079313d2230222079323d223022206772616469656e745472616e73666f726d3d227472616e736c617465283338302e3434203430352e3633297363616c652833332e30323532372922206772616469656e74556e6974733d227573657253706163654f6e557365223e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223383443384542222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223383543374542222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223383543364542222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223383543364543222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223383543354543222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223383543354543222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223383543344543222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223383643334543222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223383643334543222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223383643324543222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223383643324543222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223383742434544222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223383842434544222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223383842424544222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223383942384545222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e33",
        "38222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223384242304546222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223384242304630222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223384241444630222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223384341444630222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223384341414630222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223384341414631222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223384441394631222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223384441394631222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223384541324632222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223384639464632222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223384639454633222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223393039454633222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393039414633222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d",
        "222e3537222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393239344634222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223393239344634222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223393239334635222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393339334635222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223393438464635222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223393438454635222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223393438454636222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393438424636222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223393638344637222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223393738344637222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223393738334637222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223393738334638222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223393838304638222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223393838304638222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3734222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3734222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e3736222073746f702d636f6c6f723d2223394137384639222f3e3c73746f70206f6666",
        "7365743d222e3736222073746f702d636f6c6f723d2223394137384639222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e3738222073746f702d636f6c6f723d2223394137354641222f3e3c73746f70206f66667365743d222e3738222073746f702d636f6c6f723d2223394237354641222f3e3c73746f70206f66667365743d222e3739222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3739222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3739222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e38222073746f702d636f6c6f723d2223394237324641222f3e3c73746f70206f66667365743d222e38222073746f702d636f6c6f723d2223394237324642222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223394237314642222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223394337314642222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3832222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3832222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3832222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3833222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3833222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223394436444643222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e3835222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e3835222073746f702d636f6c6f723d2223394436414643222f3e3c73746f70206f66667365743d222e3835222073746f702d636f6c6f723d2223394536414643222f3e3c73746f70206f66667365743d222e3836222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e3836222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3837222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3837222073746f702d636f6c6f723d2223394536374643222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223394536374644222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223394636364644222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3839222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3839222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e39222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e39222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e39222073746f702d636f6c6f723d2223394636324644222f3e3c73746f70206f66667365743d222e3931222073746f702d636f6c6f723d2223413036324644222f3e3c73746f70206f66667365743d222e3931222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e3931222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e3932222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3932222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3933222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3933222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3933222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3934222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3934222073746f702d636f6c6f723d2223413135434645222f3e3c73746f70206f66667365743d222e3934222073746f702d636f6c6f723d2223413135434645222f3e3c73746f70206f66667365743d222e3935222073746f702d636f6c6f723d2223413135424646222f3e3c73746f70",
        "206f66667365743d222e3935222073746f702d636f6c6f723d2223413235424646222f3e3c73746f70206f66667365743d222e3936222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e3936222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3937222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d2231222073746f702d636f6c6f723d2223413235394646222f3e3c2f6c696e6561724772616469656e743e3c6c696e6561724772616469656e742069643d2245222078313d222d2e3038222078323d22322e31222079313d2230222079323d223022206772616469656e745472616e73666f726d3d22726f7461746528313335203132332e3136203239312e37297363616c652832382e36303634322922206772616469656e74556e6974733d227573657253706163654f6e557365223e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3033222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223383443384542222f3e3c73746f70206f66667365743d222e3035222073746f702d636f6c6f723d2223383543374542222f3e3c73746f70206f66667365743d222e3035222073746f702d636f6c6f723d2223383543364543222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383543354543222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383543344543222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383643334543222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223383643324543222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3038222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3038222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383742434544222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383842424544222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223383842384545222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223384242304546222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223384241444630222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384341414631222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223384441394631222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384541354631222f3e3c7374",
        "6f70206f66667365743d222e3139222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384641324632222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384639464633222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223393039454633222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223393239344634222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223393239334635222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223393338464635222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223393438464635222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223393438454636222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223393638344637222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223393738334637222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393738304638222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223394137394639222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223394137384641222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223394137374641222f3e",
        "3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223394237354641222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223394237324642222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223394337314642222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223394436414643222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223394536374643222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223394536364644222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223394636364644222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223413036324644222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223413135434645222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223413135424646222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d2231222073746f702d636f6c6f723d2223413235394646222f3e3c2f6c696e6561724772616469656e743e3c6c696e6561724772616469656e742069643d2248222078313d222d2e3534222078323d22312e3037222079313d2230222079323d223022206772616469656e745472616e73666f726d3d22726f74617465282d3930203433302e323820342e34297363616c652832372e33313331342922206772616469656e74556e6974733d227573657253706163654f6e557365223e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223383443384542222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223383443374542222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223383543364542222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223383543364543222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223383543354543222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223383543344543222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223383543344543222f3e3c",
        "73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223383643334543222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223383643324543222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223383643324543222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223383842434544222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223383842424544222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223384245222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223383842384545222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223383942384545222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223384242314546222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223384242304546222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223384241444630222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223384341414630222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223384341414631222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223384441394631222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223384541324632222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223384641314632222f3e3c",
        "73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223384639464632222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223384639454633222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393039454633222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393139394633222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223393239374634222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393239344634222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393239344635222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393239334635222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223393438464635222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223393438454636222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223393638344637222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223393738344637222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223393738334638222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3734222073746f702d636f6c6f723d2223393838304638222f3e3c73746f70206f66667365743d222e3734222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223393837464638",
        "222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3736222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3736222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3738222073746f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e3738222073746f702d636f6c6f723d2223394137384639222f3e3c73746f70206f66667365743d222e3739222073746f702d636f6c6f723d2223394137384641222f3e3c73746f70206f66667365743d222e3739222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3739222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e38222073746f702d636f6c6f723d2223394137354641222f3e3c73746f70206f66667365743d222e38222073746f702d636f6c6f723d2223394237354641222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3832222073746f702d636f6c6f723d2223394237324642222f3e3c73746f70206f66667365743d222e3832222073746f702d636f6c6f723d2223394337314642222f3e3c73746f70206f66667365743d222e3832222073746f702d636f6c6f723d2223394337314642222f3e3c73746f70206f66667365743d222e3833222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3833222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3835222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3835222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3835222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e3836222073746f702d636f6c6f723d2223394436414643222f3e3c73746f70206f66667365743d222e3836222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e3837222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e3837222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223394536374643222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223394536374644222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223394636364644222f3e3c73746f70206f66667365743d222e3839222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3839222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e39222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e39222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e39222073746f702d636f6c6f723d2223394636324644222f3e3c73746f70206f66667365743d222e3931222073746f702d636f6c6f723d2223413036324644222f3e3c73746f70206f66667365743d222e3931222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e3931222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3932222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3932222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3933222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3933222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3933222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3934222073746f702d636f6c6f723d22234131",
        "35434645222f3e3c73746f70206f66667365743d222e3934222073746f702d636f6c6f723d2223413135424646222f3e3c73746f70206f66667365743d222e3934222073746f702d636f6c6f723d2223413235424646222f3e3c73746f70206f66667365743d222e3935222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e3935222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3937222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d2231222073746f702d636f6c6f723d2223413235394646222f3e3c2f6c696e6561724772616469656e743e3c6c696e6561724772616469656e742069643d224b222078313d222e3031222078323d22312e3733222079313d2230222079323d223022206772616469656e745472616e73666f726d3d22726f74617465283435202d3236332e3738203732372e3936297363616c652831382e343330382922206772616469656e74556e6974733d227573657253706163654f6e557365223e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383443374542222f3e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383543374542222f3e3c73746f70206f66667365743d222e3031222073746f702d636f6c6f723d2223383543364543222f3e3c73746f70206f66667365743d222e3031222073746f702d636f6c6f723d2223383543354543222f3e3c73746f70206f66667365743d222e3032222073746f702d636f6c6f723d2223383543344543222f3e3c73746f70206f66667365743d222e3032222073746f702d636f6c6f723d2223383543344543222f3e3c73746f70206f66667365743d222e3032222073746f702d636f6c6f723d2223383643334543222f3e3c73746f70206f66667365743d222e3033222073746f702d636f6c6f723d2223383643324543222f3e3c73746f70206f66667365743d222e3033222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3035222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e3035222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383742434544222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383842424544222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223384245222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3038222073746f702d636f6c6f723d2223383842384545222f3e3c73746f70206f66667365743d222e3038222073746f702d636f6c6f723d2223383942384545222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223384242304546222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223384241444630222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d22233843414246",
        "30222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223384341414631222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384341394631222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384441394631222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384541324632222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384639464633222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384639454633222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223393039414633222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223393239344634222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223393239344635222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223393339334635222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223393438464635222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393438454635222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393438454636222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223393638384637222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d22233936",
        "38364637222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393738344637222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393738334637222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223393838304638222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223394137394639222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223394137384639222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223394237354641222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223394237324642222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223394337314642222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223394436444643222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223394436414643222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223394536414643222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223394536374643222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223394536374644222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223394636364644222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223413036324644222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d22",
        "23413036314645222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223413135434645222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223413135424646222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223413235424646222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d2231222073746f702d636f6c6f723d2223413235394646222f3e3c2f6c696e6561724772616469656e743e3c6c696e6561724772616469656e742069643d224e222078313d222d2e3437222078323d22312e3437222079313d2230222079323d223022206772616469656e745472616e73666f726d3d22726f74617465282d313335203331332e3731203130382e3639297363616c652832342e34343838342922206772616469656e74556e6974733d227573657253706163654f6e557365223e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223383443384542222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223383443374542222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223383543374542222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223383543364543222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223383543354543222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223383543344543222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223383643334543222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223383643324543222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223383643324543222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223383742434544222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223383842434544222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223384245222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223383842384545222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f72",
        "3d2223383942354546222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223384242314546222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223384242304630222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223384241444630222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223384341414631222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223384441394631222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223384541324632222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223384639464633222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393039454633222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223393239344634222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223393239334635222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223393438464635222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393438454636222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3533222073746f702d636f",
        "6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393738344637222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393738334638222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223393738304638222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223394137394639222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223394137384639222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223394137354641222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223394237324642222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223394337314642222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223394436414643222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223394536374644222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223394536364644222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e3732222073746f",
        "702d636f6c6f723d2223413036324644222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3734222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3734222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223413135434645222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223413135424646222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e3736222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3738222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d2231222073746f702d636f6c6f723d2223413235394646222f3e3c2f6c696e6561724772616469656e743e3c6c696e6561724772616469656e742069643d2251222078313d222d2e3135222078323d22312e3136222079313d2230222079323d223022206772616469656e745472616e73666f726d3d22726f74617465282d3435203733382e3235202d3239342e3235297363616c652832322e36373037312922206772616469656e74556e6974733d227573657253706163654f6e557365223e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223383443384542222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383443374542222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383543374542222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383543364543222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223383543354543222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223383543354543222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223383543344543222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223383543344543222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223383643334543222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223383643334543222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223383643324543222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223383742434544222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223383842434544222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223383842424544222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384245222f3e3c73746f70206f66667365743d222e3231222073",
        "746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223383842384545222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223383942384545222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223383942354545222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223384242304546222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223384242304630222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223384241444630222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223384341444630222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223384341414631222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223384341394631222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223384441394631222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223384541324632222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223384639464632222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223384639464633222f3e3c73746f70206f66667365743d222e3431",
        "222073746f702d636f6c6f723d2223393039454633222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393139394633222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393239344634222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393239344635222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393239334635222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393339334635222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223393338464635222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223393438464635222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393438454636222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223393638344637222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393738344637222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393738334637222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393738334638222f3e3c73746f70206f66667365",
        "743d222e36222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223393738304638222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223393838304638222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393837444638222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223394137384639222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223394137384641222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223394137354641222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223394237354641222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223394237324642222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223394237314642222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223394337314642222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3734222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3734222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e3736222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e3736222073746f702d636f6c6f723d2223394436414643222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3738222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3738222073746f702d636f6c6f723d2223394536374643222f3e3c73746f70206f66667365743d222e3739222073746f702d636f6c6f723d2223394536374644222f3e3c73746f70206f",
        "66667365743d222e3739222073746f702d636f6c6f723d2223394636364644222f3e3c73746f70206f66667365743d222e3739222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e38222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e38222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e3832222073746f702d636f6c6f723d2223413036324644222f3e3c73746f70206f66667365743d222e3832222073746f702d636f6c6f723d2223413036314644222f3e3c73746f70206f66667365743d222e3832222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e3833222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3833222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3835222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3835222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3835222073746f702d636f6c6f723d2223413135434645222f3e3c73746f70206f66667365743d222e3836222073746f702d636f6c6f723d2223413135434646222f3e3c73746f70206f66667365743d222e3836222073746f702d636f6c6f723d2223413135424646222f3e3c73746f70206f66667365743d222e3837222073746f702d636f6c6f723d2223413235424646222f3e3c73746f70206f66667365743d222e3837222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d2231222073746f702d636f6c6f723d2223413235394646222f3e3c2f6c696e6561724772616469656e743e3c6c696e6561724772616469656e742069643d2254222078313d222e3037222078323d22312e3231222079313d2230222079323d223022206772616469656e745472616e73666f726d3d227472616e736c617465283433312e3636203431352e3738297363616c652832372e35323739362922206772616469656e74556e6974733d227573657253706163654f6e557365223e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3031222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3032222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3032222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3033222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e3034222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e3035222073746f702d636f6c6f723d2223383742434544222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223384245222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3037222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3038222073746f702d636f6c6f723d2223383942384545222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223384242304546222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66",
        "667365743d222e3136222073746f702d636f6c6f723d2223384241444630222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223384341414631222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384441394631222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223384541324632222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384639464632222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223384639454633222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223393239344634222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223393239334635222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393338464635222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393438454635222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393638344637222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223393738334637222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393738304638222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70",
        "206f66667365743d222e3535222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223394137384639222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223394137354641222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223394237324641222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223394237314642222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223394436414643222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223394536374643222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223394536364644222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3734222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223394636324644222f3e3c73746f70206f66667365743d222e3736222073746f702d636f6c6f723d2223413036314644222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3738222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3739222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e38222073746f702d636f6c6f723d2223413135434645222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223413135424646222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d2231222073746f702d636f6c6f723d2223413235394646222f3e3c2f6c696e6561724772616469656e743e3c6c696e6561724772616469656e742069643d2257222078313d222d2e3137222078323d22312e35222079313d2230222079323d223022206772616469656e745472616e73666f726d3d22726f746174652831333520313431203330332e3333297363616c652833322e31363333382922206772616469656e74556e6974733d227573657253706163654f6e557365223e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3036222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3039222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e31222073746f702d636f6c6f723d2223383443384542222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223383443374542222f3e3c73746f70206f66667365743d222e3131222073746f702d636f6c6f723d2223383543364542222f3e3c73746f70206f66667365743d222e3132222073746f702d636f6c6f723d2223383543364543222f3e3c73746f70206f",
        "66667365743d222e3132222073746f702d636f6c6f723d2223383543354543222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383543344543222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383543344543222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383643334543222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223383643324543222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3134222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3135222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223383742434544222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223383842434544222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223384245222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223383942384545222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384142314546222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384242314546222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223384242304546222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223384341444630222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384341414631222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384341394631222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223384441394631222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223384541324632222f3e3c73746f70206f",
        "66667365743d222e3331222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223384639464632222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223384639454633222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223393039454633222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223393239344634222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223393239334635222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223393339334635222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393339324635222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393438464635222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223393438454635222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223393438454636222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393638344637222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393738334637222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393738334638222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223393738304638222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223393838304638222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393837454638222f3e3c7374",
        "6f70206f66667365743d222e35222073746f702d636f6c6f723d2223393837444638222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223394137384639222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223394137384641222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223394137354641222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223394237354641222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223394237324642222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223394337314642222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223394436414643222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223394536414643222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223394536374644222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223394536364644222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223394636324644222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223413036324644222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223413135434645222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223413135424646222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d222341323541464622",
        "2f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d2231222073746f702d636f6c6f723d2223413235394646222f3e3c2f6c696e6561724772616469656e743e3c6c696e6561724772616469656e742069643d225a222078313d222d2e3232222078323d22312e3232222079313d2230222079323d223022206772616469656e745472616e73666f726d3d22726f74617465282d3435203637392e31202d3234352e3337297363616c652833312e30383330312922206772616469656e74556e6974733d227573657253706163654f6e557365223e3c73746f70206f66667365743d2230222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3133222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223383443394542222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223383443384542222f3e3c73746f70206f66667365743d222e3136222073746f702d636f6c6f723d2223383543374542222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223383543364542222f3e3c73746f70206f66667365743d222e3137222073746f702d636f6c6f723d2223383543364543222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223383543354543222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223383543344543222f3e3c73746f70206f66667365743d222e3138222073746f702d636f6c6f723d2223383543344543222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223383643334543222f3e3c73746f70206f66667365743d222e3139222073746f702d636f6c6f723d2223383643334543222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223383643324543222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e32222073746f702d636f6c6f723d2223383643314543222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223383643304544222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3231222073746f702d636f6c6f723d2223383742464544222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e3232222073746f702d636f6c6f723d2223383742454544222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223383742444544222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223383742434544222f3e3c73746f70206f66667365743d222e3233222073746f702d636f6c6f723d2223383842434544222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223383842424544222f3e3c73746f70206f66667365743d222e3234222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223383842414545222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223383842394545222f3e3c73746f70206f66667365743d222e3235222073746f702d636f6c6f723d2223383842384545222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223383942384545222f3e3c73746f70206f66667365743d222e3236222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223383942374545222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223383942364545222f3e3c73746f70206f66667365743d222e3237222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223383942354546222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223384142344546222f3e3c73746f70206f66667365743d222e3238222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223384142334546222f3e3c73746f70206f66667365743d222e3239222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223384142324546222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223384142314546",
        "222f3e3c73746f70206f66667365743d222e33222073746f702d636f6c6f723d2223384242304546222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223384242304630222f3e3c73746f70206f66667365743d222e3331222073746f702d636f6c6f723d2223384241464630222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223384241454630222f3e3c73746f70206f66667365743d222e3332222073746f702d636f6c6f723d2223384241444630222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223384341444630222f3e3c73746f70206f66667365743d222e3333222073746f702d636f6c6f723d2223384341434630222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223384341424630222f3e3c73746f70206f66667365743d222e3334222073746f702d636f6c6f723d2223384341414631222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223384341394631222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223384441394631222f3e3c73746f70206f66667365743d222e3335222073746f702d636f6c6f723d2223384441384631222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3336222073746f702d636f6c6f723d2223384441374631222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3337222073746f702d636f6c6f723d2223384441364631222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223384541354631222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3338222073746f702d636f6c6f723d2223384541344632222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223384541334632222f3e3c73746f70206f66667365743d222e3339222073746f702d636f6c6f723d2223384541324632222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223384541324632222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e34222073746f702d636f6c6f723d2223384641314632222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223384641304632222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223384639464632222f3e3c73746f70206f66667365743d222e3431222073746f702d636f6c6f723d2223384639464633222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223393039454633222f3e3c73746f70206f66667365743d222e3432222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393039444633222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393039434633222f3e3c73746f70206f66667365743d222e3433222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393039424633222f3e3c73746f70206f66667365743d222e3434222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393139414633222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393139394634222f3e3c73746f70206f66667365743d222e3435222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393139384634222f3e3c73746f70206f66667365743d222e3436222073746f702d636f6c6f723d2223393139374634222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393239364634222f3e3c73746f70206f66667365743d222e3437222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393239354634222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393239344634222f3e3c73746f70206f66667365743d222e3438222073746f702d636f6c6f723d2223393239334635222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d2223393339334635222f3e3c73746f70206f66667365743d222e3439222073746f702d636f6c6f723d222339",
        "3339324635222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393339314635222f3e3c73746f70206f66667365743d222e35222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223393339304635222f3e3c73746f70206f66667365743d222e3531222073746f702d636f6c6f723d2223393438464635222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393438454635222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393438454636222f3e3c73746f70206f66667365743d222e3532222073746f702d636f6c6f723d2223393438444636222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3533222073746f702d636f6c6f723d2223393438434636222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393538424636222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3534222073746f702d636f6c6f723d2223393538414636222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223393538394636222f3e3c73746f70206f66667365743d222e3535222073746f702d636f6c6f723d2223393538394637222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393538384637222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3536222073746f702d636f6c6f723d2223393638374637222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393638364637222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3537222073746f702d636f6c6f723d2223393638354637222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223393638344637222f3e3c73746f70206f66667365743d222e3538222073746f702d636f6c6f723d2223393738344637222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393738334638222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e3539222073746f702d636f6c6f723d2223393738324638222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393738314638222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393738304638222f3e3c73746f70206f66667365743d222e36222073746f702d636f6c6f723d2223393838304638222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3631222073746f702d636f6c6f723d2223393837464638222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223393837454638222f3e3c73746f70206f66667365743d222e3632222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393837444639222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393937434639222f3e3c73746f70206f66667365743d222e3633222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223393937424639222f3e3c73746f70206f66667365743d222e3634222073746f702d636f6c6f723d2223393937414639222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223393937394639222f3e3c73746f70206f66667365743d222e3635222073746f702d636f6c6f723d2223394137384639222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223394137384641222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223394137374641222f3e3c73746f70206f66667365743d222e3636222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223394137364641222f3e3c73746f70206f66667365743d222e3637222073746f702d636f6c6f723d2223394137354641222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d2223394237344641222f3e3c73746f70206f66667365743d222e3638222073746f702d636f6c6f723d",
        "2223394237334641222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223394237334641222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223394237324642222f3e3c73746f70206f66667365743d222e3639222073746f702d636f6c6f723d2223394237314642222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223394337314642222f3e3c73746f70206f66667365743d222e37222073746f702d636f6c6f723d2223394337304642222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223394336464642222f3e3c73746f70206f66667365743d222e3731222073746f702d636f6c6f723d2223394336454642222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3732222073746f702d636f6c6f723d2223394436444642222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223394436434643222f3e3c73746f70206f66667365743d222e3733222073746f702d636f6c6f723d2223394436424643222f3e3c73746f70206f66667365743d222e3734222073746f702d636f6c6f723d2223394436414643222f3e3c73746f70206f66667365743d222e3734222073746f702d636f6c6f723d2223394536414643222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223394536394643222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3735222073746f702d636f6c6f723d2223394536384643222f3e3c73746f70206f66667365743d222e3736222073746f702d636f6c6f723d2223394536374643222f3e3c73746f70206f66667365743d222e3736222073746f702d636f6c6f723d2223394536374644222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223394636364644222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3737222073746f702d636f6c6f723d2223394636354644222f3e3c73746f70206f66667365743d222e3738222073746f702d636f6c6f723d2223394636344644222f3e3c73746f70206f66667365743d222e3738222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e3739222073746f702d636f6c6f723d2223394636334644222f3e3c73746f70206f66667365743d222e3739222073746f702d636f6c6f723d2223413036324644222f3e3c73746f70206f66667365743d222e3739222073746f702d636f6c6f723d2223413036324644222f3e3c73746f70206f66667365743d222e38222073746f702d636f6c6f723d2223413036314645222f3e3c73746f70206f66667365743d222e38222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223413036304645222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223413035464645222f3e3c73746f70206f66667365743d222e3831222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3832222073746f702d636f6c6f723d2223413135454645222f3e3c73746f70206f66667365743d222e3832222073746f702d636f6c6f723d2223413135444645222f3e3c73746f70206f66667365743d222e3832222073746f702d636f6c6f723d2223413135434645222f3e3c73746f70206f66667365743d222e3833222073746f702d636f6c6f723d2223413135434645222f3e3c73746f70206f66667365743d222e3833222073746f702d636f6c6f723d2223413135424646222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223413235424646222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223413235414646222f3e3c73746f70206f66667365743d222e3834222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d222e3838222073746f702d636f6c6f723d2223413235394646222f3e3c73746f70206f66667365743d2231222073746f702d636f6c6f723d2223413235394646222f3e3c2f6c696e6561724772616469656e743e3c2f646566733e3c7061746820643d224d3534332e3532203339382e3834762d31352e31683231762d31302e3331682d33322e33387633362e30386833332e3739762d31302e36375a6d302030222f3e3c6720636c69702d706174683d2275726c28236129223e3c706174682066696c6c3d2275726c282362292220643d224d3536352e3035203335382e3433762d31302e3638682d33322e39317631302e36385a6d302030222f3e3c2f673e3c7061746820643d224d3630322e3032203339382e3371332e32362d312e393320352e31362d352e3333",
        "74312e392d372e36332d312e392d372e36336131342031342030203020302d352e31362d352e3334712d332e32372d312e39342d372e33332d312e39342d342e303520302d372e333620312e39346131342031342030203020302d352e3220352e3334712d312e3920332e342d312e3920372e363374312e3920372e363320352e3220352e333420372e333620312e393420372e33332d312e39346d372e323320362e3236712d3320332d362e393720342e3539742d382e373320312e3539712d362e383920302d31322e34352d332e3335742d382e37332d392e31382d332e31382d31322e383820332e31382d31322e383861323420323420302030203120382e37332d392e313871352e35362d332e33352031322e34352d332e333520342e3736203020382e373320312e353961323120323120302030203120362e393720342e3539762d342e39356831302e38357634382e3335682d31302e38355a6d31372e393120342e3332762d31312e303271362e383920322e37332031302e383520322e373320322e3437203020332e39332d312e313520312e34352d312e313420312e34352d332e363120302d312e38362d312e35342d332e33362d312e35352d312e352d342e39382d332e38382d342e39352d332e33352d372e36382d362e3438742d322e37332d372e373271302d372e303620342e35382d31302e363820342e35392d332e36312031312e37342d332e363220332e3937203020382e343720312e34317631302e38366132332032332030203020302d342e33372d312e3831712d322e32352d2e36362d342e312d2e36362d322e343720302d342e303220312e30312d312e353420312e30322d312e353420332e3035203020312e3520312e343120322e393120312e343120312e3420342e353920332e3861373320373320302030203120352e3620342e353420323020323020302030203120332e373520342e373671312e353920322e373820312e353920362e3133203020372e31352d342e32382031302e3954363338203431302e3735712d352e313120302d31302e38352d312e38366d34372e33382e35342d31392e32332d34382e32376831312e35356c31332e35392033352e34372031332e33322d33352e34376831312e36354c363830203432342e36682d31325a6d33352e32392d36352e30336831302e39347636352e3131682d31302e39345a6d34392e38352035332e3971332e32362d312e393320352e31362d352e333374312e392d372e36332d312e392d372e36336131342031342030203020302d352e31362d352e3334712d332e32372d312e39342d372e33332d312e39342d342e303520302d372e333620312e39346131342031342030203020302d352e3220352e3334712d312e3920332e342d312e3920372e363374312e3920372e363320352e3220352e333420372e333620312e393420372e33332d312e39346d372e323320362e3236712d3320332d362e393720342e3539742d382e373320312e35396132332e362032332e362030203020312d32312e31382d31322e3533712d332e31382d352e38322d332e31382d31322e383874332e31382d31322e38386132332e362032332e362030203020312032312e31382d31322e353371342e3736203020382e373320312e353961323120323120302030203120362e393720342e3539762d342e39356831302e38357634382e3335483736362e395a6d35322e36332d362e323671332e332d312e393420352e322d352e33346131352e342031352e3420302030203020312e392d372e363371302d342e32342d312e392d372e36332d312e392d332e342d352e322d352e3334742d372e33372d312e39342d372e333220312e39346131342031342030203020302d352e313720352e3334712d312e383920332e342d312e3920372e36332e303120342e323320312e3920372e363320312e3920332e3420352e313720352e333420332e323620312e393420372e333220312e393474372e33372d312e39346d2d33322e372031312e32762d36352e316831302e37377632312e3771332d3320362e39372d342e3620332e39372d312e353820382e37342d312e353820362e383820302031322e343420332e333574382e373320392e313863332e313820352e383220332e313820382e313720332e31382031322e3838713020372e30352d332e31382031322e38382d332e313820352e38322d382e373320392e31372d352e353620332e33362d31322e343420332e33366132332032332030203020312d382e37342d312e35392032302e352032302e352030203020312d362e39372d342e353976342e39345a6d36332e33392030682d372e3934762d372e393468372e39345a6d302030222f3e3c6720636c69702d706174683d2275726c28236329223e3c6720636c69702d706174683d2275726c28236429223e3c706174682066696c6c3d2275726c282365292220643d224d3931362e3632203334372e3537682d35362e35357636312e39346835362e35355a6d302030222f3e3c2f673e3c2f673e3c6720636c69702d706174683d2275726c28236629223e3c706174682066696c6c3d2275726c282367292220643d224d3932392e3136203334352e3634682d362e37317636332e383768362e375a6d302030222f3e3c2f673e3c7061746820643d224d3437392e3437203432352e3032203431372e39203436312e33762d382e35386c35322e31312d33302e39352d3336",
        "2e34372d36312e3733762d33392e33386c372e37382d312e34387634302e34335a6d2d36372e30362032372e3776382e35386c2d36312e35362d33362e32384c333839203335392e3631762d34302e34336c372e373820312e34387633392e33386c2d33362e36352036322e30385a6d302030222f3e3c7061746820643d226d3338302e3432203330372e372033342e323620342e38352033352e32322d342e38367631312e35336c2d33352e313420352e36352d33342e33342d352e34395a6d302030222f3e3c6720636c69702d706174683d2275726c28236829223e3c6720636c69702d706174683d2275726c28236929223e3c706174682066696c6c3d2275726c28236a292220643d226d3430332e3332203336322e34322d32332e372032332e372032332e372032332e372032332e372d32332e375a6d302030222f3e3c2f673e3c2f673e3c6720636c69702d706174683d2275726c28236b29223e3c6720636c69702d706174683d2275726c28236c29223e3c706174682066696c6c3d2275726c28236d292220643d224d3433382e3631203336302e3437682d32332e35347632352e33386832332e35345a6d302030222f3e3c2f673e3c2f673e3c6720636c69702d706174683d2275726c28236e29223e3c6720636c69702d706174683d2275726c28236f29223e3c706174682066696c6c3d2275726c282370292220643d224d3339332e3338203338362e396832312e37762d32312e33682d32312e375a6d302030222f3e3c2f673e3c2f673e3c6720636c69702d706174683d2275726c28237129223e3c6720636c69702d706174683d2275726c28237229223e3c706174682066696c6c3d2275726c282373292220643d226d3430342e3233203338332e32322032312e31352d32312e31362d32312e31352d32312e31352d32312e31362032312e31355a6d302030222f3e3c2f673e3c2f673e3c6720636c69702d706174683d2275726c28237429223e3c6720636c69702d706174683d2275726c28237529223e3c706174682066696c6c3d2275726c282376292220643d224d3433312e3433203333352e32682d31362e33367633302e346831362e33365a6d302030222f3e3c2f673e3c2f673e3c6720636c69702d706174683d2275726c28237729223e3c6720636c69702d706174683d2275726c28237829223e3c706174682066696c6c3d2275726c282379292220643d226d3339392e31203339332e34372032372e37342032372e37342032372e37342d32372e37342d32372e37342d32372e37345a6d302030222f3e3c2f673e3c2f673e3c6720636c69702d706174683d2275726c28237a29223e3c6720636c69702d706174683d2275726c28234129223e3c706174682066696c6c3d2275726c282342292220643d224d3337302e3136203339312e317632392e30366834342e3931762d32392e30375a6d302030222f3e3c2f673e3c2f673e3c6720636c69702d706174683d2275726c28234329223e3c6720636c69702d706174683d2275726c28234429223e3c706174682066696c6c3d2275726c282345292220643d226d3433362e37203432372e37342d34342e30382d34342e30372d34342e30372034342e30372034342e30372034342e30375a6d302030222f3e3c2f673e3c2f673e3c6720636c69702d706174683d2275726c28234629223e3c6720636c69702d706174683d2275726c28234729223e3c706174682066696c6c3d2275726c282348292220643d224d3431352e3037203434392e33356832312e3633762d34332e3938682d32312e36325a6d302030222f3e3c2f673e3c2f673e3c6720636c69702d706174683d2275726c28234929223e3c6720636c69702d706174683d2275726c28234a29223e3c706174682066696c6c3d2275726c28234b292220643d224d3435312e3435203338362e3135203432392e31203430382e356c32322e33352032322e33362032322e33362d32322e33365a6d302030222f3e3c2f673e3c2f673e3c6720636c69702d706174683d2275726c28234c29223e3c6720636c69702d706174683d2275726c28234d29223e3c706174682066696c6c3d2275726c28234e292220643d226d3435312e3734203433302e35372033332e34362d33332e34372d33332e34362d33332e34362d33332e34372033332e34375a6d302030222f3e3c2f673e3c2f673e3c6720636c69702d706174683d2275726c28234f29223e3c6720636c69702d706174683d2275726c28235029223e3c706174682066696c6c3d2275726c282351292220643d226d3431332e3337203432392e36322032302e39332032302e39332032302e39342d32302e39332d32302e39342d32302e39335a6d302030222f3e3c2f673e3c2f673e3c6720636c69702d706174683d2275726c28235229223e3c6720636c69702d706174683d2275726c28235329223e3c706174682066696c6c3d2275726c282354292220643d224d3433332e3532203431312e313176392e33346833312e33762d392e33345a6d302030222f3e3c2f673e3c2f673e3c6720636c69702d706174683d2275726c28235529223e3c6720636c69702d706174683d2275726c28235629223e3c706174682066696c6c3d2275726c282357292220643d226d3437382e3836203433342e32322d33372e39372d33372e39372d33372e39372033372e39362033372e39372033372e39375a6d302030222f3e3c2f673e3c2f673e3c6720636c69702d706174683d2275",
        "726c28235829223e3c6720636c69702d706174683d2275726c28235929223e3c706174682066696c6c3d2275726c28235a292220643d226d3335302e3532203339362e30352033312e36362033312e36362033312e36362d33312e36362d33312e36362d33312e36375a6d302030222f3e3c2f673e3c2f673e3c2f7376673e"
      ]
    }
  ],
  links: {
    mode: "all",
    sites: []
  },
  fingerprint: "32fb1c3645a2",
  digest: "32fb1c3645a2a1e5d8243f210c4c7786d3f0adbf899a5383f94d1df38f9ed084",
  themes: [
    {
      name: [
        "108,105,109,101"
      ],
      label: [
        "76,105,109,101"
      ],
      tokens: [
        "47,42,32,65,110,99,105,101,110,115,32,110,111,109,115,32,100,117,32,80,97,99,107,32,101,97,115,121,108,97,98,32",
        "40,65,68,82,32,48,48,48,54,41,44,32,97,106,111,117,116,233,115,32,97,118,97,110,116,32,108,101,115,32,106,101",
        "116,111,110,115,32,100,101,32,99,104,97,113,117,101,32,116,104,232,109,101,32,112,97,114,32,108,97,32,102,97,98,114",
        "105,99,97,116,105,111,110,32,40,101,116,32,112,97,114,32,108,101,32,80,108,117,103,105,110,10,32,32,32,100,101,118",
        "97,110,116,32,117,110,32,116,104,232,109,101,32,97,106,111,117,116,233,32,112,97,114,32,108,101,32,108,101,99,116,101",
        "117,114,44,32,65,68,82,32,48,48,48,55,41,32,58,32,117,110,101,32,112,97,103,101,32,233,99,114,105,116,101,32",
        "97,118,101,99,32,101,117,120,32,115,39,97,102,102,105,99,104,101,32,100,97,110,115,32,116,111,117,115,32,108,101,115",
        "32,116,104,232,109,101,115,46,32,83,101,117,108,32,102,105,99,104,105,101,114,10,32,32,32,113,117,105,32,108,101,115",
        "32,100,233,102,105,110,105,116,46,32,76,101,115,32,99,111,117,108,101,117,114,115,32,113,117,101,32,108,97,32,99,104",
        "97,114,116,101,32,100,39,69,97,115,121,108,97,98,32,100,105,116,32,102,105,120,101,115,32,40,98,108,97,110,99,44",
        "32,105,110,100,105,103,111,44,32,116,101,120,116,101,115,32,115,117,114,32,102,111,110,100,32,115,111,109,98,114,101,44",
        "32,99,105,101,108,44,32,118,105,111,108,101,116,44,10,32,32,32,108,97,118,97,110,100,101,44,32,100,233,103,114,97",
        "100,233,32,99,114,105,115,116,97,108,41,32,103,97,114,100,101,110,116,32,108,101,117,114,32,118,97,108,101,117,114,32",
        "100,39,69,97,115,121,108,97,98,32,100,97,110,115,32,116,111,117,115,32,108,101,115,32,116,104,232,109,101,115,32,58",
        "32,117,110,32,108,111,103,111,32,112,111,115,233,32,115,117,114,32,45,45,99,111,108,111,114,45,119,104,105,116,101,32",
        "114,101,115,116,101,32,115,117,114,10,32,32,32,100,117,32,98,108,97,110,99,46,32,67,101,108,108,101,115,32,113,117",
        "105,32,115,117,105,118,101,110,116,32,108,101,32,116,104,232,109,101,32,40,101,110,99,114,101,115,44,32,112,97,112,105",
        "101,114,115,44,32,118,105,111,108,101,116,32,100,117,32,116,101,120,116,101,44,32,102,105,108,101,116,41,32,114,101,110",
        "118,111,105,101,110,116,32,97,117,32,118,111,99,97,98,117,108,97,105,114,101,32,99,111,109,109,117,110,46,32,84,97",
        "105,108,108,101,115,44,10,32,32,32,101,115,112,97,99,101,109,101,110,116,115,32,101,116,32,114,97,121,111,110,115,32",
        "103,97,114,100,101,110,116,32,108,101,115,32,118,97,108,101,117,114,115,32,100,39,69,97,115,121,108,97,98,32,112,97",
        "114,116,111,117,116,46,32,85,110,101,32,112,97,103,101,32,110,111,117,118,101,108,108,101,32,110,101,32,108,101,115,32",
        "101,109,112,108,111,105,101,32,112,97,115,32,58,32,108,97,32,115,107,105,108,108,32,110,101,10,32,32,32,100,111,99",
        "117,109,101,110,116,101,32,113,117,101,32,108,101,32,118,111,99,97,98,117,108,97,105,114,101,32,99,111,109,109,117,110",
        "46,32,42,47,10,58,114,111,111,116,32,123,10,32,32,45,45,99,111,108,111,114,45,105,110,107,58,32,118,97,114,40",
        "45,45,102,111,114,101,103,114,111,117,110,100,41,59,10,32,32,45,45,99,111,108,111,114,45,105,110,107,45,50,58,32",
        "118,97,114,40,45,45,109,117,116,101,100,45,102,111,114,101,103,114,111,117,110,100,41,59,10,32,32,45,45,99,111,108",
        "111,114,45,112,97,112,101,114,58,32,118,97,114,40,45,45,98,97,99,107,103,114,111,117,110,100,41,59,10,32,32,45",
        "45,99,111,108,111,114,45,112,97,112,101,114,45,50,58,32,118,97,114,40,45,45,99,97,114,100,41,59,10,32,32,45",
        "45,99,111,108,111,114,45,119,104,105,116,101,58,32,35,102,102,102,102,102,102,59,10,32,32,45,45,99,111,108,111,114",
        "45,118,105,111,108,101,116,58,32,35,97,50,53,57,102,102,59,10,32,32,45,45,99,111,108,111,114,45,118,105,111,108",
        "101,116,45,105,110,107,58,32,118,97,114,40,45,45,102,111,114,101,103,114,111,117,110,100,41,59,10,32,32,45,45,99",
        "111,108,111,114,45,108,97,118,97,110,100,101,58,32,35,57,51,57,48,102,53,59,10,32,32,45,45,99,111,108,111,114",
        "45,99,105,101,108,58,32,35,56,52,99,57,101,98,59,10,32,32,45,45,99,111,108,111,114,45,105,110,100,105,103,111",
        "58,32,35,50,97,49,54,54,48,59,10,32,32,45,45,99,111,108,111,114,45,105,110,100,105,103,111,45,50,58,32,35",
        "51,100,50,53,56,49,59,10,32,32,45,45,99,111,108,111,114,45,111,110,45,100,97,114,107,58,32,35,102,49,101,99",
        "102,99,59,10,32,32,45,45,99,111,108,111,114,45,111,110,45,100,97,114,107,45,50,58,32,35,99,102,99,54,101,54",
        "59,10,32,32,45,45,99,111,108,111,114,45,108,105,110,101,58,32,118,97,114,40,45,45,98,111,114,100,101,114,41,59",
        "10,32,32,45,45,99,111,108,111,114,45,103,114,97,100,105,101,110,116,45,99,114,105,115,116,97,108,58,32,108,105,110",
        "101,97,114,45,103,114,97,100,105,101,110,116,40,49,51,53,100,101,103,44,32,35,97,50,53,57,102,102,32,48,37,44",
        "32,35,57,51,57,48,102,53,32,53,48,37,44,32,35,56,52,99,57,101,98,32,49,48,48,37,41,59,10,32,32,45",
        "45,102,111,110,116,45,100,105,115,112,108,97,121,58,32,118,97,114,40,45,45,102,111,110,116,45,115,97,110,115,41,59",
        "10,32,32,45,45,102,111,110,116,45,116,101,120,116,58,32,118,97,114,40,45,45,102,111,110,116,45,115,97,110,115,41",
        "59,10,32,32,45,45,116,101,120,116,45,98,97,115,101,58,32,49,56,112,120,59,10,32,32,45,45,116,101,120,116,45",
        "117,105,58,32,49,54,112,120,59,10,32,32,45,45,116,101,120,116,45,119,101,105,103,104,116,45,100,105,115,112,108,97",
        "121,58,32,56,53,48,59,10,32,32,45,45,116,101,120,116,45,116,114,97,99,107,105,110,103,45,100,105,115,112,108,97",
        "121,58,32,45,48,46,48,51,53,101,109,59,10,32,32,45,45,116,101,120,116,45,116,114,97,99,107,105,110,103,45,116",
        "105,116,108,101,58,32,45,48,46,48,51,101,109,59,10,32,32,45,45,116,101,120,116,45,108,101,97,100,105,110,103,45",
        "100,105,115,112,108,97,121,58,32,48,46,57,52,59,10,32,32,45,45,116,101,120,116,45,108,101,97,100,105,110,103,45",
        "98,111,100,121,58,32,49,46,53,53,59,10,32,32,45,45,115,112,97,99,101,45,49,58,32,49,52,112,120,59,10,32",
        "32,45,45,115,112,97,99,101,45,50,58,32,50,56,112,120,59,10,32,32,45,45,115,112,97,99,101,45,51,58,32,99",
        "108,97,109,112,40,54,52,112,120,44,32,54,118,119,44,32,56,56,112,120,41,59,10,32,32,45,45,115,112,97,99,101",
        "45,52,58,32,99,108,97,109,112,40,57,54,112,120,44,32,49,49,118,119,44,32,49,54,48,112,120,41,59,10,32,32",
        "45,45,114,97,100,105,117,115,45,115,58,32,54,112,120,59,10,32,32,45,45,114,97,100,105,117,115,45,109,58,32,50",
        "50,112,120,59,10,125,10,10,47,42,32,84,104,232,109,101,32,108,105,109,101,32,100,117,32,80,97,99,107,32,101,97",
        "115,121,108,97,98,32,58,32,106,101,116,111,110,115,32,100,39,117,110,32,116,104,232,109,101,32,116,119,101,97,107,99",
        "110,44,32,233,99,114,105,116,115,32,112,97,114,32,115,99,114,105,112,116,115,47,108,105,98,114,101,45,100,101,115,105",
        "103,110,45,102,114,111,109,45,116,119,101,97,107,99,110,46,109,106,115,46,32,78,101,32,112,97,115,32,114,101,116,111",
        "117,99,104,101,114,32,224,32,108,97,32,109,97,105,110,32,58,32,109,111,100,105,102,105,101,114,32,108,101,32,116,104",
        "232,109,101,32,101,116,32,114,101,99,111,110,118,101,114,116,105,114,46,32,42,47,10,58,114,111,111,116,32,123,10,32",
        "32,45,45,98,97,99,107,103,114,111,117,110,100,58,32,111,107,108,99,104,40,49,46,48,48,48,48,32,48,32,48,41",
        "59,10,32,32,45,45,102,111,114,101,103,114,111,117,110,100,58,32,111,107,108,99,104,40,48,46,50,49,48,49,32,48",
        "46,48,51,49,56,32,50,54,52,46,54,54,52,53,41,59,10,32,32,45,45,99,97,114,100,58,32,111,107,108,99,104",
        "40,49,46,48,48,48,48,32,48,32,48,41,59,10,32,32,45,45,99,97,114,100,45,102,111,114,101,103,114,111,117,110",
        "100,58,32,111,107,108,99,104,40,48,46,50,49,48,49,32,48,46,48,51,49,56,32,50,54,52,46,54,54,52,53,41",
        "59,10,32,32,45,45,112,111,112,111,118,101,114,58,32,111,107,108,99,104,40,49,46,48,48,48,48,32,48,32,48,41",
        "59,10,32,32,45,45,112,111,112,111,118,101,114,45,102,111,114,101,103,114,111,117,110,100,58,32,111,107,108,99,104,40",
        "48,46,50,49,48,49,32,48,46,48,51,49,56,32,50,54,52,46,54,54,52,53,41,59,10,32,32,45,45,112,114,105",
        "109,97,114,121,58,32,111,107,108,99,104,40,48,46,55,54,56,49,32,48,46,50,48,52,52,32,49,51,48,46,56,52",
        "57,56,41,59,10,32,32,45,45,112,114,105,109,97,114,121,45,102,111,114,101,103,114,111,117,110,100,58,32,111,107,108",
        "99,104,40,49,46,48,48,48,48,32,48,32,48,41,59,10,32,32,45,45,115,101,99,111,110,100,97,114,121,58,32,111",
        "107,108,99,104,40,48,46,57,54,55,48,32,48,46,48,48,50,57,32,50,54,52,46,53,52,49,57,41,59,10,32,32",
        "45,45,115,101,99,111,110,100,97,114,121,45,102,111,114,101,103,114,111,117,110,100,58,32,111,107,108,99,104,40,48,46",
        "50,49,48,49,32,48,46,48,51,49,56,32,50,54,52,46,54,54,52,53,41,59,10,32,32,45,45,109,117,116,101,100",
        "58,32,111,107,108,99,104,40,48,46,57,54,55,48,32,48,46,48,48,50,57,32,50,54,52,46,53,52,49,57,41,59",
        "10,32,32,45,45,109,117,116,101,100,45,102,111,114,101,103,114,111,117,110,100,58,32,111,107,108,99,104,40,48,46,53",
        "53,49,48,32,48,46,48,50,51,52,32,50,54,52,46,51,54,51,55,41,59,10,32,32,45,45,97,99,99,101,110,116",
        "58,32,111,107,108,99,104,40,48,46,57,54,55,48,32,48,46,48,48,50,57,32,50,54,52,46,53,52,49,57,41,59",
        "10,32,32,45,45,97,99,99,101,110,116,45,102,111,114,101,103,114,111,117,110,100,58,32,111,107,108,99,104,40,48,46",
        "50,49,48,49,32,48,46,48,51,49,56,32,50,54,52,46,54,54,52,53,41,59,10,32,32,45,45,100,101,115,116,114",
        "117,99,116,105,118,101,58,32,111,107,108,99,104,40,48,46,53,55,55,49,32,48,46,50,49,53,50,32,50,55,46,51",
        "50,53,48,41,59,10,32,32,45,45,100,101,115,116,114,117,99,116,105,118,101,45,102,111,114,101,103,114,111,117,110,100",
        "58,32,111,107,108,99,104,40,49,46,48,48,48,48,32,48,32,48,41,59,10,32,32,45,45,98,111,114,100,101,114,58",
        "32,111,107,108,99,104,40,48,46,57,50,55,54,32,48,46,48,48,53,56,32,50,54,52,46,53,51,49,51,41,59,10",
        "32,32,45,45,105,110,112,117,116,58,32,111,107,108,99,104,40,48,46,57,50,55,54,32,48,46,48,48,53,56,32,50",
        "54,52,46,53,51,49,51,41,59,10,32,32,45,45,114,105,110,103,58,32,111,107,108,99,104,40,48,46,55,54,56,49",
        "32,48,46,50,48,52,52,32,49,51,48,46,56,52,57,56,41,59,10,32,32,45,45,99,104,97,114,116,45,49,58,32",
        "111,107,108,99,104,40,48,46,54,52,56,50,32,48,46,49,55,53,52,32,49,51,49,46,54,56,51,57,41,59,10,32",
        "32,45,45,99,104,97,114,116,45,50,58,32,111,107,108,99,104,40,48,46,55,54,56,49,32,48,46,50,48,52,52,32",
        "49,51,48,46,56,52,57,56,41,59,10,32,32,45,45,99,104,97,114,116,45,51,58,32,111,107,108,99,104,40,48,46",
        "56,52,57,51,32,48,46,50,48,55,51,32,49,50,56,46,56,52,57,55,41,59,10,32,32,45,45,99,104,97,114,116",
        "45,52,58,32,111,107,108,99,104,40,48,46,56,57,55,50,32,48,46,49,55,56,54,32,49,50,54,46,54,54,53,50",
        "41,59,10,32,32,45,45,99,104,97,114,116,45,53,58,32,111,107,108,99,104,40,48,46,57,51,56,50,32,48,46,49",
        "50,49,55,32,49,50,52,46,51,50,49,49,41,59,10,32,32,45,45,114,97,100,105,117,115,58,32,48,46,53,114,101",
        "109,59,10,32,32,45,45,115,105,100,101,98,97,114,58,32,111,107,108,99,104,40,48,46,57,56,52,54,32,48,46,48",
        "48,49,55,32,50,52,55,46,56,51,56,57,41,59,10,32,32,45,45,115,105,100,101,98,97,114,45,102,111,114,101,103",
        "114,111,117,110,100,58,32,111,107,108,99,104,40,48,46,50,49,48,49,32,48,46,48,51,49,56,32,50,54,52,46,54",
        "54,52,53,41,59,10,32,32,45,45,115,105,100,101,98,97,114,45,112,114,105,109,97,114,121,58,32,111,107,108,99,104",
        "40,48,46,55,54,56,49,32,48,46,50,48,52,52,32,49,51,48,46,56,52,57,56,41,59,10,32,32,45,45,115,105",
        "100,101,98,97,114,45,112,114,105,109,97,114,121,45,102,111,114,101,103,114,111,117,110,100,58,32,111,107,108,99,104,40",
        "49,46,48,48,48,48,32,48,32,48,41,59,10,32,32,45,45,115,105,100,101,98,97,114,45,97,99,99,101,110,116,58",
        "32,111,107,108,99,104,40,48,46,57,50,55,54,32,48,46,48,48,53,56,32,50,54,52,46,53,51,49,51,41,59,10",
        "32,32,45,45,115,105,100,101,98,97,114,45,97,99,99,101,110,116,45,102,111,114,101,103,114,111,117,110,100,58,32,111",
        "107,108,99,104,40,48,46,50,49,48,49,32,48,46,48,51,49,56,32,50,54,52,46,54,54,52,53,41,59,10,32,32",
        "45,45,115,105,100,101,98,97,114,45,98,111,114,100,101,114,58,32,111,107,108,99,104,40,48,46,57,50,55,54,32,48",
        "46,48,48,53,56,32,50,54,52,46,53,51,49,51,41,59,10,32,32,45,45,115,105,100,101,98,97,114,45,114,105,110",
        "103,58,32,111,107,108,99,104,40,48,46,55,54,56,49,32,48,46,50,48,52,52,32,49,51,48,46,56,52,57,56,41",
        "59,10,32,32,45,45,102,111,110,116,45,115,97,110,115,58,32,73,110,116,101,114,44,32,115,97,110,115,45,115,101,114",
        "105,102,59,10,32,32,45,45,102,111,110,116,45,115,101,114,105,102,58,32,71,101,111,114,103,105,97,44,32,115,101,114",
        "105,102,59,10,32,32,45,45,102,111,110,116,45,109,111,110,111,58,32,74,101,116,66,114,97,105,110,115,32,77,111,110",
        "111,44,32,109,111,110,111,115,112,97,99,101,59,10,32,32,45,45,115,104,97,100,111,119,45,99,111,108,111,114,58,32",
        "35,48,48,48,48,48,48,59,10,32,32,45,45,115,104,97,100,111,119,45,111,112,97,99,105,116,121,58,32,48,46,49",
        "59,10,32,32,45,45,115,104,97,100,111,119,45,98,108,117,114,58,32,52,112,120,59,10,32,32,45,45,115,104,97,100",
        "111,119,45,115,112,114,101,97,100,58,32,48,112,120,59,10,32,32,45,45,115,104,97,100,111,119,45,111,102,102,115,101",
        "116,45,120,58,32,48,112,120,59,10,32,32,45,45,115,104,97,100,111,119,45,111,102,102,115,101,116,45,121,58,32,50",
        "112,120,59,10,32,32,45,45,108,101,116,116,101,114,45,115,112,97,99,105,110,103,58,32,48,114,101,109,59,10,32,32",
        "45,45,115,112,97,99,105,110,103,58,32,48,46,50,53,114,101,109,59,10,32,32,45,45,115,104,97,100,111,119,45,50",
        "120,115,58,32,48,112,120,32,50,112,120,32,52,112,120,32,48,112,120,32,104,115,108,40,48,32,48,37,32,48,37,32",
        "47,32,48,46,48,53,41,59,10,32,32,45,45,115,104,97,100,111,119,45,120,115,58,32,48,112,120,32,50,112,120,32",
        "52,112,120,32,48,112,120,32,104,115,108,40,48,32,48,37,32,48,37,32,47,32,48,46,48,53,41,59,10,32,32,45",
        "45,115,104,97,100,111,119,45,115,109,58,32,48,112,120,32,50,112,120,32,52,112,120,32,48,112,120,32,104,115,108,40",
        "48,32,48,37,32,48,37,32,47,32,48,46,49,48,41,44,32,48,112,120,32,49,112,120,32,50,112,120,32,45,49,112",
        "120,32,104,115,108,40,48,32,48,37,32,48,37,32,47,32,48,46,49,48,41,59,10,32,32,45,45,115,104,97,100,111",
        "119,58,32,48,112,120,32,50,112,120,32,52,112,120,32,48,112,120,32,104,115,108,40,48,32,48,37,32,48,37,32,47",
        "32,48,46,49,48,41,44,32,48,112,120,32,49,112,120,32,50,112,120,32,45,49,112,120,32,104,115,108,40,48,32,48",
        "37,32,48,37,32,47,32,48,46,49,48,41,59,10,32,32,45,45,115,104,97,100,111,119,45,109,100,58,32,48,112,120",
        "32,50,112,120,32,52,112,120,32,48,112,120,32,104,115,108,40,48,32,48,37,32,48,37,32,47,32,48,46,49,48,41",
        "44,32,48,112,120,32,50,112,120,32,52,112,120,32,45,49,112,120,32,104,115,108,40,48,32,48,37,32,48,37,32,47",
        "32,48,46,49,48,41,59,10,32,32,45,45,115,104,97,100,111,119,45,108,103,58,32,48,112,120,32,50,112,120,32,52",
        "112,120,32,48,112,120,32,104,115,108,40,48,32,48,37,32,48,37,32,47,32,48,46,49,48,41,44,32,48,112,120,32",
        "52,112,120,32,54,112,120,32,45,49,112,120,32,104,115,108,40,48,32,48,37,32,48,37,32,47,32,48,46,49,48,41",
        "59,10,32,32,45,45,115,104,97,100,111,119,45,120,108,58,32,48,112,120,32,50,112,120,32,52,112,120,32,48,112,120",
        "32,104,115,108,40,48,32,48,37,32,48,37,32,47,32,48,46,49,48,41,44,32,48,112,120,32,56,112,120,32,49,48",
        "112,120,32,45,49,112,120,32,104,115,108,40,48,32,48,37,32,48,37,32,47,32,48,46,49,48,41,59,10,32,32,45",
        "45,115,104,97,100,111,119,45,50,120,108,58,32,48,112,120,32,50,112,120,32,52,112,120,32,48,112,120,32,104,115,108",
        "40,48,32,48,37,32,48,37,32,47,32,48,46,50,53,41,59,10,32,32,45,45,116,114,97,99,107,105,110,103,45,110",
        "111,114,109,97,108,58,32,48,114,101,109,59,10,32,32,45,45,116,114,97,99,107,105,110,103,45,116,105,103,104,116,101",
        "114,58,32,99,97,108,99,40,118,97,114,40,45,45,116,114,97,99,107,105,110,103,45,110,111,114,109,97,108,41,32,45",
        "32,48,46,48,53,101,109,41,59,10,32,32,45,45,116,114,97,99,107,105,110,103,45,116,105,103,104,116,58,32,99,97",
        "108,99,40,118,97,114,40,45,45,116,114,97,99,107,105,110,103,45,110,111,114,109,97,108,41,32,45,32,48,46,48,50",
        "53,101,109,41,59,10,32,32,45,45,116,114,97,99,107,105,110,103,45,119,105,100,101,58,32,99,97,108,99,40,118,97",
        "114,40,45,45,116,114,97,99,107,105,110,103,45,110,111,114,109,97,108,41,32,43,32,48,46,48,50,53,101,109,41,59",
        "10,32,32,45,45,116,114,97,99,107,105,110,103,45,119,105,100,101,114,58,32,99,97,108,99,40,118,97,114,40,45,45",
        "116,114,97,99,107,105,110,103,45,110,111,114,109,97,108,41,32,43,32,48,46,48,53,101,109,41,59,10,32,32,45,45",
        "116,114,97,99,107,105,110,103,45,119,105,100,101,115,116,58,32,99,97,108,99,40,118,97,114,40,45,45,116,114,97,99",
        "107,105,110,103,45,110,111,114,109,97,108,41,32,43,32,48,46,49,101,109,41,59,10,125,10,10,58,114,111,111,116,91",
        "100,97,116,97,45,116,104,101,109,101,61,34,100,97,114,107,34,93,32,123,10,32,32,45,45,98,97,99,107,103,114,111",
        "117,110,100,58,32,111,107,108,99,104,40,48,46,50,49,48,49,32,48,46,48,51,49,56,32,50,54,52,46,54,54,52",
        "53,41,59,10,32,32,45,45,102,111,114,101,103,114,111,117,110,100,58,32,111,107,108,99,104,40,48,46,57,56,52,54",
        "32,48,46,48,48,49,55,32,50,52,55,46,56,51,56,57,41,59,10,32,32,45,45,99,97,114,100,58,32,111,107,108",
        "99,104,40,48,46,50,55,56,49,32,48,46,48,50,57,54,32,50,53,54,46,56,52,56,48,41,59,10,32,32,45,45",
        "99,97,114,100,45,102,111,114,101,103,114,111,117,110,100,58,32,111,107,108,99,104,40,48,46,57,56,52,54,32,48,46",
        "48,48,49,55,32,50,52,55,46,56,51,56,57,41,59,10,32,32,45,45,112,111,112,111,118,101,114,58,32,111,107,108",
        "99,104,40,48,46,50,55,56,49,32,48,46,48,50,57,54,32,50,53,54,46,56,52,56,48,41,59,10,32,32,45,45",
        "112,111,112,111,118,101,114,45,102,111,114,101,103,114,111,117,110,100,58,32,111,107,108,99,104,40,48,46,57,56,52,54",
        "32,48,46,48,48,49,55,32,50,52,55,46,56,51,56,57,41,59,10,32,32,45,45,112,114,105,109,97,114,121,58,32",
        "111,107,108,99,104,40,48,46,56,52,57,51,32,48,46,50,48,55,51,32,49,50,56,46,56,52,57,55,41,59,10,32",
        "32,45,45,112,114,105,109,97,114,121,45,102,111,114,101,103,114,111,117,110,100,58,32,111,107,108,99,104,40,48,46,50",
        "55,57,53,32,48,46,48,51,54,56,32,50,54,48,46,48,51,49,48,41,59,10,32,32,45,45,115,101,99,111,110,100",
        "97,114,121,58,32,111,107,108,99,104,40,48,46,51,55,50,57,32,48,46,48,51,48,54,32,50,53,57,46,55,51,50",
        "56,41,59,10,32,32,45,45,115,101,99,111,110,100,97,114,121,45,102,111,114,101,103,114,111,117,110,100,58,32,111,107",
        "108,99,104,40,48,46,57,56,52,54,32,48,46,48,48,49,55,32,50,52,55,46,56,51,56,57,41,59,10,32,32,45",
        "45,109,117,116,101,100,58,32,111,107,108,99,104,40,48,46,51,55,50,57,32,48,46,48,51,48,54,32,50,53,57,46",
        "55,51,50,56,41,59,10,32,32,45,45,109,117,116,101,100,45,102,111,114,101,103,114,111,117,110,100,58,32,111,107,108",
        "99,104,40,48,46,55,49,51,55,32,48,46,48,49,57,50,32,50,54,49,46,51,50,52,54,41,59,10,32,32,45,45",
        "97,99,99,101,110,116,58,32,111,107,108,99,104,40,48,46,51,55,50,57,32,48,46,48,51,48,54,32,50,53,57,46",
        "55,51,50,56,41,59,10,32,32,45,45,97,99,99,101,110,116,45,102,111,114,101,103,114,111,117,110,100,58,32,111,107",
        "108,99,104,40,48,46,57,56,52,54,32,48,46,48,48,49,55,32,50,52,55,46,56,51,56,57,41,59,10,32,32,45",
        "45,100,101,115,116,114,117,99,116,105,118,101,58,32,111,107,108,99,104,40,48,46,54,51,54,56,32,48,46,50,48,55",
        "56,32,50,53,46,51,51,49,51,41,59,10,32,32,45,45,100,101,115,116,114,117,99,116,105,118,101,45,102,111,114,101",
        "103,114,111,117,110,100,58,32,111,107,108,99,104,40,48,46,57,56,52,54,32,48,46,48,48,49,55,32,50,52,55,46",
        "56,51,56,57,41,59,10,32,32,45,45,98,111,114,100,101,114,58,32,111,107,108,99,104,40,48,46,51,55,50,57,32",
        "48,46,48,51,48,54,32,50,53,57,46,55,51,50,56,41,59,10,32,32,45,45,105,110,112,117,116,58,32,111,107,108",
        "99,104,40,48,46,51,55,50,57,32,48,46,48,51,48,54,32,50,53,57,46,55,51,50,56,41,59,10,32,32,45,45",
        "114,105,110,103,58,32,111,107,108,99,104,40,48,46,56,52,57,51,32,48,46,50,48,55,51,32,49,50,56,46,56,52",
        "57,55,41,59,10,32,32,45,45,99,104,97,114,116,45,49,58,32,111,107,108,99,104,40,48,46,55,54,56,49,32,48",
        "46,50,48,52,52,32,49,51,48,46,56,52,57,56,41,59,10,32,32,45,45,99,104,97,114,116,45,50,58,32,111,107",
        "108,99,104,40,48,46,56,52,57,51,32,48,46,50,48,55,51,32,49,50,56,46,56,52,57,55,41,59,10,32,32,45",
        "45,99,104,97,114,116,45,51,58,32,111,107,108,99,104,40,48,46,56,57,55,50,32,48,46,49,55,56,54,32,49,50",
        "54,46,54,54,53,50,41,59,10,32,32,45,45,99,104,97,114,116,45,52,58,32,111,107,108,99,104,40,48,46,57,51",
        "56,50,32,48,46,49,50,49,55,32,49,50,52,46,51,50,49,49,41,59,10,32,32,45,45,99,104,97,114,116,45,53",
        "58,32,111,107,108,99,104,40,48,46,57,54,54,57,32,48,46,48,54,53,57,32,49,50,50,46,51,50,55,56,41,59",
        "10,32,32,45,45,114,97,100,105,117,115,58,32,48,46,53,114,101,109,59,10,32,32,45,45,115,105,100,101,98,97,114",
        "58,32,111,107,108,99,104,40,48,46,50,49,48,49,32,48,46,48,51,49,56,32,50,54,52,46,54,54,52,53,41,59",
        "10,32,32,45,45,115,105,100,101,98,97,114,45,102,111,114,101,103,114,111,117,110,100,58,32,111,107,108,99,104,40,48",
        "46,57,56,52,54,32,48,46,48,48,49,55,32,50,52,55,46,56,51,56,57,41,59,10,32,32,45,45,115,105,100,101",
        "98,97,114,45,112,114,105,109,97,114,121,58,32,111,107,108,99,104,40,48,46,56,52,57,51,32,48,46,50,48,55,51",
        "32,49,50,56,46,56,52,57,55,41,59,10,32,32,45,45,115,105,100,101,98,97,114,45,112,114,105,109,97,114,121,45",
        "102,111,114,101,103,114,111,117,110,100,58,32,111,107,108,99,104,40,48,46,50,55,57,53,32,48,46,48,51,54,56,32",
        "50,54,48,46,48,51,49,48,41,59,10,32,32,45,45,115,105,100,101,98,97,114,45,97,99,99,101,110,116,58,32,111",
        "107,108,99,104,40,48,46,51,55,50,57,32,48,46,48,51,48,54,32,50,53,57,46,55,51,50,56,41,59,10,32,32",
        "45,45,115,105,100,101,98,97,114,45,97,99,99,101,110,116,45,102,111,114,101,103,114,111,117,110,100,58,32,111,107,108",
        "99,104,40,48,46,57,56,52,54,32,48,46,48,48,49,55,32,50,52,55,46,56,51,56,57,41,59,10,32,32,45,45",
        "115,105,100,101,98,97,114,45,98,111,114,100,101,114,58,32,111,107,108,99,104,40,48,46,51,55,50,57,32,48,46,48",
        "51,48,54,32,50,53,57,46,55,51,50,56,41,59,10,32,32,45,45,115,105,100,101,98,97,114,45,114,105,110,103,58",
        "32,111,107,108,99,104,40,48,46,56,52,57,51,32,48,46,50,48,55,51,32,49,50,56,46,56,52,57,55,41,59,10",
        "32,32,45,45,102,111,110,116,45,115,97,110,115,58,32,73,110,116,101,114,44,32,115,97,110,115,45,115,101,114,105,102",
        "59,10,32,32,45,45,102,111,110,116,45,115,101,114,105,102,58,32,71,101,111,114,103,105,97,44,32,115,101,114,105,102",
        "59,10,32,32,45,45,102,111,110,116,45,109,111,110,111,58,32,74,101,116,66,114,97,105,110,115,32,77,111,110,111,44",
        "32,109,111,110,111,115,112,97,99,101,59,10,32,32,45,45,115,104,97,100,111,119,45,99,111,108,111,114,58,32,35,48",
        "48,48,48,48,48,59,10,32,32,45,45,115,104,97,100,111,119,45,111,112,97,99,105,116,121,58,32,48,46,49,59,10",
        "32,32,45,45,115,104,97,100,111,119,45,98,108,117,114,58,32,52,112,120,59,10,32,32,45,45,115,104,97,100,111,119",
        "45,115,112,114,101,97,100,58,32,48,112,120,59,10,32,32,45,45,115,104,97,100,111,119,45,111,102,102,115,101,116,45",
        "120,58,32,48,112,120,59,10,32,32,45,45,115,104,97,100,111,119,45,111,102,102,115,101,116,45,121,58,32,50,112,120",
        "59,10,32,32,45,45,108,101,116,116,101,114,45,115,112,97,99,105,110,103,58,32,48,114,101,109,59,10,32,32,45,45",
        "115,112,97,99,105,110,103,58,32,48,46,50,53,114,101,109,59,10,32,32,45,45,115,104,97,100,111,119,45,50,120,115",
        "58,32,48,112,120,32,50,112,120,32,52,112,120,32,48,112,120,32,104,115,108,40,48,32,48,37,32,48,37,32,47,32",
        "48,46,48,53,41,59,10,32,32,45,45,115,104,97,100,111,119,45,120,115,58,32,48,112,120,32,50,112,120,32,52,112",
        "120,32,48,112,120,32,104,115,108,40,48,32,48,37,32,48,37,32,47,32,48,46,48,53,41,59,10,32,32,45,45,115",
        "104,97,100,111,119,45,115,109,58,32,48,112,120,32,50,112,120,32,52,112,120,32,48,112,120,32,104,115,108,40,48,32",
        "48,37,32,48,37,32,47,32,48,46,49,48,41,44,32,48,112,120,32,49,112,120,32,50,112,120,32,45,49,112,120,32",
        "104,115,108,40,48,32,48,37,32,48,37,32,47,32,48,46,49,48,41,59,10,32,32,45,45,115,104,97,100,111,119,58",
        "32,48,112,120,32,50,112,120,32,52,112,120,32,48,112,120,32,104,115,108,40,48,32,48,37,32,48,37,32,47,32,48",
        "46,49,48,41,44,32,48,112,120,32,49,112,120,32,50,112,120,32,45,49,112,120,32,104,115,108,40,48,32,48,37,32",
        "48,37,32,47,32,48,46,49,48,41,59,10,32,32,45,45,115,104,97,100,111,119,45,109,100,58,32,48,112,120,32,50",
        "112,120,32,52,112,120,32,48,112,120,32,104,115,108,40,48,32,48,37,32,48,37,32,47,32,48,46,49,48,41,44,32",
        "48,112,120,32,50,112,120,32,52,112,120,32,45,49,112,120,32,104,115,108,40,48,32,48,37,32,48,37,32,47,32,48",
        "46,49,48,41,59,10,32,32,45,45,115,104,97,100,111,119,45,108,103,58,32,48,112,120,32,50,112,120,32,52,112,120",
        "32,48,112,120,32,104,115,108,40,48,32,48,37,32,48,37,32,47,32,48,46,49,48,41,44,32,48,112,120,32,52,112",
        "120,32,54,112,120,32,45,49,112,120,32,104,115,108,40,48,32,48,37,32,48,37,32,47,32,48,46,49,48,41,59,10",
        "32,32,45,45,115,104,97,100,111,119,45,120,108,58,32,48,112,120,32,50,112,120,32,52,112,120,32,48,112,120,32,104",
        "115,108,40,48,32,48,37,32,48,37,32,47,32,48,46,49,48,41,44,32,48,112,120,32,56,112,120,32,49,48,112,120",
        "32,45,49,112,120,32,104,115,108,40,48,32,48,37,32,48,37,32,47,32,48,46,49,48,41,59,10,32,32,45,45,115",
        "104,97,100,111,119,45,50,120,108,58,32,48,112,120,32,50,112,120,32,52,112,120,32,48,112,120,32,104,115,108,40,48",
        "32,48,37,32,48,37,32,47,32,48,46,50,53,41,59,10,125,10,10,104,116,109,108,32,123,32,102,111,110,116,45,102",
        "97,109,105,108,121,58,32,118,97,114,40,45,45,102,111,110,116,45,115,97,110,115,41,59,32,99,111,108,111,114,58,32",
        "118,97,114,40,45,45,102,111,114,101,103,114,111,117,110,100,41,59,32,98,97,99,107,103,114,111,117,110,100,58,32,118",
        "97,114,40,45,45,98,97,99,107,103,114,111,117,110,100,41,59,32,108,101,116,116,101,114,45,115,112,97,99,105,110,103",
        "58,32,118,97,114,40,45,45,116,114,97,99,107,105,110,103,45,110,111,114,109,97,108,41,59,32,125,10"
      ],
      fonts: []
    },
    {
      name: [
        "101,97,115,121,108,97,98"
      ],
      label: [
        "69,97,115,121,108,97,98"
      ],
      tokens: [
        "47,42,32,65,110,99,105,101,110,115,32,110,111,109,115,32,100,117,32,80,97,99,107,32,101,97,115,121,108,97,98,32",
        "40,65,68,82,32,48,48,48,54,41,44,32,97,106,111,117,116,233,115,32,97,118,97,110,116,32,108,101,115,32,106,101",
        "116,111,110,115,32,100,101,32,99,104,97,113,117,101,32,116,104,232,109,101,32,112,97,114,32,108,97,32,102,97,98,114",
        "105,99,97,116,105,111,110,32,40,101,116,32,112,97,114,32,108,101,32,80,108,117,103,105,110,10,32,32,32,100,101,118",
        "97,110,116,32,117,110,32,116,104,232,109,101,32,97,106,111,117,116,233,32,112,97,114,32,108,101,32,108,101,99,116,101",
        "117,114,44,32,65,68,82,32,48,48,48,55,41,32,58,32,117,110,101,32,112,97,103,101,32,233,99,114,105,116,101,32",
        "97,118,101,99,32,101,117,120,32,115,39,97,102,102,105,99,104,101,32,100,97,110,115,32,116,111,117,115,32,108,101,115",
        "32,116,104,232,109,101,115,46,32,83,101,117,108,32,102,105,99,104,105,101,114,10,32,32,32,113,117,105,32,108,101,115",
        "32,100,233,102,105,110,105,116,46,32,76,101,115,32,99,111,117,108,101,117,114,115,32,113,117,101,32,108,97,32,99,104",
        "97,114,116,101,32,100,39,69,97,115,121,108,97,98,32,100,105,116,32,102,105,120,101,115,32,40,98,108,97,110,99,44",
        "32,105,110,100,105,103,111,44,32,116,101,120,116,101,115,32,115,117,114,32,102,111,110,100,32,115,111,109,98,114,101,44",
        "32,99,105,101,108,44,32,118,105,111,108,101,116,44,10,32,32,32,108,97,118,97,110,100,101,44,32,100,233,103,114,97",
        "100,233,32,99,114,105,115,116,97,108,41,32,103,97,114,100,101,110,116,32,108,101,117,114,32,118,97,108,101,117,114,32",
        "100,39,69,97,115,121,108,97,98,32,100,97,110,115,32,116,111,117,115,32,108,101,115,32,116,104,232,109,101,115,32,58",
        "32,117,110,32,108,111,103,111,32,112,111,115,233,32,115,117,114,32,45,45,99,111,108,111,114,45,119,104,105,116,101,32",
        "114,101,115,116,101,32,115,117,114,10,32,32,32,100,117,32,98,108,97,110,99,46,32,67,101,108,108,101,115,32,113,117",
        "105,32,115,117,105,118,101,110,116,32,108,101,32,116,104,232,109,101,32,40,101,110,99,114,101,115,44,32,112,97,112,105",
        "101,114,115,44,32,118,105,111,108,101,116,32,100,117,32,116,101,120,116,101,44,32,102,105,108,101,116,41,32,114,101,110",
        "118,111,105,101,110,116,32,97,117,32,118,111,99,97,98,117,108,97,105,114,101,32,99,111,109,109,117,110,46,32,84,97",
        "105,108,108,101,115,44,10,32,32,32,101,115,112,97,99,101,109,101,110,116,115,32,101,116,32,114,97,121,111,110,115,32",
        "103,97,114,100,101,110,116,32,108,101,115,32,118,97,108,101,117,114,115,32,100,39,69,97,115,121,108,97,98,32,112,97",
        "114,116,111,117,116,46,32,85,110,101,32,112,97,103,101,32,110,111,117,118,101,108,108,101,32,110,101,32,108,101,115,32",
        "101,109,112,108,111,105,101,32,112,97,115,32,58,32,108,97,32,115,107,105,108,108,32,110,101,10,32,32,32,100,111,99",
        "117,109,101,110,116,101,32,113,117,101,32,108,101,32,118,111,99,97,98,117,108,97,105,114,101,32,99,111,109,109,117,110",
        "46,32,42,47,10,58,114,111,111,116,32,123,10,32,32,45,45,99,111,108,111,114,45,105,110,107,58,32,118,97,114,40",
        "45,45,102,111,114,101,103,114,111,117,110,100,41,59,10,32,32,45,45,99,111,108,111,114,45,105,110,107,45,50,58,32",
        "118,97,114,40,45,45,109,117,116,101,100,45,102,111,114,101,103,114,111,117,110,100,41,59,10,32,32,45,45,99,111,108",
        "111,114,45,112,97,112,101,114,58,32,118,97,114,40,45,45,98,97,99,107,103,114,111,117,110,100,41,59,10,32,32,45",
        "45,99,111,108,111,114,45,112,97,112,101,114,45,50,58,32,118,97,114,40,45,45,99,97,114,100,41,59,10,32,32,45",
        "45,99,111,108,111,114,45,119,104,105,116,101,58,32,35,102,102,102,102,102,102,59,10,32,32,45,45,99,111,108,111,114",
        "45,118,105,111,108,101,116,58,32,35,97,50,53,57,102,102,59,10,32,32,45,45,99,111,108,111,114,45,118,105,111,108",
        "101,116,45,105,110,107,58,32,118,97,114,40,45,45,102,111,114,101,103,114,111,117,110,100,41,59,10,32,32,45,45,99",
        "111,108,111,114,45,108,97,118,97,110,100,101,58,32,35,57,51,57,48,102,53,59,10,32,32,45,45,99,111,108,111,114",
        "45,99,105,101,108,58,32,35,56,52,99,57,101,98,59,10,32,32,45,45,99,111,108,111,114,45,105,110,100,105,103,111",
        "58,32,35,50,97,49,54,54,48,59,10,32,32,45,45,99,111,108,111,114,45,105,110,100,105,103,111,45,50,58,32,35",
        "51,100,50,53,56,49,59,10,32,32,45,45,99,111,108,111,114,45,111,110,45,100,97,114,107,58,32,35,102,49,101,99",
        "102,99,59,10,32,32,45,45,99,111,108,111,114,45,111,110,45,100,97,114,107,45,50,58,32,35,99,102,99,54,101,54",
        "59,10,32,32,45,45,99,111,108,111,114,45,108,105,110,101,58,32,118,97,114,40,45,45,98,111,114,100,101,114,41,59",
        "10,32,32,45,45,99,111,108,111,114,45,103,114,97,100,105,101,110,116,45,99,114,105,115,116,97,108,58,32,108,105,110",
        "101,97,114,45,103,114,97,100,105,101,110,116,40,49,51,53,100,101,103,44,32,35,97,50,53,57,102,102,32,48,37,44",
        "32,35,57,51,57,48,102,53,32,53,48,37,44,32,35,56,52,99,57,101,98,32,49,48,48,37,41,59,10,32,32,45",
        "45,102,111,110,116,45,100,105,115,112,108,97,121,58,32,118,97,114,40,45,45,102,111,110,116,45,115,97,110,115,41,59",
        "10,32,32,45,45,102,111,110,116,45,116,101,120,116,58,32,118,97,114,40,45,45,102,111,110,116,45,115,97,110,115,41",
        "59,10,32,32,45,45,116,101,120,116,45,98,97,115,101,58,32,49,56,112,120,59,10,32,32,45,45,116,101,120,116,45",
        "117,105,58,32,49,54,112,120,59,10,32,32,45,45,116,101,120,116,45,119,101,105,103,104,116,45,100,105,115,112,108,97",
        "121,58,32,56,53,48,59,10,32,32,45,45,116,101,120,116,45,116,114,97,99,107,105,110,103,45,100,105,115,112,108,97",
        "121,58,32,45,48,46,48,51,53,101,109,59,10,32,32,45,45,116,101,120,116,45,116,114,97,99,107,105,110,103,45,116",
        "105,116,108,101,58,32,45,48,46,48,51,101,109,59,10,32,32,45,45,116,101,120,116,45,108,101,97,100,105,110,103,45",
        "100,105,115,112,108,97,121,58,32,48,46,57,52,59,10,32,32,45,45,116,101,120,116,45,108,101,97,100,105,110,103,45",
        "98,111,100,121,58,32,49,46,53,53,59,10,32,32,45,45,115,112,97,99,101,45,49,58,32,49,52,112,120,59,10,32",
        "32,45,45,115,112,97,99,101,45,50,58,32,50,56,112,120,59,10,32,32,45,45,115,112,97,99,101,45,51,58,32,99",
        "108,97,109,112,40,54,52,112,120,44,32,54,118,119,44,32,56,56,112,120,41,59,10,32,32,45,45,115,112,97,99,101",
        "45,52,58,32,99,108,97,109,112,40,57,54,112,120,44,32,49,49,118,119,44,32,49,54,48,112,120,41,59,10,32,32",
        "45,45,114,97,100,105,117,115,45,115,58,32,54,112,120,59,10,32,32,45,45,114,97,100,105,117,115,45,109,58,32,50",
        "50,112,120,59,10,125,10,10,47,42,32,84,104,232,109,101,32,101,97,115,121,108,97,98,32,100,117,32,80,97,99,107",
        "32,101,97,115,121,108,97,98,32,58,32,106,101,116,111,110,115,32,100,39,117,110,32,116,104,232,109,101,32,116,119,101",
        "97,107,99,110,44,32,233,99,114,105,116,115,32,112,97,114,32,115,99,114,105,112,116,115,47,108,105,98,114,101,45,100",
        "101,115,105,103,110,45,102,114,111,109,45,116,119,101,97,107,99,110,46,109,106,115,46,32,78,101,32,112,97,115,32,114",
        "101,116,111,117,99,104,101,114,32,224,32,108,97,32,109,97,105,110,32,58,32,109,111,100,105,102,105,101,114,32,108,101",
        "32,116,104,232,109,101,32,101,116,32,114,101,99,111,110,118,101,114,116,105,114,46,32,42,47,10,58,114,111,111,116,32",
        "123,10,32,32,45,45,98,97,99,107,103,114,111,117,110,100,58,32,35,102,98,102,97,102,102,59,10,32,32,45,45,102",
        "111,114,101,103,114,111,117,110,100,58,32,35,49,99,49,48,51,51,59,10,32,32,45,45,99,97,114,100,58,32,35,102",
        "102,102,102,102,102,59,10,32,32,45,45,99,97,114,100,45,102,111,114,101,103,114,111,117,110,100,58,32,35,49,99,49",
        "48,51,51,59,10,32,32,45,45,112,111,112,111,118,101,114,58,32,35,102,102,102,102,102,102,59,10,32,32,45,45,112",
        "111,112,111,118,101,114,45,102,111,114,101,103,114,111,117,110,100,58,32,35,49,99,49,48,51,51,59,10,32,32,45,45",
        "112,114,105,109,97,114,121,58,32,35,53,97,50,54,98,53,59,10,32,32,45,45,112,114,105,109,97,114,121,45,102,111",
        "114,101,103,114,111,117,110,100,58,32,35,102,102,102,102,102,102,59,10,32,32,45,45,115,101,99,111,110,100,97,114,121",
        "58,32,35,101,53,100,101,102,52,59,10,32,32,45,45,115,101,99,111,110,100,97,114,121,45,102,111,114,101,103,114,111",
        "117,110,100,58,32,35,49,99,49,48,51,51,59,10,32,32,45,45,109,117,116,101,100,58,32,35,101,53,100,101,102,52",
        "59,10,32,32,45,45,109,117,116,101,100,45,102,111,114,101,103,114,111,117,110,100,58,32,35,52,102,52,56,54,54,59",
        "10,32,32,45,45,97,99,99,101,110,116,58,32,35,101,53,100,101,102,52,59,10,32,32,45,45,97,99,99,101,110,116",
        "45,102,111,114,101,103,114,111,117,110,100,58,32,35,53,97,50,54,98,53,59,10,32,32,45,45,100,101,115,116,114,117",
        "99,116,105,118,101,58,32,35,98,51,50,54,49,101,59,10,32,32,45,45,100,101,115,116,114,117,99,116,105,118,101,45",
        "102,111,114,101,103,114,111,117,110,100,58,32,35,102,102,102,102,102,102,59,10,32,32,45,45,98,111,114,100,101,114,58",
        "32,35,101,50,100,100,101,102,59,10,32,32,45,45,105,110,112,117,116,58,32,35,101,50,100,100,101,102,59,10,32,32",
        "45,45,114,105,110,103,58,32,35,97,50,53,57,102,102,59,10,32,32,45,45,99,104,97,114,116,45,49,58,32,35,97",
        "50,53,57,102,102,59,10,32,32,45,45,99,104,97,114,116,45,50,58,32,35,57,51,57,48,102,53,59,10,32,32,45",
        "45,99,104,97,114,116,45,51,58,32,35,56,52,99,57,101,98,59,10,32,32,45,45,99,104,97,114,116,45,52,58,32",
        "35,53,97,50,54,98,53,59,10,32,32,45,45,99,104,97,114,116,45,53,58,32,35,50,97,49,54,54,48,59,10,32",
        "32,45,45,114,97,100,105,117,115,58,32,49,46,51,55,53,114,101,109,59,10,32,32,45,45,115,105,100,101,98,97,114",
        "58,32,35,50,97,49,54,54,48,59,10,32,32,45,45,115,105,100,101,98,97,114,45,102,111,114,101,103,114,111,117,110",
        "100,58,32,35,102,49,101,99,102,99,59,10,32,32,45,45,115,105,100,101,98,97,114,45,112,114,105,109,97,114,121,58",
        "32,35,56,52,99,57,101,98,59,10,32,32,45,45,115,105,100,101,98,97,114,45,112,114,105,109,97,114,121,45,102,111",
        "114,101,103,114,111,117,110,100,58,32,35,49,99,49,48,51,51,59,10,32,32,45,45,115,105,100,101,98,97,114,45,97",
        "99,99,101,110,116,58,32,35,51,100,50,53,56,49,59,10,32,32,45,45,115,105,100,101,98,97,114,45,97,99,99,101",
        "110,116,45,102,111,114,101,103,114,111,117,110,100,58,32,35,102,49,101,99,102,99,59,10,32,32,45,45,115,105,100,101",
        "98,97,114,45,98,111,114,100,101,114,58,32,35,51,100,50,53,56,49,59,10,32,32,45,45,115,105,100,101,98,97,114",
        "45,114,105,110,103,58,32,35,97,50,53,57,102,102,59,10,32,32,45,45,102,111,110,116,45,115,97,110,115,58,32,83",
        "99,104,105,98,115,116,101,100,32,71,114,111,116,101,115,107,44,32,115,121,115,116,101,109,45,117,105,44,32,115,97,110",
        "115,45,115,101,114,105,102,59,10,32,32,45,45,102,111,110,116,45,115,101,114,105,102,58,32,71,101,111,114,103,105,97",
        "44,32,115,101,114,105,102,59,10,32,32,45,45,102,111,110,116,45,109,111,110,111,58,32,117,105,45,109,111,110,111,115",
        "112,97,99,101,44,32,77,101,110,108,111,44,32,109,111,110,111,115,112,97,99,101,59,10,32,32,45,45,115,104,97,100",
        "111,119,45,99,111,108,111,114,58,32,35,49,99,49,48,51,51,59,10,32,32,45,45,115,104,97,100,111,119,45,111,112",
        "97,99,105,116,121,58,32,48,46,48,56,59,10,32,32,45,45,115,104,97,100,111,119,45,98,108,117,114,58,32,50,52",
        "112,120,59,10,32,32,45,45,115,104,97,100,111,119,45,115,112,114,101,97,100,58,32,48,112,120,59,10,32,32,45,45",
        "115,104,97,100,111,119,45,111,102,102,115,101,116,45,120,58,32,48,112,120,59,10,32,32,45,45,115,104,97,100,111,119",
        "45,111,102,102,115,101,116,45,121,58,32,56,112,120,59,10,32,32,45,45,115,104,97,100,111,119,45,50,120,115,58,32",
        "48,112,120,32,56,112,120,32,50,52,112,120,32,48,112,120,32,114,103,98,40,50,56,32,49,54,32,53,49,32,47,32",
        "48,46,48,50,41,59,10,32,32,45,45,115,104,97,100,111,119,45,120,115,58,32,48,112,120,32,56,112,120,32,50,52",
        "112,120,32,48,112,120,32,114,103,98,40,50,56,32,49,54,32,53,49,32,47,32,48,46,48,51,41,59,10,32,32,45",
        "45,115,104,97,100,111,119,45,115,109,58,32,48,112,120,32,56,112,120,32,50,52,112,120,32,48,112,120,32,114,103,98",
        "40,50,56,32,49,54,32,53,49,32,47,32,48,46,48,52,41,59,10,32,32,45,45,115,104,97,100,111,119,58,32,48",
        "112,120,32,56,112,120,32,50,52,112,120,32,48,112,120,32,114,103,98,40,50,56,32,49,54,32,53,49,32,47,32,48",
        "46,48,56,41,59,10,32,32,45,45,115,104,97,100,111,119,45,109,100,58,32,48,112,120,32,56,112,120,32,50,52,112",
        "120,32,48,112,120,32,114,103,98,40,50,56,32,49,54,32,53,49,32,47,32,48,46,48,56,41,59,10,32,32,45,45",
        "115,104,97,100,111,119,45,108,103,58,32,48,112,120,32,56,112,120,32,50,52,112,120,32,48,112,120,32,114,103,98,40",
        "50,56,32,49,54,32,53,49,32,47,32,48,46,49,50,41,59,10,32,32,45,45,115,104,97,100,111,119,45,120,108,58",
        "32,48,112,120,32,56,112,120,32,50,52,112,120,32,48,112,120,32,114,103,98,40,50,56,32,49,54,32,53,49,32,47",
        "32,48,46,49,54,41,59,10,32,32,45,45,115,104,97,100,111,119,45,50,120,108,58,32,48,112,120,32,56,112,120,32",
        "50,52,112,120,32,48,112,120,32,114,103,98,40,50,56,32,49,54,32,53,49,32,47,32,48,46,50,52,41,59,10,32",
        "32,45,45,108,101,116,116,101,114,45,115,112,97,99,105,110,103,58,32,48,101,109,59,10,32,32,45,45,115,112,97,99",
        "105,110,103,58,32,48,46,50,53,114,101,109,59,10,32,32,45,45,116,114,97,99,107,105,110,103,45,110,111,114,109,97",
        "108,58,32,48,101,109,59,10,32,32,45,45,116,114,97,99,107,105,110,103,45,116,105,103,104,116,101,114,58,32,99,97",
        "108,99,40,118,97,114,40,45,45,116,114,97,99,107,105,110,103,45,110,111,114,109,97,108,41,32,45,32,48,46,48,53",
        "101,109,41,59,10,32,32,45,45,116,114,97,99,107,105,110,103,45,116,105,103,104,116,58,32,99,97,108,99,40,118,97",
        "114,40,45,45,116,114,97,99,107,105,110,103,45,110,111,114,109,97,108,41,32,45,32,48,46,48,50,53,101,109,41,59",
        "10,32,32,45,45,116,114,97,99,107,105,110,103,45,119,105,100,101,58,32,99,97,108,99,40,118,97,114,40,45,45,116",
        "114,97,99,107,105,110,103,45,110,111,114,109,97,108,41,32,43,32,48,46,48,50,53,101,109,41,59,10,32,32,45,45",
        "116,114,97,99,107,105,110,103,45,119,105,100,101,114,58,32,99,97,108,99,40,118,97,114,40,45,45,116,114,97,99,107",
        "105,110,103,45,110,111,114,109,97,108,41,32,43,32,48,46,48,53,101,109,41,59,10,32,32,45,45,116,114,97,99,107",
        "105,110,103,45,119,105,100,101,115,116,58,32,99,97,108,99,40,118,97,114,40,45,45,116,114,97,99,107,105,110,103,45",
        "110,111,114,109,97,108,41,32,43,32,48,46,49,101,109,41,59,10,125,10,10,58,114,111,111,116,91,100,97,116,97,45",
        "116,104,101,109,101,61,34,100,97,114,107,34,93,32,123,10,32,32,45,45,98,97,99,107,103,114,111,117,110,100,58,32",
        "35,49,53,48,99,50,98,59,10,32,32,45,45,102,111,114,101,103,114,111,117,110,100,58,32,35,102,49,101,99,102,99",
        "59,10,32,32,45,45,99,97,114,100,58,32,35,50,97,49,98,53,50,59,10,32,32,45,45,99,97,114,100,45,102,111",
        "114,101,103,114,111,117,110,100,58,32,35,102,49,101,99,102,99,59,10,32,32,45,45,112,111,112,111,118,101,114,58,32",
        "35,50,97,49,98,53,50,59,10,32,32,45,45,112,111,112,111,118,101,114,45,102,111,114,101,103,114,111,117,110,100,58",
        "32,35,102,49,101,99,102,99,59,10,32,32,45,45,112,114,105,109,97,114,121,58,32,35,99,51,97,50,102,102,59,10",
        "32,32,45,45,112,114,105,109,97,114,121,45,102,111,114,101,103,114,111,117,110,100,58,32,35,49,53,48,99,50,98,59",
        "10,32,32,45,45,115,101,99,111,110,100,97,114,121,58,32,35,50,97,49,98,53,50,59,10,32,32,45,45,115,101,99",
        "111,110,100,97,114,121,45,102,111,114,101,103,114,111,117,110,100,58,32,35,102,49,101,99,102,99,59,10,32,32,45,45",
        "109,117,116,101,100,58,32,35,50,97,49,98,53,50,59,10,32,32,45,45,109,117,116,101,100,45,102,111,114,101,103,114",
        "111,117,110,100,58,32,35,99,102,99,54,101,54,59,10,32,32,45,45,97,99,99,101,110,116,58,32,35,51,97,50,99",
        "54,51,59,10,32,32,45,45,97,99,99,101,110,116,45,102,111,114,101,103,114,111,117,110,100,58,32,35,99,51,97,50",
        "102,102,59,10,32,32,45,45,100,101,115,116,114,117,99,116,105,118,101,58,32,35,102,102,56,97,56,48,59,10,32,32",
        "45,45,100,101,115,116,114,117,99,116,105,118,101,45,102,111,114,101,103,114,111,117,110,100,58,32,35,49,53,48,99,50",
        "98,59,10,32,32,45,45,98,111,114,100,101,114,58,32,35,51,97,50,99,54,51,59,10,32,32,45,45,105,110,112,117",
        "116,58,32,35,51,97,50,99,54,51,59,10,32,32,45,45,114,105,110,103,58,32,35,97,50,53,57,102,102,59,10,32",
        "32,45,45,99,104,97,114,116,45,49,58,32,35,97,50,53,57,102,102,59,10,32,32,45,45,99,104,97,114,116,45,50",
        "58,32,35,57,51,57,48,102,53,59,10,32,32,45,45,99,104,97,114,116,45,51,58,32,35,56,52,99,57,101,98,59",
        "10,32,32,45,45,99,104,97,114,116,45,52,58,32,35,99,51,97,50,102,102,59,10,32,32,45,45,99,104,97,114,116",
        "45,53,58,32,35,102,49,101,99,102,99,59,10,32,32,45,45,114,97,100,105,117,115,58,32,49,46,51,55,53,114,101",
        "109,59,10,32,32,45,45,115,105,100,101,98,97,114,58,32,35,50,97,49,54,54,48,59,10,32,32,45,45,115,105,100",
        "101,98,97,114,45,102,111,114,101,103,114,111,117,110,100,58,32,35,102,49,101,99,102,99,59,10,32,32,45,45,115,105",
        "100,101,98,97,114,45,112,114,105,109,97,114,121,58,32,35,56,52,99,57,101,98,59,10,32,32,45,45,115,105,100,101",
        "98,97,114,45,112,114,105,109,97,114,121,45,102,111,114,101,103,114,111,117,110,100,58,32,35,49,99,49,48,51,51,59",
        "10,32,32,45,45,115,105,100,101,98,97,114,45,97,99,99,101,110,116,58,32,35,51,100,50,53,56,49,59,10,32,32",
        "45,45,115,105,100,101,98,97,114,45,97,99,99,101,110,116,45,102,111,114,101,103,114,111,117,110,100,58,32,35,102,49",
        "101,99,102,99,59,10,32,32,45,45,115,105,100,101,98,97,114,45,98,111,114,100,101,114,58,32,35,51,100,50,53,56",
        "49,59,10,32,32,45,45,115,105,100,101,98,97,114,45,114,105,110,103,58,32,35,97,50,53,57,102,102,59,10,32,32",
        "45,45,102,111,110,116,45,115,97,110,115,58,32,83,99,104,105,98,115,116,101,100,32,71,114,111,116,101,115,107,44,32",
        "115,121,115,116,101,109,45,117,105,44,32,115,97,110,115,45,115,101,114,105,102,59,10,32,32,45,45,102,111,110,116,45",
        "115,101,114,105,102,58,32,71,101,111,114,103,105,97,44,32,115,101,114,105,102,59,10,32,32,45,45,102,111,110,116,45",
        "109,111,110,111,58,32,117,105,45,109,111,110,111,115,112,97,99,101,44,32,77,101,110,108,111,44,32,109,111,110,111,115",
        "112,97,99,101,59,10,32,32,45,45,115,104,97,100,111,119,45,99,111,108,111,114,58,32,35,49,99,49,48,51,51,59",
        "10,32,32,45,45,115,104,97,100,111,119,45,111,112,97,99,105,116,121,58,32,48,46,52,59,10,32,32,45,45,115,104",
        "97,100,111,119,45,98,108,117,114,58,32,50,52,112,120,59,10,32,32,45,45,115,104,97,100,111,119,45,115,112,114,101",
        "97,100,58,32,48,112,120,59,10,32,32,45,45,115,104,97,100,111,119,45,111,102,102,115,101,116,45,120,58,32,48,112",
        "120,59,10,32,32,45,45,115,104,97,100,111,119,45,111,102,102,115,101,116,45,121,58,32,56,112,120,59,10,32,32,45",
        "45,115,104,97,100,111,119,45,50,120,115,58,32,48,112,120,32,56,112,120,32,50,52,112,120,32,48,112,120,32,114,103",
        "98,40,50,56,32,49,54,32,53,49,32,47,32,48,46,49,48,41,59,10,32,32,45,45,115,104,97,100,111,119,45,120",
        "115,58,32,48,112,120,32,56,112,120,32,50,52,112,120,32,48,112,120,32,114,103,98,40,50,56,32,49,54,32,53,49",
        "32,47,32,48,46,49,53,41,59,10,32,32,45,45,115,104,97,100,111,119,45,115,109,58,32,48,112,120,32,56,112,120",
        "32,50,52,112,120,32,48,112,120,32,114,103,98,40,50,56,32,49,54,32,53,49,32,47,32,48,46,50,48,41,59,10",
        "32,32,45,45,115,104,97,100,111,119,58,32,48,112,120,32,56,112,120,32,50,52,112,120,32,48,112,120,32,114,103,98",
        "40,50,56,32,49,54,32,53,49,32,47,32,48,46,52,48,41,59,10,32,32,45,45,115,104,97,100,111,119,45,109,100",
        "58,32,48,112,120,32,56,112,120,32,50,52,112,120,32,48,112,120,32,114,103,98,40,50,56,32,49,54,32,53,49,32",
        "47,32,48,46,52,48,41,59,10,32,32,45,45,115,104,97,100,111,119,45,108,103,58,32,48,112,120,32,56,112,120,32",
        "50,52,112,120,32,48,112,120,32,114,103,98,40,50,56,32,49,54,32,53,49,32,47,32,48,46,54,48,41,59,10,32",
        "32,45,45,115,104,97,100,111,119,45,120,108,58,32,48,112,120,32,56,112,120,32,50,52,112,120,32,48,112,120,32,114",
        "103,98,40,50,56,32,49,54,32,53,49,32,47,32,48,46,55,48,41,59,10,32,32,45,45,115,104,97,100,111,119,45",
        "50,120,108,58,32,48,112,120,32,56,112,120,32,50,52,112,120,32,48,112,120,32,114,103,98,40,50,56,32,49,54,32",
        "53,49,32,47,32,48,46,56,48,41,59,10,32,32,45,45,108,101,116,116,101,114,45,115,112,97,99,105,110,103,58,32",
        "48,101,109,59,10,32,32,45,45,115,112,97,99,105,110,103,58,32,48,46,50,53,114,101,109,59,10,125,10,10,104,116",
        "109,108,32,123,32,102,111,110,116,45,102,97,109,105,108,121,58,32,118,97,114,40,45,45,102,111,110,116,45,115,97,110",
        "115,41,59,32,99,111,108,111,114,58,32,118,97,114,40,45,45,102,111,114,101,103,114,111,117,110,100,41,59,32,98,97",
        "99,107,103,114,111,117,110,100,58,32,118,97,114,40,45,45,98,97,99,107,103,114,111,117,110,100,41,59,32,108,101,116",
        "116,101,114,45,115,112,97,99,105,110,103,58,32,118,97,114,40,45,45,116,114,97,99,107,105,110,103,45,110,111,114,109",
        "97,108,41,59,32,125,10"
      ],
      fonts: [
        {
          family: [
            "83,99,104,105,98,115,116,101,100,32,71,114,111,116,101,115,107"
          ],
          weight: "400 900",
          style: "normal",
          hex: [
            "774f4632000100000000b71000140000000190780000b6980001000000000000000000000000000000000000000000001a855e1b83dc081c891a3f485641528b513f4d5641523e06603f53544154810e27260085242f5411080a818538ee0d0b84400030f9700136022403887c0420058644078a585b3181910169729f9413dd06e8360440cb9c95cddfbb1428b79d703bea3737fc6e57c18ebd026c1c001ce86718ffffffff9f9e4ce4b04b70495a55c59899fdfe1f34c51da6582447e6985242c1e4c1500cd530370622b0cceb9a692edbbc2550041a1e32895da57ec82c4d6fdd9fa7645d950dd4086a04d116620f0b5769720b8777295895d7a25c86b3f3d6edad97593ffa49facdc1912a1f1a07435191331c7c10a691e2c31f7c616b9828a0313b453177141a990c3502e33ac60f4891689338b23c5160d8fdb72624c457381cc7210c8da98ddb9d10e7868db8f17d3dad60cc1533f88718fda0c533dd6246389cb92da906561a3de751148f66cc0495d7c01f1ff12d3bec5fa5923b91aa6111d6cb6799e0f880c32f15d4885bbbde4371c29905e59b6f102733d54265394c5ee4694aeb3c5ef26e308db84c7b52bd189404d5896266369e86e0d86d82dd8b6c3125ec222675a26aec2db1dadcf0a962c30aef7ee9976e7dcc519b08d7d939e9ec6f1d90c9ede5185147ac75bd56f64b10d5f55f6435864ff8d64ae4cd386d5b4453fbaf9e05ed8ad09265cb564c2013af643c87807cc0527448b9ff7e0e989223489cb0834ed80e9151ebc3f3baf9e7663187618831628c18860162081811c36c58118323aeb0c38a108663b1eba4b816d538161d086eb40309165f531cc514359f52c5b1f929ddf0c4a68fef1238c884b092dd0aed6b6d95fffcf3ff7babedf72b75acae49c9633423b1e38932c4e5af932883c349741d9ee719c77bdf070710895921ed2c450a217900e656da5c1acd5981f6df63c19591a7171885d1888a4db7548c1ad1a3c6885a244b60c5229a012b7643a067d711daed9161ed565b76eaed159141849041ac9821214384c44888124424c41ab5db86b6e85c3abfd54dfb7375fd1fbf9f7b9488cf8d6f3653bb99642c844ce90400ff4fecfd77fb3af3273a3a1321a3a2a36b51944714e34b754d31281c1a546912d58afa0af5cffabfdfecbd17069b8b84aa2a0c6b16f2765993c0d434a98b10ddaafff5f4affeeff3f5bff6283c8c79045108d74f838beaa791c8c0d51fd52ffd33195c3c081918d104638c284c3042039381301711ccc1040d8c688c688406c104218c9e5f6332f0f3bbed76e755b9d2ddae7b5dba1f4248ab3dd0c078603c088d96a50b831ae9103d00e8f123ecee9fc08fcd56192559ad369e9d89d576cb5d558dc80f4fdbfc7778e861616cc39ecbbfef5c36602d5db473d1e9b61f992b576935161630402a8ee8837b77b790d34a9966095f0464bb9d2e1cb45d2274881d42c76174800a84192036db44d1aa9a92fc3346f270598d5113136a05104031bc0b3c40780b408683f8ffb57a6b01f123a20e3a131f61081ce2fcd933ddfd3ac042866ff97c3acb6fef887024194560e205e2636a13ae52e68ab2ce0bfcff7784deff9699043040114c897b2ab00a14bc2c2b78f7198896b276e736c168302268d1d57b9aa2ac6d1e7e062fed66d29d82974af40c257fb11b9a5b630c6e13f3780d9d8b47587cb38ca811844b7356275d71f95642600071c1486b1b050014c6040fff7a5f77a485f507fab3792ff96006700652bb2a9a3ddb12a554c1dd56ece04004476df6e230b1a803d9def7274ff1ee07ab74d2e06957730be726ac9df59c26d91c2c21f7ff1768db04e401fd7b53cdf63f7cac88206a005261cf71711acc2dc40ba0634bf22e578eb1f578fabf7f412e761710215212d351862042b720c4d372254a207809a203cd4b990e397d100a7b82c2827088b9be90abd43bb4aedc95ee4a5729f42ecace456978fe7f694af7ed759be7fa24b726b6c7dfee8419a2dd2f243d77268f7bd5b8497bcccd3be2a58ded6452da472e1de508a53418806902a07d6def6ce5a55534a9fb8acb634abc29632dc53f095b4981ffffa56a6d01cb8143394864db6267a9236d75d6846d87bc93d5c9b1434885fbaaf05155f872b100886015294a05d20668c10251944c8292c542013a1048cfc8903a889643a6d951ecc4b6279028059a1cb5033bda3db1435acdf462a3ceb22786dd4c6fb693e26e16dbde69b1eddd84b49fc57e3799882009c023fed4fc2446bb4d144725aad10137e6c7f7d96fe897f3bc56f20922229e8888842021db64c9b66ccbb66cbffb576ad39e83dfdf1d506f30180c0607e187e04310f43c08c24c9dd4ff2505a452f454b0c0a0a02020c0a0202020c020c0c0fa1a7d191804d4374ffea703e95d6130280c068341e143613028140a854020107810e8f1bfad9807a31bc51662633426880588488b581c57f97550bf4fe6cebe44c1d3c8d70644db8a078dd8e63de20f4ccc9368882b7dde10fde1099c67412fc41210db712468a324c6c746436eb516041e97b6c0021f9e38ac1624929158b1667ffe2f14932e1cfe88f01efe1a97e2bdbb3f8f85c79ae1b55fdc78848ce8d8100e7e88247c448e30442911a25c0ca2411ca2851c31c242c434d988c53488655620d62a47dca87ad67234db7b2cc1a30d074f36a25e5e5a1357b344f40689fe0089340e1779d49a603bbae263f022c50c8c07ed3ca413218f224a691aec884eb3b49b2788fd5c70c6503749c8bf46a85a7e1f7ed1bf1836d8a846ada071f1f0090889",
            "884948c9c8291094d43474f40c8c4c2c48764e1e7e01415131094959b4bc82a292ceaeee9ea1f5bb0e853edd0e0230807b7283c56a73385d1e5f20180a47a2b1782299ca64e95cbe502c493cf966faeddb7f9ffdc7fc3fefbffbc31f177f7af8affffe9fe59fdfbd5ffd25fef0f1d367cd4db3bc28abba69bb7e18a77959b7fd30bb3d5e9f3f40044324a468264ed7deb374ed64ba0e37ff74c8154a955aa3d5e90d4693d962b5d91d1a73ba3e309c20299a61395e9024b7c7ebf30782a170241a8b2792a974269bcb178aa572a55a93585135dd302ddb713d3f08a33849b3a2aceaa6edfa619c17df111104cb8886004d1932d0561817c920c73d56c20c39e2814aedf78496ddd7ae6688b71ea591ef2f9b972ac81d243c0164f698efd383b2f142913a65bed4c091c88cd022d4b844a4e6b39d8b3dc92429642442f0f872454f34d3e1a52ba25778062e8bb3e28fe7ff01ade2c2d2af2f053f22f14325495f5efa316895b62dfdf6d2ff002b372c59f8d31488f59fb62b0d20a4b2375452f519896d5041b16bb4b9af3e8e81020409795d259abbd863cab13019fcb8b3c565a7c18b57017153a9f1d22ed83217fcf82b48f4fc6896bad1defe171ea2bdfd176334c5fffd5768caba6f2fcdebc97758cb06eafb18ec045bc07ab00a2c058b08f321d9f8cb24f7d4e6e8c2b7d32ae9b023ac3360b05d73cd2f944964328b67a1ccbb61f251592c930d8a8c668c7a90731de98e2b433a907ae44df011fdffc8bfd2d70fff215da153944f94674ea6780a05efd0781a4969ed138e8b21062f2ccd2230a792b09009c0a9c73a9d2f00361be771be0e38faaf8e46f83a7e6e41df00ba4a91cfd7f9610b5c07e81e50e7b618f94980bd49ee953660475b3e0ff8f955ca97c712daed31d08337a2c9fe8e73f1a26e6f97835095ffa467e558c09ea7ac75b11d272e55668b9b80136da957b601ba6fcbbb815f6660641ae0943b7f17e0e4a71ef4837fd3dbe813ff9679e869ffc1c7466e0774f1fc1d80230729d20e9cf07637a16effb167d40582597e03805f02e4f5fdbc621b5a02f8d90974d8b7ff7f15390370ea1c9807628f98f261c0a61c31b297de765ca34ccb1f03f3f64c72e637817947eee2a1ffc0bccda5b97206d3ae092063c54b2a79dccd633c09460baff106ef6d7a7fb8fc0b10030002adfaf385269e9ff1fb7fdcbc9acd93782c1fcd07f2483e9b1fcacb891dc765ac7e50aecf262bcc33d5a3861ae216035de44cc7fba3b34d32d6d10e34d20273db16c23edc3e8e677d3249219ea81a155410b508a822652a5ea12a104d294a50b8fe785f09c5979fdc65cb6c80fec9ab0c652054be971f7b255fe6440ea6254d59175d34591665e4e5f563224e50fce31de7b00cf4a1911e77afdbd1d3d4ce9699eeb997fdb412c08899282e94618647deddc8d1fde0b2299a914091b70ac398cfb0d09bfc7db8f6ff7ecaf7c5fb7e701c765f057296a3cfeba867acfb0f099e82a2ee91610a111676e7ffef9d6a7f1fe93f225d29454a320c22228bac1fc2c5259337b20cfe2a847266ba9acb2b00469ed994d540fc058afa14304cb90c0bfbf06696faea5fb8eefb899ec2a8467bfe272bafd800e2afccf422f3fe0814651edc304116166696fa410ad3eff17dc9a2e335f8ab231edc8e9c9c5ad005b2c17fb77263dddf2c43fd413034dfd408bc16e5587ec5840b81857960634e917af4c24ccf37aabc89f5d2e8cf68f8a8ae4cd6e471533f1b022e1bee2e127cdba2c19a320991bcaa91ac0b1be3be2f327f908f44fb0820f1238a1cb7c62f7a0d2c8a9281d5b05abdb123e5061e95b2ffcdb42329fb8f70591f28ed446a79a0895c4c5e10a1bb0a56eeec6e4fc4d447a3071bfedc1627c1eab297443bc2fde311f7b3f66bfd526bf0fd35f77e2c89296811d9a532a10cbe95feab354339a2f0c35f0af5ca2fbfbb48786a00462c1dcd72fe7360ea27f5b29151222ace3739c2c4dcca06e2db261dac89b3638437d5bebf77f0aafa495d17d6ddfe89ed61fe1630d1a34ee7aca73658cb1a9adb0f1b8135c07260113017980e262289700d6bc42f829e52f4fda2b149e85827f7008468bdde0708107e0801713f8288abfe300963bab74cc23df3dd08618f2efff2ae63e53b64502b9f784c0ccb00d8a915dfe398579cae726325227e99c8f78af865062025e06981a2672688eec5d4b54589465a1343e0891cb69559644cbc62690c7e76b45668369d94da4a1d2e20d8cf9045d712c6f30e4dc057a074ea8a079c3761085c1811fe458357d0d3cceb1f574c1c2927469c5f103fcfa1b964008322931da9497be5daf2e8eb96e40cc6e95abce467ced7ec561642f6056de2d00b26bb3c79d1cc3112b6ad20c68812e20ea7f05cb1e3f0add775eee3db2c06ffcfaa9e987bc712e09ffc15a0310ef08aed9efa321e71d6d9da5f41acad1faab15564b68f3b2bcc2fb3afb413b4e515d53c7ef40b6f92183a1419c37e4d4b5eaa8609909a433d4f0d783883d1c81442090ab56206790ae9db3c3dc24d36b798dcfc92a08e32f472d48c28939c89ffad07a07e5c014871158adb3c4f9bf4659b63e416195ae84be3b14b8db7cecc0d3980ab5ea8a9bdc327a4a93b7edb3d0a9ef9614f65cc75c09f20849fda6acf9cced72cd605a0d59f5cd12c7c7c18c5a7749809c62fb7327e1d6cf717e0fac76e7a3f3da985d07b1c7a0bac5dbb0c602a03dcb301a028513210fb7501ef12809f1728917b65903af28e4ea8b126279de3394dfdfcbeacefdae2adb9ca57ed7bc672eae1be5671be81ce0b39569f",
            "737a96ffbe6751ac9a110fd4905f52b3fe57f71495c6764f1916cd9fe3baf047836b3f7c77670fae65ebfbe263f1a5ff0e1c8eb3ee0eef7d25ee52fb4df6eb82c96740ddbc5e695a7750cefb3c66021556b5de6793174381771a708e4a84fb2e2e71ad3879e7fe32339fa6c9fdf91600c089b6cef3f9b325be60593fdc7148fbd808f0777af7c61f74881aafa7254d441efe5e1774ac193ff530cbea7c717a29609520f5178d9fb00a4e51456f3985385e169d3c55b517c0e3e0335dd506c95c7c2a0be37539a28cf7508a4aa71e3fa2ffdee25721786be8ec720441c74060c700f93f34a9d32dcf47f068b5bd19b1de685eba86be96bab512fedfafc19b90af23faeef72ca62fd7765302483ce428bcb2705363685683b2bf0018ddaa61273429d25302688a21d59454f6eae8093504cb624ce7ac66ce27005c871be3786fb051889c45add0009e3e0d7ab004ec113d4f6e3bd7b4954d605639937944b9534e2b00f51b4443833454cea49721b82c26c6e8d60cef293458fd4af91303beefdb92d3ab9958ba42b3f4ce3fd266539233620fb34e0c2bbc818e18701cf4270456717b481b6cde609d6d0338cc29f1994bd5d39220ca285f59b3573a9fdb9455e8a5275fa1585fbf6c38186e1419f9f6d7ab26a15e01b1dc44486e00a9b2d0d56e641919c2f3af869295a778cf30a330e41c835af05624e059a8f2c4636cfc7e16f17a00414888624e6da6427d8e039034a15ae52c469678e019bbf40ebc02ecf7c4db1175a48b0ba268736e9800ae723f0f28fa038f20bf67704457952bc99b1e1e69c5c42cbf34c0f41afcb1f0eb31c7a098023dd009857dc83265f6045efbe5655dee115dd2191013790af46ce112e9bd5e86daf99c32b56b954e3617bfc77e56bd4ba12680d41b143c5e7105ebdaaa7d152ebb654d02603a9c430ffffa611da04a8eabfbdd2363359005104f81594c938206536c7ad62885bad1bd417e4654c7b0f45b464fe2884c12b901588bac5c64b026d78746db9f7e05da208962009fcb35d81302cce21dd8b5d72c57c65f40ed0d524a9d9635b29e0eb91469496958e463c28132266853f57757471c63cdc6d8cd5736cbb7eebd1a9a9c94a3fde928c85e01effbc40ecf3fed2ad44bb7c6939f4fb82c1b778277b953e71abbd323d50670ed9e299499cdf29b94f62f011f6dc6ecd3ae42baf7aff265f6fd4a3500cd823bea47081384646b7a19918785e7258a24715b9ab2c7f30aca34800197ad0da9fb6394395e2f5d85f8067db26148663019cdf0bff615ad2e74e9a4f6229fb6a973e0a20595991e5583e38b63679ee818689975c2a96a3097904d3e8a6e05fddadf868fcc45e28fbbd897086d241842f2fac9f91994785580e0d26f262f5f20b7f768ab5a0e2d5503bd57210073547d69ae1def49012f18a3f0edeee6ddecba09cdf4aba471b77c62bc23b4893fe5942970d87be006d9f50dc46414ab327337748da09dd56a7532f1a3dc333a4e524c6964322f2d62a1ec4723e5d0de534cc95e156aa134df3f29302d3345bbf41764c3fd9eac0d5df93489e75eb6d78da0dbe3e4e78964f4ca2f07a153560c345d88a991d3064f266c572cc4de4e1567275464fa79b80df29d8b743d45547843d81bcdf94a12335b0f5e1699c91a38121bb373b693a6302d2180880dc8db211b16f082c1eda864cef453e3e71afa273b73608cd579f3fe6188639ab90ef9152fc3ac84231af40151d204036dc37ccc702c2c02296160c238846a0351e81258b7cc19af73c2d3596cb8ec3d03b349e4d9332997bc2df9144ad80cc091c95359f224a3855e2aa565d88a151930635cbb7408018dd566aaba18564e9ffa231a9aa68656956929442b5a19c29b8cbcf76ce243a273a6e60db4c98e4b92cb3907ca58103c03b9024d9e2bebf6566f3085cd86cdf5d9aa01c48f4843bd4631a504def78d129ac0ec2e9f1893dc25388f7380e332798bb3ef275c61cb8699abdb195de84bed9c8c7176ae38d74dfc2c9fbdb98984810ec16a51407d825e21cd8ebccb3dd71c8f64873186ef099269e3323b995c9178fd8c92e5d79e73baa156b9dc5a077ed6d6b1001abe680e36fc158ad303d06322c3d447cef30d65d3ae85e497ee439bb9b477b822d03190b3a778366ee7e5c9f516d664399d53e4ea258073f07072eb9bbd24f1369b76cff215ede1f267d74aefbbc2f8f74e0934109637ac3d816ef29df60eb4d9e0b1afe139854130f7d52a3dfd216c082d92690b01ba599688adc897761de90a3d5d82305bd7405e89aa437d12ac00d37199bf41d11817f614ff0ded8fa0b0434569c2e8b3bda14d112aa7d69b0c2ab4151c6ae77e9ca24a9d643dc3ca69788a156fda87285c2f98f22d5707a7b5669acf659db58322188a7bc20b61b957fba4ce9fcaa3def49b565a73417e9f01cdfef0d8b2912ca340a16427bd9414b8d30b89ad0b932a4df02c694a7c64c672bdd302469698fd838c8ce46d13d00cb1bb7ed40616e9536b5c298b83cb1aaf9c046dda24c7587a09f81c8b6d9da44183689168e33e3548b7d033e1acf7cb14e0d96a437eefa9e21ac34516e29ec6a726647009b5742125c31156066f61d5e520d391eb0f65b93d7fddf24c68fe3d2b0cfadb070334ed80f615448b0b827f9f4f60e7dd1143f6ce04d04be8b9c45e034d6bf0bfd6212b384c03d9a44c39fbeee40ac6b00ea5ae21d959da292d86d269ce93f60469c79c1ae0f974e1520d9f2021af15be6768c2848b952fc670724a6827df934edc2bfe9b512e67e4980fdda732c0eea24e4c39cbaa26f9ac65eb68",
            "27eff759f8de4bf4e845e521cbf60aefd8017e69d576e5f0cbd08593ef9777386bb34d69f50d687a934f9dba9a1863761a50b52f23852a3d05734c5079d681f78d2326c0f6d962bb02d362a126059082180ab929d923262234358942653e14e4db264cf7d43c4d24cee10091648bbf694d32c725752867165c00793cc3d5877b7a0ef92ea158e56a741e19e3264cc1b1543a288d16920ba45dc5b54ff73e27fdab0d7bc84636f80a4bba0ceda654011d8abbb1c820b2898c10048acb72387bd992fd94b814c1a98aaf1bd852001fb71cd32914eaea093e6be7d22a687c0fe1ad2ac68e35c7cf246ab9949f3a924b34874d99e4b9437574097e9b7c2ca7b8874b844b4a4b81ea102a0bd3727b838412f092242691a465bbef5e05abe4336619689d3f23ded2067f52ddec47d1808311ffb0c2df79437ca858934f80d7f94c677a823d1cad8cfb00ea880633224e8379972ceace299f13bd6c4e83e463180fe00eaf4c3becfdb80b065f5336f70adb11ba7d7c491bfffaa52bdf625132a7f01d220c35d61e8ab4e3d2e7aa61f88b8841815d83025eb45b2280d7c3afdf866ce3e9df671027efa795af77535dc30edf8e2bdd1c6cf23c58a850220507aec21af5ded05838ec4b4868a2e76db5843ae6a8c90e318cdeba65ad02479279ec6bd7061c0d083c5b9d11b34ca25b3c38b60db936937a367869a05a765b110b25969e92a40f0bb4254c1ea207c8d165ca8871cda2f7a4c21e8318f2f4e84736ca865328174dd2b56d851003fe46a4e7df872a1348c1b7611e4e3566e0c88e4693cd258309d43dc7d7c3961ed4218b42924a9263f1a2e449d22a28ca20d5fb29179a7614e2a5766e0a13be7cefcce58275ffaeb6787fad9fc234aa74f00e4042d2ad0d9c622586cf8b9220f64a36c7e44f5e5ef6b28c39ba718301a13a4f3d6ec701b4ada05ea20dd0259be8a34ad45f5044f4884acc3b40546215b0a324ddcbd94f25a7a06b40b724dd7f1ac5b7f1012170f96b4b97a94affb269169c6b1a9e90fbb91f5da66085af510f3453fb0d2328674ffeba084689ded9836eb0e5af4d98a9c89a868a02861a889ae894d90cae8b57cb6ef55bde589f3754e0f4e8b74254798fb02096e4a7ab201179fa33709ce7ef9a7cc90631277bb35cd0992acf660a5760c142a1e6c3aba641c2ab434162bd983518989d66bc94b67406d875a932650719c7e72a6ea3d7c939a58d230ac0288cfad92f1986b9a059cb8218e302f8ee032f754904dd9006abeca792a1ee6b0ff5f583e81e3da5056b929476487c0599524d36bb6be1d6e7f3cdc76a2f094b16481e252f9e29f57b8a4e4b93a9cdb29842b280025eca3ea28b2a3ecc06968605acb0546e7023ec3725d2ceae1b465a6e8a23ddd1a4dcf9c90d234f1cd6c4d38ab72b5c6f05f2e4396456849f83768219b60d149b4abb937d5711562475a54e9a6a489fa47361e5730a9dcc2626076060159a1e6a134eab45567146dabd521e96d57e8c5565b29a42ad410e0cefbe56038b91136c9a5becb374734eb63f6be5355a33bb9f92a96488f3f3d654e042c6e0e37af947310fbb063a1bd980934e560162bf04c3905eaefa05bc859cefc55ed98d8ce0003487ad67031393baf3f270e5282e5963c8856e594f037bd6c36aa2922096fbf07e18c5fd125c690c5ba27a486a31849c8c9e60421b427c1f914ad4f5a4b6b4157431a4b72429cb3c0f04c733079a983a8c5fa093d22e3c0245b5f5dc6cf4f31f7b829790c3fa9db1c14f65e040df98c862b3170c22b57fc5f5999cb3043b205f7a15a0031c5882d1d04bd496395bd87baf83a61259091929e9ce833188f5a16e0a85a37467b0c7bea75c87c68f625d8247f22365b8e0f1730d6d4f405d9412cc2acc0e19a98956551c3d8978294cd6a11a5308cc3d30a71d536f64cd8b6ccda5375012013f2990207549cf3438b8ec04540b0124995e49f74234c93e98869e7488b7e135765b581a63e83f4d75f8ed425269e5de2a775d1ea60cafa0dad8ce6a03012c47b121d499b6500c178f73fe02964335680677412e84aa49e90d5572d3c0293ca2d4121a4f2f48e3579d3535272815f04ac8eac8ee263bcaf412201c0cf176318331bfbf20b8169e842680f68b726086b1a315a13877967c2024a55e98c2185160926465e8bd244abc9e9178b373684cc1283558ce0540cac6b39a54d78b65f1faabd2d2d611ab07882c814b0348dcfe6b0f1d722f4c23d542e9808b39f13a00634b54b064c48545763c8138245b505ca3d2d91c320ae375878e6d7089556e9e4118e3c6948ae4b9a52e4312e812c604a094a252432f6f836c17e4b334379d6a494fee62dc378048636209043cb44845382dc96379c426c19521328d413b7d187cde6a538bbd9fefc674309822a54d152b5755781bfcda93bc6472b2ca8f04e41c2938d035225961db78fe6c0eca52c5c24f8f649b43576fdf72a08c82b6a202b71253c093d990659587ba9d9c2215eabd74de40a99fa03fa302def70de08b11b5db72778c4ddd13fc9564c75f8f0dfefd0b186110c30800ae8923c8d4031ca477b3a7a0791dcffb29525705330e990b461dc39c5112f12d43e53dc065bf756d805d53be85a7e76c7333c62475e66dfc4531d787b39af6b470cbc079dd103625d0b25f8c7808fe790341ad8a2667bac25a995e524e789c4de4ee1a3fe4913c4ef2bae326cfb90b7d265fdd91378023358ad8cf1f67ac1ce3872a0bf95e2becb3eb745ef2e22806171ce3b1941e60d5d16d41cfcc084e8562086817f056266e46b9c3973550da9238cf1a6c0a47",
            "b37ca6437ab6eeae4a26ce1287a7c70a3fcc5468ff00914b6490afbc4969136a137b63ce8a7fd3cf0c3cb3b8224a54dc27dbf70aec29f2fc34e6904d0e24e45be28a23c7e2fb4fa9c46aa807b3caf58a74b12c662490ed96cd580539e02afba979bc92cef9ad91f32de3d668ca4cee7cc37a6ab642c6ca51d253e8658a91fdbeffd0632c5ff7e63c0f4769b10de6cfc3fa683f3734b24b70e1aec2900fdf5de50d83281b8660bd8299273d0195302b4683ee7a741290cf5c25254f00fc5c9dbf06ca4ec805758b9beebde2e87db7eebc26411c12a554adaadaec148e7cf00661f65d7b2a89972bb0779bf48f72ac667f7dcf889a484eb1ff505334fb39bbc99881ac67ba492e30a07bf423c93ee4fdbaa263119516c579fc3e43eefa4cf5c162cc8663c52df8912e2cf5f6aeed01eeec200f540622cb8a681c2036b081dd7efa6b8fca8e15d5efca43cdfbd3bc54afd8f225c85ea39531c618d36443cfda85a39ed7757f3053d8477137fb2a18f2a881650d2d4c3992438b7e2ec99f400fcd4def9731c4f05773ee88328ef4700fad63bc550d3e5e0572f288edcdfd0cd44922996bc183e5805b0a6fce854f776273a8b9a8bfe2bac06b93add358ac9ca3f21b92bdf31ea5a74b1f5091a4cbfa36c3e1d6a0a04333f05c344c55b6b9b02e6390a8fab8aa86c5167e532f11a517f22bafee2909791a4ef142966c580824ce53d32993e8e402f75a2706e789b8a4c167954082d7f75b7919bfe506c2a93f5c22ba58ab205bf77402594de0f021f8bcf28d9e27073242a098f79036349d1ec6f904cf8a19bd8040016f41465149b6aaa728496a3d617bf70297a5e375a1d7cc653904d685db6f620a2fb65011ea1d9b183fe42e70099227a1a2180e46f39e98ceb26aab626f180fd023740c080f84a25e7b8a5461281c811062347448e4ad436ea05f7bd34b8a0f4638225c2ea47805798f732887e8faa03d7fa3e24a069139891a6436c9f9fe8e71c88a6b1de3a996c42d9f4bbb90c761db4bbd827a61990f9fff9c78864a7ca4800ac44d8ee6a9de3da51a729c62b8cfd73d54a1ab76ba3a28260630b7caa845d6976b38c32ae0dd8e802b95648aeec339c6963ba34c90f7480e88a5e88507fece4711680ef0179e9265a7eebbc99708050edb1294700ef4e45570494d5c826f09b0e11b970bbdb8f113659187109a88cf3215a62ac78c9ea887bce55d28245a4e49636a49dcacc9e4271fb7d05c82aa9609c6af572fd8149a5fadabb0527172ab6ae060c4675439a5a6d9b2be6ee4a62068f2d988a1882adfd9199c3fadf59ba51e06b51556bb102956f20e55f4ad0bf5103a250f36a67a1cd85857e8612ab2b77b409302e309d81efe4e5888f950c04bed06f9c7c57d58d78b31e8250d7f89771c6d6db42da00e75a9b98aafb6701674356cb2f1322a1979299c51ccca1681762659961f31a44b20d06f5015e8d2fa0bc5a1a0448114654239bb930be05bf54982748cd7d0fc88c78ae6df617341e04d706674979dfeb8757c07c587f7d124dd458ccd3cb3c082e80369470cac37847ff928dbf539e277b72934604919b4b28e42502e3f8c8be6b1be7432b4245ef7ea721473be9e593b777d1de0a441035ddb0a16b9a6cfeb69eeb28926ce2d12ef668ba418df1350b32ffc684dee697e27434451b6814b4bbf72e6a6f21ace3cc18d40554c1007098442485763ccea650cc74029b7bba7d4154c0bd067e59af63146012618fc72bbabb2d72341ae9f4f38ac8bebb6850153afe89c5d4be494b9e614ecc377d1f4e713ab46c9a9cc4e129189f1bfb7aad7e9d00d395794fda7c43b14841c4b554eeb063370a8343db543735bd811536579648ad8090a108b0a82c0ec0e654b9297bd6663866be931c148dfc024da77f42050925a706809d105435ec4eed0eeec3d7e4aeda52be40bd2d29a65343d3b80f102e5323a90d33ea74254ae052e5196d86261babcd94a96297c8c8d68d74453e89e30d71e84674acf27f0aa6c3ad41e2e6f3b8bd021a85e78f57d389e3544729540c336ce80c43d77289499519bc1c4a93d56dcde3b666830b98017c760c1edca35ff8cc7ea29fef13acef0d0e5d701bbe0d167842646d8b15572ae2fb04c4a663f5cdd09e3dac34eaae8b8cbee013ec6605adb8226a483b1ac97178242e941d7248b0d15d2c338e9c5b5afcde54cee9b569b8cc2ba33414496693d5597e72ec113682ce75325634cc78253ad82f6290dfc52bdd2f8e76a1601a40967873d35350e6389345307c31888c10c11cfe648fdf6382543f350c9f8f96df0c933756f30d552dcac8b5cabc1bcb1dc68170eac99d346e5e8ef8f3a87d955dca117b9bfb54e1f8a2df927437358277703a313c555651ab97e0db43d5a82ff04322242a6fbbac9244855c38e7ae13b2285448140be9b4fdf0ad94a8447926ef340d9bb8e302640aa97ecc66837e2ed86959bbb4138623ad0138038a799f0e5053313c3ca19145304de353d3cd3a69f17a735096f42385cbdb25548fe4d923d7448c523a3b809a8040cf5a5fc684fc9f0789dda29432faf555c823cb6dabd51c0ab40dd5c9c4e25792a341a37862e61d58d9127596d559a159ed1a9f0e94c61e5945a268f215e034da2eb296c495723854b9d4004ba8a165e0f5035ef837243820d27d323c4c7881935aaf591c277eada079f93552f54690323fb31843074086bd084ccdd1d7cd6f4898dfe11672ab6b76c99bcc6509399aef9e9ecc5c2d8bcae288f105ab5a67c51125ef794dfa44b7ff58a5c0d7bbe297c7f4446f89f871fd935cbfc3552e98c2f36",
            "538fb935f2da992ac2490b03a782025e9863f1e1cd4b63c874125c5533bd613003333d8d61b6ec0c343e0afc6481541bd5aea47012934201c0e95e30283b33bd4c0c578bbdd1ed2a92130b2f94515c12fd8c098085123e65190c13938b545f22d796c4daed6421bdb256b41d5451a57211b1e193470a71e0a19feb4a29e9dae203c95ec7271c320d85ba915e7d745b95ae74fc65eadd000b20d306e41b83d258f8d933c4f99e228fce61da7bd03ab64d2a3a20b1ce706a535610d83ac850fbd10b7b429d0a48d8effcb9a16bc68cbabc4f83f80e950ac05e1f438cec4583285d93de50d7b964955258060cc20da9bde93cd74439d59398498bcb520c2b9265aa4333b9d2011fd0052199aff3bac2f8397f9dd82e469df036d4e45740c5e7d8811fc9d4e435bd87250365aac53b7f772cefdbac40bd630f4ef1ba287240c74ab89f39503706972c6d081e93380a1a1651dc25c1ade8f3b00479afdc3a8e7239aa098f32979148817e0df263a82b03731c0c5cfa124b36d0a81d776fe67bbd389c54f96140d6f904bc97bc5700ea708a216d4110c3360c328747769274434b320d4e354341c2005ca4d437c82f0f32ab347c5319b5f046487ab4a7b4fb2f68c2a646c4b4581b809658713e611646565863e3121ab42b3363571e387bd64109711eb8bed700ec70f83fbe03232a4e62f59a497b184fd8b6a25dc15acbde56c5cce5dc445cc380bd8938a52d5441e5b8151c70f3282cb81d8c8d2f23fb6596abb26c3cecba0d5c62937c8b795c2feb53c6606e18720686cf3504d24483db7bee2f00475b9f92a267b4cbe49c9b0ace3e61332ce9c57de41f7ab46c90ed2140481fb14464d8d55c6c8a5d22e7f914e0e600a11d4a3ad63173bc415a6c315a69f0a853416e44028c2fe3526d6a59f09eb45cd8f27422688371a3529b3b7a6ceebe5b25342e1ca7802a889bac66fc3178f1da4013d285db6510d33756da737dd8e2ce358ee99e366e10c713843f7d6ce27bde8fd1da7a8d2e1808f575d85f179432cdde62b5b359f536b25e0a78b520eef357e9db9d013f062f5c78701e5e525c19f97dc6a7314bec1463774f008e1c71dd862bd86fd96311e3a49f43fd1d592b8bdb125cb0222417006a0381377829b71d9aeec87d77865c7b5cd7feb885093293beaf328afe88dc9a9d0ff254df924de172cbbbc2dcb442339660709af6de77f362680f27d94b765e21eff6c964ef956b74bfb9658c2506dbd577b9eefbbd60a15842deefb8e0cf45949deb0c5f106996346b472cdcbfb9d6c54df08e79a636206ec3127d77056b5daa9dbc277de6627fadef72eb36084d5acf06def1e8c3caf30a904aacb2424920290b7dc19bfb6b7d90f99e65bffc7440f007b36908de979064cdbc6269b35795f33e2724d4ef85b6b379e2f7699e4e7b686b80bd376d7a0c7f2eb673594646a4d95be8da5d671ca1071441107f050af2c4df1bcda6eeb656a9cba32059a5990ea226af0c5315e7d9170cdd5ab3a7948fb8511f90237cf62034ad305d1defe826d1540496690086c9fdb5d0519147ceb68e6f329a306a7f418be3e5750978cccefd784a8aebaaa248464729d5c405509e3bea2503cf9ac7db40c9bb701c87e43be868fbecaf2d3999433be47c3396e0666c40f406ffb6caad1b38edd763f42d0ec1e39b7f55c08b76d5fe97aeef284a19633de966207bf6eef81f0f1949267c880e205f4ba604ab38fbc3bc5d73d16434f950e25406c168d5069a1dda3149b176a584952159a8f2a5c74325d6e858c57053bdc102790e6658c047b64d49f5528a49398da84d9a152d8973ea0a12abecfc3fbe3838f6298077f8d330040be0ed9b72c6274f5053ad944e11aca52583928f54c06b2d71d07ea164dd2261319c87048df0030e7d7dbf2acea3da48b2afed681b0ca79dab1ab6199a6085cda70ccb22444601db2a47fc326d209ae3914335c3a54d0da5f3903698427fa777959ca29286b642781cb9738c29af7812f9e8f385d94f335f4dd8a1652583ec9e0135624f5d510017e9928ac08ebd2a3cd4fe85dc67bfccc5e7280e5ee731f24441e294d6efd4b1e24e709a4ea2ee6e19c6e60a5f2fb06db45c388a1b626102943bdd383726d76ed9d71f0e449bbdd4126472716fb432deaf6a4a06d1051146c48f183859ea9573fb33ee536e6859df7a5d2cccc2e75f916b3d5a074ea172715d3d14000e5190a9820f23efc4cbaaa9da3cb1c15fcf1c51e9ec9aefc0697345e9bd185dde40adadc1543c17682ab825e8afdc50ba2f1080ec41591eba7ecae087a318c002e530c337c829969619088279b0a1a394d6917b2dfad3b39fff3ce67907e4b037207e0142f2b907deaa32c28795ae8631d65c81288ea0b20f8e84074ae0bfbe8128df8496548930d5fad6c148490f6e866d273b04009cd900b0a3e074260100c05300f06c07e0540170bffdab98ce140000005b825f465c0a416d79ad2f46b3eb0a277ff5d4ba63f6dceea44460f94c2e69c54ac57ad1a5b5845a3508fb3b572bc26a45724db1cc382415bb4f7ed66ac5104dbb52871dacf4f439afddc20562abee5f690ddd767229f618977ec8424e7cc0c10e0a9f267e6dc97b8559e092478493271dca40c81534de47a8c8a6a6858ec278dd431f9710741b360fa59f88d7858925216c41e12892827905f3dcccc1f6fcd16c303164642496fc5d4b23d94f2ab301b000961e97804b96f9e45b922e51f3b50fa55876a49d672f31f94bfd5a8904bc28f99b50e4313c552eddd395cbd02e2d4e8e2180dcc7a6dfa131fcd735d0db2461acca5cba1472cf",
            "86412cbc3b3a44a9b76adc00af98eeb5f69bf250ec9e02809050801f8c94f09284147916bbe560b00c438615a0026b182f96a6649c52434633b619cad13d123e0ac94023c9a7066b8b65df95d6672d7dcb9c9a96cdcac69db888b455e447fa14b15491eb0ed7b60bdddecf025c6cbd3564ac9d8c92daf60eb7a1e46b7cb1ad4bf09371cbb8ca8cdf470327b66d2c2b0b13c22b1eb77a8cee670d784401ae593387e5ef1d8feee75b580d2237101038d869a6fae87da271d5ae817bc57a4f4424c9edb52571342335c872e317c0bee5ac964edc1bc3af009a0bfd285608d28c42d8169779033067b5ace49d0f0c5f86c558ef7dc384692ab1019109ef440e0d38d64640d6b946506989e3504154b59da50e8b1ef2664b2587e43f72d956961274e711720aed607165559354ec1a8fd24aa7e5bf25d374722c7ed6b61b4605a3321f5e7b4d4b74fd506d4198d5e1066d4523dfb61c54512b0903f7763d0fcb62378510a352dab767885b555dc05cfb78e50c8c86f7c4496dc0fdfb8c8c8f822c8131c43dddbad3b7a296826926f358a5a36f55951a280543f3a634b03885dd3504955d5abcfe6de713646acdbc4093e7fc7bcc51f09ea8fc289cedb1bd5f32745d7b3f940704a8e8294491dd7bbba2b5aa8c4d781539d0cc1c2ad27b487be21159db8d93f54a80d8bda68fa43a98a0d94a9afef891d0a90798f76ae6b7457c79fb032536763bcb43bbf663f58a05689b064a9da697349e1f693b63d92fe14a485990c18b76596cd9d7f2ca80756d2f2da4a15aaf31a1c6a5ffc3b1a7401cb7caaf75b984d760f121efc06c31840567ff974f49a047489e5b77056e991cccfab62fc9887221b986d40a89e9a488353a0d0fa014e638c312f57b232d7bb0876a900cc03d3ec749772c9315a31a231507249e02b6759ee2595d1e0187640d05b8856746204d9fdacc5c93ab3cc6c364dc608012de8f0ae9d2fcd48bd9a290c1bc16e52ad6e5c76b8ddd253cc0c317700e4f3f35abf30840e29d7e8e1a2e7a8d88f4906515673aafd75feb97213edbf9296da60df1775573776000da9d6a948bbdb84e3a545b01a22752d4b906a307406d047ec16bf3f697b53d5ef952499678d3c7431399133f221ccda0858f2aac39f87dc6186aacd67eed4b5bcbb421a56c19a100b88010409e56fa1420861e02c8018704d458527305479b8205c4426ada4d2da70d2cf26be406080c8bf3c764c4cf6902f4a4c7b852d03fd17430ff4cd30ee4b7d188b87aea6afc4835889ff6246aa8d6e0aa33afbb458fb118c5fc5fb9b440bba47760b34d193fc242f551c08b90b610777994293e535fe4e73cbf61990d5c7f0fc811078a94d46f9addbd9ec1e2521510fcbb9b8d416e8c837d4154dc52141460cb0223a81c9107f1b91a038fad49ddf4e47be42ad949041a5a016cd9cc4bd70cc088507e6054bcca1915b515125b079792490ac420f520eaca1dca133e77459ea1caf42fae4e933a0a7f59875ab28d850f58779c4b30333ab093ef8a28d32be02dec49987ecf7e46990d0b928336d15a49e1601a94423fa6b30a7a6b5eb5e256185e175bc95ceb06391b9a5e2c2a66933295eb67435e46584da270ce11fc8de516e5bd293e6578eabbff94fb90a9b8244d0f4664296fd399fa94443f5ee164442dbfa472fb96a81ac1c8576d5559389a44a3bbe9865d77a20425996c32fcf0601b737dfeeaf8df5dbd23b38b027497eeffaaf147533b22138c51d51f696746adbe2726bc2161b6ea86d9973f64dd9ab7a6150672475688df991ffc302a14f0a29d7b77ca5aa2a3f4742f296eb78169676a24a161b0f99f55c778432134e7c18538ab43ba4a6daee289dc44afa31b669f0d470e95c3e43779ba7ba60a6ed5e8922465a47d6cefa33036b791f7c43924a51b36649088b1b24c6e78a867bd903e7bf513ee7511631cafa5ce7e8e7533eec93b07532439ed4d1b9cbbf0fa12be177deb9b1f117e61015a25d9be0a7936df0be26f27bf3fffe591fbea915fd4e2151aa7a24c51c2e4d5bcee0689deea3e680e6f08479b0c7092a52fda8327bfc75a89c8b20bd65da86c7a1a402d0af19601ee62a35e07edbdc41c323ab43d03a281a854f2117f13f1e5da6b47399087ce76791d3c6f7c742233e97b511aa2819e564ad397db697025874d1c990ce9054b14aec97562b2c2b665591b4db2d8667e72d3a1cae6126e74b37b082c35dc38d6e1289f51f762b03caef4e8a991181ae6c64b570154fa0c81efcae19afbf8844547a5e7dc3dcdfe7bdfd03df9f826a4418c4be2252a3586f35f4543c89c85b770956235bfba813673c27684c91d7aa0cdfa75e94a2d9c266dec93b599b0aeaa56cdb5ca9869dfa85115e220c821c264cb29e00d4d65f7a9ada5ca2791e3e828fd7dfe06f6f5548f19462cc557bdb84bd2043edd277d6a7bea3dad3bbd7be1896bba977d6c3e25b4a5b6410079b54572994e2937ccfad78b3be11d8c253c76c57b86cf9ca6ecbda491f099928e957f5a3239427cb86fc6af49d5146a482f25db8a263aa3801787a66a904e9f591a8cec96cdcb8593826f3ba38ce42bc306cb40e46be7f4884ab4300c607d787eb6a54c916c7aa43e3b1275ff292dfb6bdf4afb11bd704cfe970513fc78454d5cae7bd41d73fc30829969695f9cbf04995fd8d16ac8ec8ce2d92a790f913a083de065df5a302672f288e838e6386ae3ef6a98f3a6f3aabd5814f984b0e27f8d0d00a50e0f2e71c9cac63a07db78def7f80185b14bbebd1586ec76f84f727f5f7ad547e17fbf3e550af2d023928c033b5a274bdfac43",
            "00f914ece41c1d633cfc0359cc911b3b880026b5be153cd369b212f57ae2a7f24704e8afa99b4a6d2b54f6edfe8565f6d3e7ce9c2b7aff23924acc5772b6f1bd17a1fe90847ac5089150cf9a4e77cf8b5239b22d7f3dda37372b1975eee32f1fdfdd0308c2db516f94477a0ed99843566a9d908d73747be323e5c665a6da384d43fbc8d68af7e466ab95ef575ab1a93ab303ca25d06a49cfbfd28e9ec2c7e18891810416d5c41f1e71c24bdef869012f11530f226bb0f733cff600f5de80b4839c8d928dd75e4ff8688e69bc259f6323627a17b09f797ece0717ab51422624731bc6755cb77ac8b0a206f1b8780b284a628940af743f105ae4ff950d8b0d03839dc897e052aec77cc257dd3d349bfd8eecb1a29a9f3533f7ddb0e0c7a0097b1a255ede221773c7c99830c36503efbdb489ef26b17807f8bf796f6de2e7f270b79c1b4111233141bd93c742251887062e061f501c2ede0119345905bcc88475915e7ca8f3746ff2c9d9b35a36a00c9220eced31d7ded221dad0f82279c9ce270ce60d2132a46f8595b75ddea2fc7bb32f03ea2a6c5a2f5a32c0333a70a7383f4804a27d924d41bf7c3290b8a23c71ea0b84c6700cef7fb13fd5f5bae06820cbad526daefc3ef20ea8876ac2602c3d653e99602eef735d0533cad275b9b92774be71045f050563db35f3c96434224e14eefdb2eb2ac7523ac7e4bf19d06de7f72fdf100c4e8672daf2843efcea4a3a642e338a68136ba6fb9a645873b90ae9f56cff784e9b71719d235e8107597368cf6a55f4caae355925cf48e7b7347162dcc5f7961d00cb6c05723accc943ae565c6af221038d37c5775c7c8418b1c525d570db987c5fa9345572f63b6f80f1adaab8adba5bcc14ddd39ad7d1aa8d82691cb39ab15d2c86b28b316f28ac403361dff2be1956949df9fb8cacb13d1a00af428d580d8c406ccdf90b528d4235bf15238b79713665b85e00666ed81b2181ca3a7c0262c2f9ef13c3496257c1e4e4bb9b57108e7505bedddc4dca399da4a0605aa1ec1f25d35892d5b864f1ba5b2384e5efbf741e32f514492f436cde48d3429ee21376bc923d08ec5aeb254478494c8bd1f65a0459ca792ed78ee829cdcb84776c1ca4d81ec5f96a9eeeea8dd270bc1d61e8f81853244c46ee0a310c42ac62a9638cecb0e3c4895701204fd467c05cffb91549945c2205b8702f57d68ddb8df65518244eea3ed6dcce5ec6e1a8a47b4f7a6da08df0812724b6501218d0075ed7c0733de0bb328371beaaa4a7cdb6f2a271c9b0813d4a72e54a748fe2636a26d68c37d5d55c72f9f3f647dab50a493d226512a5d3c2b6150c3b58eacbd1a7585cde8ddef859bdb8c33dc1e0fb384b2413cd06b0cf824a267bd5c7a6d0019b33aaeb93cd880ba6d9db75679445334be7e96b6c32ed1da21937408aa73b07f5125197cb0960e9e77823dd5855dda74b9b1f5e768a668c8f31e68fa0984c60d48c005f29fd2e8966efb31dd5e2c5a0e4400b8a82cd751076f96432be17db61d3e5a801c3e0971a445ef619e68b2418fe2a1119253b0f3012ae996769a100fb9d4b544ae6ffae545ef7cb974073cb5120dd879567cc37d0af280c027932336fb0374b50006d9d9f1cb2a8876fcfb3a178f4b71c9c51b83ff00173cc542f85c9902fc270a668fb673d398e979bca1beb90319f2aff306cf1021e2e22eaeec93bc2c1841de1d63cb2638c82674d4c74a1709a1b1deb6f55a81e7905691278c6c8e31cc359f1d1df31e702865c4d0da63b75bfbe96f1145c4bf06e9a7c15d944f636e4447362b696d8dc84d086aa890d373ab24f207f2fb374c4cc3d67a4f7e74831bce910cd31b7fa5162adfd044d136d89700a6fdbec755634ee0d6abcbefc66e0a3cc0d6b97dbcb89391f1324669c5bc9570d0446d87df4ad9d7f01bf22fac95d297ce6fbf6aa7289b38ff1462a1782fdb84acc98202071c488a0230fc06568751d6384a9c5cfe82c93d12474afa396d7a1e3c22d4b34aa218a30929aae902c229b74789315a495a231310b3dbda1486209d617855ba37dfc0aa00e1956b3456a196b557d91320b99d7de286055e023fd560439e2f39099bdd9ce79769846e461c0dad6c1eb3bc0076750f0aea9acbcb6a3581e728443c913108a0f36ffa3c4f85bf8aed6e6fc3595dba77bec50bd6b87ab8ed972e0d6c9a39eb5ca398f6621746727807eae5cd94c51b0449ee7813964269921ed25bd4635592da7e1375e244e81b4045c78e792211d51235b123beee491e41451dd70eb1c53669c65ad6962611281224fb0fab30a0092923d6537d2bcc79515e026306ee6a0fea3d85e6e3e48c0c4f0b655f09f8186f745fe38327b9a32658dd9098ebbff767c57b686f23abcc6c1885c3b4a9d338d11fd0d346ca9255aa395ebcc6849096695fb0c181ec37a8ee68f8b900637150871554475c74e15c1bd05e8b4c132118c05d31901468e9b08673a08ee6123161bdc635174a6c0990743ec369edf83fabcc3c0dc7aa0d7956a2a49ac76469987f38638b699396eb77375d9b9e13574ed2961107a65341a156d65d4b12caf664ca5337f59a67ba8316ca48c90a3bd57c1f79fb6b49520fa9768b6bbc3c16e6eceb74cea0d2831c37213ca1612751bffc14d152d233e7ab82d1c54e9b08f6fbef8a2f617995d79703f70b4f3a56adde5b5fe060e1c0d6d31ba178fe5e3b37470dfca961be9f19e224c750b1f9d485b3bd67bc3edad0d7539e9b41df6d313b697cf4bebce1c63e584eae13be4a0b25e2357ade428cb463e3fceef38fb097750b31096b2ccdbc5f39036506111",
            "8077a1141367e95cb33e785147cab1682b98c56c93eaabb0a861e04a5185ffd52c45992b3e30cb25f54b593df1abbb9575dda27ca557517446234a2feef14d51f21230d10d2394022c2e4626affda8ff16745e0fb1622b5e6c27165d47b606f8f29bbfd273368627896e2e71dd6b3bc055bd3b3a967f142865cbe10664390c5be743e5ba8c98c16c468b1d76bcc9aea9ba5736e56520869d50f67d62e1141c6fd4503a158f3212833ec733570195aacab5792b80d9b4b963675832eab2a376438db5c041bca906dea476f2470d39d86396b1f8833c521a567af9a1ba5d15dfeccc28e1fc077c828317c5c78072ba10c3f6dda388aacff09a4794aacaabea43527296e515d7666dfe7d4ce617ca932f9c379ee6881a9dd6a15a4087b2c15eea579c4b8d13d8fd1051dfe83c9dab8e2b84b52e92e8a8afc2cecd1857ea549c64e2cc596c2eda83c2b16d4e5930abb967f24d925859972deaf4e71445a7234233106d05ec5c3a504f83bdeecdeb382415ce22a5f724e6da30ca799813df695bf19f5f928f681d37ce29a7a657c2f3c02dcb04c1c737c256b4e9c78c690dedd902cc662e3642e560fb9de74efe2c1cd93cf735239c93e555d77bcccc6fb9081d7dd8a918bae6c0d8887faa4233286c9a7601f361b1cfb11b5d93e7d3510f1821e9536a57f1925d6a62a7953165daa1eeb215008da1aed9bb5b157f63876c7adb51ac8c4e1bae5c001237c0fe30066082630b1a900997153130377ea4290ad90c9a51b523ae48195b792b2fa09986bad04a8f04dc29e8d6228c2d34e9c8929b7ae58018237490a347a1c043d042154c28f928887bb21c579e0c9d2801af34c3eb0dc8b9ffd42defdbb883525fef674d150e3cbf00cb37d193b98d65564e359d6bcc3d137cb744d4b19b98b3c4ca32bf06c785d4f49440f58485cbaaab973352489f23faec10a02c63aff105945128a83068a89ed08c8af695ad24c7c3c9b49a365417e06c4c68fb3e4c454b229fbc0e2b66f92d16156e69344b90ac2bf85b2477ab0b2a6eb2d8145f3ace5cb76df880271123dcdc11d5159e6d4d964392ec7b07b7912071f45d3bde88e1fde1e396747ca962d98a130e4778f421162cc179ed2426cfad31f2e1f5720d4767cc2e0a07c0d60162a85df76706b46f4f0022c056a08c99b35fe4429d17ec661ce5e399d3f96b1f1fb2e723c8e69ef122130edc6cbe5eefde3a729b61bad4e208d3e587cbb881809d85833793369de32a1eb1fba3dc6425cc84b6e2ab3de3ef7d7894997f17cd098749de4d2812302ec6d815cc7853d15120cfac528bef81120fe72866bf9fdba1eb8ee591c052a7d8ed29efbe57983e8afd8a98d792dbf738c033bfd52b0965f19c7ddb7b82feac99dfc08acd111ca8b146fdca7b8182ae40f19a5e5e3d09fec6367b39437fcf16e34303151999d5bc429be88412b3ed4234998dbe2699c0a7247cf3d8de192c7bcdd6ac583c21333bdded5e69e737d645db25183ac6e61e8c51c9cd81f8067e913332f5b5babd5d09b33e633ac83bcaa96a723dc409651dc07511575d3862270facc8501583e16c2693b9b69268a02e48831bae749a2c312410e062fabc44d86f46fa3e81b9a4949efe4ee123c5fbc8153b634ec430c4a0683a3579dae138249fe0b0b5c09117ab57e055814e76d835707ee7acf3f3af457d14cd8e32a162875c42ae91a2a3e8056d46400972c6cc5ac97b86fcbeddbf11b773deafbb7393c1b39ccd028129196610b19853550de83431d6fcd0cda2ad37014a52ebef80ac2b2e9d1166782d9b66010ed9b583108c7cb41d01c8eb00166f584ecffda77cf5b039b70eefd70757adb602127d3d883cb1f6c602019aabbc53118f1e91fed58fe4806e2898946f6e92166df475c23a13cb8df3b8056b12b86039a0407cf329308881349913efe59863e3e2a018833245c717b55bd32b16222152ca413ad57ffeda7d738a4c4e98ce7c0fb031d82d1536fe82c24893038e1e734ff5097547afaaa3be8b70647e0ef8020c41c6a75db761cedf4867ce9516d91dc26b486a54c86d6cfab50293b3ac34a65a6f165b5191199d2a9b0bb2304fcfb69fbac9fe435abf2c17df8255dfd51d01e1e54d34d4164da767d718534cfed3549b0c08c1faa20b7bed8229265dc7d8728025161fb264e2aabfa11bfa5ae29348acac5b7d5166d7eda2e80c4758d8709d9f3e74eef74cc6803a5ce99e5826384d809612dd8b2cbca2815a3fba2f16608834302a199bcc9b858a76ba396973c617359f9c5e40bb6de861d7bc05567c333034493c49cab4d47583c478ad61a16b9a16b40e5b6088e723f5bb5e17e1d13665ce2b161124e21d2c71d9f4c7ed82fde7c7a529bdd900e761e5ab502fc9b2da54283739cbce4d1b739b6d03e7bff1f05b8b072d7b576d58f6d91bfc9f7a22fcf5b46f9a879ca8035cc21ec6c1aa144d5bd0d0039b2bb721a4faa0c85ced0014d35add020a47c5d36a706ed7fda7fb0e1e284c7e2456d6b5be37928b3203a0840bfd2d217e4ff9eaa3849859a3059eb7bf4d6fdf53de7dbcda62969bf697caadc5d17bcadfc36f437f5aa82dc60a0fcba01a6b577224b32973ff395ca0e3d30e48f9eaf309bdd9de834b3274b5f1e4e70cc413fc14a73004011b90354f1e3a2c88095c64801bc0e666f5e0ebedf3fb8c9a730d4df277c8a997506cb5c4aa8177c26302b42e47dfeb02a5be30f201f692209c2e256f1c58e24c88316089ce9ea1c252b80354cebd1a0a5b9e1a24e75a15846bf336cb39de3036d73fda7987b65074f585cb6fc104c199e085b4e800c5898f9905",
            "7fe1c7e0ebd8527ccb5a0ed5c71a0f8e3a785b41b82c6d52f8aaaa6a32d2fc7bf270129535dd3792c4f07a1f562854b1b864aef28c8ed73b2d914bc01d941e92ce2700c70ca25be231956b29aacbfab9bf3fa22a4f078f459b372c2721dd47697abc858d550dd5d7a6a7b8a7d4816e2e0a108838c7897f18725483339b4569d3039c4bd0c0e47da684dd5a40d71f0a0159f24acb93b4dc3690c5eb7093686d104e30ad7e8a21a937a64e0c51c886ab4521fb260b495996213ab9d5a3c616e56ddbbe81ee42227989f927e6bc27e22944ba73744aea36d86090988fc7bfce3814ae4460c816d70cd1d08184fa28845b5f048f2251d9b43579e0b11be234528b3cb29781d0a49c147579d1f52b328daecc339a65e3edefa56737386d17483187ed202cfee188a349e68231ed9ec4b31997091e52a0e03f7426c3547cf78799d1df03c499ea2fd4d542fbb5ecaf40a0d9ca368559586e406d5d75aae0f28a20068900f487a08b5d2d3ce6d07269fde02a2c1187e68eb1afa7e61c4b7a56294c25948b5e868e398cde50517e438a80b583dfb2d3f0c49f0300234be22389bfbdf5481ba0398747f8a3001f46bb895ab8c095a4107f623bd004930bbb82372732fa2335538850882399f5ec61d027d7cb3875b9f892db824baa6ff6e56b4fe2259b43181765ec90361257c5f09cf2c2c2106289f96386da209c8d4e6f401c4443b8aa585e03fac3511124b67d29173e6baacadce69aa7294c6a381c90f29575861fcb73365f17471bc42f228bc0989fb1f20a1042ca4df881acb5bcc5b2ab20cfa2e861055199f27b371aaf2adcb404368426d291db0d88bfcf888261e9f44fa0751eca426453df1cb2ea1f25c6a2e6de3e4bf6bd0cbd747f36ed0cd796217ee972a755b67db0fe7e7fa1cf6a2912db2e1950a4608f156b5a2a7efaa750dca6af6af6ac5a24de57a196358e1463a054e3c5eb026cb7c28f1b141e3d81f65081617438aa415bca89f1dc904d5922da6704343d15166947c8fc35517aa61b68a13619f53d27f938cd0da428defb12d187194cb6e94704ca9ea5cfda2dbbee50b9d4f0e7a76de80ad3a5fa2e6a2b881813c144f4c4a80212d7dbb8047f78232ab02cc4ad4f7a11d8531add6c1fb13d600bca296da9157b00af49efdb83eac02fa1f18687c8ea4dfe9ae56ca17f496f02173e735fe2b0b80fb571419acc86ed5b4e288be7c4812236c56fb2db10537b7ab3c68c63f772d21b616440a2ac3cb3244f044a4c42893664923f87e5b1a77b06d9d8147ce51c8bc26c532391671e4b5283cd80690e1d2ffa8808b8444ff6dc475ec1ef89877eeed1fd3a9999d0707153e67597b089bff6031256159c8746f712b3d03fd68198d3ec4b96d1e73e0a8e6189ff38903c67ba35a1283beb1dddbf85ab5c6098c972adf32ea2a069b14928c9d2699ae7fb53809bfb0e207c266d77f8bf73c94d794d1bcec7c5426f35200f9b4430bffa202c58fb25380b8eddaef147e65fd51298721ea683a16dee706121a2ce84b2788e7addbc5a811793baaf3e27401061a048b4eeff31a9d90c17f2e5cd7b855c1a73bedf02fd72e7ad3ed73cd5bdccef19e6dfedeb5f3f6bf542b90b2ac494a7a093547ce7e2bd124e96250b18a43b659aab8f528ee46d7a2b221cdd092a4a901637bfc2f9dfd567ec2a6826e06651048813f44c3b8fa1b319ebbd275bbcca145d62cb7e0a6fe9ccf3e9195635b61853ee94e9ede7da29c9f66b474b792bc4e5bc84a32b21c3a8c59b027da38bec203a750296e9ad012e174775de62382b9a70c20857406cc8ea96582a3a5f099d957372c664e1841631cb794a534ac8808798ff233ee017746756fe7928574dba5c39f6a2b8622f353420f7a0e45f9e58bf5c53911da9854fe479e7bd7049ea962c3719dec1f46231c57b504d5a2d963f1fc6bfb94497294e699ca42b9734b377a7c4c420af18408eb442451c94e574aebd27c3b3c9dbfbb8ed135e359e80c2662b006e029ae0248eb93ecad6d7c5c49a2ecae2b98ba9b9f36ae35bbdc88ff2c53cb7be09e3cee40d664fa5e9f62fc756f68b395496a733a02a6c34b16830d1560236662be9cfcad37093a5b592967e685df3318fd10c4a767e5f7e07d1f9d66a5796cd1f0784edf6a7ecf14ababd7d99efbee55c3645924126412cb996e54dabe3967f9e4f9bcbfc1f6452b77c9fccea097e52bf977d55f68db982ae0b3dc5dda9e4ea5372b84eddf3dcff93f8063b76f942e5268f7c8dfad7b34e245f2945003ab5c1dce897eae3996bb2608a79c5702b73580bbe86f11ff69f01ab1c00f98ad7d0fd48288be75ceb8b9adf7045d1e98b32fae1255f2c5f4bfe519c9f19a721dbd4abcaafeabe03df3cb5a2fdb6ab1f94bbfd26dd87f327e86e93fd5a811394050ee40325f347b8889d81b9472b5d81faabcc959fc2b6d0a6641960d3f91ad40aa28a13ca4a23c8a519df510da7b4625a97e9b3fdb07aaaa87048fb9a31c50bb3bc19ebb126cfe935a1eb6f0b09eb3d9930c283bf807db2cdb854ff58d8e00cc3efaf59860a178e504e96fb059807477dbb60f07cca96c8e967b70d7fb1374062659ded4b7edf37181f1801c2dbef568a30c54b0a33ca93a9b1a708d1ce764bb56bb9907286f5d5af829bb2d9a3899f0ced9bbacafb04f2fd9b7dd7927c5468687465d56b107dcfd2cbf181e6e94d600c784f91dd91a57120b7abf9fdf1264c1ebf6bfc33f22a9800cefe882c35f79f5a6a455f5e06c1b9065e36b793b5a7c4afa7f8ab77a0b6d16ecd570dac183360c111ff2ea069ebef77d8606a92296ecb0c99ed",
            "34a7f09c98da0e339f22a3d2e38eaf99c6bc6e717f0491aa6b680f50acc793fd0f21a31271d07a89747f6dc808ddcae07d23a16c902f138c2a3b56f903d5483477cdcce7477a2e53a5912353a2eddf240d71d42308558b9852c948bfbf20b096edefdae28b5a76935a21c3bacac77a87d865e5c52cec711e7aa5a0937dbdbd02734b82538b94d91b030e30a2f35be36570cc3026fdd3ca5540200f1fe6a785e086af67cc31b3d1e975577e64e44e5385317f37ddfa1dd156a1a5a1f84f6468f4c9fe51d9fce1e4399fd8d3feca123e36c6391567327fafcb77eacb8c336206aed0fabfbb2862f8562fe7d7e54422ee1ee7d28cf299136c28eef72cbd2cefcb0c0f995aab333f79c69c976cd75bdcec8fc9bd2cdff71c978cddca4b0b372d6c15e6c55e2d9749331bffa48b1766313be7a8c17161296a7376b37c0ab5eaae6011208afa8090602b2288dd12941d9b2d7c4b2b65b3dfca028bbfbccb82a2f01fba4511f014578242a56c0d2ee022ac53a5c5a30de02ec2ebefc8e6b0f7de788a2356b40d99807085590a4296d776a62f9c4fd98c0df3cfec3bac7afbd754cc5bd2c2b7aaa10cec085b67bdce12d30caf3d15a7b03858b174000901371c04943d675fb8c048d11e7142377c60ba852733bd3c148ea47a3dcc1a6bc1ed6e44d4543b7893fd432df3cf8f669c1bb1359ed93bb22fe675a1056eb2d0f1c6b1bc9160e9d70ae529ce7c481f0cef2ec8d807d68e1ac1357ea45b9e8ded98f04468555e9349ac1de4863184f54ac6f495b70477dd64fe1f53237f1a187e5df8308a4ba06e970191093db76bd8a153db2eb33acc993f7de1aad96bd62dddb065c5b66d9b76ecdc5ccb59c47ed1b1c1d9f9882425a9a4a5a91514689455687576eaf58c188c8d5126e61d169703366e0cdb6b4abb0366743ac6053c2b1fec82b3f0186e117ca81b6e43429dc452a895a82726092f21273a89303108354349a816aa87c2509e60c2436294584ed412fd442354090fe03e212568681f9e43c7c4381124b450353448148928510d4f885e4208a5a1692848a809361c0fd7e10e548613a138340a0743b3f082c813622209cf083f9126b8503fd10aaf8859a21bce2486a176a8170e854bd021b4092d4393703a9c0aadc323a2e4ff449349c857527ec6924089aa3a0f15a6877aa26d52b80641716e95553114d961ea12c5353d9422099572119520433120c8ca265b342adb12a1fd037be010111c0ad0a98f34c102ab2e6590ec6cd8aee378cbaf15dfa4604353b74a1db8173773f6e1f586559ea733af98fe96d974fef1cda6352f9ecd9dfcb8f8f476cbba97cf174e5978dae777300b7a432f981f1c60a5ed6cdc03960e8cce69f9e5ea1a7a4f0c74746f77e061074641538f456ed594abd360a8ad2341c19da6bb3e985952f29f79a824a200c48fca230fa87843a20ce9d910738c960f272d8a313c7c7d9a0439f184654a7aceaa196e515993fee00d4d65fb8ec1632e4729986ab264173477291cc5c83004ee1b3aaba12221961687baa08abd6eb7a54db7f6e1115ab8fd9c39dcfbf0365b0f0e9a7cf617d7d1beeb9dfc0ebd86395f73c7071fdfe76e8a875f0843a076b8fb2c7a513bc0ad5fbbe2bc50f8f6e4e92a180cba4a4bdf2bb90b5e9f9cc2e4976fa87618d7e561ced551dbedfdcdbfc4795d69be321de8f3573f4f16fdf74949eef34d60269e22f5196e8c7a53befaa516d678d6f8ce60de3378df86fb5c24425d31f4acebfec3ac5312a621559c5a1ecb29bd88dc16b33d66f7f3cfc09e1fccd911713b924adf42f515a74d620dcf6bd106deab611f1f0ce127f94a715a1d3b067edbe5fd832e24c10ff911272265ed81c6a5fce2b37d585bfcffcf659675f6086fe5c32c8bdfc2e2866237cf1057da7ee155d9e644b3d924e6ceb8ff8642f4a62dfe1a4d45635126fd3c092872594098f15cac2a5612db115b1d5b6afcd7b8c7a86fc0634431770d7feb4fe9ddf4c375aaa8245d9c0ed3dea1f592439c3fcbe32a311abb801dc11e48d7cb6f6785142a21a448cdb5883b34059a480d4c14852f16ddc40481607f2b7c2a9ce03fa227d07af477fe0a7f86f3e7af70e3d94db68579973fc64d2602bcfef7ab6344e72f2debf2e91908984dc45a2e46f293088bd28d17183b2659cc2c57b42828b3fe221ca14659d7a96fc465ec971034311b325f4f58b72167d3e6a26ddbca76ec06b3971dca4d0e4ceb6a81a3b69e773d9ababc5fd2dafb268d72aac58087060ae5157e2611ec78af7fe0a4e9c98fcd1853be0fde38c148a4daf537010dd061c0848515d6e1b802dfc7d878e1f3697c5b835ef075fff9234af2fb4a88cafe32cd687d3943dc92eba608b6aea49deb6ebaee0dbebaa77fc6d4b6fcb9a5a945cf7d94fdef32bf33e530f8e404c139905c90b10eb278f5712044aa1fbf3a34061d064c5858611dda5677fef871c009675c70c50d773c198f1f1c2612c0340253823b2661c28b9d6f1177b34a11c1c2f41a9edd50b008158bc9a5a0b331e88f3cba26f82b446db4af531d5f5b5fa90f2c411ac2b75b1aed554d3d305fdb5de27b007b0a3f7df5d6409bdbe7153e4d8ef6f5dd8d13f97f2d2867be4e704ea6c24bfc3fe6de3118da6dfd5298e4ee9e78272f9d61518937b87ba0b42ecad1a5be9ed060779092a3bde8c9a8a384fbbc1e67af003044d98d6c85fadee06d77c5930c05fa79025e3e41e681261e8d1e758f00a5f33471b351c0bb076a60e47f6a79bed5a813f1f1927a68dda5c1848fb735d2ab36456d977c2af2d3bf3699fc4982fd242fda1c90fcd4a635ac",
            "ea7318f58fa3501ce158f2f53feb44dcf7a91ee0878032880ecc35907ba0dc77237a44be4528397958bfe2f309a6cfaee2724ac7d52cefd733eb19a3d73e781e5a01079c3ec03b2768b8379fc713bbf27e3cb1bbf9b230ece9ccde696f27eb987d1c34c0fde0c1a157bb1083979a8955a75e5d43214fb0697c81427ba230bfda27717fa05bd2b3e44af9e980c1d36fb2f70718f24bb879c4c55d3f234288d6526fe181705c86d1001d064c5858615d1594f6540b6e477a2cbc0feb5e51dd5140dc718848298a70b25156fb9da822f051ae92519556534706a134d502f65cd1633636c30b9f1f125c70e9141ee45e8b19b52dcb8839f038a202f128e037f9422385eb2b77503ad233d66e2866e8232fabd353a449de5097b178d246bffaddc8bbd33369394d2c382830fd10f1d8e4c655dcb8e8d601ac40e362949b52c3f631c023d6813ea422f778340e1d064c5858611d8e4b7b1561e3854f7a706bd1090f71af21cabe2d1097753f13c15eb257ec614029eaa4e0be8164bbad38daab362513d795c94f57b36dd43dced1f8b1f2997b8ce7aacb91aac2d5d876b64eb5bc6a397fcb863d9bc22fbcc85d3e39b7b93b5d1ca679989d890f4cddcaea23e1f980720172527abcb020959cdbd562d2dcdff9d67d277cdc4597232c4ce120273572c6a7ad498f784a11dff0992837498bd32d67b7302947c0c2ab5df087687f0bceb8da897e03e93663496f6ad0b4839658a6d82f4bf899d2b0d79386776566557540c4d75265e4254a354503524d5df2f67ddd1f7b4d5eb6d317dabacf123712ae02dda24e8b77e9a318f7844798645481414590fe44cc7e89593dd70cd195657e05d000c318d44b39747aada321bd91ed6f7babfebc6854c89ecbc2315df13b71bb6bcca136e20f41611d9c8dd759f4532f08706c07cb071d3d4370b9db08745db951841b57a7d905f7f6073c2641ee02222d449e78f5064faf0e9329d9cb75373ae1b88c2ea9b3bbf341ec1ea598d4378741b1edbdd73a3b2d7242d96afe406f5381ea16de04fbe67249adee98df9f8bd44be535becdd1640c031ced3bbe96de30ac0ecb12e38790eadbe3019a001d064c585861fd24dfda8ed59851d5fe62804f691e343ff1e63f3f7ddbf41b4ed00e6aaa6d3e65778cb2ca9e6825c5de58c397f605293cedbddd02d0517849d0e37a1944e9d8af235a6a280d889fbab48b30912ddde06376729fa4ece10eaa3b01675c70c50d77f7f0e2c978fcc2095c1e5c7198e85c974f82fb7326c383cf540f804f830be081727a10dec924b887755078c8d6455c63f01341af6ee77bfc376cf4aa1f8ea26823f021d594e601631df63318287fc832257914f02df8eed592dd73710c7b91b63836fe928dd46daf11fb81a553f8bed20392d6e6a1d6c2f188cd6a3d638c34e09e212fdc391fdb4782e8a29b1e7abd0ff433787a74e25476c6cb58c6fb04309359cc61aef4b9f36ed628a9329f8028521011179fcf8a60613a603d36670bb6642776e5b8dfe60930f09dfa9aa3445339f5aedde15bb623d0b59bd628e5a8cfebad6f1c4d98ff74a29468f5bdd159e04e4eddbf502ae62bfa15ac191ec0a53203acfca1bcc8f388388e78c6187979e2fe747915a69648b3c2bad2874dd697b601199594639d7a82c3034cef40cfffbb799d3519a9666d0f7bbbc2c04bb04c1adff538001e8d9587d3f1bfa6db7a5173b6239e3017a95a9bbbd004e83060c2c20aeb03a7a1afcfcc8351e641ebc923490f77f519a31636adf7e21711bad91e7ee01281f76fecab2607d92ffac56307d8f8411eb4fcb8c9213e2f9b1dc67d2e01f10ed717dbd05175626a739adfb3517dbb74af42d3d2d5f5a0d3350f375df9a40b4f6a4cdc6cb1ab67ddbf336a2a2f889292ba74bbe0be9467dff129afb98cba0d943fcd4f113f9686354c7bb6a293b7a5725ef52436b37397e9678ef5b8d31fbd06dadb6914f8744653e8f1a6f6e0a95347a322d467d5c47627e1530b2304f097d5c803cbfd31677b7be56d8946b144cec2179e31ce5b993fa0462dc2d0c8893b631a5ac5ed97572b5b4e9c463b54d20efec690cb5a944df73e1d59b777fa1c14a33bcdb818518602433be2f6af8fda111b751721387980f347ace1a6e6ce9215d0b81bd83511a35bd7fb0bfa28d4d6017abea643bf6e0645a6634076d6d7a0db703b8ca2b2e3e7b13a9fc9cf6be4f27c52b966b222df2322f40be124f29be6799485c63cf537665a020e19282c809eaf7019f004c79e112cae3a83bf75c101570c247f6ac7d166a27913586520d79c72ed4721f89d8c52c6dbcc589a80a15d09de4ca6dd06167db3d218d2d8022e1b08edb2221c4d73d2f83da384399aadfc4a91c94ce83472a1f32c855ccedb74b0eb3c4b0fede0cfa0dd69519add0746194ea31f0b29d86780ab070a5f506f7a06183828fa6519a3a6d0cc627e148115060a2d9c7a06c0a01a0e0adc5f6094190d2c36e21b3075a0a92174e4213ed86296966e655344d153ba51166f948c6d3d8c82829489dd6f6336b4d05cb38014dc38304524deb95994c04ca4cc229ad9c4843252e662cbe3a49cf5e2cdbd042141f5449054fc44f4631b394666c61eb6597270935b0a5f66f1e57657c3b355cfa1720d8fb34231df4b184a044ad1b2a2bc2cebdaac22bb65ab64547daaf3e54d7294b47808b0f8c0bc22793c459983bb179299b2c2c4b227c499711a102f6ab513f92891232f269bf678466a4027cd4486d2173d7c4be1f35457a2989961bd65812b5cc8ff81b208952f46b844c06397a5a8c9f15c785e8c17a0bc08f7fc58",
            "b1e047b9124e295a568415d8f7fd2aa9f295c97d1558cd1ad61e680f6fcff86c7c2e4aad0d517a71fd4d94b2f0a77e60e1c3031675969365bb6bf28b5c97ccaf17245088d5fe80419af917a572e230caeec69882feb560e1819611dccf35d637ebd668eaf35aa9b59ab18e4192e943212163543c8bf553767d9ee4b6f519a5661b8beb860dc6872246880089d4d464ea3b757a430d35c3b2aca7269da58f6f544774199a3abc1b164fb5fde8118b78629fd4c969ed7c8bd677d72c8fc7c387aad9686b1abce5e1d4c29f9a061da37cb9c7c4d67358a807bd470f2fb92ae74afcf40568add3d8aa07ac0dd8081a736d750eabadc9d3c8827027682f23efc45b3a1d3514afd39983b4fedbc66ddfe4d4b2f888ce5144538a0e3b09cc412fae22cb3173c40a249088fc4432e7dbbeaaedc6866168fe61687d10a93897434c34cfe24a143393d90d1678c38510a32d42e58b41aee7d9bd403e51c421067bfd6bc5992e9d895191cd7fa99253e52b53f92ab09a35ac3dd0a3cf4caba476d87c779abee5ebcf79d9da95ffbdde00c247cd38ecf598678c34e0fec13a6c29d7ec09f6fd531f5e06191e6cfd33c9bd9b6cbf4ebf7459b668b4b6dd468d7446f3808581ff1071c7d0c007bca26652306a119a438518ca4a33b466cb85da2003ea18c614b24183a1b8cda8e9219b859691689a1b151925a05b705d6e8978534f03bac2b97e06791283d2efb48c928721fd46079507307e8d011e2b69eda5afc597685dbee1a69efa3c937d84ce583c15513ed13dc5ec261d1f35022ff56bab3f47f849249b6fcd7773f65eda2c7c28b24b78cbb123993d503e52fcc95553a19d59ab540c71da636827833239c50900d039abaaebf438a6fa21435dcf41354c53bf668a3b18858899e53735b2d9b4e3f86af6564409f61f9f8736cf4cd607ec6edc613acab1d1ad4e65e0c02338da1cb900bdd88b21c3db9a9cc4a6ad5a2676655635e976fd6508dc8dd9a9b720b57eeb9dea8aa384bc80fe5b8a685ca1eeb997d03644be6ecf513379ad010665798527a2ec426639feb061b17ebe5178542ce0288d81b81dc0bb27e044ce911cee8bcddeaf7a5518b57802e61f1806846754a9b6b0b0d26163a07e042c3890ab4da743b4d9e13051e26d8c4c1f800506d879a04b4d553e8c34ba5e2a16f6344a25b3680592743edf6a284da2575d9e69a08d4075b75c953069d56883107e7749ef710d2c18a88c49d41670d7006783a564b5cf336115f8222f5302606a66d9dc4b5aafbe32ab603322baf750c9fb57f914e19c8a12caffa8fb5b258a3b89a192eef06da5453a0b6dd55cb3a23774aa2c902fd55fad6c956e3b39c3345af3b5416bd07be255b78a59919679addee88c42729865ebd96b6c1fdb3844c5005f9c807b07827980bd07b86d801b06387a804b07d876800306b87020934eb00b602e12d7ebf87b6b4cbab0a38e39e8046b0f74a1aa531d799a556be9661c694a82dbbfc58b38581473287e538f55bca781eff64253cd56e353fc23cd43a61c1e6bafd10ee8a8cbf63360d93e465dea2817a95e9b4134013a0c98b0b0c2badca6fadaee64a7796b65cff008c7352441d878e153f4ada21fc1b5fb24e0cf6478f0998aa03cbc1ee113f7de048960612414c7896216d1e599d1344331cfc555c22845cb8a62191477a8d87d7925a8aa6aefae78eae8be38a33cd1f170f300b7800d589d8365cf574b6a93c910339a6c10ce56e13e9a9df27d367be60e6ad1d1d27d1827d977a10e378009c5723b00c75d720fa14f9a4c117ae4f258202125a3a0e56da243d77bf2fc3e05cff82573fa1564786b89588a63f4c1355f02792221f75457274d24cc43e90b2cc585c257993cd934ec4e9471db6e8eb65396a2c9a97af5f686fb1a1d4145ae47bec4e965976870e600ab32b66245966749d9e169215d246bb0c5dda10303bb5877ada8191682cafde5517aa28f34c30249328a808c65ff2035b65b891196d878949bf33ae7512ee16276e559393e6fa9ad6cf2e01f4f1b9e3f333189dc20126a4f60503153750b0dab43e9352269033823c92c90f981e011d66511366265592b6e11c2499b9a96fda6edc7f86eb0940cd377c52551105a2aa026a7b7d72b04e055c9390adc21d77d45668409ab552e669c22c31477b0d240ce23768b169f6c9f2ff9bbc6e4e6dd84df2ec8419bcbe93fc630be6b9ae92bc5281b8f1a642287e3dc9b379eb53068393327f6653ab9566d02d452ea5651a4efa2f6ab6358b76233c1d8a02a336b320bb9c1f575cee356b6e3024e6527d9abbac62399c014883dc4c76bd6ea50b8728dea5ac6224beeaebfb45a32c031835739acec552dca16d590091bdd6dc6d652ab46a75a548992afa81555f38169993f670fce7e6cca29ecce262ccd616ccdfab25b59a6dd00e62c56f6e1c6c09d6bfdf2ceae9b4e4c20c1345bc8be6e4ec41a6c230bed66b3cc6a2e92d40a8a4c4915b1226cae6a9ccb2b3ce7f3099c20fb7e8aba66b0850e0d940cf69386ca5f92d7acc88c527657988d3174845cc49d1cca7aacc9bc3e07b2e1d5019a2e1cfb7f11ee44ea91ef632dbbc82bc3eecf6206dbf03985f39a6fc4524fc61795977e9915bea7f1a1523d48383c2d1d3d83e1f8e5e3978e5f73fc625b619943b14bc33c58da637be3f6aba70b745478bb3fcde65374f03f33ab825a7e1ef69b68cbcff3f60435b0281b58858e929efc5f37d31552ff3eee44aabf112a4170e2c0881619090d3ac43b1c7e179ed567ba70d5fc2635e9a9b8adba40b5ccf72ff064c5a4f1522ee54c5a52176d13e7c75b",
            "6c0c5512e6ab52a9964a7854f133e187cd95bd3bd14cb106cd282bd10cb71add700badc2a2340471927c34268df3af2e565b2eff4a5fd0e9922b6ef51f84f9d71a7f3dda75b8e8b2eefe0d2fd259640246fd496d33b0a08eb72d0eb122f280bcfad190f50e83cdef3dc23aa76ffe4b4ef9a3f49d0aa65869f447ff63073b77734462545dc4266651522e314571ba1850fa8d29b2315ab68885248a37e743c7f153901da15d5b154ca5a3f4b667911c8ef0fa538eb8cf2c70226fcb673ee4bbe6a2885a7456f1935fe89fb918514607d137f659e20470cc774e3a9e543eba1516ce05fa3938d2347682101fc5a2cba424dd60974c2112e4f66c10968c6ca6ecc08eb2170bd6ae09a0ff5f79820c7228a0841ad4a1014d68411b3aa013baa01b7aa017faa01f06601086607865e2d193672f5ebd792723a7a0a4a2a6a1a5a36760646266616563e7e0e4f2018323902834068bc31388246e1e5e3e7e0141216111513171094929691959397905452565155535750d4d2d6d1d5d3d7d03432363135333730b4b2b6b60636b67efe0e8e4ece2eae65ec7b1001b700017f0001f088010888018488014c8801c280001944005d44003b44007f4c0008cc004ccc002acc00648600714700027700137f0002ff0013f088020088130888028888138488024488134c8802ca0410ee4410114410994410554a106edd0019dd005ddd003bdd007fd303042895adbda3b3ac55ddd3dbd7d12a9ecad5ca1ec57a9355a9dde6034992d56dc6677385d6e8fd7e70f10c1100929daacad20108112ca508e0a54a21aaaa3066aa2166aa30ed489ba5037d283f4227d483f32800c2243c830320219898c4246236390b108a4f510d08e7108029c3199bf5ea8ffb3a3921e36539055cb76021bfbd86a96b695a7cc316f957ec16d02558d13f43871ed728c79d42ebd9d7ed16a5b953f780b8e79b2861debec875f7be21faab353dd638699e9b6b6b2e98fe9acb3431d16bfecafbe60fe2eb9c5bda33c99b171b61c21b6fac49316c872581db926ab64287e27ef65a748b3e5cb24b4502ab1de936163c3359af41ef17ecc073b80d47d27889dedc4bf5ed0d99c4b09aadb78131c63438d00fe73ab55a9d4e5baec05f603d8c1ffad5ff2ddfcac348db86b8555617f588ed14873d61ad5cac1f1b9598e8b01ecc46732078b3ff131dc0ef0f3c3d7a78ef1fe8749ab1170fe7569ecfc4a07dd3c993ecec35cc2c86f49332614f317dd0197299ef58a6da71f7a0cec0c76f3195ceeeb0cc233394cac6b65fceb041a2f15885b00e703f922c5ad603c3a424dce06fa5981c96807af1fc003e01fe3c2daf60563942880488c140bd141c2e21c484f800022c55ff2822c6d529adb1714d9f8f96576021aa961c10194b83c7bcd336e06b4df2cbfd210506f116f5deb9f7b870a53b20a1e369ad01f06693e239d833bfa985f711df24558e79cffa88b7933b7e05ac1ad0253c16021c9f2ac9e4d6ae1cef1e6f871b81c1e279423e1c85a9c6bb97de2672df35bade47afcf71f2d99248444abb6e3150557ebc165f777e3b039be272fe444fc99d13fb02e4045bf4c404662636201b1b9404c1e0c51b8e83900d0f94afd9bfad3fa9ff59d1561b9a6ff70f95049ad944312206029b099a1fe0cc425d90f10170110e764a7e2ff9aee75cda3ba7bddbf997bdc9da8beef431d7a6bd7d345978d65e9f7ba3c89d0d23130b1f3e0691c5fe3f99980832b8040a020c142841399414ce2a70cf5f7777d87a74873c8c449902c45aa349916586811952572e52ba051a45899723a15aafdd8f38cfdd5d7ae7bd9db5ef5ae170d1d1e7e6d9d87fdd9f0e1e3697fd4e68b35ce3ffdaf9b87aff3d63375d619e7dcc0c2f024020d999e8d3317ae7cb079f1e62819cf24fef8261b6d8a30d309858a304da159a2cc349b54b418b1e41225f98492c25c19e22da6b6d432d996fb7f595628514aab529e2a53e52cbf8c0f234abb1be86ef77bd0bd08e84643ec58a48dcbd78c92fa8046c408e87252ff5fbe0c7d148dbccfac28a07fa251fa71e14f76c50420c6016929880ee8fe1646fc0bc55b90dd01485855581d2e0a96634597898b167439a3c0fd9cbbfbd42a46fc7d09a5609161de29da8b6b80f79799d905909deea5380420d2551fac2a5c3d4f815488b3e436cf4a595a995f1e0f02393a23ea627d69de2f179a95544534a0645940911a66f1cb6da863c2b2709a5cf029cb152384233a3125c19304594c65d996595dd6755f970445a8a3d7990211c6bcc5c70944b1a3aeab9cadf897065726494e5b91658710f949cb9dbef04d812ed894351a5a95639f19278afeb93fed150cd52492150f399964fdeea8b4312fb903350e7c752d949f56d9accc26485f54234f8d55358e79deaec6b2e42002ca965eeb6f92d375424c96b757fbc4221f1ac89878f136112759feb728a4715c63b2556ee0ba24f1855153e5eb1ab9da54abad6e99adaa8672e534f3ad02494a7956ee461f48ba43a1d303b7d732bbdc8ec4e9db357a78d51a749e07abd73813f321a7da68e099f53ab7f1118c3034a41549bbfbf28f54fd3e0c7a5357f22674ab46d54614e60549679aaa05ddfc8e0bba5463b5eb9cc72a3e14140f5ce603778e3ba0c98ab51a66aa27bae82979150e6f31315fa3946b05464816470fb8493051990d11d5ee9ad01862e619306f89e68d2c60e3d63c6842ce0a2f7519955140dd4422cd9ba7039106be50542797910dc839d0e66dd4f124a1a06e9bd7bc1583923c9bdbcc983621b691e2a4b75254697eb3331109ceb89fce81b847d4",
            "c6aa8b15b63d9de78dd168763f5016c86c10e21daf13cf6c34944ae8cb051f0d6bf39ae34917570637ada70b0dd2cf48e3354af5cb28e592ca0e47e42ab6e4a648c66834a1150b7c6c85a76584f8b89f32239405f4a1ecc360a507166d81675eb506a2d19f083054950f3b7c93e4da1a883d546ab548980fdac2ddde7cbb4e0d1e51eeaa9850153efab376ad97af8a91256fdca189ee066275e092d86a7545a085a82dba11fa4e698169866eab342faa879b685e0457ad4dc4bc50b3e366341b818a398410633a3231173eb261b5a377c0e2b0ee35b23e2765e5de0769861ecc542a47a217deb086c40dd9c52b7006f18016177471db2296f6f7a339c1c615300bbe5d63adc5b5e25d4516992f6ad6b24a5a5aea70b54e74c907f12c4a1fab7392a4976864948f054a69597630c71d6411c80d6fa4b668a4cef7a8507ebdde88727299b17cccf250895bdeb5610b519ea9c2e53b25810ea0ca0eabb31209f49f0066a6daaa25586faeb70a521aaf064cecb0b5acb7370d3ea80377cc245d9939772c807e1d3a17d90b2b4261318e6f51e1ed576e28480dded132c986da315208385b0ada80a6464cabe446bbdae4b8ee919b411fc16b8aa5c4288f4716ba65ed2781f877cb7e8cce09a56bd80b3c488e5ce5a83b8fbc7a5f9b5e37fd2c1f400fe2eaf5308f7f9ccc31cb8f26834b2134a430125fd587e5e7b1e850339f7a6f365151a867ff4ad59f95b37e1255ae6f68f34ab357cbb1f23cc017df32224a094b2e387dcc8600d6368311e1fb08a7bc9dcec6f9502df75532c2f9937c5849d307d6c56a80efdaaae7b07a76397191423d73795b09d4ed80b7765bb4fc67b7e5d4f21035d0755aeb4e2c1f34e05ce38e1e0af5a2d19a1a2bdaa2adf33e2c684a2f47e81869cd81f99fda1cb54cb1320cc427c96e3ec757fa67b332559ad849014185411892fd7d293fe22130587a3f0e5f1113dec07070f38ace83e0280f9247bbf3f043ee64a2aeaeee3bb29f072e26a4d784871fb98de8f6c0eed8ec4d719022ccd99098239e74328dfb1b7164a3f7e099e741c226e936858fde0de1e51b41dbfa9bbec4b07e6d9d77dd5d6f40c870d0bfac2ff6fe74216e9b4d5dbff7ee8cca95f4ce0a467f35c3791157e5258c92a8cf19da09aa2b430cabc206417d2d4b61ad130cb62292d8c0401db97154cde8eaaa74ae998f3911d15034d8451dc3e14018084f5239c395a1ccc99be3efec359351da8f1e98df6f91f017bd58dfd9f58e286fc2a715764e3e35226895d983628589da991a213816b0434c3b8e78df052baf14f32a0fa27ef40765d5071084007446a774c04eed7e451b1db97eb8c74713a23f419ae74187f3142074e7e2128d14a3524cc511a9514f7ad1de94a44992eb5cdd5f529d42c9572622eab96a8742f3a5b57f183dbe6b42b7be270f6673897644615b4791673db7162edc3f30c2b64fb65b5c2c66486c399546c48c35da3a63f1b9d39d743f5f6e26001f5e7f0ba27542e268b0b61ef1be105a7daaa03072a916a8c1b94b2cdf11aa1f2665439f624e73aa70867db6e2745167acef0ab2f8d929533dd1888da107bdfdd4cb5feafaa867a8324c826f973b7f40cef4424c85b5727086e240c7c6d1c6455a126ecd24057922ca99815376ea74f1043d8376873e712e4c65e805b3d64af8ac7a34efb453f352457a085faf01c9fd7c32b401a70ee147447ed529d5464725c5015bd978073e2c4a71542c8523c5209e32e8d23eae3c7d224bf397e3114a6d4ae179a484369dab9b0434b5304559ffa8691c9c1c08ecb621130aa346844286e58e9c733594c51221efb8ea88585a08e2289d5a8c8a8a6b16a59507c184ec8a3a5f8e17dde12aea0cc4361625b8bc5bca8e84c1a7f69a71df68997b45b6b88fdadaf2ad39e9821f5dcdbdb37a877b83912dfba513ca4c57c6278d6d22db96a4dd00eb3fbbf9f3d51b61e361f15247d6707058db88137440bb0ad0b628b5fde72d00180dfc47f8e82b8aefba2f301c09d1a4ec3635ab16b51b16831bacc7f2ad7270cac6690ec9cd0817a8f2f03c8b48f92bdc639b978fedf3ce37fef310e8014473e3fd2f77bd5904b134326e878ddae8fa851959edd8b3a81a795b7b594d82072f944ce00df815e1e4d9e5233456ba80dd56025cc6236ebaad8c25ae3fea8f715e7ef038e8b9c79be5c38eb30f465a158fba8a771f8f31f7deef6851bf3d6b3e7ad1d3fb79c8bb4e679ffc2f74a2dbffd9bfcf1b51ea8ddfbeaafbf84e17813f25bd3f15f448cbb75cec93f759ee97677d3598e5efcfa8e5ea33c06d19e227dfe55ed4e3750dcaf9ecc363bf678c5db0925f386c35fdb0bfbdf3716789dec93edacee7ea13850f4263d389367085f4df58c645c6659b26bb5205fa050b1caf1efd1e8096aed4af48dd529f3ed0858bce27978fe833978fee6ffcbbb99ec3152acaf6ca6b3b73bc348cfcdea30dcdac3ad3fd97c33e9b90634fcd43f6fe3f950c0a4c01207beeca011702d1dc62243237df50c04f14d99e89d8665c86b86adcee0250b5be475d3c75370173ef140b37ba96ed7b370514b8f2118fbd1646e336df8dc6aafc1801eddd661098e8515bf7ab968adda7e88a5da5a15bf9ba45d36611e80d5c1e20ee7a2c8cc79e1fc4789cdbc2f5ea7b112aa15372a98b14bfc93a5c8a9d898a9a9b61ac1a21de6ccff8f4897c61e5e3bdff136ffa1855bf88997dacf338060cb3d91f93f7c9f3c1afbf48e470603a36686db4cfcace62a8c5d1602cb4f2fe6dfc93c3ff2768a48bf7e426ef0912e353ac18282f2a1e602b8a41137cf8ef82ce35",
            "84fce1219d99cad9c9ec9690580eb648905f88387dd0a7fe60151a2b61489a273650d5ed0f48c2e330f6da215d62145f144c434b9d933213f1e5598d16670fd160f3c4c2c1babaca950d1af002903ddbe445390440f68019f8e85f7cf1b73d730bfd7397ef8c8f5fbe33d7bf30d723faf6ef4b006f1da659351bb2b537cbb45df553825cfd4b9a29bd30c436d843c455d80917409e8affd1ee826e9a1f805e32072e8cba3db1260816065fdd5c846cbe684bed4c0536ab2c4a6397a79f218f3f5bb6688bc502df5348c31623e53f6ce4f6e67795e0143cbf27112723928b077ea69c5ef8ca47486fac2ce5946fa39e71dc812f695ec555d50c52e2166b7eb2b2b3f093e68512b141b1461f7cf0c468fe91c3124c131a3f25dd39c653840564b9bb1f41135dc07538a6ce2903e75e1a4aceefdb249fb87ca486d35053cc2bdf4e3de3b8b3f97fe578e4266406c328e1d7ef5a52487e851621f17dc8fa1accbb99e098f0edadd89d3a0625b38e61431f3c6a4be48a4623b2297de14cbe05bac23ca89433894a90e09a30b879d9b65323c2b650bf4cb798a29cf09d47f6cd98e4d9acd611300ccfbd93e3c1ab7bd20320eba3a25f0e95dd2829adbdd250f8a52d5cf419573f23114facdfbe3ab4de8895266116dbbe99bf07d2e18ae70daccf6d61d667fd422a9827b1fc1eb3c2f1c326bc167151bb66fdc64dcdb3f64299d09433e60c4763aa4a082d4e603fbce6eaad5ad3fd7c07ee685dcf6bd41ec32538491266a9f5e9fcddaad4170fc861cacd06feef5514ff0f61430ba13e8094d95863cbe49e1c6eba54c038ec4e2b7278c9ba32d8f52069f7606795ceab9acec6f689c74ba76daa76f9e4e3d38b134f740606036887d2ecdf7b900c57be6aa8f80c0a577ce13774e02791cd62fcf7f379f5dffc87cada2684b109e90d94a8b30dd7079f29187286357df0a87d5a75ed5c3878faf96c7196b84eda6bde650e2008c3b649a98f1498fff2db5b7153029a47b3c23bc7387b852507eaa39c923579ccacd165626ded2a317bacac347bf85c8a388d1f1351f944a0f24e4c35cb73edddecfcdd4fe4ef38179d9b56bd441325a426b760c77faaaa1372397575557c9198cb15099d77e405a5630385d23c0b3b2b7f30b84c77b07ff741da526d5dc96026e18c6874b4bb21abb7467afcf2554f30e835ea75db4b2ff4cfe371b15e5ed272d42bd609943b98531db8df90f22da1569f460172a033b19b69eb3ebed93cdb75597da5e2c888b20d04598e160009ffc267d8c8cace22470a06bc7a16ed30d3dc8abc1ea67dae1b65865bdebdf0eacae86877aa5d2d3e222651981a3d2bf0ccaa828b884eac21c6cc567b36b0f19f798ea98b4251e9d0181e41943fc0ab9bbb79be3705ae78df5cfd65c46b822b557027e89474cdbcbd7869e64d17f137972ed21da4c25b5f3473370513f4f6b5b2cf930393fd92cf902b3083c80671e2f7f37feb640d57ea331b19962671cbd3b8b5e3e139dc950c7f4260d2790a4bd232f4f6e2a5a1372dc4df5cbae8f74fddeda837ddd596c56c1d06fd220059d64766024c5bafe23dc9f58329848e9dbfc8742983a2e90e51a798bed69c26c1cc70f8e5990feb0153f9efee26c1b970b5846a96c381aa3390d634634a4270afc81418f0ca9663792a43f6b4d52e7e07a7a458549c184e4213f48488a8621b4a802f1d955b203e1994cb9c88c8137d45d2dae6bb11325ce2d24471a8c3b7520e84eeabbd1ca3d7148c2b23e7e52acfa001171e5e86f878ea35925c726a4c1eecda2420b3ee2996ab254d643f9f527e0c75b0ebd5b3c9d19f6a4b7e7cd1aee1dea0541c2f8af1e35512d2a0fd161377559dadd7bea5824635aa0a9b924ebd19b1d179247df49dfbf9252305ff8fe55026e16cede868772d7550486ea2c65fe9d83afa48cf7f7907a94b2270cb88e6b5042dfdc6128af966c928d40be4ea5ff49ad3337867a1b7eddd133dcccfb67aee3fcfc5d48ffb6bbacded5f3920fcc399a37bde5669aebcdda43b74f713cf199f19b026920eea23ebe35ee8c59ad8169d81d6bc8d84963e5db2f40c0ba706214142cb811a44418b57cb411bc4780b401f8b294106d242a3b0c51341d5acdb8ef8a0a4b8a8f8d8ed81bd163c344de29391ce09f6156779c3eec01ccab13e11215ece4c55d5bb146bbf4dde2dde705262194bb82b0f4f397c20d8d27c41036e1e630c51d366cbca4c706d0cc6305740795c35934c2417ca05026b21930b444007037af8c5f329f477a41fc9cb89cb70cfb4c0a1dc6545d851a635d4c25fca764c76752ad04fdeef2fece1172756f92494ec4de8138062f8470331994ccbc74f2bd5a79f21f38cb9dadbc387e13f6390c7890f6948c55a8c2f90fdb995e8fc6a00d14078f907d0274942995f1b911a2aae0e21e5d762036510c28a37249dbff8bc428e1d736ecec68fb22716f70cf3c5be7c788d1224c0c56fe8c72eef91a5bd7669c2973beae654726f17218fc8bcac38592516e3689226414febfcaedeb417248b77e1795507e76a7ad93023d287cdc2110d3b8da7ae8bd8d80959feac3b30966fc51e4ae7fdd5bd5ee931e95c2a6807100d10e0bcb7598af6feb7dee9b8ad26b7a6620672fbb4130d15f56c8be8e35f6d1bb8ce4b396067b1cd93b8c26bacbdc7aa78d8a492bcdbe401165c675f554c7f1042bc76a3bcb1f92e9335bd33e5a4134460528b33454909b203e37b461affff36cf77aaf90f8aaa9ea8e4154f9f951f93b569b49abeded9e6d639ad463579127c8c2f3d52f0c2da52b95697a9587097fbe761ccb40005976f",
            "e40b2e081a069ea84d130d38b8606e5c0e73f0765a5dfdcdb4d2c19cb8606e052ed1406d3af0a441507d6123bf4ddd3ed125ae9950b5cba7543575538ab6fbd56d65398c36417575bb8091d35e0662e06d7799cce99d8493ce10a1b2bb9d5295142db319df3d02c19ff6669c5774573d600a9e7577f2d75fb3dadaae94b0af7be8b66bbdf6731f5cad6cad6b9d5d19560f2fb4ca879606349a45d008ff6428a250a4e5d3a75522d0f8a3cc33eee2e0d0323c3c81c0bfb3604dd9fc1a13d99a4eb618daa0fb88f829ec6a00d1f151025ab9d96411a1b925e4580a355a2c0ba1971fc346c87408abdedbd3c58b3f54f410169c3bb389a3eca1337bb49221bf66f84d2568824b7ea0775ede2bcb78edd2d09735b26595dcdb5d584bac7ca8382f968971b4f6a6bab1eef9ddbd192f4896f0c2bb2ab5e06e7ae53023d29fcdc3910c35260b3785ece40979fea23ba0ad6fc53aa6cffc15e8eea0644eba1b088ee9c60c34a2155ef36b561f2be5b5a7337a7b3cbb2735a530f353db54b1941a39db2a7a62beee0bd664e535578b0b478937786d92e72c6109b4befbf5887eb8a1896d18a269ed61794bfbd352fecc4e82d6b9b0bc6a59be2c092f3b34beb794f9e510f976e770cdaba2fad2aaeae966799face778687256a15e458b8e8289f9c9453b1cfa9584ba52c59afbb47f15c6aa881ae0dd3fe78bcb48a71ef59be00d04b8f0125d31f828adb9f9611adb880de356e1938161d371c8c9b85ff295ea5e2d21adaab777296249d173bfb127d423686cd420cd578609573e65564eef22689d7584e6eebe9cba2494cc6e7cef0823f88663c66dc580e835b3be9413adffc852aaee95f2ae214b19dffdc2c9b5caae3ad56a09cd2df468e6d0a499eba21efffec1038bab5dff770f1f12a12a9e8b8b9bfb8f00f83d40f614ef53da34971f1d91919b01fce6a5b87c4187c417c5611251115f871fb18e77933ba626143546a6844b3c484c328d39988f7e3dd6a15b0ef82e785900a14207dfecb83d8d94878ec840c75b998645ba0493f329a19111ce1e91d16198d85448a2d4c137bea4218a14c743466786395ac5447a8ca7eda7b312484496ec28d80880266f1e2c3cb3279d35c239ad2fcc00221754b32f89ad9bdc66bb1d8529c6a348f9382c292dd62fd2e7806cb7ddeb7de50aa8c3297869300ac78b0cabc250089296282077e91f7b7b35cd7e045d5d154d481684c464d325365b8313f0d161a828bbc2dd2ce70fdaef31a989bcb0084172dd584f7d413c9682c1e2d262e252c998c4940c301870e4c52946adea55794e963f216f067732e0b27e1110b810650198b204348547dd8fde47a08753fa2b84c2be0a4ab87784de47de9fc9c1a030652d81296528626264047176804ac54444a626c6f784c50779fba1c243c3e4f7b89f372a08b05c52aa43a2e84c89edd690844454684ca44dd14ed6bea43bcca4d484aa88a81a42c3f15e4999ac38f02237c97a205658159bac8e4bcb4cc22467c4a170543c0e4b06745b7258a048430e03e6bcc0a4a4c097af1018f6f7c1e9b23d133c9c4bfdf198c0a024bcbf6da48d4b620429fb425e2c58926cb5355cb228335fb38180e4a4405f72403cd00f80a5890e2d3927e4a1b6d4eff84dc9962c8076ca8d8b48f2890b76cd88e1c96b04597cb47f872e7dc57b5b4c74470d67363a1f33e026ca4a50e715a01acb9359a19838d36d59e63ea69dbe3ddcc496ac2d68e7869bb8f2daa77540a74ed6368d3945ddcaa217acb405b6d252ccc273d398430d46f97a8eb281bc93db9449cc3dd998a4f90bd07a611a854d76793d252d90fa9e9bf26a171f81fd54929429058345c739a1074e790dd10716df9a071c54bd2ac07ac57a03c50038ad9bf75de8402b2ff5ae7d81c089ae2b73131b9a939f81f9c4cc4b10b47ce665f709f0b93733b931d7754573ff335535aebc0472d1d1537183ab637673b6a36bc30e7df0dfcce13380e1ee1d3d326265dcfdadec2c6e4b017279722a4ba8076a39ebbf0d1d1a0ca081ae93420a000b0352f008fdbea202c06f687d70ba746482a7e650751af4b78982407af6f92b7ccdaee0f354971d287ff575dbd7ed5abf76bf36e0abba8afb79f248eeffda033af302a3f34804f0fefd11847fe50ee35f17ada2e2de0763fec935eccf6d318b2cbaf070d10e0bac77a82f72af13f98867461b065d2f5f94a19ce7c83d1dd4ac745986016eca7ebead41eca463684edf17b307ebe7db52fbcd9cb15de3f13b2e2746fc6fdd19773cda77bf507aedbff999b101e566d51e39d4dc985072ac3fcbacd68b4ea08160b8e66d367bb152d074ab2df84462837f5955348a414fca601562ec2cc3a2090161e9aa46031845d6ed7de60ff22c8694c6b54b734da3b64fe18b728730a4d6747ae3e8246e9994e556d09a5a3e2b5737ad9495acba6d141a8d1a0fc5590dac7fb908ce8bb6d79f7274ae5cf8d4fa6934d0b5ef30d0fcb106c56af97704c52963c992cddeeeb176b96249424f169319fa736661bba5b73163c359c925f5dda50ed7a8b692ba0a4e53d7eb085eeb5d0c5f09cbbf66b70315955b8324636407937041f1dc1489f1bc7596c14c547e7d319ddc4ff27881b2a7d4e470aa67dfa76f798d36cc1487460ba91cc345f34b14cfb0d4400f6474991be92b804488bd676f8f0e2dde1ae00c72118c460bcbce66726e13b33c4f9a169a1abf3fbcd9dcb4708ccd29de4c593a17fffcb91137bcb949e0126c36f85a5877b7e1a953dd5098524b40a982a65486f1575a104abf1bf4bf2cef9d78cce11aa9f3066965608e9f41",
            "16ccecb8b0d1acb3c03b77ebef8ad34aea4b7cd21ceeac8f96988d963cbf2ea8b5646c99f85a3dd910d8c0a4e62b6a3b06db41a362db5d8e4aedc0607c0ad38e992249cccc4dc69b9a88079ffce9825d619a7ea0bbbb1f9a7397fa9776d962b4fd5a60a490dee0177cdbdb0bc1913477349e79cc244b7d10512ae66435b45d5f3a4d8d0d99b56ce362d56168746c792e5ae4a87e0e989adf8c090d63b9da7889245e9b9b6b44899f2d37c71484e372de7fa7ac5fb6640e92c943b44cf2a0f299b42132998812497bbfbf73779398d837f8eec62697934ae7cda977eff95f6840b4ee7a93293907abbf7400d21f3bde935eeb175e1c97599a99039bb0bbc6b16347a3aab30442f55a14abfe229ead312c387f40071dc4ac0c20450b0fa1d262124b8895a6c71d520d87b0599d5c6ed1cc5aeafa14d0d1fe0674b4f0093e0d592112d71f4a62b72da74f1bac1f793def68353f3d56c99de94ed59b9a23e94d75950bb5e78cc6173ddc5ec03690e7fdd8e30856cb36f62b040bc468d80ce71c4c5825e6309ca61db18eb4920456e62f5fcaaf3df5e1d581e7f38ea633d593829ab22e66884d9b459435ea8501d60d9f72ba2a3ccf875ea20c74eb6333d949b749bb0eb3a96ca4ab91ec007c6ecdcca8aeca020941f55905884606a3a8ee92cc051ababce36505fc90d9e377a8b6811d17ec6e069f3ed799c1e8544eb8a133ddd019e36a5a568088d56eb7e6a2c2abe351ea4d053e55b633aa195bd59b9e187875c3973f3e93f1ee3416480c602d532a4924f150c8d7c1879c13e303f4d0bdf78f705c2565f8eb25821d35f7cc96f45ffab5d1ef8702f09b353dc4c74ef358b0fbaff67f1b57a7a64c5455d5b0323d5d8e5feceb2be0f27cab7cfd5c9c8b9ade93faa8c12d5857550ce489eca83cb507a100621211f9d34f85742a2593569cd9929574df0f8e1d0e2476d2495519b2c90296e84fde68b4b70f3ac16c13127cbc13d0c066f8d967ce9d8413e16de34843c35477b638d8114fa4d16050005d75af3ef886f9da85bc3999f80caef66eb64e36c14ae5f63b63d38804821147bc2368e9f1266089767d58c9a5d12a2ba9b48a4a9ab0b9d4025a8967b4b313d1d393b87904fb2fba2024a8a467f3997c2ebdc0bd1be9a974779f187fb927c081139f4f463ad8fd6375c429d48473588fc12ea2f8461e806a2d1c7fb0e1381950cb33c1eef6467e331f40f0137c3c1ffcadbe9f65bcc53e7326da1c691d053f608b71a06ffbfaa8a412e65e61c5dd9943090da66481bfd4f7092c3e6a659fbbcd0ede5b0fd1ab306cd42752fc83a985d927969f91033c16137cd1ed2a0af0cd7272f0274abf95c06e90f8cbb1e2a243b6db3e55281b1c141c3b4ce87b7ab35336fb7b2e06da5404d4a2168b0070e5a886cd47fe8aba7f85698b5e79a4ce8a2c6ede5a46b107efcbb5fc170db5fde3d1ed10ea091db043a8f7ffeddf7f49a76670494113e00d9c1357850f743bb916d3c7c9feda87b1187fb5d73d6ef1ff7b3d1a147ba8a83820c9498c4f25b9a9f0d16eae3ffadcdc4695f897185db3f0991bf5fb41aee38f5e2e048f7687f87dec0e69acfa92a7436ed9b54e421ce4d7a5479a2e511e2c2fa9cfa691cd2bc1cc9a7345fe894b34e790af3d0bcb7cdde3f484a0e6d2bb38617d7d6b8c4c5df4932ae1c5dc09d01a3a89061a9327f64b511e5154835f2d29f693ab998f7dc6c9cd9cea95484decba35494a89c36e52728e4ce17e10d7b849338c58617bedd3cf4e32c2b1c1cd480e879c2bc7c4196e86ab1797ad176f07757249bc0e8016a73c10ffd3127ea6d2e9e8927c97c54f3052fff2379a4269b10697d0f3d46e4803448e04ff6f3acece519c8373722ececd7938afcbb7097b34f59bc6f4e9558172a0a1d92983bb7fb14fae3724958f4f94535020d6262768283d11f316cd53c33860310e5dfc5a725220d2fec4b213138243680cf5bbd139e7029101b2d542f702002c87a7564b6295f023d353084640f4441c8842dac1cf8616e6ad1faf271715fc42bc3cbe00b1a6d375bfa0e3a6646f7ed811244da3cb8cdb7e14f3004973c2ef640b5de664018b58c25aacc70664ee6a63412f6cbb5ddee5666d56b319f511b0ff7d57d94fe80bc63fc6be62395603b803dab02b242e982be3de72955ccf27fe858587b210abbd0e50515bd183e46d35e3ba39c6f81ed2816ad350384047420c808cb285403d8c86ec0a165d55c9a553e2cab8b7846306dcaaff41f6c017b6a4c23ced24ae8c7b4bc8090031a69039bc73c513173a1bd3c22d2874c0478752c6494342f54d63c4857633295704a62e083630af4c170550e0491779d50faa9c50d8c9f222db09326e39e0fdabca733a25cebd1b82634eba61eaf230b8170a58180357d42d60ebf493952b1e948947010deae0da35a42dde527ff84190bafd7ade5318bf4304988d7ec4307fe24b889306ef9c41cc565857a25129a47dc5408a0bb43a2ed272e3e5d96fb8b704d54b5c3905324edc3a82370c75aedff1d2371a2c0ee6cfabf2be61cfd353e503e34e1de3a62fffccef89b03d6914ca50dfa4f14350987a7110d4cd9ee9ab7ab551f11f7dfdb999d797ec32ef60d7ac967c3eef71a6af5aefcc1e7726af5d9eef888ed629a01af8e7a0ac39384563018b60f05c565d4ee059bcabe470cae8fd6241a8ed78b3e5fab1c913725675ebc2a4825abe65f465c2c756e87013d41f98327c3df415862d17f7e29b96c34508e790d4d836760fec6bb0eb5d15fe7b046c1c5900009b000010876464a108b568d6ea751c555810223f659380a2084d",
            "2944a1329aa61a4482a8110be24362ac34c667f1ac8055b30fd94b56c56a62895932968665099bc61573355c19a7bdb7613bb00359cca658999dcda4ccca8a6c9afdc5feb53aad472b6a935aaa9da549348d7e9a7e903eaf9fa23fa6ef75a9c6b6c6aec67ec661466cbc63fc63fce79949e62ae6dee621e6b166684e98e79ba4b9c6b2ac95acddacfdacc3ace3adc8eab74ad633d6be31c047f8c57c8cd6a3fda94893b444679184ac94a709fa778acdb2bdbebd85bd8bbdbf7d947db27da7dded28ce16cefece8cf39c33ee165ce1ceba2f140cd106e13c440578405cae3fb682a66d6e138cc52846c3888c96313416c6a6716019566e2aa399d2d79aa74e72a54f38df553ee58310e84c336dd09876e83e62508032f051875c00500f224cacb17e328f65ac23946cce76c3630c3582da415da05ed0406814940ae54117a1bfc1b6c2f46146306b58368c09eb80f5c24661b3b0b3b0ebb0fbb097f038b81abe80b042a423e4082d621df116f123e25fa31d46be462ca3f6a84f4152fe62571c8c0b71238c918f9e14498a29854e6dea37be3c5ec9857923cd194f3a07527b5375a98e544ac6b48f37a82dbaacf7a59441b466d3d469785a40b1c5a7dfd2df09ce046f823f2123a120211dd9c315f00012d200d099f7d1d88e97e3df8664239fdba06920a4c96554001990f6698a095fe00124c800c2e1b6cee4a91de7b6cd73e92d4e5720e8577bf970918ef3e3885810da78de90d9f363dbf2a1b52eea50e5a0a68e4c1ca3cb77ab9cc42bad9a312584ca3a4c52fc44054ee5341b155ba2b845434fac47e9e723a830a1b991695f7ed822ac3a3beb909e1e212b8a20adb7190320531517d72a54d6f8cb2dfdd5b47fce284185f4bcb962176b52c6f716d8e1df8c9ee3b30bd5b8c582536681b97ac545e6e3d9baf4330952d09d16b55a8f5941670a98629805b78a23558d505333a77aeee54d91c206346af469e416a1752fead65d61c7c7a328a287d0edb0cb069e297b3b7f6bb22385794e738f09d423d1b572a126f0c7f23df681ee4033162e4351244fdc5441ba10b788b40c618d8101b00a436d77a1f89c2012958ea04c0e93cd5d0b972321fae141c23050ef4cacb3ab84b4a46b907f480eb15c210ed088f2d3dd461dcbbba878123fc5f2d631458c16ad57e88f88daf43f9e57721a48973430bda9195fe83ee18645c8312c0ad4a9777f377a39edd51edab2485537a460a9a1bfead6b1ad4bed15cde9415d318f43b02b7a5e03842a46174eb9ba7befa3ce17b4bdb25a974fa6d87ac0d88811428fdd3618f607ca31adbced5aa3f22b1ce3269dd780580fa95cb51ddc7d3bf0fae2474f1f2ce97ea64b2693d1d148659c46d96e2afee8782aa2082630d35da59071562e8774d1d368d20631a4168583e450622c68822f76951894cabd3fafe1a1d5a8fbb463d7eac92ad064cfaf6c5d7b5d769a882cc1bcbe4234ffc5178d6cc7fa06cbc5e920aa91d32064e52d1972a093a50483d681ed10e197195f1b742e91ad63da022399677c868312281de9ab4a4e57dd175987204b381e515c04f1a88e8c433c47538542a3087f762d91994469d30c7e4432f6dda78361b67dee6c56a34d0b40a86fa14b5ca1231c8cac439192de51478ee69bc439b0d5094dedc7952d3fa0c8232d3d62e3fe46a4e99af254c817091ac90f1704362b211ccf318e883d178997d42cce50f76fa6a0d24fad0fe5a5c9f5c85416228bc97dec0188f01808a21b7931fdcf0a546508eff7eaf4202add61556eba85a34a0ec012dd7f1265b5a06fb6c5c2b351a421004f6ed4bdfdbbb4b2e49de529da81b9b6b49bb7ab8dfcbcf4f922074d9833bfabeaffcacf14e5ba92a1e9eaf6a0b30695aa400e9e32ab3f721e7490a28121bcd17ef9d0ca55db5acce495e6d90684e856c096321d7f36204d9fce558038ba3a6885f22bd0629a5dd9825a9574a9ee8f333ea13885c68d73ed6d77ac7800dd1078efee362a3389867af5c5f53cef75f7b32f9e20ef53e5c31ef091b730c5279d6a6c1d093c6ed0825f0ecfad029321f08f52f9f13c2fbaf0118adeb06162987e985f2374404b116032d226d0e9e9bbc031e2d0514f0d1c24a944d8df395489859f90412d09a2331c81d2d9eb145e7d0bd7f937a2b2c10d4fd8f3051546a5520089fad8bc27e1588a882ecd58412eaab3dd9b1e582cb07134a33e62c6c86c2f4a8358490b02e2f09985a97a585100043b4f87d0c0ec672fad2745d96a3e16cd7b78871488f59e64a6b006a58238e818fda9c9ae1138447e6ffcad9f9b515653959f6123e790b702026fe5ae833aad420abad170160b5ba78306c510c6f84f4f29a59435dae9317bbb3a94cb08e8fd01bdac2b99106259c3c64978e3ff8e920f4c17668c738bb32418a500dddea52fe7978425e8625077ec5a4a7181bb7e7a781f9f2936b5e97410af2361054eb21917ef9c49b98abf12e22e01dbd11d174f0ac21e4f45f190c680af89a3e290efdfb0092bb1ef7860c10de3169feccb19d4ac7b9c66adec305e359fc3f8747ca0221a471b70371e8da4af28eb12090333a2904838f29ae8903afd00d836f15b3e436c46f3d5107e34ba8fd71b076b32f8ca38a807c801ec1c478f0f368810d5840b8d6ada3f888d61789dc23f67939997dea213fe67980c8e3e8947501ef3c1bb3426ff56418abf292cbef891d54e4883887ad3afa7379e213add5f549939c733eff5d8d8e91ac65023a38fc3507ce1651465d172466798cac7d07dbf8446708a8923f6cb771bfecd89b24e6ef09882e8bd38a92cc5481d5aa1ff3d",
            "fe47dfa10acba8af6e59f68e7777bc0c5dd4a052aa5cc0f52aa3f0db2e820e932923c77ea14b9ec9ccfcebc788bdf0164151a2192c0e2c7b8ac42c483973cfb93ca3ca0c076c1a24d2073a308a9aba77f4d6cb9653b879decf641465ee4b6d2c1a68b18e4dee17658a64ce7c1b0671fc747ed5c3e9d423c608583ac3f067c641e8b2cc5af2b2edc812447dfd170328e5b7e618f8bfe0def85fb1fec595309f1033d3bafa52174b24ac79575c9d2af861edd9050b1494df4be67d3eb4c2f76d609f28d1bac8c1cd2dcb5d7f8a127dd615561737f253ca8aacb24f2864b2c5b403894123e8949047f7d74ccb2c732dbfcf76317327abc80b0cc63e04fa724c08d95c6f898e6b34a95596627e3f14fcbfabb52c634b2127ec5986e8577ab482560c986a68eb12cf4fb9107b5a7573afc04257dbdf72672e95e4c8feebbe2a835c2240495f2f4f4ac5dafd590832c40b45aaa1afd48cb9855519ef2f0c21b6ce6bcb0a1dfd4458a604cb656bf123cc300cfbba7ae4d6d8d3ab2577095b5a0424258f3d3de2cafec2a2fa5976d8c861759fa7c51e2b68141e22822c9df62c031416e5dc1edf38c7a60bd5ac1433ccc6e6438c86db371ac57ebd38561bfbd5357fda834ecc8b3daffbc25f6d16eec456ad69c9e64d983dcc722e6e8604be1bf3e62d0fb04dae8978298a70e10a854422d106f507dd02ebeac8f026a5a52739bd264a0031719972da8e1986dda2393d49413cfdd335689b12609ae1ac28503b5d60283fe42c6ceeefafad3db5e9cd12af62bc8a429a2cb4ed2ae15b6a2f27f8b4a610e3d3032105503e0460097441c14f76679ff38a9a350e8515ea1a3424961e399a2661bc9203692511ce93506ce2e5ee1185a134c5ff66ce169d0fe378a49747b86ad3eb77eff345861955d26b4d0215df2f4f2b303bc5812fd3d9195ceff086f24a2fdfa5ec5789fcf6a49ce622c1b9d7dfdc27d2b3e20a5aabadfb629345a17aa31f64cc1f9ed026891bebf1a40e826de632174a42a07fba358ddad7a3ab0b88535ece3a085992ab1fb75cf3d161a296ef25683411b12009bd366f629911d40e39f51fe25b092eec2e33367067ccaeabb3f4d76624ba23969cb4f0daf7e7e6c1f575343d916473a8241f0207e02099b5471f10684da55aad16ba6a9ea406ac300237d96722ccc633f15c9ff42ae3d1bbabf1e5b3f51bae4583259c09493a1708de6f47901a0037a8b268bbc26fbb580f44c773b118b1b5a243a1a693dc0bcf0acf5a64eeeeec091a55e88a0aff91735e786be7dc258d693bfd9ccb051053e1e3d525bab42c1babf209802ced99a45ac458f7d334861523cbf6585108e91459471079745dd544966cf1823d6dc5491a834b40f1aa2cd1c0f583df12674782b69d9ce82e1611c6b94b11b7d6f8a03b97223b9e1637e1d1b7cd1d4596b848dcde1d2eac8b0a24c08a3252ba30863edd886c527397192baf64b8d5d4ca6c6aeeedcef6a4d2112ac4dc220d7fee8034bec7687a53a15716b72a5099d0e884ceacb2f3b7cc36892fb2e3d7eb2a04c4157dfae335ce4197ce86e501227e495be9a9c45128e4b85a5ed82aef8f352ea2931c19a666576f72deb0d2bdedcd1eaff78d8fe4efae07c202c2f39c0a15883b54ce6ec70a9e86e9378d47b19203c925d6e249c836f0c005182aac908601b0deb099716297552c9cb444872fbfaaaa6e6c5d4f4f98e7e46bd38e8106c485b782c49a464bb2d39672504e7679f8126d28d15f70d437df31b2a720dbf66de98090620e411bec7efbb6989c620961dfaf0d42475c6623dc9237f0510948032b781a631ee8f8433489dec7c4aa79d3571ca7a777b18a2f7ef1ba8071b797625fe46765cf7bc1009905c478fc740173924b61c63bb0fe3320aeec77bdfe9e9e0bb206dc1efc422f5b4a2ecc3a92b861b4fa729dffd47b154575008749c820c504b06845891a041ae1cf30ba20d57cb35ab084dbc7f499b06f1270b72d5f11e0144a0122fcf7795996cd15bbceef4d66dad6baba88b4fcd90282a60583b1b9d5936d7848e5b8305d1c6dd390b0537678598a9f3200a14b2f8b28b89bf99598b72d754f93417fa6a7c974ac32e1eaf64e42c85e7d733a68f1640572e38d2099849eb047839230172fef7aa9522e87d9a58b142020b0bcdbdf9c225d725d3d52254ccd3d4c05bf4c6cf5a213868929217a94689694ce30fcb367b3a0e2a2105a623a6cf2db0ec49def929484235df71bbd5884c27c303e62ad3a64e6d9ab41bae0d270f4789033ebbc3fca1a32e86199e597029e13670f9c47eab75c1e010434b57f75c2a3414483d9ccf80e42036c696f07847a43d8f2ba436a226799cce86847320e76901458b2c1da179d76890e7c9e848cf408158e9668d8e2b2e8c03f9c06863ea3b0526f82b95d7c3cb7e478804e01de0177664115880fd041699d2b6cddac3702ea60871172c94619c3c47da01594f6bc7ce4b31c64331bbee6850bdac1c1d530a622325b2ed0580a231cab5e2124942869e97ff54066ad6c5f472b9f1eda37108cad30414cf6b5c9c87eb568e2702abd93988b80e94141d5e720793c958a942bdd7b1016d99e1b034248971211c3b37356b61ec19b4e52771a07dea13782b2006a84b1cb99307c24be3aba07c57dd4777d6644d7d83dfff15bccc283a4fec83bf234d867cab149b4afd1a4d80820ec8beb394723c34a9446ee876ed11768c21f494a01f42d14f14ea50dd8cbed80670d93d1c9cc0aec54dbd99d77697cf57c8192b0e17e35b139c709ce814895de6f4bea8191919c57987272930001e96545f9052c592386",
            "242ab09bce4de3e3ac0a06ad3a569a4784efa5959da1393c38c084b60baf17eca23ff6efcc15db539d42d0b8c17df2ff63cbbe6fcfdbd1b212729bfc463164b5b0a491ca4146e67c1d39e359b5da860e6f716e3972cb01b3f9ff5dc8c9dd63e9252145d32449249ffcb0fd6f757f769d8995ce0ce7b111200183bc795551ac0f3543f9041142c87bf0ddc1ec2b72bc71f0d00c578b8a5dc4c121d99486313c6f928a06ce89974d4509910644e7ec82db3961e8199aa4f3cc44ef60ec3d6a3da7c54c61de57563fd837498d6cebd2df7f4e2c1deaa4a0108786867d0e86f3bcd807f9f045e12741f3e67376c44aef00a9df1a3939d931e830460ba66589001d12c30a2b11bc518b3a408d50c3b96b244777df31d0ac27329c2d73395ad89fd5341a77d94360e9d1a2c3722aa7f6f9ddcfa514e72c5298e2d64de2f50c9f7e76b658767af069931773aca57948bedd8a788d621a0c8568b379495025622375740f009f6fe8178905b899de366e3bef312a509e2c5a5a743836b87fd8ed665a313fbb7d686a3077d0859a7d501395bfc8092cf5fc3c950f2fc88a509b674c85c407a6c326af657f4c74e94867ef0fd8163afafa83393a3544574d2f1f48cdd219888b419a4e96d7287ef5d54457f4be3b051999a2d3fd88626199eab025ce68067f8ce67a811e3dfaec4737df04876b01f832f735835cc80c48485ff2538fd156be4c2811e804969a154bbe74aa4ed0227905191495b8d9415eac747274245300c7923c52c54f4cfc35c7f1bb58f3bc277635680de366aac8858ce962e2623e0b0bd1b47508dfcb423a7a82438a8696379ef968c7b0a63e17269189d8903113fa939de97001a1da9ad4a9b72ca64c91243153b6e3bf27f7906de620d721186d7ae9ffda180a8fda0f57b843d313cfcf98ca128bd1a54120bfe7b8562567303d90730379867054e6308e9e3ff6ea0a4a3e39c98e204c168c8c689f33e8d913831dc8757853c35c9b8f7d23d8580671c7443ca3669a1bc571af3840eb3702246bdace0fb7aa4f6a39e5779ba4170ce95c8d2cc2c299b35a12838594a3f8231320f4111c7d97a657e3efc3f470a356eaf3af32e6383918ff282010ebcaa40b0f65ef19325e81d8c75b2e4b0695793bf9398f250a3d15dc466737c1091fef6bddf2de8e5e1f65df236128ab6b6514dbe232334235121ccdbb4bcba575f01f86774f5cbbbbcfb00b786989c7ec6275e238d75ef87bd6b7faec72fc45ce889cb61e88f0078f2f2cf2660e314101cccca5a0f7e452bc7d4e720b14ccd1543a7ce87d507e1aec1b69d985afae0eb125a7f0cc155dd133771d84246047c619f40f08d685b52c45ec6a9e6ccf0c5acef8e60f02b6badfea7eb71bc52291735c2716c0232a36cd980cafc67180e1a426ab5c3596e324b72bb2867540d7e4a2fd7255991873469c95f8372a61b2804b702cfd6189404c4e4ba11576c4840ae918911a75102774e9a9433ab8b38a3ca8843803ff5cefbcfcbcde01996fb6885eba6beca10026500e58be5018444efdde3c240b9892eb0b2a54143bb23d59b1c754b23d9c18e394d9698b8da4cc40c640fd48289adc99eb70f52a4dbbf635a295a694441f74a06bde02ae2ab015659438d7b44678fe05668d381ef24e64791003cbcbaf1fb58c97b5f50cf514f4181ee73ea82db10468bb829d4eec06a6f5fdaa9e711c894f905a5f6175d0bc7aab0bd03f71504230ec05874377d4e40cb4e958936cd71f87ec4296a90b5302ee353d1575048f0f834d0769d7ad7df7798a5b2caeee8d6ba85360fb7beb32b01d0e8063c1c3864ff56d6e5328f4de27ed11f47adadd58c6eb71b5a3acfb65fa45c80eae8a369617c2bc6ac98b5d3cedb52517e98a10acb58f4637bfd770aa21e0f5a94f345751eca7a53baf6fbaeff968cb7266f00f3ee6ceb9d3f7468f2fa1b76546dc6364fa6d25a38a7465b97d2be69a6ec92a561882d25e5bd44b3a24ebff499cf3af397762bc3203c248c437691a9ac8a309894b72a1207ebc8bb447db7fd6fed5f6f7b57fa37d0bf748d277b49026f90bb9da79a62d4be0c212cac61a46d6330126df1cbe50249bab2303d4e72b4586210b919c4e2de9f3f142094122221d41b3f7d8ddc69665cb7c005c0642c8ddafedae1d1bf3e0dcd12ded1f6c282f21b3b938ac446fa3826c9a5989aa6f0a2e5ba66c1a50e03e47ac898ebb49c35d0f15c648bbbd69a9316590cc804fb62a3507f7aceeab754435f6e86657eb71119b708dea1bfcf1017165578ca98c505b9e595660e33d8460e651144b6f29555a23a4d9f4e61614c79f5e2853891658692e5dd89e65e1aacf2ab739e0350a5000becfd3b4a55dadc6f2c7f4f57db1bdf9749fcf327c961c14ff674a4afe19481e2d8cb3e5d3cdbd4ec7291404eb967c93b80ee3d2a608d8b86f8a2d074fcbaa1a8dfaf2c1e1e6d8e42760625a298a25e91cf9abc25b8d8a47ac8d013572fc66fdc55969ba48bdf544880433d2b92ea6abe37e2d19971ca86d7ad8ec74164d6ee9eb2ba92dd4eb6b33c31fb477e7f9cdf1d537b105f745b229ca4b5a553e2e22ad413ad1f4ab38338f0ef238aeb2ac16ad30b86dcebebea6c2bcfc00953d67e486f1acc97f81c283cb4bcb5b067b79e3d2dfc0a8de9c8bc5bcf55655cbdc13391bc9993ed5387c904ea8f8c8514dedbca1e7d70be98732d4560b93314ac245e3695986a8808f18d5da69e3a6250b282a08c30d176de21f1a67166c07826abd4b27f613d4e699098e6ba232fccef29951bbaf1ba8cf32326e24742604f31d665875012d7ffd428af99a145f5d",
            "1538a9b4f4494d0861a9f165e345d9aebd996aedb0df3fc295db949578249243515eab2e66fa1cc48e75d72ddf05c305b381a4c3d8de745bbc4b4bed5e78a0bfbd326323ac090b278f57b71b105278671cf808e78bd25d2da1840b2cbc53538d9f5f04e2024ee788f5b5d0b694e1be698e60739abe2ab6f1aedb9851c8511393b6c163858def13914233beb191159b26057cce4a3021b9ba465eb20680b08fef04b64407e5afc930e6f3f4208bf3f2077b73a8fc592a4204de866975888f521b9853566fc94d34c4942ffec251adc038967a68daf21eb2a4f923fff4cb9baef35a8611035ffeb3d0eebe12bf6e5448117c22705c7b239b8779b2e01e1b747f682a3adc286410dd582baf7559b71d835a476442c4884b903c3ee8ea8521e5e19ecef677a769108aecd94429cef4c06ab0591fcfcf6a1f648d7546974b1d1049350a96174f981ccaeffebbc9851e6ac482c1dd682ca9b77ebf4221eb12d5571bf194eb66558fe0d2a7613c05652dad671f313c98dacbc9c6484bbded97be16a493c59eb15c62c48fa61cc4bfa92058970f4df44b787bd5af8d745f9bcfa7b6801facfac75fbde8b968b7e97c85cd991221926db2fe2752ad9c1cbaa45b48524e295b5a0b0a55c96474359115feb6d3ef4c309f99b6ba44ae3658f00137db07241e925ccf352d3a819220e64c1e2ed35ff42a097b41dd6c152fe94dbe1d3c88cbe7ac03fd950798c92af9d4945711ccbd2ddbd3c762d04b20e2b584ebee976c940545c86c24febaec57a08c40bebacfbf42d2a87f146f9d91a323932244fb6b67b394e3532f855a62c3bb2bbaf1e7eab81459ddb213e7ec3f20ee2edb0f7f923b4edcf80e9071e4a763aeb2ed7d7b6c5c2c9cfe26711ce78bb6456a0c4efc21c91764ca1435409f12543da8c868ccc5c6e60c92712eca18fd7014411a38f09c49d3db6f635d6f6e6ad5cce90f9afbce7e74796a34daf051f61c81ed9bb5d9760784d88422906b6747c0e33aae259c5f328dc3fedff81f2b7e1d4a5d74fff4f7b415d79c031600466011c5401f97e3c7257df697eaf3c971d1a2e991fb61e2c1e0cc2419f474c5315d1e1063bca77a7c8f158e86b3680ba1e3fb6d392158186bc0e58bf73713e0c4adc0d81fff68c46d78c2a71c12fc508e3105ec2dfda82dbd1136f1d91669f1cdfb94465bc608b15f3f26aa30bdfe6e75af62eea2c7482b83eba0b4dd10bd5afffc4807d4870da0b4e51924528e99aee0a83a183d55ffee9dc0bd939b51b35b62fd4d63f55f7cd53fd2237a83b62bd428153ee851dc8db0c69bdf7d21365be4db38f49b46036368b6add08e0ae2759b0b17b23303cea0acc7c82985140a4a50808f4a138a4b2d01609d492a9955ebcf72346e91448ea6754f092fefa63277e808c6e022866e1861e504a194a5a2bd34703ab3aa34f65b6fb92301223bf4c75f5ff4b629ecf69a2f9b6cc9d0ef8ecd47f34bebc24029d7e834d2842910ea966661e5b2c9459d1bb46ab047ede05e0a6e89590028a44dd1034c29f385daddf9b605190f07eeb9c33fbd9e90653d1e8b3c380729b05f3c6b84c83ab2175212a1b001824a3430f99469cf12ad89fe4b27c0b68cdc9276f98bc509c3478d38f17eba33ef3485918710fc575395fc0d5633ef4af588e15acb511f1569bbee3749d6dc165157e96043a24e543dcb97593f946aaddb4d752e8b4df533961ca8afe83908f5c69630227efb0b5328c2e1cb2d995699fe8ca9fd86736754697d7577636a59bac862d7476874db981da932a7c5730f2b28d94233c57e85f65dddeb16ad4fc9ab9d2f6103e3c57fe9aeea540b3abe60c28023ad70dac824e159a360ef16bd04a1fa39dafa8447878d1cb56fd19333bc752d96a2310b7ef8cc5995282272c40ead9ed19a6d1eda32fe030bf3f36a775777bd18b47c74c9b62c5cf7c91ed389cf9ea67467b9cf4d9599987f40ef33076ed0605110e27cb71b4606b2653beea07860a9c42529ed73d796811537672f9e0587e6d9ec2f5e8dcf06324835499daab1a29c2d0677238ab427be2f0823511c099ff60b9b82c3f68f0461ab2d5f5528f4ab044808ffccc9b3b5230e5cca4a934d1dc27f5c8969a4ce9e6046c15c818aae91e480a2dad15970f8e84a05463f60d17350139da242fc3c137b5b91dadbd1a960675bb31d213f39382d45dfe18f1469daefb0d8c72c6c8da782e5e7e77b1beb2b4a431ab1a8efad4e5bd76ce58848756f69914bbe4e7a7a5a87c627a7c609540820997ea747a6e9825ad53af12641450a332801e3d2f38d0cd6a42bf7f4d7c0e8949859ece73e99674d0c13077ff95a7382766a447269447295466fb1892c7a4d77595c549ad4b82407537281fac86534eda7382cfc75cbc41ffc0ad839b328c1a9e7c418f57492ac7bcc4c5696cf00ae743299a0f222c697b51c67a903927c84700748f9759cad2497a9b39b5a45df331cf724ebff471a8632cf3fe73572a95c6fb159fe1665a481f93b8b515575f50ca512acb03c5a4e0931d669bb9606ca28edd605f9b87ee5f447cb92d1fdf94196901ac713be0d3b3fdb34a74aa386e37896de0ed580333940269037464efd24bdf89a65abb9c9cc1eb3c98b0347fb1ae7e7b78c13ba3a3bcd2bdf158cebe5b19b74512d33cb1a15535844aff4ab9bdf4315d4b3a7cf7110b3d43ce79c71ebb4d623a9f5ccbb51e00ce985c2b65e00332c9e01edeea7c6e3b5bddfea6fc1304bc9c299005ac5777eda033bd26b5afa0536fada218fab5a265daca5eeaf3629a52b366d582f4f3e0d66d86c3fcc8a330af01a4963b02ed14312edc0",
            "aeca646c7908d9d4b9a8b2c4a592eafde05a66fc0d398d9289323afb40b8d99dc8729bc5ec1db5649cdd5c16d1b00dac2aac671eb2ed181a91d33d951ddcbaf9e6b2a245e5355063a63bdbbd49a8a41ee3997c72ce4fcf54d77b7287eea067ace003e50685628266fbc7a65ddea349c5bdea31d4dbd452679b272db048604535832e7cfa882c2f4a0358490e3c62f19884a89b126f7937b8ac3550707e345b29e6c12d522835f9d3993c8562e8e7b63dd0ba6bf17bb2720cdd45b3d23275d9dc9752f2728266df1bb7fc850d88e56907c232315679ca82f9dd34c9ba738a13b36c42314047f414e57585302dd7c183bdb776235a8c7ed0aaddcd64df2989dfcec3ae2c9779305e1361d93dd4da17ef33bbbbb7facfb16a4768163ff458ab940f248fe8ef3af2eeda81237570f2e03c12620479b4d50c0450a121debef9aa9cbae3fd0c639819c8de4e38b739cf4e818582a8e154c69f7da70e3305fbbf76fed587fbf4bab8b4c05c1501a5131beb0db846137d6ae9516e929e80d5c2d12bfbf90c13e60c99996826a85145f37ff315cdbb9eec8fe755a859c36d1e1c7386f117227740787ef3cf1f75cc0bb9b2b5afe29e2660a769f3447a5462105fa22ef7e37b6277b27a57be67bd6095f035fcb6ae4f1255dbd53550b9f55d4cf2b2ad964fcef6c22ce7d6a8edc9a9a96ece27b2f93ecbe79b70a207473cb967cea2aeae7a6ba0ddd5fa3f3fc4b9bfc97947054e31f37f7e415300dad9c33734eef63ea3228a8d0abc1aff6ae8e8c762e0fa38f9ec3f7a46672b64dc1e150c2fbee83a69e1c31355779f4912ec29a15140e6e944f8bfd304cdefcc75d810e70f0367f190ea3a1fcf62f55b6adf806200ae0fff3321a8c1a2477697c6da723991b8cc868c9d923de90a66cda3c3fec375a6e675c6a0b8e02812ef7deee3e7cbf88f45fc408cdf5e42bc06798f41609912a7f01e5ab3a80ecb0a8a9ab67dbe3382a4e4c908bb95b76b9c1dbc53e3abebf1f57e1adc630b7e2898167ad588f2eaa039c036478bd8bc41ab6b20c0897786e191095834659b6c7d1ef376cec8291f2dfa67711e8674dda0993fb0e4baac3ed9b980bd650230e43740ff4bcde0da8eabe7986fb70df078248ce997558bb9ce1509adc8aa05dfca36f4be8ea77c1fc97f03ebd46d00cfcab2a77d7b1404d3c55f6b2fbae1d8d353038411fa49f91ed0c86b20bc6bfcb1f2bde0f882e884a8eeafd7c638fc952faf44dcfb6b9a674f5cec76c3f824a748bc2bcc00b6bba29e7e94f8497b879a6234dd4293ee23c42f36162d8bb8647359d963e8387e21bfafaace29ce5d8f5ea3b84f1610157593e784893c28242a3681e365f86bea0f921c1b58e7adc0253c33f3da74454b5ba306bb1dcbf0e62b756cbfd727db5d50980e7f9ae6e04d605d7ac0a5ea79bf2a7ba2e512a763975ff20c898e97038e5da9126dcb32b23d35c655dcffa51d81d7828d85bc5725ba7842d5b8a23525ae9e294dc010cf30121a46bc8505ecc2f2f20e82596ec65d696de9e97e5faa965438070256b1caec30816569060c974b47ad5341aec88c7307d22b9a8dfdb9c78f5ca4748bf0867f4ea7dcefd5252fcf427c16f738e4b62b03a03b6534893b5aaa6e777d53a310e1d6b1a11d0bc8718dda8a873d324ee596946783de8ecd1971d7064405cc921b2fc3922877d7a25badba5ed890eeede5683b5c8946f9c998d2465fefdba6a06d580e78c7e96d03891157b23cf1499df54c2244a65f2d81fd81dcf30079fab325461e00bb695aa53fa506e469d3840459f1226abf1146ed07e3ab021535cdd9d907b5fafaf273a00e1f34aca171124000c8bde1e1b77e8fcc9cef7b15e32400c0c1c72f5a0c009de91feea44b63a971dd67e96923000bab00c0003e1238f5f4a6ebf95b85aa25fc663c1302a0fb712f2b6e1d41e53358200bcb401bfa67f93ad2815e8dcc04288b7a3e2b3a6880a7b65d1e9768448d3f41f745cbc29a3ea0f4e4961744cd913c8ff0547e104a146baaa737b692c0dae359355ba8da5b847b15d28a71c9df08ca67d777f8a680cc49db18624e714cf46c10c419e924251dbb84ad9688c80a92d2887e4c14992ca1c36b2f0a54b75cbb0ee2818344835eebe95b4e8ea5a17c7458c89a0d4dd9c5a8a3e558b6b97ee619e9ef6c4fe2728b26f51395136ce7870b62c65a8734d508a3667ad9da06ad6512b1535099373bd125c3e75158caab7283c1c8a069859999282edd24a67669f4cccd79a8090099a328b30aa9867004d68006c5900845504aad50f19529d047c2e73d22fd1f89fe426c673ccd02eafd784ed7713103985e24cd1e110fcfd475a9a8ff225adf97f8cf9035a02c27a5aeabe74f6d21cf259f6acd1fb42b30d4b1cce820111f5f8ef6106e6fc5837b813deac2f59690585f82fd3638791bc1d4ea198399076f1fa8b4516c548482759870619656a327d0067abd405a09796421eb83dfe0478d2a12ee92378abab621f87289ab1f41f986c0354b66697d40b0d994d8659f7333e805fdba69fb9e6eecc15df8bed6cc43a24ff694d0d59c662525c92d7ce65919f6721b92d9a435757fe3f18e7046430f3c41652b7019c401dc46788b20bca1de0a4cdcf330b8183c0a36f426465184eba0da24b80c7099973652b7f0f0069ae8c5c5f0a8362a1f82988e4420deb96c56a6b31e527aa91dac477f749437c06bc7290a13ff6a0833c63824cc695861615ee1a28505950c6151c0de1646a5d48e11d0362119f114e144af359c3193847392c270c18a132e6939d51a9c3636e6955f4fa962cb9548a47391450a64",
            "8981e5b942b1aa13b56c5663f69e53249bef3c578e62055c4d0e90ad5674d44c6f2d90279fae9426b156398960c94dce52a680964e8341cad522d4d24ebd7982a58a233757967c05d4cae9aaa8f1a95e2a8f2f5728904287f254a4ce9551ca511a3bb954098ee982ac72881091f2e4d2296d38576e91904c8d903725146e71d5d938973be094d679ef8d11234364e3a5caf3da8c3ac76fd55aa92ce31c875088e5427164ac21679ac8d903674b4fd340a3673d6dc2a1d92ace8c5e855abeb3f3cf6f284f41676b05b52059f7875ee92e57a5add3eda47dde8ca941ac3d350795c7c08f0c4cd67bd0fc91da7959da349b8c27db14cfe3cb61e8763f3455806904faba13d58f4fc57fead3e51232f65379eef6992f7c29d4ebc2de90afed5ef7cbf7a0081291a2bc6c2619a0b03e8d12c55ac58a532ade8b12688f29b9e289f683cbfd9c4ea5aa4577a3e4c5787afe5b99ae9ac24aabadb1cae7d6faca5c6fca308fd2a732cdb7ce86cf5bb5aa37eac7f0bcb46080ef8b2f0950eb0987c173f8b1b7e4cf4c2a0520feaffa92de68a6ad766765756d7d63b3dbeb0f86a3f1643a9b2ffcfce9cf7ffdf6ceae638fedbb0fac433b98d39dc5f01aaea3be3b8409d5c881180b70358bb3afb58b61476f8665a4a27d5f771774e874d1696774b981496b081b0f68b0d9265bd4aef0882c35529debac6261f5762f3147e77bd7251c134db083de72bf9198e453e94c36972f144bdd3dbd7dfd038343c323a363e37e73fc48a442916c62f2c027443db76a8b1e8acb1223fc7ddee426f68e8597076a2b36ce5ec553d5d0546ff4b067a6480664243f2d6d36318f2da7079a069d8a8e175535326c9eb4a6d7ab7b36adbd56158507002679fa1f66ddcc8b557a667c7946a148e520a03224aa34c920d208904014ab89623f902012ffa301a81c2010c4560299041201322440940012c8a0a36a0bc8af9a23ce1d17063e7aab7494e304803d09468a57b4e687497c1eb7b622af2ebceac78d3812d0655d0d20fdf65d904700613e4e00883500ce408cd640988859808225c4096bea3c179e6e3b8cddb4a14108204e36f334d154295d83080388271f3b3eb1cf07ede45a6d1949a40b2a6d41386e35aab21d890cd224fc5c73c4fd18891327ba2778a129753de23ae79ae03a49193981019d6bcf0f8804b16eeee57638c99f6d1eedd9562803519101000000"
          ]
        }
      ]
    },
    {
      name: [
        "115,117,110,115,101,116,45,104,111,114,105,122,111,110"
      ],
      label: [
        "83,117,110,115,101,116,32,72,111,114,105,122,111,110"
      ],
      tokens: [
        "47,42,32,65,110,99,105,101,110,115,32,110,111,109,115,32,100,117,32,80,97,99,107,32,101,97,115,121,108,97,98,32",
        "40,65,68,82,32,48,48,48,54,41,44,32,97,106,111,117,116,233,115,32,97,118,97,110,116,32,108,101,115,32,106,101",
        "116,111,110,115,32,100,101,32,99,104,97,113,117,101,32,116,104,232,109,101,32,112,97,114,32,108,97,32,102,97,98,114",
        "105,99,97,116,105,111,110,32,40,101,116,32,112,97,114,32,108,101,32,80,108,117,103,105,110,10,32,32,32,100,101,118",
        "97,110,116,32,117,110,32,116,104,232,109,101,32,97,106,111,117,116,233,32,112,97,114,32,108,101,32,108,101,99,116,101",
        "117,114,44,32,65,68,82,32,48,48,48,55,41,32,58,32,117,110,101,32,112,97,103,101,32,233,99,114,105,116,101,32",
        "97,118,101,99,32,101,117,120,32,115,39,97,102,102,105,99,104,101,32,100,97,110,115,32,116,111,117,115,32,108,101,115",
        "32,116,104,232,109,101,115,46,32,83,101,117,108,32,102,105,99,104,105,101,114,10,32,32,32,113,117,105,32,108,101,115",
        "32,100,233,102,105,110,105,116,46,32,76,101,115,32,99,111,117,108,101,117,114,115,32,113,117,101,32,108,97,32,99,104",
        "97,114,116,101,32,100,39,69,97,115,121,108,97,98,32,100,105,116,32,102,105,120,101,115,32,40,98,108,97,110,99,44",
        "32,105,110,100,105,103,111,44,32,116,101,120,116,101,115,32,115,117,114,32,102,111,110,100,32,115,111,109,98,114,101,44",
        "32,99,105,101,108,44,32,118,105,111,108,101,116,44,10,32,32,32,108,97,118,97,110,100,101,44,32,100,233,103,114,97",
        "100,233,32,99,114,105,115,116,97,108,41,32,103,97,114,100,101,110,116,32,108,101,117,114,32,118,97,108,101,117,114,32",
        "100,39,69,97,115,121,108,97,98,32,100,97,110,115,32,116,111,117,115,32,108,101,115,32,116,104,232,109,101,115,32,58",
        "32,117,110,32,108,111,103,111,32,112,111,115,233,32,115,117,114,32,45,45,99,111,108,111,114,45,119,104,105,116,101,32",
        "114,101,115,116,101,32,115,117,114,10,32,32,32,100,117,32,98,108,97,110,99,46,32,67,101,108,108,101,115,32,113,117",
        "105,32,115,117,105,118,101,110,116,32,108,101,32,116,104,232,109,101,32,40,101,110,99,114,101,115,44,32,112,97,112,105",
        "101,114,115,44,32,118,105,111,108,101,116,32,100,117,32,116,101,120,116,101,44,32,102,105,108,101,116,41,32,114,101,110",
        "118,111,105,101,110,116,32,97,117,32,118,111,99,97,98,117,108,97,105,114,101,32,99,111,109,109,117,110,46,32,84,97",
        "105,108,108,101,115,44,10,32,32,32,101,115,112,97,99,101,109,101,110,116,115,32,101,116,32,114,97,121,111,110,115,32",
        "103,97,114,100,101,110,116,32,108,101,115,32,118,97,108,101,117,114,115,32,100,39,69,97,115,121,108,97,98,32,112,97",
        "114,116,111,117,116,46,32,85,110,101,32,112,97,103,101,32,110,111,117,118,101,108,108,101,32,110,101,32,108,101,115,32",
        "101,109,112,108,111,105,101,32,112,97,115,32,58,32,108,97,32,115,107,105,108,108,32,110,101,10,32,32,32,100,111,99",
        "117,109,101,110,116,101,32,113,117,101,32,108,101,32,118,111,99,97,98,117,108,97,105,114,101,32,99,111,109,109,117,110",
        "46,32,42,47,10,58,114,111,111,116,32,123,10,32,32,45,45,99,111,108,111,114,45,105,110,107,58,32,118,97,114,40",
        "45,45,102,111,114,101,103,114,111,117,110,100,41,59,10,32,32,45,45,99,111,108,111,114,45,105,110,107,45,50,58,32",
        "118,97,114,40,45,45,109,117,116,101,100,45,102,111,114,101,103,114,111,117,110,100,41,59,10,32,32,45,45,99,111,108",
        "111,114,45,112,97,112,101,114,58,32,118,97,114,40,45,45,98,97,99,107,103,114,111,117,110,100,41,59,10,32,32,45",
        "45,99,111,108,111,114,45,112,97,112,101,114,45,50,58,32,118,97,114,40,45,45,99,97,114,100,41,59,10,32,32,45",
        "45,99,111,108,111,114,45,119,104,105,116,101,58,32,35,102,102,102,102,102,102,59,10,32,32,45,45,99,111,108,111,114",
        "45,118,105,111,108,101,116,58,32,35,97,50,53,57,102,102,59,10,32,32,45,45,99,111,108,111,114,45,118,105,111,108",
        "101,116,45,105,110,107,58,32,118,97,114,40,45,45,102,111,114,101,103,114,111,117,110,100,41,59,10,32,32,45,45,99",
        "111,108,111,114,45,108,97,118,97,110,100,101,58,32,35,57,51,57,48,102,53,59,10,32,32,45,45,99,111,108,111,114",
        "45,99,105,101,108,58,32,35,56,52,99,57,101,98,59,10,32,32,45,45,99,111,108,111,114,45,105,110,100,105,103,111",
        "58,32,35,50,97,49,54,54,48,59,10,32,32,45,45,99,111,108,111,114,45,105,110,100,105,103,111,45,50,58,32,35",
        "51,100,50,53,56,49,59,10,32,32,45,45,99,111,108,111,114,45,111,110,45,100,97,114,107,58,32,35,102,49,101,99",
        "102,99,59,10,32,32,45,45,99,111,108,111,114,45,111,110,45,100,97,114,107,45,50,58,32,35,99,102,99,54,101,54",
        "59,10,32,32,45,45,99,111,108,111,114,45,108,105,110,101,58,32,118,97,114,40,45,45,98,111,114,100,101,114,41,59",
        "10,32,32,45,45,99,111,108,111,114,45,103,114,97,100,105,101,110,116,45,99,114,105,115,116,97,108,58,32,108,105,110",
        "101,97,114,45,103,114,97,100,105,101,110,116,40,49,51,53,100,101,103,44,32,35,97,50,53,57,102,102,32,48,37,44",
        "32,35,57,51,57,48,102,53,32,53,48,37,44,32,35,56,52,99,57,101,98,32,49,48,48,37,41,59,10,32,32,45",
        "45,102,111,110,116,45,100,105,115,112,108,97,121,58,32,118,97,114,40,45,45,102,111,110,116,45,115,97,110,115,41,59",
        "10,32,32,45,45,102,111,110,116,45,116,101,120,116,58,32,118,97,114,40,45,45,102,111,110,116,45,115,97,110,115,41",
        "59,10,32,32,45,45,116,101,120,116,45,98,97,115,101,58,32,49,56,112,120,59,10,32,32,45,45,116,101,120,116,45",
        "117,105,58,32,49,54,112,120,59,10,32,32,45,45,116,101,120,116,45,119,101,105,103,104,116,45,100,105,115,112,108,97",
        "121,58,32,56,53,48,59,10,32,32,45,45,116,101,120,116,45,116,114,97,99,107,105,110,103,45,100,105,115,112,108,97",
        "121,58,32,45,48,46,48,51,53,101,109,59,10,32,32,45,45,116,101,120,116,45,116,114,97,99,107,105,110,103,45,116",
        "105,116,108,101,58,32,45,48,46,48,51,101,109,59,10,32,32,45,45,116,101,120,116,45,108,101,97,100,105,110,103,45",
        "100,105,115,112,108,97,121,58,32,48,46,57,52,59,10,32,32,45,45,116,101,120,116,45,108,101,97,100,105,110,103,45",
        "98,111,100,121,58,32,49,46,53,53,59,10,32,32,45,45,115,112,97,99,101,45,49,58,32,49,52,112,120,59,10,32",
        "32,45,45,115,112,97,99,101,45,50,58,32,50,56,112,120,59,10,32,32,45,45,115,112,97,99,101,45,51,58,32,99",
        "108,97,109,112,40,54,52,112,120,44,32,54,118,119,44,32,56,56,112,120,41,59,10,32,32,45,45,115,112,97,99,101",
        "45,52,58,32,99,108,97,109,112,40,57,54,112,120,44,32,49,49,118,119,44,32,49,54,48,112,120,41,59,10,32,32",
        "45,45,114,97,100,105,117,115,45,115,58,32,54,112,120,59,10,32,32,45,45,114,97,100,105,117,115,45,109,58,32,50",
        "50,112,120,59,10,125,10,10,47,42,32,84,104,232,109,101,32,115,117,110,115,101,116,45,104,111,114,105,122,111,110,32",
        "100,117,32,80,97,99,107,32,101,97,115,121,108,97,98,32,58,32,106,101,116,111,110,115,32,100,39,117,110,32,116,104",
        "232,109,101,32,116,119,101,97,107,99,110,44,32,233,99,114,105,116,115,32,112,97,114,32,115,99,114,105,112,116,115,47",
        "108,105,98,114,101,45,100,101,115,105,103,110,45,102,114,111,109,45,116,119,101,97,107,99,110,46,109,106,115,46,32,78",
        "101,32,112,97,115,32,114,101,116,111,117,99,104,101,114,32,224,32,108,97,32,109,97,105,110,32,58,32,109,111,100,105",
        "102,105,101,114,32,108,101,32,116,104,232,109,101,32,101,116,32,114,101,99,111,110,118,101,114,116,105,114,46,32,42,47",
        "10,58,114,111,111,116,32,123,10,32,32,45,45,98,97,99,107,103,114,111,117,110,100,58,32,111,107,108,99,104,40,48",
        "46,57,56,53,54,32,48,46,48,48,56,52,32,53,54,46,51,49,54,57,41,59,10,32,32,45,45,102,111,114,101,103",
        "114,111,117,110,100,58,32,111,107,108,99,104,40,48,46,51,51,53,51,32,48,46,48,49,51,50,32,50,46,55,54,55",
        "54,41,59,10,32,32,45,45,99,97,114,100,58,32,111,107,108,99,104,40,49,46,48,48,48,48,32,48,32,48,41,59",
        "10,32,32,45,45,99,97,114,100,45,102,111,114,101,103,114,111,117,110,100,58,32,111,107,108,99,104,40,48,46,51,51",
        "53,51,32,48,46,48,49,51,50,32,50,46,55,54,55,54,41,59,10,32,32,45,45,112,111,112,111,118,101,114,58,32",
        "111,107,108,99,104,40,49,46,48,48,48,48,32,48,32,48,41,59,10,32,32,45,45,112,111,112,111,118,101,114,45,102",
        "111,114,101,103,114,111,117,110,100,58,32,111,107,108,99,104,40,48,46,51,51,53,51,32,48,46,48,49,51,50,32,50",
        "46,55,54,55,54,41,59,10,32,32,45,45,112,114,105,109,97,114,121,58,32,111,107,108,99,104,40,48,46,55,51,53",
        "55,32,48,46,49,54,52,49,32,51,52,46,55,48,57,49,41,59,10,32,32,45,45,112,114,105,109,97,114,121,45,102",
        "111,114,101,103,114,111,117,110,100,58,32,111,107,108,99,104,40,49,46,48,48,48,48,32,48,32,48,41,59,10,32,32",
        "45,45,115,101,99,111,110,100,97,114,121,58,32,111,107,108,99,104,40,48,46,57,53,57,54,32,48,46,48,50,48,48",
        "32,50,56,46,57,48,50,57,41,59,10,32,32,45,45,115,101,99,111,110,100,97,114,121,45,102,111,114,101,103,114,111",
        "117,110,100,58,32,111,107,108,99,104,40,48,46,53,53,56,55,32,48,46,49,50,57,52,32,51,50,46,55,51,54,52",
        "41,59,10,32,32,45,45,109,117,116,101,100,58,32,111,107,108,99,104,40,48,46,57,54,53,54,32,48,46,48,49,55",
        "54,32,51,57,46,52,48,48,57,41,59,10,32,32,45,45,109,117,116,101,100,45,102,111,114,101,103,114,111,117,110,100",
        "58,32,111,107,108,99,104,40,48,46,53,53,51,52,32,48,46,48,49,49,54,32,53,56,46,48,55,48,56,41,59,10",
        "32,32,45,45,97,99,99,101,110,116,58,32,111,107,108,99,104,40,48,46,56,50,55,56,32,48,46,49,49,51,49,32",
        "53,55,46,57,57,56,52,41,59,10,32,32,45,45,97,99,99,101,110,116,45,102,111,114,101,103,114,111,117,110,100,58",
        "32,111,107,108,99,104,40,48,46,51,51,53,51,32,48,46,48,49,51,50,32,50,46,55,54,55,54,41,59,10,32,32",
        "45,45,100,101,115,116,114,117,99,116,105,118,101,58,32,111,107,108,99,104,40,48,46,54,49,50,50,32,48,46,50,48",
        "56,50,32,50,50,46,50,52,49,48,41,59,10,32,32,45,45,100,101,115,116,114,117,99,116,105,118,101,45,102,111,114",
        "101,103,114,111,117,110,100,58,32,111,107,108,99,104,40,49,46,48,48,48,48,32,48,32,48,41,59,10,32,32,45,45",
        "98,111,114,100,101,114,58,32,111,107,108,99,104,40,48,46,57,50,57,54,32,48,46,48,51,55,48,32,51,56,46,54",
        "56,54,56,41,59,10,32,32,45,45,105,110,112,117,116,58,32,111,107,108,99,104,40,48,46,57,50,57,54,32,48,46",
        "48,51,55,48,32,51,56,46,54,56,54,56,41,59,10,32,32,45,45,114,105,110,103,58,32,111,107,108,99,104,40,48",
        "46,55,51,53,55,32,48,46,49,54,52,49,32,51,52,46,55,48,57,49,41,59,10,32,32,45,45,99,104,97,114,116",
        "45,49,58,32,111,107,108,99,104,40,48,46,55,51,53,55,32,48,46,49,54,52,49,32,51,52,46,55,48,57,49,41",
        "59,10,32,32,45,45,99,104,97,114,116,45,50,58,32,111,107,108,99,104,40,48,46,56,50,55,56,32,48,46,49,49",
        "51,49,32,53,55,46,57,57,56,52,41,59,10,32,32,45,45,99,104,97,114,116,45,51,58,32,111,107,108,99,104,40",
        "48,46,56,55,55,51,32,48,46,48,55,54,51,32,53,52,46,57,51,49,52,41,59,10,32,32,45,45,99,104,97,114",
        "116,45,52,58,32,111,107,108,99,104,40,48,46,56,50,48,48,32,48,46,49,48,53,52,32,52,48,46,56,56,53,57",
        "41,59,10,32,32,45,45,99,104,97,114,116,45,53,58,32,111,107,108,99,104,40,48,46,54,51,54,56,32,48,46,49",
        "51,48,54,32,51,50,46,48,55,50,49,41,59,10,32,32,45,45,114,97,100,105,117,115,58,32,48,46,54,50,53,114",
        "101,109,59,10,32,32,45,45,115,105,100,101,98,97,114,58,32,111,107,108,99,104,40,48,46,57,54,53,54,32,48,46",
        "48,49,55,54,32,51,57,46,52,48,48,57,41,59,10,32,32,45,45,115,105,100,101,98,97,114,45,102,111,114,101,103",
        "114,111,117,110,100,58,32,111,107,108,99,104,40,48,46,51,51,53,51,32,48,46,48,49,51,50,32,50,46,55,54,55",
        "54,41,59,10,32,32,45,45,115,105,100,101,98,97,114,45,112,114,105,109,97,114,121,58,32,111,107,108,99,104,40,48",
        "46,55,51,53,55,32,48,46,49,54,52,49,32,51,52,46,55,48,57,49,41,59,10,32,32,45,45,115,105,100,101,98",
        "97,114,45,112,114,105,109,97,114,121,45,102,111,114,101,103,114,111,117,110,100,58,32,111,107,108,99,104,40,49,46,48",
        "48,48,48,32,48,32,48,41,59,10,32,32,45,45,115,105,100,101,98,97,114,45,97,99,99,101,110,116,58,32,111,107",
        "108,99,104,40,48,46,56,50,55,56,32,48,46,49,49,51,49,32,53,55,46,57,57,56,52,41,59,10,32,32,45,45",
        "115,105,100,101,98,97,114,45,97,99,99,101,110,116,45,102,111,114,101,103,114,111,117,110,100,58,32,111,107,108,99,104",
        "40,48,46,51,51,53,51,32,48,46,48,49,51,50,32,50,46,55,54,55,54,41,59,10,32,32,45,45,115,105,100,101",
        "98,97,114,45,98,111,114,100,101,114,58,32,111,107,108,99,104,40,48,46,57,50,57,54,32,48,46,48,51,55,48,32",
        "51,56,46,54,56,54,56,41,59,10,32,32,45,45,115,105,100,101,98,97,114,45,114,105,110,103,58,32,111,107,108,99",
        "104,40,48,46,55,51,53,55,32,48,46,49,54,52,49,32,51,52,46,55,48,57,49,41,59,10,32,32,45,45,102,111",
        "110,116,45,115,97,110,115,58,32,77,111,110,116,115,101,114,114,97,116,44,32,115,97,110,115,45,115,101,114,105,102,59",
        "10,32,32,45,45,102,111,110,116,45,115,101,114,105,102,58,32,77,101,114,114,105,119,101,97,116,104,101,114,44,32,115",
        "101,114,105,102,59,10,32,32,45,45,102,111,110,116,45,109,111,110,111,58,32,85,98,117,110,116,117,32,77,111,110,111",
        "44,32,109,111,110,111,115,112,97,99,101,59,10,32,32,45,45,115,104,97,100,111,119,45,99,111,108,111,114,58,32,104",
        "115,108,40,48,32,48,37,32,48,37,41,59,10,32,32,45,45,115,104,97,100,111,119,45,111,112,97,99,105,116,121,58",
        "32,48,46,48,57,59,10,32,32,45,45,115,104,97,100,111,119,45,98,108,117,114,58,32,49,50,112,120,59,10,32,32",
        "45,45,115,104,97,100,111,119,45,115,112,114,101,97,100,58,32,45,51,112,120,59,10,32,32,45,45,115,104,97,100,111",
        "119,45,111,102,102,115,101,116,45,120,58,32,48,112,120,59,10,32,32,45,45,115,104,97,100,111,119,45,111,102,102,115",
        "101,116,45,121,58,32,54,112,120,59,10,32,32,45,45,108,101,116,116,101,114,45,115,112,97,99,105,110,103,58,32,48",
        "101,109,59,10,32,32,45,45,115,112,97,99,105,110,103,58,32,48,46,50,53,114,101,109,59,10,32,32,45,45,115,104",
        "97,100,111,119,45,50,120,115,58,32,48,112,120,32,54,112,120,32,49,50,112,120,32,45,51,112,120,32,104,115,108,40",
        "48,32,48,37,32,48,37,32,47,32,48,46,48,52,41,59,10,32,32,45,45,115,104,97,100,111,119,45,120,115,58,32",
        "48,112,120,32,54,112,120,32,49,50,112,120,32,45,51,112,120,32,104,115,108,40,48,32,48,37,32,48,37,32,47,32",
        "48,46,48,52,41,59,10,32,32,45,45,115,104,97,100,111,119,45,115,109,58,32,48,112,120,32,54,112,120,32,49,50",
        "112,120,32,45,51,112,120,32,104,115,108,40,48,32,48,37,32,48,37,32,47,32,48,46,48,57,41,44,32,48,112,120",
        "32,49,112,120,32,50,112,120,32,45,52,112,120,32,104,115,108,40,48,32,48,37,32,48,37,32,47,32,48,46,48,57",
        "41,59,10,32,32,45,45,115,104,97,100,111,119,58,32,48,112,120,32,54,112,120,32,49,50,112,120,32,45,51,112,120",
        "32,104,115,108,40,48,32,48,37,32,48,37,32,47,32,48,46,48,57,41,44,32,48,112,120,32,49,112,120,32,50,112",
        "120,32,45,52,112,120,32,104,115,108,40,48,32,48,37,32,48,37,32,47,32,48,46,48,57,41,59,10,32,32,45,45",
        "115,104,97,100,111,119,45,109,100,58,32,48,112,120,32,54,112,120,32,49,50,112,120,32,45,51,112,120,32,104,115,108",
        "40,48,32,48,37,32,48,37,32,47,32,48,46,48,57,41,44,32,48,112,120,32,50,112,120,32,52,112,120,32,45,52",
        "112,120,32,104,115,108,40,48,32,48,37,32,48,37,32,47,32,48,46,48,57,41,59,10,32,32,45,45,115,104,97,100",
        "111,119,45,108,103,58,32,48,112,120,32,54,112,120,32,49,50,112,120,32,45,51,112,120,32,104,115,108,40,48,32,48",
        "37,32,48,37,32,47,32,48,46,48,57,41,44,32,48,112,120,32,52,112,120,32,54,112,120,32,45,52,112,120,32,104",
        "115,108,40,48,32,48,37,32,48,37,32,47,32,48,46,48,57,41,59,10,32,32,45,45,115,104,97,100,111,119,45,120",
        "108,58,32,48,112,120,32,54,112,120,32,49,50,112,120,32,45,51,112,120,32,104,115,108,40,48,32,48,37,32,48,37",
        "32,47,32,48,46,48,57,41,44,32,48,112,120,32,56,112,120,32,49,48,112,120,32,45,52,112,120,32,104,115,108,40",
        "48,32,48,37,32,48,37,32,47,32,48,46,48,57,41,59,10,32,32,45,45,115,104,97,100,111,119,45,50,120,108,58",
        "32,48,112,120,32,54,112,120,32,49,50,112,120,32,45,51,112,120,32,104,115,108,40,48,32,48,37,32,48,37,32,47",
        "32,48,46,50,50,41,59,10,32,32,45,45,116,114,97,99,107,105,110,103,45,110,111,114,109,97,108,58,32,48,101,109",
        "59,10,32,32,45,45,116,114,97,99,107,105,110,103,45,116,105,103,104,116,101,114,58,32,99,97,108,99,40,118,97,114",
        "40,45,45,116,114,97,99,107,105,110,103,45,110,111,114,109,97,108,41,32,45,32,48,46,48,53,101,109,41,59,10,32",
        "32,45,45,116,114,97,99,107,105,110,103,45,116,105,103,104,116,58,32,99,97,108,99,40,118,97,114,40,45,45,116,114",
        "97,99,107,105,110,103,45,110,111,114,109,97,108,41,32,45,32,48,46,48,50,53,101,109,41,59,10,32,32,45,45,116",
        "114,97,99,107,105,110,103,45,119,105,100,101,58,32,99,97,108,99,40,118,97,114,40,45,45,116,114,97,99,107,105,110",
        "103,45,110,111,114,109,97,108,41,32,43,32,48,46,48,50,53,101,109,41,59,10,32,32,45,45,116,114,97,99,107,105",
        "110,103,45,119,105,100,101,114,58,32,99,97,108,99,40,118,97,114,40,45,45,116,114,97,99,107,105,110,103,45,110,111",
        "114,109,97,108,41,32,43,32,48,46,48,53,101,109,41,59,10,32,32,45,45,116,114,97,99,107,105,110,103,45,119,105",
        "100,101,115,116,58,32,99,97,108,99,40,118,97,114,40,45,45,116,114,97,99,107,105,110,103,45,110,111,114,109,97,108",
        "41,32,43,32,48,46,49,101,109,41,59,10,125,10,10,58,114,111,111,116,91,100,97,116,97,45,116,104,101,109,101,61",
        "34,100,97,114,107,34,93,32,123,10,32,32,45,45,98,97,99,107,103,114,111,117,110,100,58,32,111,107,108,99,104,40",
        "48,46,50,53,54,57,32,48,46,48,49,54,57,32,51,53,50,46,52,48,52,50,41,59,10,32,32,45,45,102,111,114",
        "101,103,114,111,117,110,100,58,32,111,107,108,99,104,40,48,46,57,51,57,55,32,48,46,48,49,49,57,32,53,49,46",
        "51,49,53,54,41,59,10,32,32,45,45,99,97,114,100,58,32,111,107,108,99,104,40,48,46,51,49,56,52,32,48,46",
        "48,49,55,54,32,51,52,49,46,52,52,54,53,41,59,10,32,32,45,45,99,97,114,100,45,102,111,114,101,103,114,111",
        "117,110,100,58,32,111,107,108,99,104,40,48,46,57,51,57,55,32,48,46,48,49,49,57,32,53,49,46,51,49,53,54",
        "41,59,10,32,32,45,45,112,111,112,111,118,101,114,58,32,111,107,108,99,104,40,48,46,51,49,56,52,32,48,46,48",
        "49,55,54,32,51,52,49,46,52,52,54,53,41,59,10,32,32,45,45,112,111,112,111,118,101,114,45,102,111,114,101,103",
        "114,111,117,110,100,58,32,111,107,108,99,104,40,48,46,57,51,57,55,32,48,46,48,49,49,57,32,53,49,46,51,49",
        "53,54,41,59,10,32,32,45,45,112,114,105,109,97,114,121,58,32,111,107,108,99,104,40,48,46,55,51,53,55,32,48",
        "46,49,54,52,49,32,51,52,46,55,48,57,49,41,59,10,32,32,45,45,112,114,105,109,97,114,121,45,102,111,114,101",
        "103,114,111,117,110,100,58,32,111,107,108,99,104,40,49,46,48,48,48,48,32,48,32,48,41,59,10,32,32,45,45,115",
        "101,99,111,110,100,97,114,121,58,32,111,107,108,99,104,40,48,46,51,54,51,55,32,48,46,48,50,48,51,32,51,52",
        "50,46,50,54,54,52,41,59,10,32,32,45,45,115,101,99,111,110,100,97,114,121,45,102,111,114,101,103,114,111,117,110",
        "100,58,32,111,107,108,99,104,40,48,46,57,51,57,55,32,48,46,48,49,49,57,32,53,49,46,51,49,53,54,41,59",
        "10,32,32,45,45,109,117,116,101,100,58,32,111,107,108,99,104,40,48,46,50,56,52,56,32,48,46,48,49,53,57,32",
        "51,52,51,46,54,53,53,52,41,59,10,32,32,45,45,109,117,116,101,100,45,102,111,114,101,103,114,111,117,110,100,58",
        "32,111,107,108,99,104,40,48,46,56,51,55,56,32,48,46,48,50,51,55,32,53,50,46,54,51,52,54,41,59,10,32",
        "32,45,45,97,99,99,101,110,116,58,32,111,107,108,99,104,40,48,46,56,50,55,56,32,48,46,49,49,51,49,32,53",
        "55,46,57,57,56,52,41,59,10,32,32,45,45,97,99,99,101,110,116,45,102,111,114,101,103,114,111,117,110,100,58,32",
        "111,107,108,99,104,40,48,46,50,53,54,57,32,48,46,48,49,54,57,32,51,53,50,46,52,48,52,50,41,59,10,32",
        "32,45,45,100,101,115,116,114,117,99,116,105,118,101,58,32,111,107,108,99,104,40,48,46,54,49,50,50,32,48,46,50",
        "48,56,50,32,50,50,46,50,52,49,48,41,59,10,32,32,45,45,100,101,115,116,114,117,99,116,105,118,101,45,102,111",
        "114,101,103,114,111,117,110,100,58,32,111,107,108,99,104,40,49,46,48,48,48,48,32,48,32,48,41,59,10,32,32,45",
        "45,98,111,114,100,101,114,58,32,111,107,108,99,104,40,48,46,51,54,51,55,32,48,46,48,50,48,51,32,51,52,50",
        "46,50,54,54,52,41,59,10,32,32,45,45,105,110,112,117,116,58,32,111,107,108,99,104,40,48,46,51,54,51,55,32",
        "48,46,48,50,48,51,32,51,52,50,46,50,54,54,52,41,59,10,32,32,45,45,114,105,110,103,58,32,111,107,108,99",
        "104,40,48,46,55,51,53,55,32,48,46,49,54,52,49,32,51,52,46,55,48,57,49,41,59,10,32,32,45,45,99,104",
        "97,114,116,45,49,58,32,111,107,108,99,104,40,48,46,55,51,53,55,32,48,46,49,54,52,49,32,51,52,46,55,48",
        "57,49,41,59,10,32,32,45,45,99,104,97,114,116,45,50,58,32,111,107,108,99,104,40,48,46,56,50,55,56,32,48",
        "46,49,49,51,49,32,53,55,46,57,57,56,52,41,59,10,32,32,45,45,99,104,97,114,116,45,51,58,32,111,107,108",
        "99,104,40,48,46,56,55,55,51,32,48,46,48,55,54,51,32,53,52,46,57,51,49,52,41,59,10,32,32,45,45,99",
        "104,97,114,116,45,52,58,32,111,107,108,99,104,40,48,46,56,50,48,48,32,48,46,49,48,53,52,32,52,48,46,56",
        "56,53,57,41,59,10,32,32,45,45,99,104,97,114,116,45,53,58,32,111,107,108,99,104,40,48,46,54,51,54,56,32",
        "48,46,49,51,48,54,32,51,50,46,48,55,50,49,41,59,10,32,32,45,45,114,97,100,105,117,115,58,32,48,46,54",
        "50,53,114,101,109,59,10,32,32,45,45,115,105,100,101,98,97,114,58,32,111,107,108,99,104,40,48,46,50,53,54,57",
        "32,48,46,48,49,54,57,32,51,53,50,46,52,48,52,50,41,59,10,32,32,45,45,115,105,100,101,98,97,114,45,102",
        "111,114,101,103,114,111,117,110,100,58,32,111,107,108,99,104,40,48,46,57,51,57,55,32,48,46,48,49,49,57,32,53",
        "49,46,51,49,53,54,41,59,10,32,32,45,45,115,105,100,101,98,97,114,45,112,114,105,109,97,114,121,58,32,111,107",
        "108,99,104,40,48,46,55,51,53,55,32,48,46,49,54,52,49,32,51,52,46,55,48,57,49,41,59,10,32,32,45,45",
        "115,105,100,101,98,97,114,45,112,114,105,109,97,114,121,45,102,111,114,101,103,114,111,117,110,100,58,32,111,107,108,99",
        "104,40,49,46,48,48,48,48,32,48,32,48,41,59,10,32,32,45,45,115,105,100,101,98,97,114,45,97,99,99,101,110",
        "116,58,32,111,107,108,99,104,40,48,46,56,50,55,56,32,48,46,49,49,51,49,32,53,55,46,57,57,56,52,41,59",
        "10,32,32,45,45,115,105,100,101,98,97,114,45,97,99,99,101,110,116,45,102,111,114,101,103,114,111,117,110,100,58,32",
        "111,107,108,99,104,40,48,46,50,53,54,57,32,48,46,48,49,54,57,32,51,53,50,46,52,48,52,50,41,59,10,32",
        "32,45,45,115,105,100,101,98,97,114,45,98,111,114,100,101,114,58,32,111,107,108,99,104,40,48,46,51,54,51,55,32",
        "48,46,48,50,48,51,32,51,52,50,46,50,54,54,52,41,59,10,32,32,45,45,115,105,100,101,98,97,114,45,114,105",
        "110,103,58,32,111,107,108,99,104,40,48,46,55,51,53,55,32,48,46,49,54,52,49,32,51,52,46,55,48,57,49,41",
        "59,10,32,32,45,45,102,111,110,116,45,115,97,110,115,58,32,77,111,110,116,115,101,114,114,97,116,44,32,115,97,110",
        "115,45,115,101,114,105,102,59,10,32,32,45,45,102,111,110,116,45,115,101,114,105,102,58,32,77,101,114,114,105,119,101",
        "97,116,104,101,114,44,32,115,101,114,105,102,59,10,32,32,45,45,102,111,110,116,45,109,111,110,111,58,32,85,98,117",
        "110,116,117,32,77,111,110,111,44,32,109,111,110,111,115,112,97,99,101,59,10,32,32,45,45,115,104,97,100,111,119,45",
        "99,111,108,111,114,58,32,104,115,108,40,48,32,48,37,32,48,37,41,59,10,32,32,45,45,115,104,97,100,111,119,45",
        "111,112,97,99,105,116,121,58,32,48,46,48,57,59,10,32,32,45,45,115,104,97,100,111,119,45,98,108,117,114,58,32",
        "49,50,112,120,59,10,32,32,45,45,115,104,97,100,111,119,45,115,112,114,101,97,100,58,32,45,51,112,120,59,10,32",
        "32,45,45,115,104,97,100,111,119,45,111,102,102,115,101,116,45,120,58,32,48,112,120,59,10,32,32,45,45,115,104,97",
        "100,111,119,45,111,102,102,115,101,116,45,121,58,32,54,112,120,59,10,32,32,45,45,108,101,116,116,101,114,45,115,112",
        "97,99,105,110,103,58,32,48,101,109,59,10,32,32,45,45,115,112,97,99,105,110,103,58,32,48,46,50,53,114,101,109",
        "59,10,32,32,45,45,115,104,97,100,111,119,45,50,120,115,58,32,48,112,120,32,54,112,120,32,49,50,112,120,32,45",
        "51,112,120,32,104,115,108,40,48,32,48,37,32,48,37,32,47,32,48,46,48,52,41,59,10,32,32,45,45,115,104,97",
        "100,111,119,45,120,115,58,32,48,112,120,32,54,112,120,32,49,50,112,120,32,45,51,112,120,32,104,115,108,40,48,32",
        "48,37,32,48,37,32,47,32,48,46,48,52,41,59,10,32,32,45,45,115,104,97,100,111,119,45,115,109,58,32,48,112",
        "120,32,54,112,120,32,49,50,112,120,32,45,51,112,120,32,104,115,108,40,48,32,48,37,32,48,37,32,47,32,48,46",
        "48,57,41,44,32,48,112,120,32,49,112,120,32,50,112,120,32,45,52,112,120,32,104,115,108,40,48,32,48,37,32,48",
        "37,32,47,32,48,46,48,57,41,59,10,32,32,45,45,115,104,97,100,111,119,58,32,48,112,120,32,54,112,120,32,49",
        "50,112,120,32,45,51,112,120,32,104,115,108,40,48,32,48,37,32,48,37,32,47,32,48,46,48,57,41,44,32,48,112",
        "120,32,49,112,120,32,50,112,120,32,45,52,112,120,32,104,115,108,40,48,32,48,37,32,48,37,32,47,32,48,46,48",
        "57,41,59,10,32,32,45,45,115,104,97,100,111,119,45,109,100,58,32,48,112,120,32,54,112,120,32,49,50,112,120,32",
        "45,51,112,120,32,104,115,108,40,48,32,48,37,32,48,37,32,47,32,48,46,48,57,41,44,32,48,112,120,32,50,112",
        "120,32,52,112,120,32,45,52,112,120,32,104,115,108,40,48,32,48,37,32,48,37,32,47,32,48,46,48,57,41,59,10",
        "32,32,45,45,115,104,97,100,111,119,45,108,103,58,32,48,112,120,32,54,112,120,32,49,50,112,120,32,45,51,112,120",
        "32,104,115,108,40,48,32,48,37,32,48,37,32,47,32,48,46,48,57,41,44,32,48,112,120,32,52,112,120,32,54,112",
        "120,32,45,52,112,120,32,104,115,108,40,48,32,48,37,32,48,37,32,47,32,48,46,48,57,41,59,10,32,32,45,45",
        "115,104,97,100,111,119,45,120,108,58,32,48,112,120,32,54,112,120,32,49,50,112,120,32,45,51,112,120,32,104,115,108",
        "40,48,32,48,37,32,48,37,32,47,32,48,46,48,57,41,44,32,48,112,120,32,56,112,120,32,49,48,112,120,32,45",
        "52,112,120,32,104,115,108,40,48,32,48,37,32,48,37,32,47,32,48,46,48,57,41,59,10,32,32,45,45,115,104,97",
        "100,111,119,45,50,120,108,58,32,48,112,120,32,54,112,120,32,49,50,112,120,32,45,51,112,120,32,104,115,108,40,48",
        "32,48,37,32,48,37,32,47,32,48,46,50,50,41,59,10,125,10,10,104,116,109,108,32,123,32,102,111,110,116,45,102",
        "97,109,105,108,121,58,32,118,97,114,40,45,45,102,111,110,116,45,115,97,110,115,41,59,32,99,111,108,111,114,58,32",
        "118,97,114,40,45,45,102,111,114,101,103,114,111,117,110,100,41,59,32,98,97,99,107,103,114,111,117,110,100,58,32,118",
        "97,114,40,45,45,98,97,99,107,103,114,111,117,110,100,41,59,32,108,101,116,116,101,114,45,115,112,97,99,105,110,103",
        "58,32,118,97,114,40,45,45,116,114,97,99,107,105,110,103,45,110,111,114,109,97,108,41,59,32,125,10"
      ],
      fonts: []
    }
  ],
  common: [
    "47,42,32,65,110,99,105,101,110,115,32,110,111,109,115,32,100,117,32,80,97,99,107,32,101,97,115,121,108,97,98,32",
    "40,65,68,82,32,48,48,48,54,41,44,32,97,106,111,117,116,233,115,32,97,118,97,110,116,32,108,101,115,32,106,101",
    "116,111,110,115,32,100,101,32,99,104,97,113,117,101,32,116,104,232,109,101,32,112,97,114,32,108,97,32,102,97,98,114",
    "105,99,97,116,105,111,110,32,40,101,116,32,112,97,114,32,108,101,32,80,108,117,103,105,110,10,32,32,32,100,101,118",
    "97,110,116,32,117,110,32,116,104,232,109,101,32,97,106,111,117,116,233,32,112,97,114,32,108,101,32,108,101,99,116,101",
    "117,114,44,32,65,68,82,32,48,48,48,55,41,32,58,32,117,110,101,32,112,97,103,101,32,233,99,114,105,116,101,32",
    "97,118,101,99,32,101,117,120,32,115,39,97,102,102,105,99,104,101,32,100,97,110,115,32,116,111,117,115,32,108,101,115",
    "32,116,104,232,109,101,115,46,32,83,101,117,108,32,102,105,99,104,105,101,114,10,32,32,32,113,117,105,32,108,101,115",
    "32,100,233,102,105,110,105,116,46,32,76,101,115,32,99,111,117,108,101,117,114,115,32,113,117,101,32,108,97,32,99,104",
    "97,114,116,101,32,100,39,69,97,115,121,108,97,98,32,100,105,116,32,102,105,120,101,115,32,40,98,108,97,110,99,44",
    "32,105,110,100,105,103,111,44,32,116,101,120,116,101,115,32,115,117,114,32,102,111,110,100,32,115,111,109,98,114,101,44",
    "32,99,105,101,108,44,32,118,105,111,108,101,116,44,10,32,32,32,108,97,118,97,110,100,101,44,32,100,233,103,114,97",
    "100,233,32,99,114,105,115,116,97,108,41,32,103,97,114,100,101,110,116,32,108,101,117,114,32,118,97,108,101,117,114,32",
    "100,39,69,97,115,121,108,97,98,32,100,97,110,115,32,116,111,117,115,32,108,101,115,32,116,104,232,109,101,115,32,58",
    "32,117,110,32,108,111,103,111,32,112,111,115,233,32,115,117,114,32,45,45,99,111,108,111,114,45,119,104,105,116,101,32",
    "114,101,115,116,101,32,115,117,114,10,32,32,32,100,117,32,98,108,97,110,99,46,32,67,101,108,108,101,115,32,113,117",
    "105,32,115,117,105,118,101,110,116,32,108,101,32,116,104,232,109,101,32,40,101,110,99,114,101,115,44,32,112,97,112,105",
    "101,114,115,44,32,118,105,111,108,101,116,32,100,117,32,116,101,120,116,101,44,32,102,105,108,101,116,41,32,114,101,110",
    "118,111,105,101,110,116,32,97,117,32,118,111,99,97,98,117,108,97,105,114,101,32,99,111,109,109,117,110,46,32,84,97",
    "105,108,108,101,115,44,10,32,32,32,101,115,112,97,99,101,109,101,110,116,115,32,101,116,32,114,97,121,111,110,115,32",
    "103,97,114,100,101,110,116,32,108,101,115,32,118,97,108,101,117,114,115,32,100,39,69,97,115,121,108,97,98,32,112,97",
    "114,116,111,117,116,46,32,85,110,101,32,112,97,103,101,32,110,111,117,118,101,108,108,101,32,110,101,32,108,101,115,32",
    "101,109,112,108,111,105,101,32,112,97,115,32,58,32,108,97,32,115,107,105,108,108,32,110,101,10,32,32,32,100,111,99",
    "117,109,101,110,116,101,32,113,117,101,32,108,101,32,118,111,99,97,98,117,108,97,105,114,101,32,99,111,109,109,117,110",
    "46,32,42,47,10,58,114,111,111,116,32,123,10,32,32,45,45,99,111,108,111,114,45,105,110,107,58,32,118,97,114,40",
    "45,45,102,111,114,101,103,114,111,117,110,100,41,59,10,32,32,45,45,99,111,108,111,114,45,105,110,107,45,50,58,32",
    "118,97,114,40,45,45,109,117,116,101,100,45,102,111,114,101,103,114,111,117,110,100,41,59,10,32,32,45,45,99,111,108",
    "111,114,45,112,97,112,101,114,58,32,118,97,114,40,45,45,98,97,99,107,103,114,111,117,110,100,41,59,10,32,32,45",
    "45,99,111,108,111,114,45,112,97,112,101,114,45,50,58,32,118,97,114,40,45,45,99,97,114,100,41,59,10,32,32,45",
    "45,99,111,108,111,114,45,119,104,105,116,101,58,32,35,102,102,102,102,102,102,59,10,32,32,45,45,99,111,108,111,114",
    "45,118,105,111,108,101,116,58,32,35,97,50,53,57,102,102,59,10,32,32,45,45,99,111,108,111,114,45,118,105,111,108",
    "101,116,45,105,110,107,58,32,118,97,114,40,45,45,102,111,114,101,103,114,111,117,110,100,41,59,10,32,32,45,45,99",
    "111,108,111,114,45,108,97,118,97,110,100,101,58,32,35,57,51,57,48,102,53,59,10,32,32,45,45,99,111,108,111,114",
    "45,99,105,101,108,58,32,35,56,52,99,57,101,98,59,10,32,32,45,45,99,111,108,111,114,45,105,110,100,105,103,111",
    "58,32,35,50,97,49,54,54,48,59,10,32,32,45,45,99,111,108,111,114,45,105,110,100,105,103,111,45,50,58,32,35",
    "51,100,50,53,56,49,59,10,32,32,45,45,99,111,108,111,114,45,111,110,45,100,97,114,107,58,32,35,102,49,101,99",
    "102,99,59,10,32,32,45,45,99,111,108,111,114,45,111,110,45,100,97,114,107,45,50,58,32,35,99,102,99,54,101,54",
    "59,10,32,32,45,45,99,111,108,111,114,45,108,105,110,101,58,32,118,97,114,40,45,45,98,111,114,100,101,114,41,59",
    "10,32,32,45,45,99,111,108,111,114,45,103,114,97,100,105,101,110,116,45,99,114,105,115,116,97,108,58,32,108,105,110",
    "101,97,114,45,103,114,97,100,105,101,110,116,40,49,51,53,100,101,103,44,32,35,97,50,53,57,102,102,32,48,37,44",
    "32,35,57,51,57,48,102,53,32,53,48,37,44,32,35,56,52,99,57,101,98,32,49,48,48,37,41,59,10,32,32,45",
    "45,102,111,110,116,45,100,105,115,112,108,97,121,58,32,118,97,114,40,45,45,102,111,110,116,45,115,97,110,115,41,59",
    "10,32,32,45,45,102,111,110,116,45,116,101,120,116,58,32,118,97,114,40,45,45,102,111,110,116,45,115,97,110,115,41",
    "59,10,32,32,45,45,116,101,120,116,45,98,97,115,101,58,32,49,56,112,120,59,10,32,32,45,45,116,101,120,116,45",
    "117,105,58,32,49,54,112,120,59,10,32,32,45,45,116,101,120,116,45,119,101,105,103,104,116,45,100,105,115,112,108,97",
    "121,58,32,56,53,48,59,10,32,32,45,45,116,101,120,116,45,116,114,97,99,107,105,110,103,45,100,105,115,112,108,97",
    "121,58,32,45,48,46,48,51,53,101,109,59,10,32,32,45,45,116,101,120,116,45,116,114,97,99,107,105,110,103,45,116",
    "105,116,108,101,58,32,45,48,46,48,51,101,109,59,10,32,32,45,45,116,101,120,116,45,108,101,97,100,105,110,103,45",
    "100,105,115,112,108,97,121,58,32,48,46,57,52,59,10,32,32,45,45,116,101,120,116,45,108,101,97,100,105,110,103,45",
    "98,111,100,121,58,32,49,46,53,53,59,10,32,32,45,45,115,112,97,99,101,45,49,58,32,49,52,112,120,59,10,32",
    "32,45,45,115,112,97,99,101,45,50,58,32,50,56,112,120,59,10,32,32,45,45,115,112,97,99,101,45,51,58,32,99",
    "108,97,109,112,40,54,52,112,120,44,32,54,118,119,44,32,56,56,112,120,41,59,10,32,32,45,45,115,112,97,99,101",
    "45,52,58,32,99,108,97,109,112,40,57,54,112,120,44,32,49,49,118,119,44,32,49,54,48,112,120,41,59,10,32,32",
    "45,45,114,97,100,105,117,115,45,115,58,32,54,112,120,59,10,32,32,45,45,114,97,100,105,117,115,45,109,58,32,50",
    "50,112,120,59,10,125,10"
  ],
  advised: [
    "99,97,114,100,45,102,111,114,101,103,114,111,117,110,100,32,99,97,114,100,10,112,111,112,111,118,101,114,45,102,111,114",
    "101,103,114,111,117,110,100,32,112,111,112,111,118,101,114,10,97,99,99,101,110,116,45,102,111,114,101,103,114,111,117,110",
    "100,32,97,99,99,101,110,116,10,115,105,100,101,98,97,114,45,102,111,114,101,103,114,111,117,110,100,32,115,105,100,101",
    "98,97,114,10,115,105,100,101,98,97,114,45,97,99,99,101,110,116,45,102,111,114,101,103,114,111,117,110,100,32,115,105",
    "100,101,98,97,114,45,97,99,99,101,110,116,10,102,111,114,101,103,114,111,117,110,100,32,98,97,99,107,103,114,111,117",
    "110,100,10,102,111,114,101,103,114,111,117,110,100,32,99,97,114,100,10,102,111,114,101,103,114,111,117,110,100,32,109,117",
    "116,101,100,10,109,117,116,101,100,45,102,111,114,101,103,114,111,117,110,100,32,98,97,99,107,103,114,111,117,110,100,10",
    "109,117,116,101,100,45,102,111,114,101,103,114,111,117,110,100,32,99,97,114,100"
  ]
};

var PRODUCT = "Prisme Libre";
var MESSAGES = {
  fr: {
    "card.kind": "Page libre",
    "card.pending": "En cours de r\xE9ception",
    "card.version": "v{n}",
    "card.open": "Ouvrir avec le lien ci-dessous",
    "card.refused": "Page refus\xE9e (1 motif)",
    "card.refusedCount": "Page refus\xE9e ({n} motifs)",
    "message.open": "Ouvrir la page libre {title}",
    "panel.frameAbove": "Contenu de la page, \xE9crit par l'agent",
    "panel.linkCount": "1 lien, list\xE9 sous la page",
    "panel.linksCount": "{n} liens, list\xE9s sous la page",
    "panel.openHost": "Ouvrir {host}",
    "panel.title": "Page libre",
    "panel.empty": "Page libre introuvable",
    "panel.refused": "Cette page ne peut pas \xEAtre affich\xE9e : le contr\xF4le la refuse.",
    "frame.title": "Page libre : {title}",
    "panel.loading": "Recherche de la Page libre\u2026",
    "panel.emptyIncomplete": "Page libre introuvable dans la partie lue de l'historique",
    "panel.choose": "Plusieurs Pages libres portent ce nom : choisissez",
    "panel.openSigner": "Ouvrir la page de {key} (v{version}, {date})",
    "panel.openFailed": "Impossible d'ouvrir la Page libre",
    "panel.sharedId": "Plusieurs signataires ont publi\xE9 une Page libre de ce nom dans ce salon : v\xE9rifiez la cl\xE9 compl\xE8te du signataire.",
    "panel.signer": "Sign\xE9e par",
    "panel.design": "Design system {name}",
    "panel.noDesign": "Design system indisponible",
    "panel.issueAt": "ligne {line}, colonne {column}",
    "panel.frameFailed": "Cette page ne peut pas \xEAtre dessin\xE9e ({code}).",
    "panel.links": "Liens de la page",
    "panel.open": "Ouvrir",
    "panel.linkMore": "et 1 autre lien",
    "panel.linksMore": "et {n} autres liens",
    "panel.separator": " \xB7 ",
    "panel.theme": "Th\xE8me",
    "value.missing": "\u2014",
    "panel.gallery": "Tous les th\xE8mes\u2026",
    "theme.kind": "Th\xE8me",
    "theme.proposed": "Th\xE8me propos\xE9 : {label}",
    "theme.refused": "Th\xE8me refus\xE9 (1 motif)",
    "theme.refusedCount": "Th\xE8me refus\xE9 ({n} motifs)",
    "theme.howToAdd": "Pour l'ajouter \xE0 vos th\xE8mes : le bouton sous le message.",
    "themes.kind": "Th\xE8mes",
    "themes.card": "La galerie des th\xE8mes : ouvrez-la avec le bouton ou le lien sous ce bloc.",
    "themes.open": "Ouvrir la galerie des th\xE8mes",
    "gallery.title": "Th\xE8mes",
    "gallery.intro": "Le th\xE8me choisi habille toutes les pages libres, sur ce poste. Clair ou sombre suit Buzz.",
    "gallery.delivered": "Livr\xE9",
    "gallery.added": "Ajout\xE9 par vous",
    "gallery.choose": "Choisir",
    "gallery.chooseLabel": "Choisir le th\xE8me {label}",
    "gallery.current": "Th\xE8me en cours",
    "gallery.remove": "Retirer",
    "gallery.removeLabel": "Retirer le th\xE8me {label}",
    "gallery.confirm": "Retirer \xAB {label} \xBB de vos th\xE8mes ?",
    "gallery.confirmYes": "Oui, retirer",
    "gallery.confirmNo": "Annuler",
    "gallery.unreadable": "La m\xE9moire de vos th\xE8mes ajout\xE9s est illisible : aucun n'est appliqu\xE9, et aucun ne peut \xEAtre ajout\xE9 tant qu'elle n'est pas effac\xE9e.",
    "gallery.newer": "Vos th\xE8mes ajout\xE9s sont enregistr\xE9s dans un format que cette version de Prisme Libre ne lit pas, peut-\xEAtre par une version plus r\xE9cente : aucun n'est appliqu\xE9, et aucun ne peut \xEAtre ajout\xE9 tant qu'ils ne sont pas effac\xE9s.",
    "gallery.clear": "Effacer mes th\xE8mes ajout\xE9s",
    "gallery.clearConfirm": "Effacer tous vos th\xE8mes ajout\xE9s de ce poste ? Ils ne pourront pas \xEAtre r\xE9cup\xE9r\xE9s.",
    "gallery.clearYes": "Oui, effacer",
    "gallery.redoTitle": "Th\xE8mes \xE0 refaire",
    "gallery.redoIntro": "Ces th\xE8mes ajout\xE9s ne passent plus le contr\xF4le de cette version de Prisme Libre : ils ne sont pas appliqu\xE9s. Demandez \xE0 l'agent de les refaire, ou retirez-les.",
    "gallery.redoUnnamed": "Th\xE8me sans libell\xE9 lisible",
    "gallery.redoItemLabel": "Retirer le th\xE8me \xE0 refaire {label}",
    "gallery.redoConfirm": "Retirer \xAB {label} \xBB des th\xE8mes \xE0 refaire ?",
    "gallery.removeAll": "Tout retirer",
    "gallery.removeAllConfirm": "Retirer les {n} th\xE8mes \xE0 refaire ?",
    "gallery.removeAllYes": "Oui, tout retirer",
    "gallery.noDesign": "Design system indisponible : aucun th\xE8me \xE0 montrer.",
    "gallery.frameTitle": "Aper\xE7u du th\xE8me {label}",
    "theme.signedBy": "Th\xE8me \xAB {label} \xBB propos\xE9 par",
    "theme.add": "Ajouter \xAB {label} \xBB \xE0 mes th\xE8mes",
    "theme.replace": "Remplacer mon th\xE8me \xAB {label} \xBB",
    "theme.already": "\xAB {label} \xBB est d\xE9j\xE0 dans vos th\xE8mes",
    "theme.added": "\xAB {label} \xBB ajout\xE9 \xE0 vos th\xE8mes",
    "theme.replaced": "\xAB {label} \xBB remplac\xE9 dans vos th\xE8mes",
    "theme.full": "Plus de place pour ce th\xE8me : retirez-en un dans la galerie, parmi vos th\xE8mes ou vos th\xE8mes \xE0 refaire",
    "theme.unreadable": "La m\xE9moire de vos th\xE8mes est illisible : th\xE8me non ajout\xE9. La galerie permet de l'effacer.",
    "theme.newer": "Vos th\xE8mes ajout\xE9s sont dans un format que cette version ne lit pas : th\xE8me non ajout\xE9. La galerie permet de les effacer.",
    "theme.unavailable": "M\xE9moire indisponible sur ce poste : th\xE8me non ajout\xE9",
    "panel.groupDelivered": "Livr\xE9s",
    "panel.groupAdded": "Ajout\xE9s par vous",
    "answer.band": "R\xE9pondre \xAB {value} \xBB \xE0 {key}",
    "answer.sending": "Envoi de la r\xE9ponse \xAB {value} \xBB\u2026",
    "answer.sent": "R\xE9ponse envoy\xE9e : \xAB {value} \xBB (version {version})",
    "answer.failed": "R\xE9ponse \xAB {value} \xBB non envoy\xE9e : r\xE9essayez",
    "answer.signIn": "Connectez-vous \xE0 Buzz pour r\xE9pondre",
    "answer.expected": "R\xE9ponse attendue de {key}",
    "answer.pageChanged": "La page a chang\xE9 : relisez-la",
    "data.line": "Donn\xE9es du {date}",
    "dataLine.kind": "Donn\xE9es",
    "dataLine.count": "{n} valeurs",
    "dataLine.countOne": "1 valeur",
    "dataLine.unreadable": "illisibles",
    "data.changed": "{n} valeurs chang\xE9es",
    "data.changedOne": "1 valeur chang\xE9e",
    "data.ignored": "{n} ignor\xE9es",
    "data.ignoredOne": "1 ignor\xE9e",
    "data.more": "et {n} autres",
    "data.detail": "{key} : {reason}",
    "data.reason.unknown-key": "cl\xE9 inconnue de la page",
    "data.reason.wrong-type": "type inattendu",
    "data.reason.text-too-long": "texte trop long",
    "data.reason.char-forbidden": "caract\xE8re refus\xE9",
    "data.reason.number-out-of-range": "nombre hors borne",
    "data.reason.too-many-rows": "trop de lignes",
    "data.reason.too-many-elements": "trop d'\xE9l\xE9ments dans les lignes",
    "data.reason.row-not-flat": "ligne qui n'est pas un objet simple",
    "data.reason.row-too-many-keys": "trop de cl\xE9s dans une ligne",
    "data.reason.missing-in-row": "cl\xE9 absente d'une ligne",
    "data.reason.rows-not-allowed": "lignes non attendues",
    "data.reason.too-large": "trop lourd pour la page"
  },
  en: {
    "card.kind": "Free page",
    "card.pending": "Receiving",
    "card.version": "v{n}",
    "card.open": "Open with the link below",
    "card.refused": "Page refused (1 reason)",
    "card.refusedCount": "Page refused ({n} reasons)",
    "message.open": "Open the free page {title}",
    "panel.frameAbove": "Page content, written by the agent",
    "panel.linkCount": "1 link, listed below the page",
    "panel.linksCount": "{n} links, listed below the page",
    "panel.openHost": "Open {host}",
    "panel.title": "Free page",
    "panel.empty": "Free page not found",
    "panel.refused": "This page cannot be shown: the check refuses it.",
    "frame.title": "Free page: {title}",
    "panel.loading": "Looking for the free page\u2026",
    "panel.emptyIncomplete": "Free page not found in the part of the history that was read",
    "panel.choose": "Several free pages share this name: choose one",
    "panel.openSigner": "Open the page from {key} (v{version}, {date})",
    "panel.openFailed": "Could not open the free page",
    "panel.sharedId": "Several signers published a free page with this name in this channel: check the signer's full key.",
    "panel.signer": "Signed by",
    "panel.design": "Design system {name}",
    "panel.noDesign": "Design system unavailable",
    "panel.issueAt": "at {line}:{column}",
    "panel.frameFailed": "This page cannot be drawn ({code}).",
    "panel.links": "Page links",
    "panel.open": "Open",
    "panel.linkMore": "and 1 more link",
    "panel.linksMore": "and {n} more links",
    "panel.separator": " \xB7 ",
    "panel.theme": "Theme",
    "value.missing": "\u2014",
    "panel.gallery": "All themes\u2026",
    "theme.kind": "Theme",
    "theme.proposed": "Proposed theme: {label}",
    "theme.refused": "Theme refused (1 reason)",
    "theme.refusedCount": "Theme refused ({n} reasons)",
    "theme.howToAdd": "To add it to your themes: the button below the message.",
    "themes.kind": "Themes",
    "themes.card": "The theme gallery: open it with the button or the link below this block.",
    "themes.open": "Open the theme gallery",
    "gallery.title": "Themes",
    "gallery.intro": "The chosen theme dresses every free page, on this computer. Light or dark follows Buzz.",
    "gallery.delivered": "Shipped",
    "gallery.added": "Added by you",
    "gallery.choose": "Choose",
    "gallery.chooseLabel": "Choose the theme {label}",
    "gallery.current": "Current theme",
    "gallery.remove": "Remove",
    "gallery.removeLabel": "Remove the theme {label}",
    "gallery.confirm": "Remove \u201C{label}\u201D from your themes?",
    "gallery.confirmYes": "Yes, remove",
    "gallery.confirmNo": "Cancel",
    "gallery.unreadable": "The memory of your added themes is unreadable: none is applied, and none can be added until it is cleared.",
    "gallery.newer": "Your added themes are saved in a format this version of Prisme Libre does not read, perhaps by a newer version: none is applied, and none can be added until they are cleared.",
    "gallery.clear": "Clear my added themes",
    "gallery.clearConfirm": "Clear all your added themes from this computer? They cannot be recovered.",
    "gallery.clearYes": "Yes, clear",
    "gallery.redoTitle": "Themes to redo",
    "gallery.redoIntro": "These added themes no longer pass the check of this version of Prisme Libre: they are not applied. Ask the agent to redo them, or remove them.",
    "gallery.redoUnnamed": "Theme without a readable label",
    "gallery.redoItemLabel": "Remove the theme to redo {label}",
    "gallery.redoConfirm": "Remove \u201C{label}\u201D from the themes to redo?",
    "gallery.removeAll": "Remove all",
    "gallery.removeAllConfirm": "Remove the {n} themes to redo?",
    "gallery.removeAllYes": "Yes, remove all",
    "gallery.noDesign": "Design system unavailable: no theme to show.",
    "gallery.frameTitle": "Preview of the theme {label}",
    "theme.signedBy": "Theme \u201C{label}\u201D proposed by",
    "theme.add": "Add \u201C{label}\u201D to my themes",
    "theme.replace": "Replace my theme \u201C{label}\u201D",
    "theme.already": "\u201C{label}\u201D is already in your themes",
    "theme.added": "\u201C{label}\u201D added to your themes",
    "theme.replaced": "\u201C{label}\u201D replaced in your themes",
    "theme.full": "No room for this theme: remove one in the gallery, among your themes or your themes to redo",
    "theme.unreadable": "The memory of your themes is unreadable: theme not added. The gallery can clear it.",
    "theme.newer": "Your added themes are in a format this version does not read: theme not added. The gallery can clear them.",
    "theme.unavailable": "Memory unavailable on this computer: theme not added",
    "panel.groupDelivered": "Shipped",
    "panel.groupAdded": "Added by you",
    "answer.band": "Answer \u201C{value}\u201D to {key}",
    "answer.sending": "Sending the answer \u201C{value}\u201D\u2026",
    "answer.sent": "Answer sent: \u201C{value}\u201D (version {version})",
    "answer.failed": "Answer \u201C{value}\u201D not sent: try again",
    "answer.signIn": "Sign in to Buzz to answer",
    "answer.expected": "Answer expected from {key}",
    "answer.pageChanged": "The page has changed: read it again",
    "data.line": "Data of {date}",
    "dataLine.kind": "Page data",
    "dataLine.count": "{n} values",
    "dataLine.countOne": "1 value",
    "dataLine.unreadable": "not readable",
    "data.changed": "{n} values changed",
    "data.changedOne": "1 value changed",
    "data.ignored": "{n} not applied",
    "data.ignoredOne": "1 not applied",
    "data.more": "and {n} others",
    "data.detail": "{key}: {reason}",
    "data.reason.unknown-key": "key unknown to the page",
    "data.reason.wrong-type": "unexpected type",
    "data.reason.text-too-long": "text too long",
    "data.reason.char-forbidden": "refused character",
    "data.reason.number-out-of-range": "number out of range",
    "data.reason.too-many-rows": "too many rows",
    "data.reason.too-many-elements": "too many elements in the rows",
    "data.reason.row-not-flat": "row that is not a plain object",
    "data.reason.row-too-many-keys": "too many keys in a row",
    "data.reason.missing-in-row": "key missing from a row",
    "data.reason.rows-not-allowed": "rows not expected",
    "data.reason.too-large": "too heavy for the page"
  }
};
function t(locale, key5, values) {
  let text2 = MESSAGES[locale][key5];
  return values ? text2.replace(/\{(\w+)\}/g, (all, name) => Object.prototype.hasOwnProperty.call(values, name) ? String(values[name]) : all) : text2;
}

var NUMBER = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i, PERCENT = /^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)%$/i, number = (s) => NUMBER.test(s) ? Number(s) : null, percent = (s, full) => {
  let m = PERCENT.exec(s);
  return m === null ? null : Number(m[1]) / 100 * full;
}, numberOrPercent = (s, full) => number(s) ?? percent(s, full), hue = (s) => number(s.replace(/deg$/i, "")), linear = (c) => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4, clip = (c) => Math.min(1, Math.max(0, c)), UNREAD = "not a color this converter measures: #hex, or rgb() hsl() oklch() as CSS Color 4 writes them";
function components(name, body) {
  if (body.includes(",")) {
    if (name === "oklch" || body.includes("/")) return null;
    let parts2 = body.split(",").map((p) => p.trim());
    return parts2.length !== 3 && parts2.length !== 4 ? null : { parts: parts2.slice(0, 3), alpha: parts2[3], legacy: !0 };
  }
  let slash = body.split("/");
  if (slash.length > 2) return null;
  let parts = (slash[0] ?? "").trim().split(/\s+/), alpha = slash.length === 2 ? (slash[1] ?? "").trim() : void 0;
  return parts.length !== 3 || alpha === "" ? null : { parts, alpha, legacy: !1 };
}
function fromSrgb(r, g, b) {
  return { luminance: 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b) };
}
function luminanceOf(value) {
  let v = value.trim().toLowerCase(), hex2 = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(v);
  if (hex2 !== null) {
    let h = hex2[1] ?? "";
    h.length <= 4 && (h = [...h].map((c2) => c2 + c2).join(""));
    let [r2 = 0, g2 = 0, b2 = 0, a2 = 1] = [0, 2, 4, 6].map((i) => i < h.length ? parseInt(h.slice(i, i + 2), 16) / 255 : 1);
    return a2 < 1 ? { reason: "transparent" } : fromSrgb(r2, g2, b2);
  }
  let fn = /^(rgba?|hsla?|oklch)\(([^()]*)\)$/.exec(v);
  if (fn === null) return { reason: UNREAD };
  let name = fn[1] ?? "", c = components(name, fn[2] ?? "");
  if (c === null) return { reason: UNREAD };
  let { parts, legacy } = c, [p0 = "", p1 = "", p2 = ""] = parts;
  if (c.alpha !== void 0) {
    let alpha = numberOrPercent(c.alpha, 1);
    if (alpha === null) return { reason: UNREAD };
    if (alpha < 1) return { reason: "transparent" };
  }
  if (name.startsWith("rgb")) {
    let asNumbers = parts.map(number), asPercents = parts.map((p) => percent(p, 255)), rgb = legacy ? asNumbers.every((x) => x !== null) ? asNumbers : asPercents.every((x) => x !== null) ? asPercents : null : parts.map((p) => numberOrPercent(p, 255));
    if (rgb === null || rgb.some((x) => x === null)) return { reason: UNREAD };
    let [r2 = 0, g2 = 0, b2 = 0] = rgb;
    return fromSrgb(clip(r2 / 255), clip(g2 / 255), clip(b2 / 255));
  }
  if (name.startsWith("hsl")) {
    let h = hue(p0), s = percent(p1, 1), l = percent(p2, 1);
    if (h === null || s === null || l === null) return { reason: UNREAD };
    let k = (n) => ((n + h / 30) % 12 + 12) % 12, a2 = clip(s) * Math.min(clip(l), 1 - clip(l)), f = (n) => clip(l) - a2 * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
    return fromSrgb(f(0), f(8), f(4));
  }
  let L0 = numberOrPercent(p0, 1), C0 = numberOrPercent(p1, 0.4), H = hue(p2);
  if (L0 === null || C0 === null || H === null) return { reason: UNREAD };
  let L = clip(L0), C = Math.max(0, C0), a = C * Math.cos(H * Math.PI / 180), b = C * Math.sin(H * Math.PI / 180), l3 = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m3 = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s3 = (L - 0.0894841775 * a - 1.291485548 * b) ** 3, r = clip(4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3), g = clip(-1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3), bl = clip(-0.0041960863 * l3 - 0.7034186147 * m3 + 1.707614701 * s3);
  return { luminance: 0.2126 * r + 0.7152 * g + 0.0722 * bl };
}
function contrastOf(text2, background) {
  let a = luminanceOf(text2), b = luminanceOf(background);
  if ("reason" in a) return { reason: `${text2}: ${a.reason}` };
  if ("reason" in b) return { reason: `${background}: ${b.reason}` };
  let [hi, lo] = a.luminance > b.luminance ? [a.luminance, b.luminance] : [b.luminance, a.luminance];
  return { ratio: (hi + 0.05) / (lo + 0.05) };
}
function shownRatio(r) {
  return `${(Math.floor(r * 100) / 100).toFixed(2).replace(".", ",")}:1`;
}
var AA_TEXT = 4.5;
var TOKEN_NAME = /^[a-z0-9-]+$/, VALUE_FORBIDDEN = /[;{}<>\\`!\n\r]|\/\*|\*\//, FONT_FAMILY2 = /^(?:-?[A-Za-z_][A-Za-z0-9_-]*(?: -?[A-Za-z_][A-Za-z0-9_-]*)*|"[A-Za-z0-9 -]{1,60}"|'[A-Za-z0-9 -]{1,60}')$/, isFontStack = (value) => value.split(",").every((f) => {
  let family = f.trim();
  return FONT_FAMILY2.test(family) && family.replace(/^["']|["']$/g, "").length <= 60;
});
function tokenFault(where, name, value) {
  if (!TOKEN_NAME.test(name)) return `${where}: the name ${JSON.stringify(name)} is not [a-z0-9-]+`;
  if (typeof value != "string" || value.trim() === "") return `${where}.${name}: the value is not a non-empty string`;
  if (VALUE_FORBIDDEN.test(value))
    return `${where}.${name}: the value ${JSON.stringify(value)} holds ; { } < > \\ \` ! a line break or a comment: one CSS value only`;
  if (name.startsWith("font-") ? !isFontStack(value) : /["']/.test(value))
    return `${where}.${name}: the value ${JSON.stringify(value)} is refused: ${name.startsWith("font-") ? "a font value is a list of families, names or quoted names of letters, digits, spaces and - (60 at most)" : "quotes belong to font names only"}`;
  let issue2 = checkCss(`:root { --${name}: ${value}; }`, "sheet");
  return issue2 !== null ? `${where}.${name}: the value ${JSON.stringify(value)} is refused by the CSS check (${issue2.code})` : null;
}
var HTML_RULE = "html { font-family: var(--font-sans); color: var(--foreground); background: var(--background); letter-spacing: var(--tracking-normal); }", declarationLines = (vars) => vars.map(([n, v]) => `  --${n}: ${v};`).join(`
`), tokenBlocks = (theme2) => `:root {
${declarationLines(theme2.light)}
}

:root[data-theme="dark"] {
${declarationLines(theme2.dark)}
}`, PREVIEW_BODY = `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>Aper\xE7u du th\xE8me</title>
<style>
body{margin:0;container-type:inline-size}
main{padding:18px 18px 20px;display:grid;gap:12px}
h1{margin:0;font-size:22px;line-height:1.15;letter-spacing:var(--tracking-tight)}
.phrase{margin:0;font-size:14px;line-height:1.45;color:var(--muted-foreground)}
.carte{padding:14px;background:var(--card);border:1px solid var(--border);border-radius:var(--radius);display:grid;gap:8px}
.etiquette{margin:0;font-size:13px;color:var(--muted-foreground)}
.chiffre{margin:0;font-size:30px;font-weight:700;line-height:1;color:var(--foreground);font-variant-numeric:tabular-nums}
.jauge{height:8px;border-radius:999px;background:var(--muted)}
.jauge span{display:block;width:72%;height:100%;border-radius:999px;background:var(--primary)}
.pied{margin:0;display:flex;flex-wrap:wrap;align-items:center;gap:10px;font-size:13px}
.badge{padding:2px 8px;border-radius:999px;background:var(--accent);color:var(--accent-foreground);font-weight:600}
.lien{color:var(--foreground);text-decoration:underline;text-decoration-color:var(--primary);text-decoration-thickness:2px;text-underline-offset:3px}
.bouton{justify-self:start;padding:7px 14px;border:2px solid var(--primary);border-radius:calc(var(--radius) - 2px);font-size:14px;font-weight:600;color:var(--foreground);background:var(--background)}
</style>
</head>
<body>
<main>
<h1>Point de la semaine</h1>
<p class="phrase">Une phrase de texte courant, avec ses chiffres et sa jauge.</p>
<section class="carte">
<p class="etiquette">Avancement du projet</p>
<p class="chiffre">72 %</p>
<div class="jauge"><span></span></div>
<p class="pied"><span class="badge">Nouveau</span><span class="lien">Voir le d\xE9tail</span></p>
</section>
<span class="bouton">Continuer</span>
</main>
</body>
</html>`, PREVIEW_PAIRS = [
  ["foreground", "background"],
  ["muted-foreground", "background"],
  ["muted-foreground", "card"],
  ["foreground", "card"],
  ["accent-foreground", "accent"]
], PREVIEW_MARKS = [
  ["border", "background"],
  ["muted", "card"],
  ["primary", "muted"],
  ["primary", "card"],
  ["primary", "background"]
];
function isShadowColour(value) {
  if (!("reason" in luminanceOf(value))) return !0;
  let v = value.trim().toLowerCase(), hex2 = /^#([0-9a-f]{4}|[0-9a-f]{8})$/.exec(v);
  if (hex2 !== null) {
    let h = hex2[1] ?? "";
    return !("reason" in luminanceOf(`#${h.slice(0, h.length === 4 ? 3 : 6)}`));
  }
  let fn = /^(rgba?|hsla?|oklch)\(([^()/,]*)\/([^()/,]*)\)$/.exec(v);
  if (fn !== null) {
    let alpha2 = numberOrPercent((fn[3] ?? "").trim(), 1);
    return alpha2 !== null && alpha2 >= 0 && alpha2 <= 1 && !("reason" in luminanceOf(`${fn[1] ?? ""}(${(fn[2] ?? "").trim()})`));
  }
  let legacy = /^(rgba?|hsla?)\(([^()]*)\)$/.exec(v), parts = legacy === null ? [] : (legacy[2] ?? "").split(",").map((p) => p.trim());
  if (parts.length !== 4) return !1;
  let alpha = numberOrPercent(parts[3] ?? "", 1);
  return alpha !== null && alpha >= 0 && alpha <= 1 && !("reason" in luminanceOf(`${legacy?.[1] ?? ""}(${parts.slice(0, 3).join(", ")})`));
}
var UNIT_PX = { px: 1, rem: 16, em: 16 };
function lengthPx(value, units) {
  if (/^[+-]?0(?:\.0*)?$/.test(value)) return 0;
  let m = /^([+-]?(?:\d+\.?\d*|\.\d+))([a-z]+)$/.exec(value);
  return m === null || !units.includes(m[2] ?? "") ? null : Number(m[1]) * (UNIT_PX[m[2] ?? ""] ?? Number.NaN);
}
function splitTop(value, sep) {
  let out = [], depth = 0, part = "";
  for (let ch of value)
    ch === "(" && depth++, ch === ")" && depth--, depth === 0 && (sep === " " ? /\s/.test(ch) : ch === sep) ? ((sep === "," || part !== "") && out.push(part.trim()), part = "") : part += ch;
  return (sep === "," || part !== "") && out.push(part.trim()), out;
}
var lengthRule = (units, min, max, shown4) => (value) => {
  let px = lengthPx(value, units);
  return px !== null && px >= min && px <= max ? null : `a length from ${shown4} (${units.join(", ")})`;
}, TRACKING = lengthRule(["em", "rem", "px"], -1.6, 3.2, "-0.1em to 0.2em"), SHADOW_BLUR = { units: ["px"], min: 0, max: 48, shown: "0 to 48px" }, SHADOW_SHIFT = { units: ["px"], min: -24, max: 24, shown: "-24px to 24px" }, SHADOW_PARTS_MAX = 4;
function shadowFault(value) {
  let shown4 = `1 to ${SHADOW_PARTS_MAX} shadows \xAB x y blur spread colour \xBB, x and y and spread from ${SHADOW_SHIFT.shown}, blur from ${SHADOW_BLUR.shown}, a measurable colour (alpha allowed)`, parts = splitTop(value, ",");
  if (parts.length < 1 || parts.length > SHADOW_PARTS_MAX) return shown4;
  for (let part of parts) {
    let [x = "", y = "", blur = "", spread = "", colour = "", ...rest] = splitTop(part, " "), within = (v, r) => {
      let px = lengthPx(v, r.units);
      return px !== null && px >= r.min && px <= r.max;
    };
    if (rest.length > 0 || !within(x, SHADOW_SHIFT) || !within(y, SHADOW_SHIFT) || !within(blur, SHADOW_BLUR) || !within(spread, SHADOW_SHIFT) || !isShadowColour(colour))
      return shown4;
  }
  return null;
}
var NON_COLOUR_RULES = [
  [/^radius$/, lengthRule(["rem", "px", "em"], 0, 48, "0 to 3rem")],
  [/^spacing$/, lengthRule(["rem", "px"], 2, 8, "0.125rem to 0.5rem")],
  [/^tracking-normal$/, TRACKING],
  [/^letter-spacing$/, (v) => v === "var(--tracking-normal)" || TRACKING(v) === null ? null : "var(--tracking-normal), or a length from -0.1em to 0.2em (em, rem, px)"],
  [/^tracking-(?:tighter|tight|wide|wider|widest)$/, (v) => {
    let m = /^calc\(var\(--tracking-normal\) [+-] (\d*\.?\d+)em\)$/.exec(v);
    return m !== null && Number(m[1]) <= 0.15 || TRACKING(v) === null ? null : "calc(var(--tracking-normal) \xB1 N em) with N from 0 to 0.15, or a length from -0.1em to 0.2em";
  }],
  [/^shadow-opacity$/, (v) => {
    let n = number(v);
    return n !== null && n >= 0 && n <= 1 ? null : "a number from 0 to 1";
  }],
  [/^shadow-blur$/, lengthRule(SHADOW_BLUR.units, SHADOW_BLUR.min, SHADOW_BLUR.max, SHADOW_BLUR.shown)],
  [/^shadow-(?:spread|offset-x|offset-y)$/, lengthRule(SHADOW_SHIFT.units, SHADOW_SHIFT.min, SHADOW_SHIFT.max, SHADOW_SHIFT.shown)],
  [/^shadow(?:-2xs|-xs|-sm|-md|-lg|-xl|-2xl)?$/, shadowFault]
];
function nonColourRule(name) {
  return NON_COLOUR_RULES.find(([re]) => re.test(name))?.[1];
}
function readAsLabel(label) {
  return label.normalize("NFKC").toLowerCase().replace(/[\s\p{Cf}\p{Zs}\p{Zl}\p{Zp}]/gu, "");
}
var RESERVED_KEYS = [
  "panel.gallery",
  "panel.groupDelivered",
  "panel.groupAdded",
  "gallery.title",
  "gallery.delivered",
  "gallery.added",
  "gallery.current"
], RESERVED_LABELS = Object.values(MESSAGES).flatMap((m) => RESERVED_KEYS.map((k) => m[k])), LANG_THEME = "prisme-libre-theme", LANG_THEMES = "prisme-libre-themes", THEME_BLOCK_BYTES = 16384, THEME_BLOCK_VERSION = 1, THEME_NAME = /^[a-z0-9][a-z0-9-]{0,39}$/, THEME_ISSUES_MAX = 20, LIGHT_OPEN = ":root {", DARK_OPEN = ':root[data-theme="dark"] {', DECLARATION = /^ {2}--([^:]*): (.*);$/;
function declaredTokens(css) {
  let out = { light: new Map(), dark: new Map() };
  for (let [, selector = "", body = ""] of css.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/([^{}]*)\{([^{}]*)\}/g)) {
    let key5 = selector.trim().replace(/\s+/g, " "), map = key5 === ":root" ? out.light : key5 === ':root[data-theme="dark"]' ? out.dark : void 0;
    if (map !== void 0)
      for (let decl of body.split(";")) {
        let m = /^\s*--([A-Za-z0-9_-]+)\s*:([\s\S]*)$/.exec(decl);
        m !== null && map.set(m[1] ?? "", (m[2] ?? "").trim());
      }
  }
  return out;
}
function themeBase(design) {
  let common = design.common ?? "", shared = declaredTokens(common), sharedNames = new Set([...shared.light.keys(), ...shared.dark.keys()]), own = declaredTokens(design.tokens), vocab = (map) => new Set([...map.keys()].filter((n) => !sharedNames.has(n) && !n.startsWith("font-"))), fonts = (map) => [...map].filter(([n]) => n.startsWith("font-") && !sharedNames.has(n)), vocabulary = { light: vocab(own.light), dark: vocab(own.dark) }, measured = (map, n) => {
    let value = map.get(n);
    return value === void 0 || !("reason" in luminanceOf(value));
  }, colours = new Set([...vocabulary.light, ...vocabulary.dark].filter((n) => measured(own.light, n) && measured(own.dark, n))), shipped = design.themes?.map((t2) => [t2.name, t2.label]) ?? [[design.name ?? "defaut", design.name ?? "defaut"]], reserved = new Map();
  for (let label of [...shipped.flat(), ...RESERVED_LABELS]) reserved.set(readAsLabel(label), label);
  return {
    vocabulary,
    colours,
    delivered: new Set(shipped.map(([name = ""]) => name)),
    reserved,
    advised: design.advised ?? [],
    common,
    fonts: { light: fonts(own.light), dark: fonts(own.dark), files: design.fonts }
  };
}
function utf8Bytes(text2) {
  let n = 0;
  for (let ch of text2) {
    let cp = ch.codePointAt(0) ?? 0;
    n += cp < 128 ? 1 : cp < 2048 ? 2 : cp < 65536 ? 3 : 4;
  }
  return n;
}
function readDeclarations(lines, where) {
  let vars = [];
  for (let line of lines) {
    let m = DECLARATION.exec(line);
    if (m === null) return { code: "theme-block-invalid", message: `${where}: the line ${JSON.stringify(line.slice(0, 80))} is not \xAB --name: value; \xBB indented by two spaces` };
    let [, name = "", value = ""] = m;
    if (vars.some(([n]) => n === name)) return { code: "theme-block-invalid", message: `${where}: --${name} is defined twice` };
    vars.push([name, value]);
  }
  return vars;
}
function readShape(code) {
  let bad = (message) => ({ code: "theme-block-invalid", message }), lines = code.split(`
`), head = (i, key5) => {
    let line = lines[i] ?? "";
    return line.startsWith(`${key5} `) ? line.slice(key5.length + 1) : null;
  }, name = head(0, "@nom"), label = head(1, "@libelle"), version2 = head(2, "@v");
  if (name === null || label === null || version2 === null) return bad("the block starts with the lines @nom, @libelle and @v, in this order");
  let pour = head(3, "@pour"), at2 = pour === null ? 3 : 4;
  if (lines[at2] !== "---") return bad("the header (@nom, @libelle, @v, then @pour if any) is followed by a line ---");
  if (at2++, lines[at2] !== LIGHT_OPEN) return bad(`after ---, the light block opens with the line ${LIGHT_OPEN}`);
  let lightEnd = lines.indexOf("}", at2 + 1);
  if (lightEnd < 0) return bad("the light block is never closed by a line }");
  if (lines[lightEnd + 1] !== "" || lines[lightEnd + 2] !== DARK_OPEN)
    return bad(`the light block is followed by an empty line, then the line ${DARK_OPEN}`);
  let darkEnd = lines.indexOf("}", lightEnd + 3);
  if (darkEnd < 0) return bad("the dark block is never closed by a line }");
  if (darkEnd !== lines.length - 1) return bad("nothing follows the dark block");
  let light = readDeclarations(lines.slice(at2 + 1, lightEnd), "light block");
  if (!Array.isArray(light)) return light;
  let dark = readDeclarations(lines.slice(lightEnd + 3, darkEnd), "dark block");
  return Array.isArray(dark) ? { name, label, version: version2, ...pour === null ? {} : { for: pour }, light, dark } : dark;
}
function readThemeBlock(code, base) {
  if (base === null) return { ok: !1, issues: [{ code: "design-invalid", message: "the design embedded in the plugin is refused: no theme can be checked" }] };
  let bytes = utf8Bytes(code);
  if (bytes > THEME_BLOCK_BYTES)
    return { ok: !1, issues: [{ code: "theme-too-large", message: `the theme block has ${bytes} bytes in UTF-8, ${THEME_BLOCK_BYTES} at most` }] };
  if (hasForbiddenChar(code))
    return { ok: !1, issues: [{ code: "theme-block-invalid", message: "the block holds a character the check refuses (control, separator, lone surrogate or invisible format character)" }] };
  let shape = readShape(code);
  if ("code" in shape) return { ok: !1, issues: [shape] };
  let { name, label } = shape, issues = [], add = (code2, message) => {
    issues.length < THEME_ISSUES_MAX && issues.push({ code: code2, message });
  };
  if (shape.version !== String(THEME_BLOCK_VERSION) && add("theme-block-invalid", `@v ${JSON.stringify(shape.version)}: this plugin reads version ${THEME_BLOCK_VERSION} only`), shape.for !== void 0 && !PUBKEY_PATTERN.test(shape.for) && add("theme-block-invalid", "@pour is a public key of 64 lowercase hexadecimal characters"), THEME_NAME.test(name) ? base.delivered.has(name) && add("theme-name-taken", `@nom ${name} is the name of a theme shipped with the plugin: choose another name`) : add("theme-name-invalid", `@nom ${JSON.stringify(name)}: 1 to 40 characters, a to z, 0 to 9 and -, not starting with -`), !isThemeLabel(label)) add("theme-label-invalid", `@libelle ${JSON.stringify(label)}: 1 to 40 characters, no control character, no space at its ends`);
  else {
    let twin = base.reserved.get(readAsLabel(label));
    twin !== void 0 && add("theme-label-taken", `@libelle ${JSON.stringify(label)} reads as ${JSON.stringify(twin)}, a shipped theme or an entry of the interface: choose another label`);
  }
  let groups = [["light block", shape.light, base.vocabulary.light], ["dark block", shape.dark, base.vocabulary.dark]];
  for (let [where, vars, wanted] of groups) {
    for (let [n, v] of vars) {
      let fault = tokenFault(where, n, v);
      fault !== null ? add("token-invalid", fault) : n.startsWith("font-") ? add("token-unknown", `${where}: --${n}: a theme added by the reader uses the fonts of the default theme, its block names no font`) : wanted.has(n) || add("token-unknown", `${where}: --${n} is not in the vocabulary of this block of the default theme`);
    }
    let names = new Set(vars.map(([n]) => n));
    for (let n of wanted) names.has(n) || add("token-missing", `${where}: --${n}, defined by the default theme, is missing`);
  }
  if (issues.length > 0) return { ok: !1, issues, name, label };
  for (let [where, vars] of [["light", shape.light], ["dark", shape.dark]])
    for (let [n, v] of vars) {
      if (base.colours.has(n)) {
        let l = luminanceOf(v);
        "reason" in l && add("colour-unmeasured", `--${n} (${where}) is not an opaque colour this plugin measures (${v}: ${l.reason})`);
        continue;
      }
      let rule = nonColourRule(n), fault = rule === void 0 ? void 0 : rule(v);
      rule === void 0 ? add("token-unknown", `--${n} (${where}): this plugin has no rule to bound this token`) : fault !== null && add("token-invalid", `--${n} (${where}): ${JSON.stringify(v)} is refused: ${fault}`);
    }
  if (issues.length > 0) return { ok: !1, issues, name, label };
  let light = new Map(shape.light), dark = new Map([...shape.light, ...shape.dark]), pairs = [...PREVIEW_PAIRS, ...base.advised].filter(([t2, bg], i, all) => all.findIndex(([a, b]) => a === t2 && b === bg) === i), marks = [... new Set([...pairs.flat(), ...PREVIEW_MARKS.flat()])].filter((n) => !base.colours.has(n));
  for (let n of marks)
    for (let [where, vars] of [["light", light], ["dark", dark]]) {
      let value = vars.get(n), l = value === void 0 ? { reason: "not defined" } : luminanceOf(value);
      "reason" in l && add("colour-unmeasured", `--${n} (${where}) is not a colour this plugin measures (${value ?? "absent"}: ${l.reason})`);
    }
  if (issues.length > 0) return { ok: !1, issues, name, label };
  for (let [t2, bg] of pairs) {
    let [clair, sombre] = [light, dark].map((vars) => {
      let r = contrastOf(vars.get(t2) ?? "", vars.get(bg) ?? "");
      return "ratio" in r ? r.ratio : 0;
    });
    Math.min(clair, sombre) < AA_TEXT && add("contrast-too-low", `text --${t2} on --${bg}: light ${shownRatio(clair)}, dark ${shownRatio(sombre)}, under 4.5:1 (fix it in tweakcn)`);
  }
  return issues.length > 0 ? { ok: !1, issues, name, label } : { ok: !0, theme: {
    name,
    label,
    ...shape.for === void 0 ? {} : { for: shape.for },
    theme: { light: shape.light, dark: shape.dark },
    block: code
  } };
}
function readerTokens(base, theme2) {
  let tokens = `${tokenBlocks({ light: [...theme2.theme.light, ...base.fonts.light], dark: [...theme2.theme.dark, ...base.fonts.dark] })}

${HTML_RULE}
`;
  return base.common === "" ? tokens : `${base.common}
${tokens}`;
}
function readerDesign(design, base, theme2) {
  let { themes: _themes, ...rest } = design;
  return { ...rest, tokens: readerTokens(base, theme2), fonts: base.fonts.files };
}
var GALLERY_TARGET = "prisme-libre-themes:", MESSAGE_CHARS_MAX = 95e3;
function fenceOf(line) {
  let m = /^( {0,3})(`{3,}|~{3,})/.exec(line);
  if (m === null) return null;
  let run = m[2] ?? "";
  return run.startsWith("`") && line.slice((m[1] ?? "").length + run.length).includes("`") ? null : { indent: (m[1] ?? "").length, char: run.charAt(0), length: run.length };
}
function blocksOf(content, lang) {
  if (content.length > MESSAGE_CHARS_MAX) return [];
  let lines = content.split(/\r\n|\n|\r/), found = [], i = 0;
  for (; i < lines.length; ) {
    let line = lines[i] ?? "";
    if (/^ {0,3}</.test(line)) break;
    let fence = fenceOf(line);
    if (fence === null) {
      i++;
      continue;
    }
    if (fence.indent > 0) break;
    let closes = (l) => {
      let f = /^ {0,3}(`{3,}|~{3,})[ \t]*$/.exec(l);
      return f !== null && (f[1] ?? "").charAt(0) === fence.char && (f[1] ?? "").length >= fence.length;
    }, end = i + 1;
    for (; end < lines.length && !closes(lines[end] ?? ""); ) end++;
    if (end >= lines.length) break;
    if (line === "```" + lang) {
      if (lines[end] !== "```") break;
      found.push(lines.slice(i + 1, end).join(`
`));
    }
    i = end + 1;
  }
  return found;
}
var blockCode = (raw) => raw.split(/\r\n|\n|\r/).join(`
`).replace(/\n$/, "");
function readThemesBlock(code) {
  if (code === "") return {};
  let m = /^@pour ([0-9a-f]{64})$/.exec(code);
  return m === null ? null : { for: m[1] ?? "" };
}

var FRESHNESS_SECONDS2 = 300, MIN_INTERVAL_SECONDS2 = 60, MAX_OPENS_PER_CHANNEL2 = 3, SEEN_MAX = 1e3;
function installGalleryOpen(deps) {
  let { source, startedAt, now, base, requestOpen } = deps, seen = new Set(), lastBySigner = new Map(), byChannel = new Map();
  return source.subscribe((message) => {
    if (seen.has(message.id)) return;
    seen.add(message.id);
    for (let id of seen) {
      if (seen.size <= SEEN_MAX) break;
      seen.delete(id);
    }
    let t2 = now();
    if (message.createdAt <= startedAt || Math.abs(message.createdAt - t2) > FRESHNESS_SECONDS2) return;
    let viewer = source.viewerPubkey();
    if (viewer === void 0 || !(blocksOf(message.content, LANG_THEMES).some((code) => readThemesBlock(blockCode(code))?.for === viewer) || blocksOf(message.content, LANG_THEME).some((code) => {
      let verdict = readThemeBlock(blockCode(code), base);
      return verdict.ok && verdict.theme.for === viewer;
    }))) return;
    let key5 = `${message.channelId}\0${message.signer}`, last = lastBySigner.get(key5);
    if (last !== void 0 && t2 - last < MIN_INTERVAL_SECONDS2) return;
    let opens = (byChannel.get(message.channelId) ?? []).filter((at2) => t2 - at2 < MIN_INTERVAL_SECONDS2);
    if (opens.length >= MAX_OPENS_PER_CHANNEL2) {
      byChannel.set(message.channelId, opens);
      return;
    }
    byChannel.set(message.channelId, [...opens, t2]), lastBySigner.set(key5, t2);
    try {
      requestOpen({ target: GALLERY_TARGET, channelId: message.channelId });
    } catch (error) {
      console.error("prisme-libre: automatic gallery open failed", error);
    }
  });
}

function libreMessage(message) {
  let copy = { ...message, content: asPageDialect(message.content) };
  return message.sourceContent !== void 0 && (copy.sourceContent = asPageDialect(message.sourceContent)), copy;
}
function libreRow(row3) {
  return fromRow(libreMessage(row3));
}
function libreSource(source) {
  return {
    session: () => source.session(),
    viewerPubkey: () => source.viewerPubkey(),
    loadedMessages: (channelId) => source.loadedMessages(channelId).map(libreMessage),
    readPage: async (channelId, before) => {
      let page = await source.readPage(channelId, before);
      return { ...page, messages: page.messages.map(libreMessage) };
    },
    subscribe: (listener) => source.subscribe((message) => {
      listener(libreMessage(message));
    })
  };
}
function tapSource(source, sink) {
  let tap = (messages) => {
    for (let message of messages)
      try {
        sink(message);
      } catch (e) {
        console.error("prisme-libre: source tap failed", e);
      }
    return messages;
  };
  return {
    session: () => source.session(),
    viewerPubkey: () => source.viewerPubkey(),
    subscribe: (listener) => source.subscribe(listener),
    loadedMessages: (channelId) => tap(source.loadedMessages(channelId)),
    readPage: async (channelId, before) => {
      let page = await source.readPage(channelId, before);
      return tap(page.messages), page;
    }
  };
}
function libreRequestOpen(requestOpen) {
  return (request) => {
    let target = libreTargetFromPrisme(request.target);
    return target === null || !target.startsWith(LIBRE_TARGET_PREFIX) || parseLibreTarget(target) === null ? !1 : requestOpen({ ...request, target });
  };
}

var THEME_KEY = "prisme-libre.theme", THEMES_KEY = "prisme-libre.themes", READER_THEMES_MAX = 12, READER_ENTRIES_MAX = 2 * READER_THEMES_MAX, READER_THEMES_CHARS = READER_ENTRIES_MAX * 2 * THEME_BLOCK_BYTES + 1024, READER_THEMES_VERSION = 1;
function storage() {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}
function readKey(key5) {
  try {
    let store = storage();
    return store === null ? void 0 : store.getItem(key5);
  } catch {
    return;
  }
}
function writeKey(key5, value) {
  try {
    let store = storage();
    return store === null ? !1 : (store.setItem(key5, value), !0);
  } catch {
    return !1;
  }
}
function readThemeChoice(names) {
  let value = readKey(THEME_KEY);
  return typeof value == "string" && names.includes(value) ? value : names[0];
}
function writeThemeChoice(name) {
  writeKey(THEME_KEY, name);
}
var none2 = (status) => ({ status, entries: [], themes: [], redo: [] });
function parseReaderThemes(value, base) {
  if (value === null) return none2("ok");
  if (value.length > READER_THEMES_CHARS) return none2("unreadable");
  let json;
  try {
    json = JSON.parse(value);
  } catch {
    return none2("unreadable");
  }
  if (typeof json != "object" || json === null || Array.isArray(json)) return none2("unreadable");
  let record = json;
  if (Object.prototype.hasOwnProperty.call(record, "v") && record.v !== READER_THEMES_VERSION) return none2("newer");
  let keys = Object.keys(record).sort().join(","), raw = record.themes;
  if (keys !== "themes,v" || !Array.isArray(raw) || raw.length > READER_ENTRIES_MAX) return none2("unreadable");
  let verdicts = raw.map((entry) => typeof entry == "string" ? readThemeBlock(entry, base) : null), last = new Map();
  verdicts.forEach((v, at2) => {
    v?.ok === !0 && last.set(v.theme.name, at2);
  });
  let entries = [], themes = [], redo = [];
  return raw.forEach((entry, at2) => {
    let v = verdicts[at2];
    if (v?.ok === !0 && last.get(v.theme.name) !== at2) return;
    if (entries.push(entry), v?.ok === !0 && themes.length < READER_THEMES_MAX) {
      themes.push({ entry: v.theme.block, theme: v.theme });
      return;
    }
    let label = v == null ? void 0 : v.ok ? v.theme.label : v.label;
    redo.push({
      entry,
      ...label !== void 0 && isThemeLabel(label) ? { label } : {},
      code: v == null ? "theme-entry-invalid" : v.ok ? "themes-full" : v.issues[0]?.code ?? "theme-block-invalid"
    });
  }), { status: "ok", entries, themes, redo };
}
function readReaderThemes(base) {
  let value = readKey(THEMES_KEY);
  return value === void 0 ? none2("unavailable") : parseReaderThemes(value, base);
}
var sameEntry = (a, b) => JSON.stringify(a) === JSON.stringify(b);
function createThemeStore(delivered, base) {
  let reread = () => base === void 0 ? none2("unavailable") : readReaderThemes(base), reader = reread(), names = () => [...delivered.map((t2) => t2.name), ...reader.themes.map((t2) => t2.theme.name)], fallback = delivered[0]?.name ?? "", current2 = readThemeChoice(names()) ?? "", listeners = new Set(), tell = () => {
    for (let listener of [...listeners]) listener();
  }, refresh = () => {
    reader = reread(), names().includes(current2) || (current2 = fallback);
  }, save = (entries) => {
    if (base === void 0) return !1;
    let value = JSON.stringify({ v: READER_THEMES_VERSION, themes: entries });
    return value.length > READER_THEMES_CHARS || !writeKey(THEMES_KEY, value) ? !1 : (reader = parseReaderThemes(value, base), names().includes(current2) || (current2 = fallback, writeThemeChoice(current2)), !0);
  };
  return {
    current: () => current2,
    choose(name) {
      !names().includes(name) || name === current2 || (current2 = name, writeThemeChoice(name), tell());
    },
    subscribe(listener) {
      return listeners.add(listener), () => {
        listeners.delete(listener);
      };
    },
    list: () => [
      ...delivered.map((t2) => ({ name: t2.name, label: t2.label, origin: "delivered" })),
      ...reader.themes.map(({ theme: theme2 }) => ({ name: theme2.name, label: theme2.label, origin: "added" }))
    ],
    reader: () => reader,
    add(theme2) {
      if (refresh(), reader.status !== "ok")
        return tell(), reader.status;
      let same = reader.themes.find((t2) => t2.theme.name === theme2.name), entries = [...reader.entries];
      if (same === void 0) {
        if (reader.themes.length >= READER_THEMES_MAX || entries.length >= READER_ENTRIES_MAX)
          return tell(), "full";
        entries.push(theme2.block);
      } else
        entries[entries.findIndex((e) => e === same.entry)] = theme2.block;
      let written2 = save(entries);
      return tell(), written2 ? same === void 0 ? "added" : "replaced" : JSON.stringify({ v: READER_THEMES_VERSION, themes: entries }).length > READER_THEMES_CHARS ? "full" : "unavailable";
    },
    remove(name) {
      refresh();
      let found = reader.themes.find((t2) => t2.theme.name === name), done = reader.status === "ok" && found !== void 0 && save(reader.entries.filter((e) => e !== found.entry));
      return tell(), done;
    },
    removeRedo(entry) {
      refresh();
      let doomed = reader.redo.filter((r) => entry === void 0 || sameEntry(r.entry, entry)).map((r) => r.entry), done = reader.status === "ok" && doomed.length > 0 && save(reader.entries.filter((e) => !doomed.some((d) => sameEntry(d, e))));
      return tell(), done;
    },
    clear() {
      if (base === void 0) return !1;
      let done = save([]);
      return tell(), done;
    }
  };
}

var LIBRE_VERDICT_CACHE = 50, kept = new Map(), contextIds = new WeakMap(), nextContextId = 0;
function isFixed(context) {
  let { links, images } = context;
  return !Object.isFrozen(context) || !Object.isFrozen(links) || !Object.isFrozen(images) || links.mode === "sites" && !Object.isFrozen(links.sites) ? !1 : !(images instanceof Set) && !(images instanceof Map);
}
function frozen(verdict) {
  let stack = [verdict];
  for (let next = stack.pop(); next !== void 0; next = stack.pop())
    if (!(next instanceof Map || Object.isFrozen(next))) {
      Object.freeze(next);
      for (let value of Object.values(next)) typeof value == "object" && value !== null && stack.push(value);
    }
  return verdict;
}
function libreVerdict(body, context) {
  if (!isFixed(context) || body.length > LIBRE_FLOOR.bytes) return validateLibre(body, context);
  let id = contextIds.get(context);
  id === void 0 && (id = nextContextId++, contextIds.set(context, id));
  let key5 = `${id}\0${body}`, hit = kept.get(key5);
  if (hit !== void 0)
    return kept.delete(key5), kept.set(key5, hit), hit;
  let verdict = frozen(validateLibre(body, context));
  kept.set(key5, verdict);
  for (let oldest of kept.keys()) {
    if (kept.size <= LIBRE_VERDICT_CACHE) break;
    kept.delete(oldest);
  }
  return verdict;
}

var theme = {
  surface: "var(--surface-panel, #ffffff)",
  surfaceInset: "var(--affordance-subtle, #f4f4f5)",
  text: "var(--text-standard, #18181b)",
  textSubtle: "var(--text-subtle, #71717a)",
  border: "var(--border-standard, #e4e4e7)",
  danger: "var(--text-danger, #b91c1c)",
  link: "var(--text-link, #2563eb)",
  radius: "var(--radius-panel, 8px)",
  font: "var(--font-sans, system-ui, sans-serif)"
}, cardStyle = {
  margin: "4px 0",
  padding: "8px 12px",
  fontFamily: theme.font,
  fontSize: 13,
  color: theme.text,
  backgroundColor: theme.surface,
  borderWidth: 1,
  borderStyle: "solid",
  borderColor: theme.border,
  borderRadius: theme.radius
}, subtleStyle = { color: theme.textSubtle }, kindStyle = {
  flexShrink: 0,
  padding: "0 6px",
  fontSize: 11,
  fontWeight: 600,
  lineHeight: "18px",
  color: theme.link,
  borderWidth: 1,
  borderStyle: "solid",
  borderColor: theme.link,
  borderRadius: 999
}, messageTextStyle = {
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  unicodeBidi: "isolate",
  minWidth: 0
}, buttonStyle = {
  padding: "4px 8px",
  fontFamily: theme.font,
  fontSize: 12,
  color: theme.text,
  backgroundColor: theme.surfaceInset,
  borderWidth: 1,
  borderStyle: "solid",
  borderColor: theme.border,
  borderRadius: theme.radius,
  cursor: "pointer"
}, panelStyle = {
  padding: 12,
  fontFamily: theme.font,
  fontSize: 13,
  color: theme.text,
  backgroundColor: theme.surface
}, alertStyle = { margin: "8px 0", color: theme.danger };

var ACCESSORY_ID = "prisme-libre-open";
function createLibreAccessory(locale, context) {
  return function({ message, canOpen, open }) {
    let row3 = useMemo(() => message ? libreRow(message) : void 0, [message]), content = row3?.content, signer = row3?.signer, openable = useMemo(() => {
      if (content === void 0 || signer === void 0) return [];
      let kept2 = new Map();
      for (let block of extractBlocks(content).blocks) {
        if (block.kind !== "page") continue;
        let target = libreTarget(block.value.header.id, signer), current2 = kept2.get(target);
        (current2 === void 0 || block.value.header.version > current2.header.version) && kept2.set(target, block.value);
      }
      return [...kept2].flatMap(([target, page]) => libreVerdict(page.body, context).ok ? [{ title: page.header.title, target }] : []);
    }, [content, signer]).filter((p) => canOpen(p.target));
    if (openable.length === 0) return null;
    let lang = locale();
    return createElement(
      "div",
      { style: { display: "flex", gap: 6, flexWrap: "wrap" } },
      openable.map((p) => createElement(
        "button",
        { key: p.target, type: "button", style: buttonStyle, onClick: () => {
          open(p.target);
        } },
        t(lang, "message.open", { title: p.title })
      ))
    );
  };
}

var INVALID_AFTER_MS = 3e3, libreCardStyle = { ...cardStyle, borderLeftWidth: 4, borderLeftColor: theme.link };
function cardState(code, context) {
  let { page, issues } = parsePage(code.split(/\r\n|\n|\r/).join(`
`));
  if (!page) return { refusals: Math.max(1, Math.min(issues.length, LIBRE_FLOOR.issuesMax)) };
  let verdict = libreVerdict(page.body, context);
  return { header: page.header, refusals: verdict.ok ? 0 : verdict.issues.length };
}
function createLibreCard(locale, context, linkHint = () => !0) {
  return function({ code }) {
    let lang = locale(), { header, refusals } = useMemo(() => cardState(code, context), [code]), accepted2 = header !== void 0 && refusals === 0, [stale, setStale] = useState(null);
    useEffect(() => {
      if (accepted2) return;
      let timer = setTimeout(() => {
        setStale(code);
      }, INVALID_AFTER_MS);
      return () => {
        clearTimeout(timer);
      };
    }, [code, accepted2]);
    let kind = createElement("span", { style: kindStyle }, t(lang, "card.kind")), row3 = { display: "flex", gap: 8, alignItems: "baseline", minWidth: 0 };
    return accepted2 ? createElement(
      "div",
      { style: libreCardStyle },
      createElement(
        "div",
        { style: row3 },
        kind,
        createElement("strong", { style: messageTextStyle }, header.title),
        createElement("span", { style: subtleStyle }, t(lang, "card.version", { n: header.version }))
      ),
      linkHint() ? createElement("div", { style: { ...subtleStyle, marginTop: 4, fontSize: 12 } }, t(lang, "card.open")) : null
    ) : stale === code ? createElement(
      "div",
      { role: "alert", style: { ...libreCardStyle, borderColor: theme.danger } },
      createElement(
        "div",
        { style: row3 },
        kind,
        createElement(
          "strong",
          { style: { color: theme.danger, flexShrink: 0 } },
          refusals === 1 ? t(lang, "card.refused") : t(lang, "card.refusedCount", { n: refusals })
        ),
        header === void 0 ? null : createElement("span", { style: { ...subtleStyle, ...messageTextStyle } }, header.title)
      )
    ) : createElement(
      "div",
      { role: "status", style: { ...libreCardStyle, ...subtleStyle } },
      createElement("div", { style: row3 }, kind, createElement("span", null, t(lang, "card.pending")))
    );
  };
}

function shortKey(key5) {
  return key5.length <= 12 ? key5 : `${key5.slice(0, 8)}\u2026${key5.slice(-4)}`;
}
function formatDate(seconds, locale, now) {
  if (!Number.isFinite(seconds) || seconds > now + LIMITS.clockSkewSeconds) return;
  let date = new Date(seconds * 1e3);
  if (!Number.isNaN(date.getTime()))
    try {
      return new Intl.DateTimeFormat(locale, { dateStyle: "short", timeStyle: "short" }).format(date);
    } catch {
      return;
    }
}
function formatDataDate(at2, createdAt, locale) {
  let seconds = Math.min(at2, createdAt + LIMITS.clockSkewSeconds), date = new Date(seconds * 1e3);
  if (!(!Number.isFinite(seconds) || Number.isNaN(date.getTime())))
    try {
      return new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }).format(date);
    } catch {
      return;
    }
}

function dataLineState(code) {
  let block = readLibreData(`\`\`\`${LIBRE_DATA_LANG}
${code.replace(/\s+$/, "")}
\`\`\``);
  return block === null ? null : { id: block.id, count: Object.keys(block.data).length, at: block.at };
}
function createLibreDataLine(locale) {
  return function({ code }) {
    let lang = locale(), state = useMemo(() => dataLineState(code), [code]), row3 = { display: "flex", gap: 8, alignItems: "baseline", minWidth: 0, ...subtleStyle, fontSize: 12 }, kind = createElement("span", { style: kindStyle }, t(lang, "dataLine.kind"));
    if (state === null) return createElement("div", { role: "status", style: row3 }, kind, createElement("span", null, t(lang, "dataLine.unreadable")));
    let date = formatDataDate(state.at, Math.floor(Date.now() / 1e3), lang), count = state.count === 1 ? t(lang, "dataLine.countOne") : t(lang, "dataLine.count", { n: state.count });
    return createElement(
      "div",
      { style: row3 },
      kind,
      createElement("strong", { style: messageTextStyle }, state.id),
      createElement("span", null, count),
      date === void 0 ? null : createElement("span", null, date)
    );
  };
}

var ANSWER_SHEET = 'body[data-prisme-repondu] a[href^="#reponse-"]:not([data-prisme-choisi]):not([href="#reponse-actualiser"]){opacity:.45!important}a[data-prisme-choisi]{outline:2px solid currentColor!important;outline-offset:2px!important}', ANSWERED_ATTRIBUTE = "data-prisme-repondu", CHOSEN_ATTRIBUTE = "data-prisme-choisi";
function withAttribute(el, name, value) {
  let attrs = new Map(el.attrs);
  return attrs.set(name, value), attrs;
}
function isChosen(el, answered) {
  if (el.name !== "a" || el.svg) return !1;
  let href = el.attrs.get("href");
  return href !== void 0 && answerOf(href) === answered;
}
function marked(el, answered) {
  let children = null;
  for (let i = 0; i < el.children.length; i++) {
    let child = el.children[i];
    if (child === void 0 || child.kind !== "element") continue;
    let next = marked(child, answered);
    next !== child && (children ??= [...el.children], children[i] = next);
  }
  let chosen = isChosen(el, answered);
  return children === null && !chosen ? el : { ...el, attrs: chosen ? withAttribute(el, CHOSEN_ATTRIBUTE, "") : el.attrs, children: children ?? el.children };
}
function answerDocument(doc, view) {
  let { body } = doc, kept2 = body.children.filter((child) => child.kind !== "element" || !isOldReaderNotice(child, body)), answered = view.answered !== null && view.answered !== REFRESH_VALUE && answerValues(body).includes(view.answered) ? view.answered : null;
  if (answered === null)
    return kept2.length === body.children.length ? doc : { ...doc, body: { ...body, children: kept2 } };
  let stripped = kept2.length === body.children.length ? body : { ...body, children: kept2 }, inner = marked(stripped, answered);
  return { ...doc, body: { ...inner, attrs: withAttribute(inner, ANSWERED_ATTRIBUTE, answered) } };
}

var DATA_SHEET = "@keyframes prisme-modifie{from{outline:2px solid currentColor;outline-offset:2px}to{outline:2px solid transparent;outline-offset:2px}}:where([data-prisme-modifie]){animation:prisme-modifie 1.6s ease-out 1}@media (prefers-reduced-motion:reduce){:where([data-prisme-modifie]){animation:none}}";

var FRAME_POLICY = "default-src 'none'; style-src 'unsafe-inline'; img-src data:", FrameDocumentError = class extends Error {
  code;
  constructor(code, message) {
    super(message), this.name = "FrameDocumentError", this.code = code;
  }
}, HEAD_START = `<meta http-equiv="Content-Security-Policy" content="${FRAME_POLICY}"><base href="about:srcdoc"><meta charset="utf-8"><meta http-equiv="x-dns-prefetch-control" content="off">`, PACK4 = "pack:", HTML_ATTRIBUTE_NAME = /^[a-z][a-z0-9-]*$/, SVG_ATTRIBUTE_NAME = /^[A-Za-z][A-Za-z0-9-]*(:[a-z]+)?$/, invalid = (detail) => new FrameDocumentError("page-invalid", `the checked page holds what no check gives: ${detail}`), ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
function escaped(text2) {
  if (hasForbiddenChar(text2)) throw invalid("a character the check refuses");
  return text2.replace(/[&<>"']/g, (c) => ESCAPES[c] ?? c);
}
function styleSheet(text2) {
  if (hasForbiddenChar(text2) || !isRawStyleText(text2)) throw invalid("a style sheet that could leave its <style>");
  return `<style>${text2}</style>`;
}
var Writer = class {
  constructor(design) {
    this.design = design;
  }
  design;
  out = [];
  text() {
    return this.out.join("");
  }
  push(text2) {
    this.out.push(text2);
  }
  element(el, inSvg, depth) {
    if (depth > LIBRE_FLOOR.depth) throw invalid("a tree deeper than the floor");
    let { name } = el;
    if (el.svg !== (inSvg || name === "svg") || !(el.svg ? SVG_TAGS : HTML_TAGS).has(name))
      throw invalid(`the element ${JSON.stringify(name)} in this place`);
    if (this.open(el), !el.svg && HTML_VOID.has(name)) {
      if (el.children.length > 0) throw invalid(`content in a <${name}>`);
      return;
    }
    let first = el.children[0];
    if (name === "pre" && !el.svg && first?.kind === "text" && first.text.startsWith(`
`))
      throw invalid("a line feed right after <pre>");
    this.children(el, depth), this.out.push(`</${name}>`);
  }
  children(el, depth) {
    for (let child of el.children)
      child.kind === "text" ? this.out.push(escaped(child.text)) : this.element(child, el.svg, depth + 1);
  }
  open(el) {
    this.out.push(`<${el.name}`);
    for (let [attr, value] of el.attrs) {
      if (!(el.svg ? SVG_ATTRIBUTE_NAME : HTML_ATTRIBUTE_NAME).test(attr) || attr.toLowerCase().startsWith("on"))
        throw invalid(`the attribute ${JSON.stringify(attr)}`);
      let written2 = !el.svg && el.name === "img" && attr === "src" && value.startsWith(PACK4) ? this.packImage(value.slice(PACK4.length)) : value;
      this.out.push(` ${attr}="${escaped(written2)}"`);
    }
    this.out.push(">");
  }
  packImage(name) {
    let image = this.design.images.find((i) => i.name === name);
    if (image === void 0) throw new FrameDocumentError("image-unknown", `unknown pack image: ${name}`);
    return dataUrl(image);
  }
};
function buildFrameDocument(doc, design, scheme, options) {
  if (!isSafeTokens(design.tokens))
    throw new FrameDocumentError("design-invalid", "the design system tokens are refused by the check");
  for (let name of doc.htmlAttrs.keys())
    if (name !== "lang" && name !== "dir") throw invalid(`the attribute ${JSON.stringify(name)} on <html>`);
  let { body } = doc;
  if (body.name !== "body" || body.svg) throw invalid("a body that is not <body>");
  let writer = new Writer(design);
  writer.push("<!doctype html><html");
  for (let name of ["lang", "dir"]) {
    let value = doc.htmlAttrs.get(name);
    value !== void 0 && writer.push(` ${name}="${escaped(value)}"`);
  }
  writer.push(` data-theme="${scheme}"><head>${HEAD_START}<style>:root{color-scheme:${scheme}}</style>`), writer.push(styleSheet(design.tokens));
  for (let sheet of doc.styles) writer.push(styleSheet(sheet));
  return options?.answerSheet === !0 && writer.push(styleSheet(ANSWER_SHEET)), options?.dataSheet === !0 && writer.push(styleSheet(DATA_SHEET)), writer.push("</head>"), writer.open(body), writer.children(body, 1), writer.push("</body></html>"), writer.text();
}

function siteOf(link) {
  return link.port === null ? link.host : `${link.host}:${link.port}`;
}
var LINK_TEXT_MAX = 80, ELLIPSIS = "\u2026";
function isBlank2(u) {
  return u === 32 || u === 9 || u === 10 || u === 12 || u === 13 || u === 160 || u === 173 || u === 1564 || u === 5760 || u === 6158 || u >= 8192 && u <= 8207 || u >= 8232 && u <= 8239 || u === 8287 || u >= 8288 && u <= 8297 || u === 10240 || u === 12288 || u === 65279;
}
function textOf2(el) {
  let text2 = "";
  for (let child of el.children)
    child.kind === "text" ? text2 += child.text : child.svg && (child.name === "title" || child.name === "desc") || (text2 += textOf2(child));
  return text2;
}
function shown3(raw) {
  let text2 = "", blank = !1;
  for (let i = 0; i < raw.length; i++) {
    let u = raw.charCodeAt(i);
    if (isBlank2(u)) {
      blank = text2.length > 0;
      continue;
    }
    blank && (text2 += " "), blank = !1, text2 += raw.charAt(i);
  }
  if (text2.length <= LINK_TEXT_MAX) return text2;
  let cut = LINK_TEXT_MAX - 1, last = text2.charCodeAt(cut - 1);
  return last >= 55296 && last <= 56319 && cut--, text2.slice(0, cut) + ELLIPSIS;
}
function pageLinks(body, rule) {
  let links = [], seen = new Set(), more = 0, visit = (el) => {
    let href = el.name === "a" ? el.attrs.get("href") : void 0;
    if (href !== void 0 && !seen.has(href)) {
      let verdict = libreLinkVerdict(href, rule);
      if (verdict.ok && verdict.kind === "external")
        if (seen.add(href), links.length < LIBRE_FLOOR.linksListed) {
          let port = verdict.port === 443 ? null : verdict.port, link = { url: href, host: verdict.host, port, text: "" };
          links.push({ ...link, text: shown3(textOf2(el)) || siteOf(link) });
        } else
          more++;
    }
    for (let child of el.children) child.kind === "element" && visit(child);
  };
  return visit(body), { links, more };
}
function acceptedLinks(body, rule) {
  let links = [], visit = (el) => {
    let href = el.name === "a" ? el.attrs.get("href") : void 0;
    if (href !== void 0) {
      let verdict = libreLinkVerdict(href, rule);
      verdict.ok && verdict.kind === "external" && links.push({ url: href, host: verdict.host, port: verdict.port === 443 ? null : verdict.port });
    }
    for (let child of el.children) child.kind === "element" && visit(child);
  };
  return visit(body), links;
}

var NUMBER2 = "(\\d{1,3}(?:\\.\\d+)?)", ALPHA = "(\\d*\\.?\\d+%?)", RGB = new RegExp(`^rgba?\\(${NUMBER2}(?:, ?| )${NUMBER2}(?:, ?| )${NUMBER2}(?:(?:, ?| / )${ALPHA})?\\)$`);
function linear2(channel) {
  let c = channel / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}
function schemeOf(background, unread) {
  let match = RGB.exec(background.trim());
  if (match === null) return unread;
  let [r, g, b] = [match[1], match[2], match[3]].map(Number);
  if (r === void 0 || g === void 0 || b === void 0 || r > 255 || g > 255 || b > 255) return unread;
  let alpha = match[4];
  return alpha !== void 0 && Number.parseFloat(alpha) === 0 ? unread : 0.2126 * linear2(r) + 0.7152 * linear2(g) + 0.0722 * linear2(b) < 0.5 ? "dark" : "light";
}

function createFitter(deps) {
  let height = 0, steps = 0;
  return {
    fit() {
      for (; steps < 3; ) {
        let measured = deps.measure();
        if (!Number.isFinite(measured)) return;
        let next = Math.min(2e4, Math.max(160, Math.ceil(measured)));
        if (next === height) return;
        steps++, height = next, deps.apply(next);
      }
    },
    widthChanged() {
      steps = 0;
    },
    applied() {
      return height;
    }
  };
}

var NEW_WINDOW = { target: "_blank", rel: "noopener noreferrer" }, ZONE_SHARE_MAX = 0.25, ZONES_SHARE_MAX = 0.5, ZONE_LINKS_MAX = 200, ZONE_OPACITY_MIN = 0.5, ZONE_REREAD_MS = 250, LABEL_DWELL_MS = 400, HOST_SHOWN_MAX = 40, BAND_HEIGHT = 22, NO_ZONES = [];
function pairable(links) {
  return links.length > 0 && links.length <= ZONE_LINKS_MAX;
}
function sameTarget(a, b) {
  return a.anchor === b.anchor && a.url === b.url;
}
function externalAnchors(doc) {
  return [...doc.querySelectorAll("a[href]")].filter((a) => !(a.getAttribute("href") ?? "").startsWith("#"));
}
var XHTML = "http://www.w3.org/1999/xhtml";
function isHtmlAnchor(el) {
  return el.namespaceURI === XHTML && el.localName === "a";
}
function answerAnchors(doc) {
  return [...doc.querySelectorAll("a[href]")].filter(isHtmlAnchor).filter((a) => isAnswerHref(a.getAttribute("href") ?? ""));
}
function visibleEnough(anchor, view) {
  let own = view.getComputedStyle(anchor);
  if (own.visibility === "hidden" || own.visibility === "collapse" || own.pointerEvents === "none") return !1;
  let opacity = 1;
  for (let el = anchor; el !== null; el = el.parentElement) {
    let value = view.getComputedStyle(el).opacity, n = value === "" ? 1 : Number(value);
    if (!Number.isFinite(n)) return !1;
    opacity *= n;
  }
  return opacity >= ZONE_OPACITY_MIN;
}
function computeZones(doc, links, windowHeight, anchorsOf) {
  if (!pairable(links)) return [];
  let anchors = anchorsOf === void 0 ? externalAnchors(doc) : anchorsOf(doc);
  if (anchors.length !== links.length) return [];
  for (let i = 0; i < links.length; i++) if (anchors[i]?.getAttribute("href") !== links[i]?.url) return [];
  let root = doc.documentElement, viewWidth = root.clientWidth, viewHeight = root.clientHeight, surface = viewWidth * viewHeight, view = doc.defaultView;
  if (!(surface > 0) || !(windowHeight > 0) || typeof doc.elementFromPoint != "function" || view === null || typeof view.getComputedStyle != "function") return [];
  let visible = Math.min(surface, viewWidth * windowHeight), zones = [], total = 0;
  return links.forEach((link, i) => {
    let anchor = anchors[i];
    if (anchor === void 0 || !visibleEnough(anchor, view)) return;
    let site = siteOf(link), rects = [], covered = 0;
    for (let rect of anchor.getClientRects()) {
      let left = Math.round(Math.max(0, rect.left)), top = Math.round(Math.max(0, rect.top)), width = Math.round(Math.min(viewWidth, rect.right)) - left, height = Math.round(Math.min(viewHeight, rect.bottom)) - top;
      width > 0 && height > 0 && (covered += width * height, rects.push({ anchor, url: link.url, site, left, top, width, height }));
    }
    if (!(covered > ZONE_SHARE_MAX * visible))
      for (let zone of rects) {
        let hit = doc.elementFromPoint(zone.left + zone.width / 2, zone.top + zone.height / 2);
        hit !== null && anchor.contains(hit) && (zones.push(zone), total += zone.width * zone.height);
      }
  }), total > ZONES_SHARE_MAX * surface ? [] : zones;
}
function sameZones(a, b) {
  return a.length !== b.length ? !1 : a.every((zone, i) => {
    let other = b[i];
    return other !== void 0 && sameTarget(zone, other) && zone.site === other.site && zone.left === other.left && zone.top === other.top && zone.width === other.width && zone.height === other.height;
  });
}
function keepShown(shown4, zones) {
  return shown4 !== null && zones.some((zone) => sameTarget(zone, shown4)) ? shown4 : null;
}
function frameViewSurface(frame) {
  let root = frame.contentDocument?.documentElement;
  return root == null ? 0 : root.clientWidth * root.clientHeight;
}
function areaOf(zones) {
  return zones.reduce((sum, zone) => sum + zone.width * zone.height, 0);
}
function openAnswerZones(zones, slots, anchors) {
  return zones.filter((zone) => slots[anchors.indexOf(zone.anchor)]?.open === !0);
}
function answerZonesUnderCap(links, answers, surface) {
  return answers.length > 0 && areaOf(links) + areaOf(answers) <= ZONES_SHARE_MAX * surface ? answers : NO_ZONES;
}
function clickAllowed(frame, zone, shown4, point, now) {
  if (frame === null || shown4 === null || !sameTarget(shown4, zone) || !(now - shown4.since >= LABEL_DWELL_MS)) return !1;
  let doc = frame.contentDocument;
  if (doc === null || zone.anchor.ownerDocument !== doc || zone.anchor.getAttribute("href") !== zone.url || typeof doc.elementFromPoint != "function") return !1;
  let box = frame.getBoundingClientRect(), hit = doc.elementFromPoint(point.clientX - box.left - frame.clientLeft, point.clientY - box.top - frame.clientTop);
  return hit !== null && zone.anchor.contains(hit);
}
function trackZones(frame, deps) {
  let { links, onZones } = deps;
  if (!pairable(links)) return { refresh: () => {
  }, dispose: () => {
  } };
  let parent = frame.ownerDocument, disposed = !1, last = NO_ZONES, observed = null, timer = null, Observer = typeof MutationObserver == "function" ? MutationObserver : null, emit = (next) => {
    sameZones(next, last) || (last = next, onZones(next));
  }, schedule = () => {
    disposed || timer !== null || (timer = globalThis.setTimeout(() => {
      timer = null, refresh();
    }, deps.every ?? ZONE_REREAD_MS));
  }, refresh = () => {
    if (disposed) return;
    let doc = frame.contentDocument;
    if (doc !== observed && (observed !== null && observer?.disconnect(), observed = doc, doc !== null && observer?.observe(doc, { subtree: !0, childList: !0, attributes: !0, characterData: !0 })), doc === null) {
      emit(NO_ZONES), schedule();
      return;
    }
    if (parent.visibilityState === "hidden" || frame.clientWidth === 0) return;
    let next = computeZones(doc, links, parent.defaultView?.innerHeight ?? 0, deps.anchorsOf);
    emit(next.length === 0 ? NO_ZONES : next), schedule();
  }, observer = Observer === null ? null : new Observer(refresh);
  return parent.addEventListener("visibilitychange", refresh), schedule(), {
    refresh,
    dispose: () => {
      disposed = !0, timer !== null && globalThis.clearTimeout(timer), timer = null, parent.removeEventListener("visibilitychange", refresh), observer?.disconnect(), observed = null;
    }
  };
}
function cutStart(site, max = HOST_SHOWN_MAX) {
  let chars = [...site];
  return chars.length <= max ? site : `\u2026${chars.slice(chars.length - (max - 1)).join("")}`;
}
function LinkBand({ shown: shown4, label, hidden = !1 }) {
  return createElement(
    "div",
    { "aria-hidden": "true", "data-band": "", style: {
      ...hidden ? { visibility: "hidden" } : {},
      position: "sticky",
      top: 0,
      zIndex: 2,
      display: "flex",
      justifyContent: "flex-end",
      alignItems: "center",
      height: BAND_HEIGHT,
      boxSizing: "border-box",
      padding: "0 6px",
      overflow: "hidden",
      whiteSpace: "nowrap",
      fontFamily: theme.font,
      fontSize: 12,
      lineHeight: `${BAND_HEIGHT}px`,
      color: theme.text,
      backgroundColor: theme.surface
    } },
    shown4 === null ? null : createElement(
      "span",
      { style: { flexShrink: 0, marginRight: "auto", unicodeBidi: "isolate" } },
      label(cutStart(shown4.site))
    )
  );
}
function ZoneLayer({ zones, inset, onPoint, onLeave, allow }) {
  let ids = useRef({ map: new WeakMap(), next: 0 }), idOf = (anchor) => {
    let known = ids.current.map.get(anchor);
    if (known !== void 0) return known;
    let id = ids.current.next++;
    return ids.current.map.set(anchor, id), id;
  }, ordinals = new Map();
  return createElement(
    "div",
    { style: {
      position: "absolute",
      top: inset,
      left: inset,
      right: inset,
      bottom: inset,
      overflow: "hidden",
      pointerEvents: "none"
    } },
    zones.map((zone) => {
      let ordinal = ordinals.get(zone.anchor) ?? 0;
      ordinals.set(zone.anchor, ordinal + 1);
      let guard = (event) => {
        allow(zone, event) || event.preventDefault();
      }, refuse = (event) => {
        event.preventDefault();
      };
      return createElement("a", {
        key: `${idOf(zone.anchor)} ${ordinal} ${zone.url}`,
        href: zone.url,
        ...NEW_WINDOW,
        tabIndex: -1,
        "aria-hidden": "true",
        onMouseEnter: () => {
          onPoint(zone);
        },
        onMouseMove: () => {
          onPoint(zone);
        },
        onMouseLeave: onLeave,
        onFocus: () => {
          onPoint(zone);
        },
        onBlur: onLeave,
        onClick: guard,
        onAuxClick: guard,
        onContextMenu: refuse,
        onDragStart: refuse,
        style: {
          position: "absolute",
          display: "block",
          left: zone.left,
          top: zone.top,
          width: zone.width,
          height: zone.height,
          pointerEvents: "auto",
          cursor: "pointer",
          backgroundColor: "transparent"
        }
      });
    })
  );
}
function AnswerLayer({ zones, inset, onPoint, onLeave, allow, onAnswer }) {
  let ids = useRef({ map: new WeakMap(), next: 0 }), idOf = (anchor) => {
    let known = ids.current.map.get(anchor);
    if (known !== void 0) return known;
    let id = ids.current.next++;
    return ids.current.map.set(anchor, id), id;
  }, ordinals = new Map();
  return createElement(
    "div",
    { style: {
      position: "absolute",
      top: inset,
      left: inset,
      right: inset,
      bottom: inset,
      overflow: "hidden",
      pointerEvents: "none"
    } },
    zones.map((zone) => {
      let ordinal = ordinals.get(zone.anchor) ?? 0;
      ordinals.set(zone.anchor, ordinal + 1);
      let refuse = (event) => {
        event.preventDefault();
      };
      return createElement("div", {
        key: `${idOf(zone.anchor)} ${ordinal} ${zone.url}`,
        "aria-hidden": "true",
        "data-answer": zone.site,
        onMouseEnter: () => {
          onPoint(zone);
        },
        onMouseMove: () => {
          onPoint(zone);
        },
        onMouseLeave: onLeave,
        onClick: (event) => {
          allow(zone, event) && onAnswer(zone.site);
        },
        onContextMenu: refuse,
        onDragStart: refuse,
        style: {
          position: "absolute",
          display: "block",
          left: zone.left,
          top: zone.top,
          width: zone.width,
          height: zone.height,
          pointerEvents: "auto",
          cursor: "pointer",
          backgroundColor: "transparent"
        }
      });
    })
  );
}

var FRAME_SANDBOX = "allow-same-origin", FRAME_BORDER = 1, BORDER_COLOR = theme.textSubtle, NO_LINKS = [], NO_ANSWERS = [];
function showsAnswer(shown4) {
  return shown4 !== null && isAnswerHref(shown4.url);
}
function answersKey(answers) {
  return JSON.stringify(answers.map((slot) => [slot.value, slot.open]));
}
function attachFrame(frame, deps) {
  let { witness, fonts, fitter, onLayout } = deps, disposed = !1, loads = 0, width = null, added = [], removeFaces = () => {
    for (let { set: set2, face } of added) set2.delete(face);
    added = [];
  }, onLoad = () => {
    if (disposed) return;
    let load = ++loads;
    removeFaces(), fitter.widthChanged(), fitter.fit(), onLayout?.();
    let win = frame.contentWindow, set2 = frame.contentDocument?.fonts, FrameFontFace = win?.FontFace;
    if (fonts.length === 0 || set2 === void 0 || FrameFontFace === void 0) return;
    let faces = fonts.map((font) => {
      let face = new FrameFontFace(font.family, new Uint8Array(font.bytes), { weight: font.weight, style: font.style });
      return set2.add(face), added.push({ set: set2, face }), face;
    });
    Promise.allSettled(faces.map((face) => face.load())).then(() => {
      disposed || load !== loads || faces.some((face) => face.status === "loaded") && (fitter.fit(), onLayout?.());
    });
  }, observer = typeof ResizeObserver == "function" ? new ResizeObserver((entries) => {
    let entry = entries[entries.length - 1];
    if (disposed || entry === void 0) return;
    let next = entry.contentRect.width;
    if (width === null || next === width) {
      width = next;
      return;
    }
    width = next, loads !== 0 && (fitter.widthChanged(), fitter.fit(), onLayout?.());
  }) : null;
  return frame.addEventListener("load", onLoad), observer?.observe(witness), () => {
    disposed = !0, observer?.disconnect(), frame.removeEventListener("load", onLoad), removeFaces();
  };
}
function ClosedFrame(props) {
  let {
    html,
    title,
    fonts,
    links = NO_LINKS,
    linkLabel,
    answers = NO_ANSWERS,
    answerLabel,
    onAnswer,
    keepBand = !1
  } = props, ref = useRef(null), witnessRef = useRef(null), tracker = useRef(null), tracked = useRef(null), [zones, setZones] = useState(NO_ZONES), answerTracker = useRef(null), answersTracked = useRef(null), [answerZones, setAnswerZones] = useState(NO_ZONES), measured = useRef(
    { links: NO_ZONES, answers: NO_ZONES, surface: 0 }
  ), [shown4, setShown] = useState(null), active = onAnswer === void 0 ? NO_ANSWERS : answers, key5 = answersKey(active), slots = useMemo(() => active.map(({ value, open }) => ({ value, open })), [key5]), settle = (frame) => {
    let m = measured.current;
    m.surface = frameViewSurface(frame);
    let posed = answerZonesUnderCap(m.links, m.answers, m.surface);
    setAnswerZones((prev) => sameZones(prev, posed) ? prev : posed), setShown((prev) => showsAnswer(prev) ? keepShown(prev, posed) : prev);
  };
  useLayoutEffect(() => {
    let frame = ref.current;
    if (frame === null) return;
    let zoneTracker = trackZones(frame, { links, onZones: (next) => {
      measured.current.links = next, setZones(next), setShown((prev) => showsAnswer(prev) ? prev : keepShown(prev, next)), settle(frame);
    } });
    return tracker.current = zoneTracker, tracked.current === html && zoneTracker.refresh(), tracked.current = html, () => {
      zoneTracker.dispose(), tracker.current === zoneTracker && (tracker.current = null), measured.current.links = NO_ZONES, setZones(NO_ZONES), setShown((prev) => showsAnswer(prev) ? prev : null), settle(frame);
    };
  }, [html, links]), useLayoutEffect(() => {
    let frame = ref.current;
    if (frame === null) return;
    let targets = slots.map((slot) => ({ url: `#reponse-${slot.value}`, host: slot.value, port: null })), zoneTracker = trackZones(frame, { links: targets, anchorsOf: answerAnchors, onZones: (next) => {
      let doc = next[0]?.anchor.ownerDocument, anchors = doc === void 0 ? [] : answerAnchors(doc), open = openAnswerZones(next, slots, anchors);
      measured.current.answers = open.length === 0 ? NO_ZONES : open, settle(frame);
    } });
    return answerTracker.current = zoneTracker, answersTracked.current === html && zoneTracker.refresh(), answersTracked.current = html, () => {
      zoneTracker.dispose(), answerTracker.current === zoneTracker && (answerTracker.current = null), measured.current.answers = NO_ZONES, setAnswerZones(NO_ZONES), setShown((prev) => showsAnswer(prev) ? null : prev);
    };
  }, [html, slots]);
  let point = (zone) => {
    setShown((prev) => prev !== null && sameTarget(prev, zone) ? prev : { anchor: zone.anchor, url: zone.url, site: zone.site, since: Date.now() });
  };
  useLayoutEffect(() => {
    let frame = ref.current, witness = witnessRef.current;
    if (frame === null || witness === null) return;
    let fitter = createFitter({
      measure: () => {
        let root = frame.contentDocument?.documentElement;
        return root == null ? Number.NaN : root.scrollHeight > root.clientHeight ? root.scrollHeight : Math.ceil(root.getBoundingClientRect().height);
      },
      apply: (height) => {
        frame.style.height = `${height + 2 * FRAME_BORDER}px`;
      }
    });
    return attachFrame(frame, { witness, fonts, fitter, onLayout: () => {
      tracker.current?.refresh(), answerTracker.current?.refresh(), settle(frame);
    } });
  }, [html]);
  let label = (site) => showsAnswer(shown4) ? (answerLabel ?? ((value) => value))(site) : (linkLabel ?? ((host) => host))(site), allow = (zone, event) => clickAllowed(ref.current, zone, shown4, event, Date.now()), banded = pairable(links) || slots.length > 0;
  return createElement(
    "div",
    null,
    banded || keepBand ? createElement(LinkBand, { shown: shown4, label, hidden: !banded }) : null,
    createElement(
      "div",
      { style: { position: "relative" } },
      createElement("div", { ref: witnessRef, style: { height: 0, width: "100%" } }),
      createElement("iframe", {
        ref,
        sandbox: FRAME_SANDBOX,
        srcDoc: html,
        title,
        referrerPolicy: "no-referrer",
        style: {
          display: "block",
          boxSizing: "border-box",
          width: "100%",
          height: 160 + 2 * FRAME_BORDER,
          borderWidth: FRAME_BORDER,
          borderStyle: "solid",
          borderColor: BORDER_COLOR
        }
      }),
      zones.length === 0 ? null : createElement(ZoneLayer, {
        zones,
        inset: FRAME_BORDER,
        onPoint: point,
        onLeave: () => {
          setShown(null);
        },
        allow
      }),
      answerZones.length === 0 || onAnswer === void 0 ? null : createElement(AnswerLayer, {
        zones: answerZones,
        inset: FRAME_BORDER,
        onPoint: point,
        onLeave: () => {
          setShown(null);
        },
        allow,
        onAnswer
      })
    )
  );
}

var VIGNETTE_WIDTH = 320, preview;
function previewDocument() {
  if (preview === void 0) {
    let verdict = validateLibre(PREVIEW_BODY, LIBRE_DEFAULT_CONTEXT);
    preview = verdict.ok ? verdict.document : null;
  }
  return preview;
}
function useScheme(ref) {
  let [scheme, setScheme] = useState(null);
  return useLayoutEffect(() => {
    let el = ref.current, view = el?.ownerDocument.defaultView, prefersDark = typeof view?.matchMedia == "function" && view.matchMedia("(prefers-color-scheme: dark)").matches;
    setScheme(schemeOf(el && view ? view.getComputedStyle(el).backgroundColor : "", prefersDark ? "dark" : "light"));
  }, []), scheme;
}
function useStore(store) {
  let [, setTick] = useState(0);
  useEffect(() => store?.subscribe(() => {
    setTick((n) => n + 1);
  }), [store]);
}
function designOf(design, base, store, name) {
  let added = store?.reader().themes.find((t2) => t2.theme.name === name);
  return added !== void 0 && base !== null ? readerDesign(design, base, added.theme) : themed(design, name);
}
function ThemeVignette({ design, title, scheme }) {
  let doc = previewDocument(), html = useMemo(() => {
    if (doc === null) return null;
    try {
      return buildFrameDocument(doc, design, scheme);
    } catch {
      return null;
    }
  }, [doc, design, scheme]);
  return html === null ? null : createElement("div", { style: { maxWidth: VIGNETTE_WIDTH } }, createElement(ClosedFrame, { html, title, fonts: design.fonts }));
}
var themeCardStyle = { ...cardStyle, borderLeftWidth: 4, borderLeftColor: theme.link }, row = { display: "flex", gap: 8, alignItems: "baseline", minWidth: 0 };
function createThemeCard(locale, design, base) {
  return function({ code }) {
    let lang = locale(), root = useRef(null), scheme = useScheme(root), verdict = useMemo(() => readThemeBlock(blockCode(code), base), [code]), [stale, setStale] = useState(null);
    useEffect(() => {
      if (verdict.ok) return;
      let timer = setTimeout(() => {
        setStale(code);
      }, INVALID_AFTER_MS);
      return () => {
        clearTimeout(timer);
      };
    }, [code, verdict.ok]);
    let kind = createElement("span", { style: kindStyle }, t(lang, "theme.kind"));
    if (verdict.ok && design !== null && base !== null) {
      let label = verdict.theme.label;
      return createElement(
        "div",
        { ref: root, style: themeCardStyle },
        createElement("div", { style: row }, kind, createElement("strong", { style: messageTextStyle }, t(lang, "theme.proposed", { label }))),
        scheme === null ? null : createElement(
          "div",
          { style: { marginTop: 8 } },
          createElement(ThemeVignette, {
            design: readerDesign(design, base, verdict.theme),
            scheme,
            title: t(lang, "gallery.frameTitle", { label })
          })
        ),
        createElement("div", { style: { ...subtleStyle, marginTop: 6, fontSize: 12 } }, t(lang, "theme.howToAdd"))
      );
    }
    if (!verdict.ok && stale === code) {
      let n = verdict.issues.length;
      return createElement(
        "div",
        { ref: root, role: "alert", style: { ...themeCardStyle, borderColor: theme.danger } },
        createElement(
          "div",
          { style: row },
          kind,
          createElement(
            "strong",
            { style: { color: theme.danger, flexShrink: 0 } },
            n === 1 ? t(lang, "theme.refused") : t(lang, "theme.refusedCount", { n })
          ),
          verdict.label === void 0 ? null : createElement("span", { style: { ...subtleStyle, ...messageTextStyle } }, verdict.label)
        ),
        createElement("ul", { style: { ...alertStyle, margin: "6px 0 0", paddingLeft: 16 } }, verdict.issues.map((issue2, i) => createElement("li", { key: i }, createElement("code", null, issue2.code), t(lang, "panel.separator"), issue2.message)))
      );
    }
    return createElement(
      "div",
      { ref: root, role: "status", style: { ...themeCardStyle, ...subtleStyle } },
      createElement("div", { style: row }, kind, createElement("span", null, t(lang, "card.pending")))
    );
  };
}
function createThemesCard(locale) {
  return function({ code }) {
    let lang = locale(), ok = readThemesBlock(blockCode(code)) !== null;
    return createElement(
      "div",
      { style: themeCardStyle },
      createElement(
        "div",
        { style: row },
        createElement("span", { style: kindStyle }, t(lang, "themes.kind")),
        createElement("strong", { style: messageTextStyle }, t(lang, "gallery.title"))
      ),
      ok ? createElement("div", { style: { ...subtleStyle, marginTop: 4, fontSize: 12 } }, t(lang, "themes.card")) : null
    );
  };
}

var PANEL_ID = "prisme-libre", MAX_PAGES2 = 10, NO_DESIGN = { tokens: "", fonts: [], images: [] }, NO_TARGETS = [], NO_VALUES = [], ANSWER_RECHECK_MS = 1e3, DATA_REDRAW_MS = 1e3, DATA_DETAILS_MAX = 20, DATA_LINE_HEIGHT = 18, LINE_GAP = 4, ABOVE_FRAME_HEIGHT = 2 * (DATA_LINE_HEIGHT + LINE_GAP), subtle = { ...subtleStyle, fontSize: 12 };
function draw(doc, design, scheme, sheets) {
  let options = sheets.answerSheet || sheets.dataSheet ? sheets : void 0;
  try {
    if (design !== null)
      try {
        return { ok: !0, html: buildFrameDocument(doc, design, scheme, options), fonts: design.fonts, design: !0 };
      } catch (error) {
        if (!(error instanceof FrameDocumentError) || error.code !== "design-invalid") throw error;
      }
    return { ok: !0, html: buildFrameDocument(doc, NO_DESIGN, scheme, options), fonts: [], design: !1 };
  } catch (error) {
    return error instanceof FrameDocumentError || console.error("prisme-libre: frame document failed", error), { ok: !1, code: error instanceof FrameDocumentError ? error.code : "page-invalid" };
  }
}
function LinkList({ links, more, lang }) {
  return links.length === 0 ? null : createElement(
    "section",
    { style: { marginTop: 12 } },
    createElement("hr", { style: { margin: "0 0 8px", border: 0, borderTopWidth: 2, borderTopStyle: "solid", borderTopColor: theme.border } }),
    createElement("div", { style: { fontWeight: 600, margin: "0 0 6px" } }, t(lang, "panel.links")),
    createElement(
      "ul",
      { style: { margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 4 } },
      links.map((link) => createElement(
        "li",
        {
          key: link.url,
          style: { display: "flex", flexWrap: "wrap", alignItems: "baseline", columnGap: 6, minWidth: 0 }
        },
        createElement("span", { style: { ...messageTextStyle, color: theme.text, fontWeight: 600 } }, siteOf(link)),
        createElement("span", { style: { ...subtle, ...messageTextStyle } }, `\xAB ${link.text} \xBB`),
        createElement("a", {
          href: link.url,
          ...NEW_WINDOW,
          style: { color: theme.link },
          "aria-label": t(lang, "panel.openHost", { host: siteOf(link) })
        }, t(lang, "panel.open"))
      ))
    ),
    more > 0 ? createElement(
      "div",
      { style: { ...subtle, marginTop: 4 } },
      more === 1 ? t(lang, "panel.linkMore") : t(lang, "panel.linksMore", { n: more })
    ) : null
  );
}
function useAnswers(answers) {
  let [, setTick] = useState(0);
  useEffect(() => answers?.subscribe(() => {
    setTick((n) => n + 1);
  }), [answers]);
}
function useRecheck(pending) {
  let [, setTick] = useState(0);
  useEffect(() => {
    if (!pending) return;
    let timer = setInterval(() => {
      setTick((n) => n + 1);
    }, ANSWER_RECHECK_MS);
    return () => {
      clearInterval(timer);
    };
  }, [pending]);
}
var pickId = (pick) => pick?.message.id ?? null;
function useDataDrawing(store, page) {
  let [drawing, setDrawing] = useState(() => ({ choice: store?.choice(page, Date.now()) ?? null, drawnAt: Date.now() })), shown4 = useRef(drawing);
  return shown4.current = drawing, useEffect(() => {
    if (store === void 0) return;
    let timer = null, lastMs = (shown4.current.choice?.current ?? null) !== null ? shown4.current.drawnAt : null, redraw = () => {
      timer = null;
      let nowMs = Date.now(), choice = store.choice(page, nowMs), before = shown4.current.choice;
      pickId(choice.current) === pickId(before?.current ?? null) && pickId(choice.previous) === pickId(before?.previous ?? null) || (choice.current !== null && (lastMs = nowMs), setDrawing({ choice, drawnAt: nowMs }));
    }, wake = () => {
      if (timer !== null) return;
      let wait = lastMs === null ? 0 : lastMs + DATA_REDRAW_MS - Date.now();
      wait <= 0 ? redraw() : timer = setTimeout(redraw, wait);
    }, unsubscribe = store.subscribe(wake, page);
    return redraw(), () => {
      unsubscribe(), timer !== null && clearTimeout(timer);
    };
  }, [store, page]), drawing;
}
var reasonKey = (reason) => `data.reason.${reason}`;
function DataLine({ applied: applied2, at: at2, createdAt, lang }) {
  let separator = t(lang, "panel.separator"), n = applied2.applied, m = applied2.ignored.length, text2 = [
    t(lang, "data.line", { date: formatDataDate(at2, createdAt, lang) ?? t(lang, "value.missing") }),
    n === 1 ? t(lang, "data.changedOne") : t(lang, "data.changed", { n }),
    ...m === 0 ? [] : [m === 1 ? t(lang, "data.ignoredOne") : t(lang, "data.ignored", { n: m })]
  ].join(separator), oneLine = {
    display: "block",
    width: "100%",
    lineHeight: `${String(DATA_LINE_HEIGHT)}px`,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis"
  }, [open, setOpen] = useState(!1), listId = useId();
  if (m === 0)
    return createElement(
      "div",
      { role: "status", "data-data-status": "", style: subtle },
      createElement("span", { "data-data-text": "", title: text2, style: oneLine }, text2)
    );
  let shownItems = applied2.ignored.slice(0, DATA_DETAILS_MAX);
  return createElement(
    "div",
    { role: "status", "data-data-status": "", style: subtle },
    createElement("button", {
      type: "button",
      "aria-expanded": open,
      "aria-controls": listId,
      "data-data-text": "",
      title: text2,
      onClick: () => {
        setOpen((o) => !o);
      },
      style: {
        ...oneLine,
        font: "inherit",
        color: "inherit",
        background: "none",
        border: 0,
        padding: 0,
        cursor: "pointer",
        textAlign: "left"
      }
    }, text2),
    createElement(
      "ul",
      { id: listId, hidden: !open, style: {
        position: "absolute",
        top: "100%",
        left: 0,
        right: 0,
        zIndex: 2,
        margin: "4px 0 0",
        padding: "6px 8px 6px 24px",
        maxHeight: 240,
        overflowY: "auto",
        backgroundColor: theme.surface,
        borderWidth: 1,
        borderStyle: "solid",
        borderColor: theme.border,
        borderRadius: theme.radius
      } },
      shownItems.map((item, i) => createElement(
        "li",
        { key: i, style: messageTextStyle },
        t(lang, "data.detail", { key: item.key, reason: t(lang, reasonKey(item.reason)) })
      )),
      m > DATA_DETAILS_MAX ? createElement("li", { key: "more" }, t(lang, "data.more", { n: m - DATA_DETAILS_MAX })) : null
    )
  );
}
function isLivePage(places) {
  return places.keys.size > 0 || places.rows.size > 0;
}
function answerView(o) {
  let { values, answers, page, viewer, expected, lang, drawnData } = o;
  if (answers === void 0 || values.length === 0) return { slots: void 0, line: null, pending: !1, answered: null };
  if (viewer === void 0) return { slots: void 0, line: t(lang, "answer.signIn"), pending: !0, answered: null };
  let decision = answers.decision(page), answered = decision !== void 0 && decision.status !== "failed" ? decision.value : null;
  if (expected !== void 0 && expected.toLowerCase() !== viewer.toLowerCase())
    return { slots: void 0, line: t(lang, "answer.expected", { key: shortKey(expected) }), pending: !1, answered };
  let latest2 = answers.latest(page), refreshLocked = answers.refreshLocked(page, Date.now(), drawnData), slots = values.map((value) => ({ value, open: value === REFRESH_VALUE ? !refreshLocked : answered === null })), line = null;
  latest2?.status === "sending" ? line = t(lang, "answer.sending", { value: latest2.value }) : latest2?.status === "sent" ? line = t(lang, "answer.sent", { value: latest2.value, version: page.version }) : latest2?.status === "failed" && (line = t(lang, "answer.failed", { value: latest2.value }));
  let pending = refreshLocked || decision?.status === "sending" || latest2?.status === "sending";
  return { slots: slots.some((slot) => slot.open) ? slots : void 0, line, pending, answered };
}
function useTheme(themes) {
  let [, setTick] = useState(0);
  return useEffect(() => themes?.subscribe(() => {
    setTick((n) => n + 1);
  }), [themes]), themes?.current();
}
function ThemeSelect({ themes, current: current2, lang, openGallery }) {
  if (themes === void 0) return null;
  let list = themes.list(), group = (origin, key5) => {
    let items = list.filter((item) => item.origin === origin);
    return items.length === 0 ? null : createElement(
      "optgroup",
      { key: origin, label: t(lang, key5) },
      items.map((item) => createElement("option", { key: item.name, value: item.name }, item.label))
    );
  };
  return createElement(
    "span",
    { style: { display: "inline-flex", flexWrap: "wrap", alignItems: "center", gap: 6 } },
    list.length < 2 ? null : createElement(
      "select",
      {
        "aria-label": t(lang, "panel.theme"),
        value: current2,
        onChange: (event) => {
          themes.choose(event.target.value);
        },
        style: {
          fontFamily: theme.font,
          fontSize: 12,
          color: theme.text,
          backgroundColor: theme.surfaceInset,
          borderWidth: 1,
          borderStyle: "solid",
          borderColor: theme.border,
          borderRadius: theme.radius,
          padding: "1px 4px"
        }
      },
      group("delivered", "panel.groupDelivered"),
      group("added", "panel.groupAdded")
    ),
    createElement("button", { type: "button", style: buttonStyle, onClick: openGallery }, t(lang, "panel.gallery"))
  );
}
function LibrePageView(props) {
  let { entry, lang, now, shared, openFailed, design, context, themes, base, openGallery, answers, viewer, data } = props, { owner, page } = entry, { header, body, bodyLine } = page.value, root = useRef(null), [scheme, setScheme] = useState(null);
  useLayoutEffect(() => {
    let el = root.current, view2 = el?.ownerDocument.defaultView, prefersDark = typeof view2?.matchMedia == "function" && view2.matchMedia("(prefers-color-scheme: dark)").matches;
    setScheme(schemeOf(el && view2 ? view2.getComputedStyle(el).backgroundColor : "", prefersDark ? "dark" : "light"));
  }, []);
  let verdict = useMemo(() => libreVerdict(body, context), [body, context]), values = useMemo(
    () => verdict.ok && answers !== void 0 ? answerValues(verdict.document.body) : NO_VALUES,
    [verdict, answers]
  ), withAnswers = values.length > 0;
  useAnswers(answers);
  let answerPage = useMemo(() => ({
    channelId: entry.channelId,
    owner,
    id: entry.id,
    version: header.version,
    eventId: page.eventId
  }), [entry.channelId, owner, entry.id, header.version, page.eventId]), dataPage = useMemo(() => ({
    channelId: entry.channelId,
    signer: owner,
    id: entry.id,
    eventId: page.eventId,
    createdAt: page.createdAt
  }), [entry.channelId, owner, entry.id, page.eventId, page.createdAt]), live = useMemo(
    () => data !== void 0 && verdict.ok && isLivePage(dataPlaces(verdict.document.body)),
    [data, verdict]
  ), dataDrawing = useDataDrawing(live ? data : void 0, dataPage), dataCurrent = dataDrawing.choice?.current ?? null, dataPrevious = dataDrawing.choice?.previous ?? null, drawnData = pickId(dataCurrent), dataApplied = useMemo(
    () => verdict.ok && dataCurrent !== null ? applyLibreData(verdict.document, dataCurrent.block.data, dataPrevious?.block.data ?? null, context) : null,
    [verdict, drawnData, pickId(dataPrevious), context]
  ), view = answerView({ values, answers, page: answerPage, viewer: viewer(), expected: header.for, lang, drawnData });
  useRecheck(view.pending);
  let answered = view.answered, current2 = useTheme(themes), reader = themes?.reader(), drawing = useMemo(() => {
    if (!verdict.ok || scheme === null) return null;
    let doc = dataApplied?.document ?? verdict.document;
    return draw(
      withAnswers ? answerDocument(doc, { answered }) : doc,
      design !== null && current2 !== void 0 ? designOf(design, base ?? null, themes, current2) : design,
      scheme,
      { answerSheet: withAnswers, dataSheet: dataApplied !== null }
    );
  }, [verdict, design, scheme, current2, base, themes, reader, withAnswers, answered, dataApplied]), links = useMemo(() => verdict.ok ? pageLinks(verdict.document.body, context.links) : null, [verdict, context]), targets = useMemo(
    () => verdict.ok ? acceptedLinks(verdict.document.body, context.links) : NO_TARGETS,
    [verdict, context]
  ), date = formatDate(page.createdAt, lang, now) ?? t(lang, "value.missing"), separator = t(lang, "panel.separator"), designShown = drawing?.ok === !0 ? drawing.design : design !== null, listed = drawing?.ok === !0 && links !== null ? links.links.length + links.more : 0, head = createElement(
    "div",
    { style: { margin: "0 0 12px", display: "flex", flexDirection: "column", gap: 4 } },
    createElement("div", { style: subtle }, t(lang, "panel.title")),
    createElement(
      "div",
      { style: { display: "flex", gap: 8, alignItems: "baseline", minWidth: 0 } },
      createElement("strong", { style: messageTextStyle }, header.title),
      createElement("span", { style: subtle }, t(lang, "card.version", { n: header.version }))
    ),
    createElement("div", { style: subtle }, t(lang, "panel.signer"), " ", createElement("code", { title: owner }, shortKey(owner)), separator, date),
    designShown ? createElement(
      "div",
      { style: { ...subtle, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 } },
      t(lang, "panel.design", { name: design?.name ?? t(lang, "value.missing") }),
      createElement(ThemeSelect, { themes, current: current2, lang, openGallery })
    ) : createElement("div", { role: "note", style: subtle }, t(lang, "panel.noDesign")),
    listed > 0 ? createElement("div", { style: subtle }, listed === 1 ? t(lang, "panel.linkCount") : t(lang, "panel.linksCount", { n: listed })) : null
  ), content = null;
  if (verdict.ok) {
    if (drawing !== null && !drawing.ok)
      content = createElement("div", { role: "alert", style: alertStyle }, t(lang, "panel.frameFailed", { code: drawing.code }));
    else if (drawing !== null) {
      let line = view.line ?? (withAnswers && props.pageChanged ? t(lang, "answer.pageChanged") : null), slots = view.slots, status = live ? createElement("div", {
        role: "status",
        "data-answer-status": "",
        ...line === null ? { "aria-hidden": "true" } : {},
        title: line ?? void 0,
        style: {
          ...subtle,
          ...line === null ? { visibility: "hidden" } : {},
          height: DATA_LINE_HEIGHT,
          lineHeight: `${String(DATA_LINE_HEIGHT)}px`,
          margin: `0 0 ${String(LINE_GAP)}px`,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis"
        }
      }, line) : line === null ? null : createElement("div", { role: "status", "data-answer-status": "", style: { ...subtle, margin: "0 0 4px" } }, line);
      content = createElement(
        "div",
        null,
        live ? createElement(
          "div",
          { "data-above-frame": "", style: { height: ABOVE_FRAME_HEIGHT, overflow: "visible" } },
          status,
          createElement(
            "div",
            { "data-data-slot": "", style: {
              position: "relative",
              overflow: "visible",
              height: DATA_LINE_HEIGHT,
              margin: `0 0 ${String(LINE_GAP)}px`
            } },
            dataApplied === null || dataCurrent === null ? null : createElement(DataLine, {
              applied: dataApplied,
              at: dataCurrent.block.at,
              createdAt: dataCurrent.message.createdAt,
              lang
            })
          )
        ) : status,
        createElement("div", { style: { ...subtle, fontWeight: 600, margin: "0 0 4px" } }, t(lang, "panel.frameAbove")),
        createElement(ClosedFrame, {
          keepBand: live,
          html: drawing.html,
          title: t(lang, "frame.title", { title: header.title }),
          fonts: drawing.fonts,
          links: targets,
          linkLabel: (site) => t(lang, "panel.openHost", { host: site }),
          ...slots === void 0 ? {} : {
            answers: slots,
            answerLabel: (value) => t(lang, "answer.band", { value, key: shortKey(owner) }),
            onAnswer: (value) => {
              props.onAnswer(entry, value, live ? drawnData : void 0);
            }
          }
        })
      );
    }
  } else {
    let n = verdict.issues.length;
    content = createElement(
      "div",
      { role: "alert", style: alertStyle },
      createElement("strong", null, n === 1 ? t(lang, "card.refused") : t(lang, "card.refusedCount", { n })),
      createElement("div", { style: { margin: "4px 0" } }, t(lang, "panel.refused")),
      createElement("ul", { style: { margin: 0, paddingLeft: 16 } }, verdict.issues.map((issue2, i) => createElement(
        "li",
        { key: i },
        createElement("code", null, issue2.code),
        separator,
        t(lang, "panel.issueAt", { line: issue2.line + bodyLine - 1, column: issue2.column }),
        separator,
        issue2.message
      )))
    );
  }
  return createElement(
    "div",
    { ref: root, style: panelStyle },
    openFailed ? createElement("div", { role: "alert", style: alertStyle }, t(lang, "panel.openFailed")) : null,
    shared ? createElement("div", { role: "alert", style: { ...alertStyle, margin: "0 0 8px" } }, t(lang, "panel.sharedId")) : null,
    head,
    content,
    drawing?.ok === !0 && links !== null ? createElement(LinkList, { links: links.links, more: links.more, lang }) : null
  );
}
function createPanelComponent(deps) {
  let { index, source } = deps;
  return function(props) {
    let lang = deps.locale(), target = parseLibreTarget(props.target), channelId = props.context?.channelId, id = target?.id, signer = target?.signer, [, setTick] = useState(0), searchKey = `${channelId ?? ""}\0${id ?? ""}\0${signer ?? ""}`, [search, setSearch] = useState(null), [openFailed, setOpenFailed] = useState(!1), [changed, setChanged] = useState(null), mark = useRef(null);
    mark.current?.key !== searchKey && (mark.current = {
      key: searchKey,
      auto: channelId !== void 0 && id !== void 0 && signer !== void 0 && deps.autoOpen?.wasAutoOpened(channelId, signer, id) === !0
    });
    let autoOpened = mark.current.auto, searchDone = search?.key === searchKey && (!autoOpened || search.owners !== void 0);
    useEffect(() => {
      if (channelId === void 0 || id === void 0) return;
      let mounted = !0, key5 = `${channelId}\0${id}\0${signer ?? ""}`, done = (complete) => {
        mounted && setSearch(autoOpened && signer !== void 0 ? { key: key5, complete, owners: index.owners(channelId, id) } : { key: key5, complete });
      }, unsubscribe = index.subscribe((change) => {
        change.channelId === channelId && change.id === id && setTick((n) => n + 1);
      });
      for (let m of source.loadedMessages(channelId)) index.ingest(m);
      let found = () => signer !== void 0 && !autoOpened && index.entry(channelId, signer, id) !== void 0;
      if (found())
        done(!0);
      else {
        let hadSession = source.session() !== void 0;
        loadHistory(index, source, channelId, () => !mounted || found(), MAX_PAGES2).then(
          (result) => {
            done(result.exhausted && hadSession && source.session() !== void 0);
          },
          (error) => {
            console.error("prisme-libre: history read failed", error), done(!1);
          }
        );
      }
      return () => {
        mounted = !1, unsubscribe();
      };
    }, [channelId, id, signer, autoOpened]);
    let candidates = [];
    if (channelId !== void 0 && id !== void 0) {
      let entries = (owners) => owners.flatMap((owner) => {
        let e = index.entry(channelId, owner, id);
        return e?.kind === "page" ? [e.page] : [];
      }), frozen2 = signer !== void 0 && autoOpened && searchDone ? search?.owners : void 0;
      frozen2 ? candidates = entries(frozen2) : signer !== void 0 && !autoOpened ? candidates = entries([signer]) : candidates = entries(index.owners(channelId, id));
    }
    let searching = !searchDone && !(signer !== void 0 && !autoOpened && candidates.length > 0);
    if (deps.useTabTitle) {
      let only = candidates.length === 1 && !searching ? candidates[0] : void 0;
      deps.useTabTitle(only === void 0 ? PRODUCT : only.page.value.header.title);
    }
    if (!target) return null;
    if (candidates.length === 0 || searching) {
      let searchingHere = searching && channelId !== void 0, notFound = search?.key === searchKey && !search.complete ? "panel.emptyIncomplete" : "panel.empty";
      return createElement("div", { style: panelStyle, role: "status" }, t(lang, searchingHere ? "panel.loading" : notFound));
    }
    let now = deps.now();
    if (candidates.length > 1) {
      let open = (owner) => {
        let context = props.context;
        try {
          if (context && context.canOpen(libreTarget(target.id, owner)) && context.open(libreTarget(target.id, owner))) return;
        } catch (error) {
          console.error("prisme-libre: panel open failed", error);
        }
        setOpenFailed(!0);
      };
      return createElement(
        "div",
        { style: panelStyle },
        createElement("p", { style: { margin: "0 0 8px" } }, t(lang, "panel.choose")),
        openFailed ? createElement("div", { role: "alert", style: alertStyle }, t(lang, "panel.openFailed")) : null,
        createElement(
          "ul",
          { style: { margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 6 } },
          candidates.map((c) => {
            let vars = {
              version: c.page.value.header.version,
              date: formatDate(c.page.createdAt, lang, now) ?? t(lang, "value.missing")
            };
            return createElement(
              "li",
              { key: c.owner },
              createElement(
                "button",
                {
                  type: "button",
                  style: buttonStyle,
                  title: c.owner,
                  "aria-label": t(lang, "panel.openSigner", { ...vars, key: c.owner }),
                  onClick: () => {
                    open(c.owner);
                  }
                },
                t(lang, "panel.openSigner", { ...vars, key: shortKey(c.owner) })
              )
            );
          })
        )
      );
    }
    let chosen = candidates[0];
    if (chosen === void 0 || channelId === void 0) return null;
    let shared = index.owners(channelId, target.id).length > 1, openGallery = () => {
      try {
        if (props.context?.open(GALLERY_TARGET) === !0) return;
      } catch (error) {
        console.error("prisme-libre: gallery open failed", error);
      }
      setOpenFailed(!0);
    }, answer = (shown4, value, drawnData) => {
      let store = deps.answers;
      if (store === void 0) return;
      let current2 = index.entry(shown4.channelId, shown4.owner, shown4.id), currentId = current2?.kind === "page" ? current2.page.page.eventId : null;
      if (currentId !== shown4.page.eventId) {
        setChanged(currentId);
        return;
      }
      if ((drawnData === void 0 ? void 0 : deps.data?.choice({
        channelId: shown4.channelId,
        signer: shown4.owner,
        id: shown4.id,
        eventId: shown4.page.eventId,
        createdAt: shown4.page.createdAt
      }, Date.now()).current?.message.id ?? null) !== drawnData) {
        setChanged(shown4.page.eventId);
        return;
      }
      let expected = shown4.page.value.header.for, viewer = source.viewerPubkey();
      viewer === void 0 || expected !== void 0 && expected.toLowerCase() !== viewer.toLowerCase() || (setChanged(null), store.send({
        channelId: shown4.channelId,
        owner: shown4.owner,
        id: shown4.id,
        version: shown4.page.value.header.version,
        eventId: shown4.page.eventId
      }, value, drawnData ?? null));
    };
    return createElement(LibrePageView, {
      key: `${chosen.channelId}\0${chosen.owner}\0${chosen.id}\0${chosen.page.eventId}`,
      entry: chosen,
      lang,
      now,
      shared,
      openFailed,
      design: deps.design,
      context: deps.context,
      ...deps.themes ? { themes: deps.themes } : {},
      base: deps.base ?? null,
      openGallery,
      ...deps.answers ? { answers: deps.answers } : {},
      ...deps.data ? { data: deps.data } : {},
      viewer: () => source.viewerPubkey(),
      pageChanged: changed !== null && changed === chosen.page.eventId,
      onAnswer: answer
    });
  };
}
function createLibrePanel(deps) {
  return {
    id: PANEL_ID,
    title: PRODUCT,
    matches: (target) => parseLibreTarget(target) !== null,
    channelPlacement: "side",
    addressable: !0,
    keepOpen: !0,
    inline: !1,
    component: createPanelComponent(deps)
  };
}

var THEME_ACCESSORY_ID = "prisme-libre-theme", OUTCOME_KEYS = {
  added: "theme.added",
  replaced: "theme.replaced",
  full: "theme.full",
  unreadable: "theme.unreadable",
  newer: "theme.newer",
  unavailable: "theme.unavailable"
};
function Proposal({ theme: theme2, signer, store, lang, canOpen, open }) {
  let [outcome, setOutcome] = useState(null), { label } = theme2, mine = store.reader().themes.find((t2) => t2.theme.name === theme2.name)?.theme, action = outcome !== null ? createElement("span", { role: "status" }, t(lang, OUTCOME_KEYS[outcome], { label })) : mine?.block === theme2.block ? createElement("span", { style: subtleStyle }, t(lang, "theme.already", { label })) : createElement(
    "button",
    { type: "button", style: buttonStyle, onClick: () => {
      setOutcome(store.add(theme2));
    } },
    t(lang, mine === void 0 ? "theme.add" : "theme.replace", { label })
  );
  return createElement(
    "div",
    { style: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6 } },
    createElement(
      "span",
      { style: { ...subtleStyle, ...messageTextStyle } },
      t(lang, "theme.signedBy", { label }),
      " ",
      createElement("code", { title: signer }, shortKey(signer))
    ),
    action,
    (outcome === "added" || outcome === "replaced") && canOpen ? createElement("button", { type: "button", style: buttonStyle, onClick: open }, t(lang, "themes.open")) : null
  );
}
function createThemeAccessory(locale, base, store) {
  return function({ message, canOpen, open }) {
    useStore(store);
    let row3 = useMemo(() => message ? libreRow(message) : void 0, [message]), content = row3?.content, found = useMemo(() => content === void 0 ? { themes: [], gallery: !1 } : { themes: blocksOf(content, LANG_THEME).flatMap((code) => {
      let verdict = readThemeBlock(blockCode(code), base);
      return verdict.ok ? [verdict.theme] : [];
    }), gallery: blocksOf(content, LANG_THEMES).some((code) => readThemesBlock(blockCode(code)) !== null) }, [content]);
    if (row3 === void 0 || store === void 0 || found.themes.length === 0 && !found.gallery) return null;
    let lang = locale(), openable = canOpen(GALLERY_TARGET), openGallery = () => {
      open(GALLERY_TARGET);
    };
    return createElement(
      "div",
      { style: { display: "flex", flexDirection: "column", gap: 6, fontFamily: theme.font, fontSize: 12 } },
      found.themes.map((theme2, i) => createElement(Proposal, {
        key: `${row3.id}:${i}:${theme2.name}`,
        theme: theme2,
        signer: row3.signer,
        store,
        lang,
        canOpen: openable,
        open: openGallery
      })),
      found.gallery && openable ? createElement("div", null, createElement("button", { type: "button", style: buttonStyle, onClick: openGallery }, t(lang, "themes.open"))) : null
    );
  };
}

var GALLERY_PANEL_ID = "prisme-libre-themes", subtle2 = { ...subtleStyle, fontSize: 12 }, row2 = { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6 };
function Confirm({ question, yes, onYes, onNo, cancelKey, focus, lang }) {
  return createElement(
    "div",
    { role: "group", style: row2 },
    createElement("span", null, question),
    createElement("button", { type: "button", style: buttonStyle, onClick: onYes }, yes),
    createElement("button", { type: "button", style: buttonStyle, ref: focus.refFor(cancelKey), onClick: onNo }, t(lang, "gallery.confirmNo"))
  );
}
function Tile({ entry, current: current2, design, deps, lang, scheme, confirming, setConfirming, neighbour, focus }) {
  let { themes } = deps, { label, name } = entry;
  return createElement(
    "li",
    {
      "aria-current": current2 ? "true" : void 0,
      tabIndex: -1,
      ref: focus.refFor(`tile:${name}`),
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 6,
        padding: 8,
        minWidth: 0,
        borderRadius: theme.radius,
        borderStyle: "solid",
        borderWidth: current2 ? 3 : 1,
        borderColor: current2 ? theme.link : theme.border
      }
    },
    createElement(ThemeVignette, {
      design: designOf(design, deps.base, themes, name),
      scheme,
      title: t(lang, "gallery.frameTitle", { label })
    }),
    createElement(
      "div",
      { style: { display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: 8, minWidth: 0 } },
      createElement("strong", { style: messageTextStyle, title: label }, label),
      createElement("span", { style: subtle2 }, t(lang, entry.origin === "delivered" ? "gallery.delivered" : "gallery.added"))
    ),
    confirming ? createElement(Confirm, {
      key: "confirm",
      question: t(lang, "gallery.confirm", { label }),
      yes: t(lang, "gallery.confirmYes"),
      cancelKey: `cancel:${name}`,
      focus,
      lang,
      onYes: () => {
        setConfirming(null), focus.next(neighbour), themes.remove(name);
      },
      onNo: () => {
        setConfirming(null), focus.next(`remove:${name}`);
      }
    }) : createElement(
      "div",
      { key: "actions", style: row2 },
      current2 ? createElement("strong", { style: { color: theme.link } }, `\u2713 ${t(lang, "gallery.current")}`) : createElement("button", {
        type: "button",
        style: buttonStyle,
        "aria-label": t(lang, "gallery.chooseLabel", { label }),
        onClick: () => {
          focus.next(`tile:${name}`), themes.choose(name);
        }
      }, t(lang, "gallery.choose")),
      entry.origin === "added" ? createElement("button", {
        type: "button",
        style: buttonStyle,
        "aria-label": t(lang, "gallery.removeLabel", { label }),
        ref: focus.refFor(`remove:${name}`),
        onClick: () => {
          setConfirming({ kind: "remove", name }), focus.next(`cancel:${name}`);
        }
      }, t(lang, "gallery.remove")) : null
    )
  );
}
function Redo({ redo, themes, lang, confirming, setConfirming, focus }) {
  let labelOf = (r) => r.label ?? t(lang, "gallery.redoUnnamed"), after = (at2) => at2 + 1 < redo.length ? `redo:${at2}` : at2 > 0 ? `redo:${at2 - 1}` : "title";
  return createElement(
    "section",
    { style: { display: "flex", flexDirection: "column", gap: 6, marginTop: 8 } },
    createElement("h3", { style: { margin: 0, fontSize: 14 } }, t(lang, "gallery.redoTitle")),
    createElement("div", { style: subtle2 }, t(lang, "gallery.redoIntro")),
    createElement(
      "ul",
      { style: { margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 4 } },
      redo.map((r, at2) => {
        let label = labelOf(r);
        return createElement(
          "li",
          { key: at2, tabIndex: -1, ref: focus.refFor(`redo:${at2}`), style: { ...row2, minWidth: 0 } },
          createElement("span", { style: { ...messageTextStyle, maxWidth: "60%" }, title: label }, label),
          createElement("code", { style: subtle2 }, r.code),
          confirming?.kind === "redo" && confirming.at === at2 ? createElement(Confirm, {
            key: "confirm",
            question: t(lang, "gallery.redoConfirm", { label }),
            yes: t(lang, "gallery.confirmYes"),
            cancelKey: `cancel:redo:${at2}`,
            focus,
            lang,
            onYes: () => {
              setConfirming(null), focus.next(after(at2)), themes.removeRedo(r.entry);
            },
            onNo: () => {
              setConfirming(null), focus.next(`redo-remove:${at2}`);
            }
          }) : createElement("button", {
            key: "remove",
            type: "button",
            style: buttonStyle,
            ref: focus.refFor(`redo-remove:${at2}`),
            "aria-label": t(lang, "gallery.redoItemLabel", { label }),
            onClick: () => {
              setConfirming({ kind: "redo", at: at2 }), focus.next(`cancel:redo:${at2}`);
            }
          }, t(lang, "gallery.remove"))
        );
      })
    ),
    redo.length < 2 ? null : confirming?.kind === "redoAll" ? createElement(Confirm, {
      key: "confirm",
      question: t(lang, "gallery.removeAllConfirm", { n: redo.length }),
      yes: t(lang, "gallery.removeAllYes"),
      cancelKey: "cancel:redoAll",
      focus,
      lang,
      onYes: () => {
        setConfirming(null), focus.next("title"), themes.removeRedo();
      },
      onNo: () => {
        setConfirming(null), focus.next("redo-all");
      }
    }) : createElement("div", { key: "all" }, createElement("button", {
      type: "button",
      style: buttonStyle,
      ref: focus.refFor("redo-all"),
      onClick: () => {
        setConfirming({ kind: "redoAll" }), focus.next("cancel:redoAll");
      }
    }, t(lang, "gallery.removeAll")))
  );
}
function createGalleryComponent(deps) {
  return function(_props) {
    let lang = deps.locale();
    deps.useTabTitle?.(t(lang, "gallery.title"));
    let root = useRef(null), scheme = useScheme(root);
    useStore(deps.themes);
    let [confirming, setConfirming] = useState(null), nodes = useRef( new Map()), pending = useRef(null), focus = {
      refFor: (key5) => (el) => {
        el === null ? nodes.current.delete(key5) : nodes.current.set(key5, el);
      },
      next: (key5) => {
        pending.current = key5;
      }
    };
    useLayoutEffect(() => {
      let key5 = pending.current, el = key5 === null ? void 0 : nodes.current.get(key5);
      el !== void 0 && (pending.current = null, el.focus());
    });
    let { design, themes } = deps, head = [
      createElement("h2", { key: "t", tabIndex: -1, ref: focus.refFor("title"), style: { margin: 0, fontSize: 15 } }, t(lang, "gallery.title")),
      createElement("div", { key: "i", style: subtle2 }, t(lang, "gallery.intro"))
    ];
    if (design === null || themes === void 0)
      return createElement("div", { ref: root, style: panelStyle }, ...head, createElement("div", { role: "note", style: subtle2 }, t(lang, "gallery.noDesign")));
    let reader = themes.reader(), blocked = reader.status === "unreadable" || reader.status === "newer", clear = blocked ? confirming?.kind === "clear" ? createElement(Confirm, {
      key: "confirm",
      question: t(lang, "gallery.clearConfirm"),
      yes: t(lang, "gallery.clearYes"),
      cancelKey: "cancel:clear",
      focus,
      lang,
      onYes: () => {
        setConfirming(null), focus.next("title"), themes.clear();
      },
      onNo: () => {
        setConfirming(null), focus.next("clear");
      }
    }) : createElement("div", { key: "clear" }, createElement("button", {
      type: "button",
      style: buttonStyle,
      ref: focus.refFor("clear"),
      onClick: () => {
        setConfirming({ kind: "clear" }), focus.next("cancel:clear");
      }
    }, t(lang, "gallery.clear"))) : null, notes = blocked ? createElement(
      "div",
      { key: "u", role: "note", style: { ...alertStyle, display: "flex", flexDirection: "column", gap: 6 } },
      t(lang, reader.status === "newer" ? "gallery.newer" : "gallery.unreadable"),
      clear
    ) : null, current2 = themes.current(), full = { ...deps, themes }, list = themes.list();
    return createElement(
      "div",
      { ref: root, style: { ...panelStyle, display: "flex", flexDirection: "column", gap: 8 } },
      ...head,
      notes,
      scheme === null ? null : createElement(
        "ul",
        {
          "aria-label": t(lang, "gallery.title"),
          style: {
            margin: 0,
            padding: 0,
            listStyle: "none",
            display: "grid",
            gap: 12,
            gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, ${VIGNETTE_WIDTH - 40}px), 1fr))`
          }
        },
        list.map((entry, i) => {
          let neighbour = `tile:${(list[i + 1] ?? list[i - 1])?.name ?? ""}`;
          return createElement(Tile, {
            key: entry.name,
            entry,
            current: entry.name === current2,
            design,
            deps: full,
            lang,
            scheme,
            confirming: confirming?.kind === "remove" && confirming.name === entry.name,
            setConfirming,
            neighbour,
            focus
          });
        })
      ),
      reader.redo.length === 0 ? null : createElement(Redo, { redo: reader.redo, themes, lang, confirming, setConfirming, focus })
    );
  };
}
function createGalleryPanel(deps) {
  return {
    id: GALLERY_PANEL_ID,
    title: PRODUCT,
    matches: (target) => target === GALLERY_TARGET,
    channelPlacement: "side",
    addressable: !0,
    keepOpen: !0,
    inline: !1,
    component: createGalleryComponent(deps)
  };
}

function currentLocale() {
  return typeof navigator < "u" && /^fr\b/i.test(navigator.language) ? "fr" : "en";
}
function createCodeBlocks(context, linkHint = () => !0) {
  return [
    {
      id: LANG_LIBRE,
      title: PRODUCT,
      matches: (language) => language === LANG_LIBRE,
      component: createLibreCard(currentLocale, context, linkHint)
    },
    {
      id: LIBRE_DATA_LANG,
      title: PRODUCT,
      matches: (language) => language === LIBRE_DATA_LANG,
      component: createLibreDataLine(currentLocale)
    }
  ];
}
function createThemeCodeBlocks(design, base) {
  return [
    {
      id: LANG_THEME,
      title: PRODUCT,
      matches: (language) => language === LANG_THEME,
      component: createThemeCard(currentLocale, design, base)
    },
    {
      id: LANG_THEMES,
      title: PRODUCT,
      matches: (language) => language === LANG_THEMES,
      component: createThemesCard(currentLocale)
    }
  ];
}
function createThemeGallery(deps) {
  return createGalleryPanel({ ...deps, locale: currentLocale });
}
function createThemeAccessoryEntry(base, themes) {
  return { id: THEME_ACCESSORY_ID, title: PRODUCT, placement: "message", component: createThemeAccessory(currentLocale, base, themes) };
}
function createPanel(deps) {
  return createLibrePanel({ ...deps, locale: currentLocale });
}
function createMessageAccessory(context) {
  return { id: ACCESSORY_ID, title: PRODUCT, placement: "message", component: createLibreAccessory(currentLocale, context) };
}

var inject = ["react", "conversation", "panels", "relay"];
function apply(ctx) {
  setHostReact(ctx.react);
  let design = readEmbeddedDesign(EMBEDDED_DESIGN), context = designContext(design), openButton = !1, base = design === null ? null : themeBase(design), delivered = design?.themes?.map((theme2) => ({ name: theme2.name, label: theme2.label })) ?? [{ name: design?.name ?? "defaut", label: design?.name ?? "defaut" }], themes = design === null || base === null ? void 0 : createThemeStore(delivered, base);
  for (let renderer of [...createCodeBlocks(context, () => !openButton), ...createThemeCodeBlocks(design, base)])
    ctx.conversation.registerCodeBlock(renderer);
  let now = () => Math.floor(Date.now() / 1e3), startedAt = now(), index = new ArtifactIndex({ now }), answers = createAnswerStore({
    viewer: () => ctx.relay.snapshot().viewer,
    session: () => ctx.relay.snapshot().session ?? void 0,
    publish: (session, message) => ctx.conversation.publish(session, message),
    nowMs: () => Date.now()
  }), data = createDataStore({
    nowMs: () => Date.now(),
    setTimeout: (f, ms) => setTimeout(f, ms),
    clearTimeout: (handle) => {
      clearTimeout(handle);
    }
  }), raw = tapSource(createRelaySource(ctx), (message) => {
    answers.ingest(libreMessage(message)), data.ingest(message);
  }), source = libreSource(raw), autoOpen = installAutoOpen({
    index,
    source,
    startedAt,
    now,
    requestOpen: libreRequestOpen((request) => ctx.panels.requestOpen(request))
  });
  ctx.effect(() => () => {
    autoOpen.dispose();
  }), ctx.effect(() => installGalleryOpen({
    source,
    startedAt,
    now,
    base,
    requestOpen: (request) => ctx.panels.requestOpen(request)
  })), ctx.effect(() => raw.subscribe((message) => {
    let libre = libreMessage(message);
    index.ingest(libre), answers.ingest(libre), data.ingest(message);
  }));
  let { panels } = ctx, tabTitle = panels.useTabTitle ? { useTabTitle: (label) => {
    panels.useTabTitle?.(label);
  } } : {};
  if (ctx.panels.register(createPanel({
    index,
    source,
    autoOpen,
    now,
    design,
    context,
    ...tabTitle,
    ...themes === void 0 ? {} : { themes },
    base,
    answers,
    data
  })), ctx.panels.register(createThemeGallery({ design, base, ...themes === void 0 ? {} : { themes }, ...tabTitle })), ctx.conversation.registerAccessory)
    try {
      ctx.conversation.registerAccessory(createMessageAccessory(context)), openButton = !0, ctx.conversation.registerAccessory(createThemeAccessoryEntry(base, themes));
    } catch {
    }
}
export {
  apply,
  inject
};

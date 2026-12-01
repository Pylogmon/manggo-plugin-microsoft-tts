// Keep the defaults in sync with the voice settings in manggo.plugin.json.
const VOICES = {
  "zh-CN": { key: "voiceZhCN", fallback: "XiaoxiaoNeural" },
  "zh-TW": { key: "voiceZhTW", fallback: "HsiaoChenNeural" },
  "en-US": { key: "voiceEnUS", fallback: "JennyNeural" },
  "ja-JP": { key: "voiceJaJP", fallback: "NanamiNeural" },
  "ko-KR": { key: "voiceKoKR", fallback: "SunHiNeural" },
  "de-DE": { key: "voiceDeDE", fallback: "TanjaNeural" },
  "fr-FR": { key: "voiceFrFR", fallback: "DeniseNeural" },
  "es-ES": { key: "voiceEsES", fallback: "ElviraNeural" },
  "it-IT": { key: "voiceItIT", fallback: "ElsaNeural" },
  "pt-BR": { key: "voicePtBR", fallback: "FranciscaNeural" },
  "pt-PT": { key: "voicePtPT", fallback: "RaquelNeural" },
  "ru-RU": { key: "voiceRuRU", fallback: "SvetlanaNeural" },
  "uk-UA": { key: "voiceUkUA", fallback: "PolinaNeural" },
  "vi-VN": { key: "voiceViVN", fallback: "HoaiMyNeural" },
  "af-ZA": { key: "voiceAfZA", fallback: "AdriNeural" },
  "am-ET": { key: "voiceAmET", fallback: "MekdesNeural" },
  "ar-SA": { key: "voiceArSA", fallback: "ZariyahNeural" },
  "ar-EG": { key: "voiceArEG", fallback: "SalmaNeural" },
  "az-AZ": { key: "voiceAzAZ", fallback: "BanuNeural" },
  "bg-BG": { key: "voiceBgBG", fallback: "KalinaNeural" },
  "bn-BD": { key: "voiceBnBD", fallback: "NabanitaNeural" },
  "bs-BA": { key: "voiceBsBA", fallback: "VesnaNeural" },
  "ca-ES": { key: "voiceCaES", fallback: "JoanaNeural" },
  "cs-CZ": { key: "voiceCsCZ", fallback: "VlastaNeural" },
  "cy-GB": { key: "voiceCyGB", fallback: "NiaNeural" },
  "da-DK": { key: "voiceDaDK", fallback: "ChristelNeural" },
  "el-GR": { key: "voiceElGR", fallback: "AthinaNeural" },
  "et-EE": { key: "voiceEtEE", fallback: "AnuNeural" },
  "fa-IR": { key: "voiceFaIR", fallback: "DilaraNeural" },
  "fi-FI": { key: "voiceFiFI", fallback: "NooraNeural" },
  "ga-IE": { key: "voiceGaIE", fallback: "OrlaNeural" },
  "gl-ES": { key: "voiceGlES", fallback: "SabelaNeural" },
  "gu-IN": { key: "voiceGuIN", fallback: "DhwaniNeural" },
  "he-IL": { key: "voiceHeIL", fallback: "HilaNeural" },
  "hi-IN": { key: "voiceHiIN", fallback: "SwaraNeural" },
  "hr-HR": { key: "voiceHrHR", fallback: "GabrijelaNeural" },
  "hu-HU": { key: "voiceHuHU", fallback: "NoemiNeural" },
  "id-ID": { key: "voiceIdID", fallback: "GadisNeural" },
  "is-IS": { key: "voiceIsIS", fallback: "GudrunNeural" },
  "jv-ID": { key: "voiceJvID", fallback: "SitiNeural" },
  "ka-GE": { key: "voiceKaGE", fallback: "EkaNeural" },
  "kk-KZ": { key: "voiceKkKZ", fallback: "AigulNeural" },
  "km-KH": { key: "voiceKmKH", fallback: "SreymomNeural" },
  "kn-IN": { key: "voiceKnIN", fallback: "SapnaNeural" },
  "lo-LA": { key: "voiceLoLA", fallback: "KeomanyNeural" },
  "lt-LT": { key: "voiceLtLT", fallback: "OnaNeural" },
  "lv-LV": { key: "voiceLvLV", fallback: "EveritaNeural" },
  "mk-MK": { key: "voiceMkMK", fallback: "MarijaNeural" },
  "ml-IN": { key: "voiceMlIN", fallback: "SobhanaNeural" },
  "mn-MN": { key: "voiceMnMN", fallback: "YesuiNeural" },
  "mr-IN": { key: "voiceMrIN", fallback: "AarohiNeural" },
  "ms-MY": { key: "voiceMsMY", fallback: "YasminNeural" },
  "mt-MT": { key: "voiceMtMT", fallback: "GraceNeural" },
  "my-MM": { key: "voiceMyMM", fallback: "NilarNeural" },
  "nb-NO": { key: "voiceNbNO", fallback: "PernilleNeural" },
  "ne-NP": { key: "voiceNeNP", fallback: "HemkalaNeural" },
  "nl-NL": { key: "voiceNlNL", fallback: "ColetteNeural" },
  "pl-PL": { key: "voicePlPL", fallback: "ZofiaNeural" },
  "ps-AF": { key: "voicePsAF", fallback: "LatifaNeural" },
  "ro-RO": { key: "voiceRoRO", fallback: "AlinaNeural" },
  "si-LK": { key: "voiceSiLK", fallback: "ThiliniNeural" },
  "sk-SK": { key: "voiceSkSK", fallback: "ViktoriaNeural" },
  "sl-SI": { key: "voiceSlSI", fallback: "PetraNeural" },
  "so-SO": { key: "voiceSoSO", fallback: "UbaxNeural" },
  "sq-AL": { key: "voiceSqAL", fallback: "AnilaNeural" },
  "sr-RS": { key: "voiceSrRS", fallback: "SophieNeural" },
  "su-ID": { key: "voiceSuID", fallback: "TutiNeural" },
  "sv-SE": { key: "voiceSvSE", fallback: "SofieNeural" },
  "sw-TZ": { key: "voiceSwTZ", fallback: "RehemaNeural" },
  "ta-IN": { key: "voiceTaIN", fallback: "PallaviNeural" },
  "te-IN": { key: "voiceTeIN", fallback: "ShrutiNeural" },
  "th-TH": { key: "voiceThTH", fallback: "PremwadeeNeural" },
  "fil-PH": { key: "voiceFilPH", fallback: "BlessicaNeural" },
  "tr-TR": { key: "voiceTrTR", fallback: "EmelNeural" },
  "ur-PK": { key: "voiceUrPK", fallback: "UzmaNeural" },
  "uz-UZ": { key: "voiceUzUZ", fallback: "MadinaNeural" },
  "zh-HK": { key: "voiceZhHK", fallback: "HiuGaaiNeural" },
};

// Manggo tags whose spelling differs from the locale used by Edge.
const LOCALES = new Map([
  ["ar-arab", "ar-SA"],
  ["arz-eg", "ar-EG"],
  ["mn-cyrl", "mn-MN"],
  ["sr-cyrl", "sr-RS"],
  ["tl-ph", "fil-PH"],
  ["yue-hant", "zh-HK"],
  ["zh-hans", "zh-CN"],
  ["zh-hant", "zh-TW"],
]);
for (const locale of Object.keys(VOICES)) {
  const tag = locale.toLowerCase();
  LOCALES.set(tag, locale);
  const lang = tag.split("-", 1)[0];
  // Bare zh and pt default to zh-CN and pt-BR respectively.
  if (!LOCALES.has(lang)) LOCALES.set(lang, locale);
}

function normalizeTag(tag) {
  return tag.trim().replaceAll("_", "-").toLowerCase();
}

function detectLocale(text) {
  if (/[\p{Script=Hiragana}\p{Script=Katakana}]/u.test(text)) return "ja-JP";
  if (/\p{Script=Hangul}/u.test(text)) return "ko-KR";
  if (/\p{Script=Han}/u.test(text)) return "zh-CN";
  if (/[іїєґ]/iu.test(text)) return "uk-UA";
  if (/\p{Script=Cyrillic}/u.test(text)) return "ru-RU";
  return "en-US";
}

function resolveLocale(language, text, autoLanguage) {
  const tag = normalizeTag(language ?? "");
  if (!tag || tag === "auto") {
    const configured = typeof autoLanguage === "string" && LOCALES.get(normalizeTag(autoLanguage));
    return configured || detectLocale(text);
  }

  const locale = LOCALES.get(tag);
  if (!locale) throw new Error(`Microsoft TTS 不支持语言「${language}」。`);
  return locale;
}

export function resolveVoice(language, text, config = {}) {
  const locale = resolveLocale(language, text, config.autoLanguage);
  const { key, fallback } = VOICES[locale];
  const saved = config[key];
  const name = typeof saved === "string" && saved.startsWith(`${locale}-`) ? saved.slice(locale.length + 1) : "";
  return { locale, name: /^[a-z][a-z0-9]*Neural$/i.test(name) ? name : fallback };
}

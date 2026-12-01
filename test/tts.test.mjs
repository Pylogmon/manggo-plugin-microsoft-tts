import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { tts } from "../main.js";
import { resolveVoice } from "../voices.js";

const readJSON = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const manifest = readJSON("../manggo.plugin.json");
const speech = manifest.services.find(({ kind }) => kind === "speech");

const sharedTags = `
  af-ZA am-ET az-AZ bg-BG bn-BD bs-BA ca-ES cs-CZ cy-GB da-DK de-DE el-GR
  en-US es-ES et-EE fa-IR fi-FI fr-FR ga-IE gl-ES gu-IN he-IL hi-IN hr-HR
  hu-HU id-ID is-IS it-IT ja-JP jv-ID ka-GE kk-KZ km-KH kn-IN ko-KR lo-LA
  lt-LT lv-LV mk-MK ml-IN mr-IN ms-MY mt-MT my-MM nb-NO ne-NP nl-NL pl-PL
  ps-AF pt-BR pt-PT ro-RO ru-RU si-LK sk-SK sl-SI so-SO sq-AL su-ID sv-SE
  sw-TZ ta-IN te-IN th-TH tr-TR uk-UA ur-PK uz-UZ vi-VN
`.trim().split(/\s+/);
const edgeLocaleAliases = {
  "ar-Arab": "ar-SA",
  "arz-EG": "ar-EG",
  "mn-Cyrl": "mn-MN",
  "sr-Cyrl": "sr-RS",
  "tl-PH": "fil-PH",
  "yue-Hant": "zh-HK",
  "zh-Hans": "zh-CN",
  "zh-Hant": "zh-TW",
};

test("the manifest uses exactly the documented Manggo tags supported by Edge", () => {
  const { auto, ...languages } = speech.language;
  assert.equal(auto, "auto");
  assert.deepEqual(languages, {
    ...Object.fromEntries(sharedTags.map((tag) => [tag, tag])),
    ...edgeLocaleAliases,
  });

  const autoLanguage = speech.config.find(({ key }) => key === "autoLanguage");
  assert.equal(autoLanguage.default, "auto");
  assert.deepEqual(autoLanguage.options.map(({ value }) => value).sort(), Object.keys(speech.language).sort());
  for (const [tag, locale] of Object.entries(languages)) {
    const field = speech.config.find(({ key, default: value }) =>
      key.startsWith("voice") && value.startsWith(`${locale}-`),
    );
    assert.ok(field, `missing voice setting for ${tag}`);
    const expected = { locale, name: field.default.slice(locale.length + 1) };
    assert.deepEqual(resolveVoice(tag, "test"), expected, tag);
    assert.deepEqual(resolveVoice(locale, "test"), expected, locale);
    assert.deepEqual(resolveVoice(locale.replaceAll("-", "_").toUpperCase(), "test"), expected);
    assert.deepEqual(resolveVoice("auto", "test", { autoLanguage: tag }), expected);
    assert.ok(field.options.some(({ value }) => value === field.default));
    for (const { value } of field.options) {
      assert.ok(value.startsWith(`${locale}-`), value);
      assert.deepEqual(resolveVoice(locale, "test", { [field.key]: value }), {
        locale, name: value.slice(locale.length + 1),
      });
    }
  }
  for (const language of ["fr-CA", "en-GB", "wuu-Hans", "nn-NO", "constructor"]) {
    assert.throws(() => resolveVoice(language, "test"), /不支持语言/, language);
  }
});

test("preserves the previous defaults and saved voice preferences", () => {
  for (const [tag, key, fallback, saved] of [
    ["zh-Hans", "voiceZhCN", "XiaoxiaoNeural", "zh-CN-YunxiNeural"],
    ["zh-Hant", "voiceZhTW", "HsiaoChenNeural", "zh-TW-YunJheNeural"],
    ["en", "voiceEnUS", "JennyNeural", "en-US-AriaNeural"],
    ["ja", "voiceJaJP", "NanamiNeural", "ja-JP-KeitaNeural"],
    ["ko", "voiceKoKR", "SunHiNeural", "ko-KR-InJoonNeural"],
  ]) {
    const field = speech.config.find((field) => field.key === key);
    assert.equal(resolveVoice(tag, "test").name, fallback);
    assert.ok(field.options.some(({ value }) => value === saved));
    const { locale, name } = resolveVoice(tag, "test", { [key]: saved });
    assert.equal(`${locale}-${name}`, saved);
    assert.equal(resolveVoice(tag, "test", { [key]: "de-DE-TanjaNeural" }).name, fallback);
  }
});

test("chooses a default for untagged text without overriding a supplied locale", () => {
  for (const [text, locale] of [
    ["Hello", "en-US"],
    ["欢迎", "zh-CN"],
    ["こんにちは", "ja-JP"],
    ["안녕하세요", "ko-KR"],
    ["Привет", "ru-RU"],
    ["Вітаю", "uk-UA"],
  ]) {
    assert.equal(resolveVoice("auto", text).locale, locale);
    assert.equal(resolveVoice(undefined, text).locale, locale);
  }
  assert.equal(resolveVoice("", "Bonjour", { autoLanguage: "fr-FR" }).locale, "fr-FR");
  assert.equal(resolveVoice("auto", "歡迎", { autoLanguage: "zh-TW" }).locale, "zh-TW");
  assert.equal(resolveVoice("auto", "Bonjour", { autoLanguage: "ar-Arab" }).locale, "ar-SA");
  assert.equal(resolveVoice("pt_PT", "Olá", { autoLanguage: "pt-BR" }).locale, "pt-PT");
  assert.equal(resolveVoice("pt", "Olá").locale, "pt-BR");
});

test("sends the resolved Edge locale and voice in SSML and returns audio", async (t) => {
  const messages = [];
  const WebSocket = globalThis.WebSocket;
  t.after(() => { globalThis.WebSocket = WebSocket; });
  globalThis.WebSocket = class {
    constructor() { queueMicrotask(() => this.onopen()); }
    send(message) {
      messages.push(message);
      if (!message.includes("Path:ssml")) return;
      queueMicrotask(() => {
        const headers = new TextEncoder().encode("Content-Type:audio/mpeg\r\nPath:audio\r\n");
        const frame = new Uint8Array(headers.length + 3);
        frame[1] = headers.length;
        frame.set(headers, 2);
        frame[frame.length - 1] = 255;
        this.onmessage({ data: frame.buffer });
        this.onmessage({ data: "Path:turn.end\r\n\r\n" });
      });
    }
    close() {}
  };

  const audio = await tts("歡迎 & 多謝", speech.language["yue-Hant"], {
    config: { voiceZhHK: "zh-HK-WanLungNeural" },
  });
  assert.deepEqual(audio, { format: "mp3", bytes: new Uint8Array([255]) });
  assert.match(messages[1], /xml:lang="zh-HK"/);
  assert.match(messages[1], /Microsoft Server Speech Text to Speech Voice \(zh-HK, WanLungNeural\)/);
  assert.match(messages[1], /歡迎 &amp; 多謝/);
});

test("native update feed references releases of this plugin", () => {
  const feed = readJSON("../updates.json");
  assert.equal(manifest.updateUrl, `${manifest.homepage}/releases/latest/download/updates.json`);
  assert.equal(feed.id, manifest.id);
  assert.ok(feed.versions.length);
  const versions = new Set();
  for (const release of feed.versions) {
    assert.match(release.version, /^\d+\.\d+(?:\.\d+)?$/);
    assert.ok(!versions.has(release.version), `duplicate release ${release.version}`);
    versions.add(release.version);
    assert.equal(release.url, `${manifest.homepage}/releases/download/v${release.version}/manggo-plugin-microsoft-tts.mplugin`);
    assert.match(release.sha256, /^[0-9a-f]{64}$/);
  }
});

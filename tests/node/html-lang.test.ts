import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { resolveHtmlLang } from "../../lib/html-lang";

const root = join(__dirname, "..", "..");

describe("server and client html lang", () => {
  it("resolves supported locales and falls back to defaultLocale", () => {
    assert.equal(resolveHtmlLang("en"), "en");
    assert.equal(resolveHtmlLang("es"), "es");
    assert.equal(resolveHtmlLang("fr"), "en");
    assert.equal(resolveHtmlLang(""), "en");
    assert.equal(resolveHtmlLang(undefined), "en");
    assert.equal(resolveHtmlLang(null), "en");
  });

  it("renders lang on the server <html> element in app/layout.tsx", () => {
    const layoutSource = readFileSync(join(root, "app/layout.tsx"), "utf-8");
    assert.match(layoutSource, /getLocale/);
    assert.match(layoutSource, /<html[\s\S]*\blang=\{lang\}/);
  });

  it("keeps HtmlLang synced for client-side locale changes", () => {
    const htmlLangSource = readFileSync(join(root, "components/HtmlLang.tsx"), "utf-8");
    assert.match(htmlLangSource, /document\.documentElement\.lang\s*=\s*resolved/);
  });
});

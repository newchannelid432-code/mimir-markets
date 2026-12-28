"use client";
import { useEffect } from "react";
import { resolveHtmlLang } from "@/lib/html-lang";

export default function HtmlLang({ locale }: { locale: string }) {
  const resolved = resolveHtmlLang(locale);
  useEffect(() => {
    if (document.documentElement.lang !== resolved) {
      document.documentElement.lang = resolved;
    }
  }, [resolved]);
  return null;
}

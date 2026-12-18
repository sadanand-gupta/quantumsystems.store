import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

/**
 * AI search and assistant crawlers, allowed by name (18-Dec-2026, the client wants the site readable by
 * ChatGPT, Claude, Gemini / Google AI Mode, Perplexity, Copilot, DeepSeek and other AI tools). The "*" rule
 * already allows them; naming them makes it explicit. A crawler that matches a named group ignores "*",
 * so each group repeats the /api/ block.
 *  - OpenAI: OAI-SearchBot (ChatGPT search), ChatGPT-User (browsing), GPTBot (training)
 *  - Anthropic: Claude-SearchBot (Claude search), Claude-User (browsing), ClaudeBot (training)
 *  - Google: Googlebot (Search, AI Overviews, AI Mode), Google-Extended (Gemini / Vertex grounding and training)
 *  - Microsoft: bingbot (Bing, Copilot; ChatGPT search also uses Bing)
 *  - Perplexity, Apple, Meta, Amazon, DuckDuckGo, You.com, Mistral
 *  - CCBot (Common Crawl): the open web dataset many models, including DeepSeek and other open models, train on
 */
const aiCrawlers = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  "Googlebot",
  "Google-Extended",
  "bingbot",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot",
  "Applebot-Extended",
  "meta-externalagent",
  "Amazonbot",
  "DuckAssistBot",
  "YouBot",
  "MistralAI-User",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: aiCrawlers, allow: "/", disallow: ["/api/"] },
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}

/** Common crawlers, previewers, monitors and headless tools. Matched case-insensitively. */
const BOT_PATTERN =
  /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|embedly|quora link preview|whatsapp|telegram|discord|slack|skype|vkshare|pinterest|redditbot|lighthouse|pagespeed|gtmetrix|headless|phantomjs|puppeteer|playwright|selenium|curl|wget|python-requests|httpclient|axios|node-fetch|go-http-client|okhttp|java\/|libwww|uptime|monitor|pingdom|statuscake|preview|vercel-screenshot|ahrefs|semrush|mj12|dotbot|petalbot|yandex|baidu|bytespider|gptbot|claudebot|ccbot|perplexity/i;

export function isBot(userAgent: string | null): boolean {
  return !userAgent || BOT_PATTERN.test(userAgent);
}

export function isPrefetch(headers: Headers): boolean {
  const purpose = `${headers.get("purpose") ?? ""} ${headers.get("sec-purpose") ?? ""} ${headers.get("x-purpose") ?? ""}`;
  return /prefetch|prerender|preview/i.test(purpose) || headers.has("next-router-prefetch");
}

import { Request, Response } from "express";
import https from "https";
import http from "http";

function fetchImage(url: string, res: Response, maxRedirects = 5) {
  if (maxRedirects <= 0) {
    res.status(502).json({ error: "Too many redirects" });
    return;
  }

  const mod = url.startsWith("https") ? https : http;

  mod.get(url, (proxyRes) => {
    if (proxyRes.statusCode && proxyRes.statusCode >= 300 && proxyRes.statusCode < 400 && proxyRes.headers.location) {
      fetchImage(proxyRes.headers.location, res, maxRedirects - 1);
      return;
    }

    if (!proxyRes.statusCode || proxyRes.statusCode >= 400) {
      res.status(proxyRes?.statusCode || 502).end();
      return;
    }

    res.setHeader("Content-Type", proxyRes.headers["content-type"] || "image/png");
    res.setHeader("Cache-Control", "public, max-age=86400");
    proxyRes.pipe(res);
  }).on("error", () => {
    res.status(502).json({ error: "Failed to fetch image" });
  });
}

async function proxy(req: Request, res: Response) {
  const { url } = req.query;

  if (!url || typeof url !== "string") {
    res.status(400).json({ error: "Missing url query parameter" });
    return;
  }

  try {
    new URL(url);
  } catch {
    res.status(400).json({ error: "Invalid URL" });
    return;
  }

  fetchImage(url, res);
}

export default { proxy };

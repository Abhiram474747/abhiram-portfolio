import { projects } from "@/data/projects";

/**
 * Tells the project modal whether a showcased website may be embedded in an iframe.
 *
 * Security: this endpoint only ever fetches URLs that are listed in data/projects.ts
 * (looked up by slug) — it never fetches a URL supplied by the caller, so it cannot be
 * used as an open proxy / SSRF vector.
 */
export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug");
  const project = projects.find((p) => p.slug === slug);

  if (!project?.url || project.livePreview === false) {
    return Response.json({ embeddable: false, reason: "unavailable" });
  }

  try {
    const res = await fetch(project.url, {
      method: "GET",
      redirect: "follow",
      signal: AbortSignal.timeout(6000),
      headers: { "user-agent": "Mozilla/5.0 (compatible; PortfolioPreviewCheck/1.0)" },
      cache: "no-store",
    });
    // We only need the headers.
    await res.body?.cancel();

    const xfo = res.headers.get("x-frame-options")?.toLowerCase().trim();
    if (xfo && (xfo.includes("deny") || xfo.includes("sameorigin") || xfo.includes("allow-from"))) {
      return Response.json({ embeddable: false, reason: "x-frame-options" });
    }

    const csp = res.headers.get("content-security-policy") ?? "";
    const fa = csp
      .split(";")
      .map((d) => d.trim())
      .find((d) => d.toLowerCase().startsWith("frame-ancestors"));
    if (fa && !fa.includes("*")) {
      return Response.json({ embeddable: false, reason: "csp-frame-ancestors" });
    }

    if (!res.ok) {
      return Response.json({ embeddable: false, reason: `status-${res.status}` });
    }
    return Response.json({ embeddable: true });
  } catch {
    return Response.json({ embeddable: false, reason: "unreachable" });
  }
}

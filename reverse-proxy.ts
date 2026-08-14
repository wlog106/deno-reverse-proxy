export default {
  async fetch(request: Request): Promise<Response> {
    const primary = Deno.env.get("PRIMARY_DOH_URL")!;
    const fallback = Deno.env.get("FALLBACK_DOH_URL") ?? "https://cloudflare-dns.com/dns-query";

    try {
      const resp = await fetch(primary, {
        method: request.method,
        headers: request.headers,
        body: request.method === "POST" ? request.body : undefined,
      });
      if (resp.ok) return resp;
      throw new Error("primary unhealthy");
    } catch {
      return fetch(fallback, {
        method: request.method,
        headers: request.headers,
        body: request.method === "POST" ? request.body : undefined,
      });
    }
  }
}

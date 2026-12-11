// Fail-closed scaffold. No catalog or static assets are exposed until OAuth is implemented.
export default {
  async fetch() {
    return new Response('The Lounge TV: member authentication is not configured yet.', {
      status: 503,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }
    });
  }
};

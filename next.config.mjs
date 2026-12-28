// Discovery files that MCP directories (PulseMCP and others) read from this domain.
const discovery = (source, type) => ({
  source,
  headers: [
    { key: "Content-Type", value: type },
    { key: "Access-Control-Allow-Origin", value: "*" },
  ],
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async headers() {
    return [
      discovery("/.well-known/ai-catalog.json", "application/ai-catalog+json"),
      discovery("/.well-known/mcp-server-card.json", "application/mcp-server-card+json"),
    ];
  },
};

export default nextConfig;

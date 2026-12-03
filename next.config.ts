import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /*
   * Development only.
   *
   * Next blocks cross-origin requests to its /_next dev resources from any
   * hostname other than localhost and the one the server was started with. A
   * phone opening http://<lan-ip>:3000 therefore gets the HTML but is refused
   * the dev endpoints behind it — HMR first — so the page arrives without its
   * dev tooling and the server logs "Blocked cross-origin request".
   *
   * Only the hostname is matched: no scheme, no port. `*` stands for exactly
   * one label, which is one octet in an IPv4 address, so this covers whatever
   * lease the router hands this machine on the local subnet rather than pinning
   * a single address that changes on the next reconnect.
   *
   * This has no effect on a production build, which does not serve /_next dev
   * resources at all.
   */
  allowedDevOrigins: ["192.168.1.*"],
};

export default nextConfig;

# HTTPS

GitHub Pages handles HTTPS on its default project URL. For self-hosting over a network, configure HTTPS at your reverse proxy (for example Caddy or Nginx) and proxy to port 8080; preserve COOP and COEP. Localhost is a secure context during local testing.

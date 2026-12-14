# Deployment guide

The site builds to plain static files in `dist/`. Any static host or web server works.

## 1. Pre-launch checklist

1. `src/data/settings.ts`: set `siteUrl` to the real domain, e.g. `https://www.mansainternationalschool.in`
   (used for canonical URLs, Open Graph tags, `sitemap.xml` and `robots.txt`).
2. `src/data/school.ts`: real phone, email, WhatsApp number, address, map embed, social links, affiliation details.
3. `src/data/disclosure.ts`: complete the CBSE Mandatory Disclosure and upload the PDFs it links to into `public/documents/`.
4. Replace illustrative photos with real ones, or set `useIllustrativeImages: false`.
5. Set `showPlaceholders: false`.
6. `npm run build` and check `npm run preview` page by page.

## 2. Build

```bash
npm ci
npm run build      # output in dist/
```

`dist/` contains one `index.html` per route (e.g. `dist/admissions/index.html`) with page-specific
title, description, canonical and social tags, so search engines and link previews work without JavaScript.

## 3. Nginx (VPS / shared server)

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name example.com www.example.com;
    return 301 https://www.example.com$request_uri;
}

server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name www.example.com;

    root /var/www/mis/dist;
    index index.html;

    ssl_certificate     /etc/letsencrypt/live/www.example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/www.example.com/privkey.pem;

    # Security headers
    add_header X-Content-Type-Options nosniff always;
    add_header Referrer-Policy strict-origin-when-cross-origin always;
    add_header X-Frame-Options SAMEORIGIN always;
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;

    gzip on;
    gzip_types text/css application/javascript application/json image/svg+xml text/xml text/plain;

    # Hashed build assets: cache for a year
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, max-age=31536000, immutable";
        try_files $uri =404;
    }

    # Images and fonts: cache for 30 days
    location ~* \.(webp|avif|png|jpg|jpeg|svg|ico|woff2?)$ {
        expires 30d;
        add_header Cache-Control "public, max-age=2592000";
        try_files $uri =404;
    }

    # HTML: always revalidate so new deploys show immediately
    location / {
        add_header Cache-Control "no-cache";
        try_files $uri $uri/ /index.html;   # SPA fallback
    }

    error_page 404 /index.html;
}
```

Upload with e.g. `rsync -avz --delete dist/ user@server:/var/www/mis/dist/`, then `sudo nginx -t && sudo systemctl reload nginx`.

## 4. HTTPS

On the server (Ubuntu): `sudo apt install certbot python3-certbot-nginx` then
`sudo certbot --nginx -d example.com -d www.example.com`. Certbot renews automatically; check with
`sudo certbot renew --dry-run`.

## 5. Other static hosts

| Host | Build command | Output | SPA fallback |
|---|---|---|---|
| Netlify | `npm run build` | `dist` | add `public/_redirects` with `/*  /index.html  200` |
| Vercel | `npm run build` | `dist` | add `vercel.json` with `{"rewrites":[{"source":"/(.*)","destination":"/index.html"}]}` |
| Cloudflare Pages | `npm run build` | `dist` | automatic for SPAs |
| Apache / cPanel | upload `dist/` contents | | `.htaccess`: `FallbackResource /index.html` |

Because every route already has its own `index.html`, direct links work even without the fallback;
the fallback only serves unknown URLs (which show the site's 404 page).

## 6. After launch

- Submit `https://<domain>/sitemap.xml` in Google Search Console.
- Create / claim the Google Business Profile with the same name, address and phone as the site.
- Re-run Lighthouse on the live domain (mobile and desktop).

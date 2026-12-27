import { redirects } from './redirects.ts';

const escape = (path: string) => path.replace(/[.]/g, '\\.').replace(/^\/|\/$/g, '');

/** Settings for the Apache server IONOS uses. Written to dist/.htaccess by the
 *  build, so the redirects are kept in one place. */
export const htaccess = `ErrorDocument 404 /404.html
AddDefaultCharset utf-8

RewriteEngine On

# One address for the live site. A test subdomain is left alone.
RewriteCond %{HTTP_HOST} ^(www\\.)?dwpolishers\\.co\\.uk$ [NC]
RewriteCond %{HTTPS} !=on [OR]
RewriteCond %{HTTP_HOST} !^www\\. [NC]
RewriteRule ^(.*)$ https://www.dwpolishers.co.uk/$1 [R=301,L,NE]

# Pages that have moved
${Object.entries(redirects).map(([from, to]) => `RewriteRule ^${escape(from)}/?$ ${to} [R=301,L,NE]`).join('\n')}

<IfModule mod_headers.c>
  Header set X-Content-Type-Options "nosniff"
  Header set Referrer-Policy "strict-origin-when-cross-origin"
  <FilesMatch "\\.(webp|woff2|css|js)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
</IfModule>
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css text/plain application/javascript text/javascript application/xml image/svg+xml
</IfModule>
`;

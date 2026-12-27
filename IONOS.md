# Putting the site on IONOS

The current WordPress site stays untouched until the last step, and can be switched back.

## 1. Try it on a test address

1. In IONOS, create a subdomain such as `new.dwpolishers.co.uk`.
2. In the web space, create a folder called `new-site`.
3. Upload everything inside `dist/` to that folder, including `.htaccess`, which some computers hide.
4. Connect the subdomain to the `new-site` folder and turn on its SSL certificate.
5. Check that the web space uses PHP 8.1 or newer.
6. Send a test enquiry with a photo. It goes to David's real inbox, so tell him first.

The test copy says "Draft" and asks search engines not to list it.

## 2. Go live

1. Settle [CONTENT-TO-CONFIRM.md](CONTENT-TO-CONFIRM.md).
2. Set `live: true` in `src/data/site.ts`, build again and upload the new files.
3. Save a full backup of the WordPress files and database.
4. Point `dwpolishers.co.uk` and `www.dwpolishers.co.uk` at the `new-site` folder. Change only where the website points. Leave the mail (MX) records alone, or David's email could stop.
5. Send one more test enquiry, and open a few old page addresses to check they redirect.

To go back, point the domain at the WordPress folder again. Keep that folder for a few weeks.

## If the package is WordPress only

If IONOS runs WordPress as a "Managed Application", the domain has to be disconnected from it before it can point at a folder ([IONOS help](https://www.ionos.co.uk/help/domains/connecting-a-domain-to-your-webspace/connecting-a-domain-to-a-webspace-directory/)). Some WordPress packages may not allow a separate folder for other files. If there is no web space or SFTP option in the account, check with IONOS before starting.

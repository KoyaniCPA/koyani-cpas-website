# Koyani CPA website

Plain HTML, CSS and JavaScript. No build step, no server, no paid services.

## Files
- index.html, services.html, about.html, who-we-serve.html, faq.html, contact.html, 404.html: the pages
- css/site.css: all styles (colors and fonts are set at the top under :root)
- js/site.js: phone menu, policy text, next tax date, contact form
- Contact form: js/site.js posts to a Google Apps Script (ENDPOINT) that emails the inquiry. If the script is redeployed at a new address, update ENDPOINT.
- img/, fonts/, favicon.svg: photo, share image, icons and fonts
- CNAME: the custom domain for GitHub Pages

## Common changes
- The header and footer are repeated in every page, so change them in all seven HTML files.
- Firm name: find and replace "Koyani CPA" and "Koyani <span>CPA</span>" in every HTML file, js/site.js and css/site.css. img/share.jpg also shows the name.
- Tax dates: index.html, in the "dates" section. Change both data-date and datetime. Update them every year.
- FAQs: change the visible answer and the matching text in the script block at the top of faq.html.

## Never put in this repository
It is public, and old versions stay in its history. No client information, tax documents or passwords.

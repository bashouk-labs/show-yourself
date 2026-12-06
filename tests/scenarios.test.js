/**
 * Real-world scenarios: links people meet on real sites (buttons, share
 * buttons, logins, newsletters, government portals) and real traps.
 * A false alarm here is a reason to uninstall: keep every case passing.
 * Run with: node tests/scenarios.test.js   (add --all to list every case)
 */
'use strict';
const path = require('path');
const A = require(path.join(__dirname, '..', 'analyzer.js'));

// [page host, href, visible text, expected] expected: ok (no alert), soft (yellow at most), trap (red)
const C = [
  // --- Music / video / streaming -------------------------------------------
  ['open.spotify.com', 'https://open.spotify.com/track/4uLU6hMCjMI75M1A2tKUQC', 'Replay', 'ok'],
  ['open.spotify.com', 'https://www.spotify.com/fr/premium/', 'spotify.com/premium', 'ok'],
  ['open.spotify.com', 'https://accounts.spotify.com/login?continue=https%3A%2F%2Fopen.spotify.com%2F', 'Log in', 'ok'],
  ['www.lemonde.fr', 'https://open.spotify.com/show/abc', 'Écouter sur Spotify', 'ok'],
  ['www.blog.com', 'https://spotify.link/xyz', 'open.spotify.com/track/xyz', 'ok'],
  ['www.blog.com', 'https://open.spotify.com/track/xyz', 'spotify.link/xyz', 'ok'],
  ['www.deezer.com', 'https://www.deezer.com/fr/track/123', 'Rejouer', 'ok'],
  ['www.youtube.com', 'https://youtu.be/dQw4w9WgXcQ', 'youtube.com/watch?v=dQw4w9WgXcQ', 'ok'],
  ['www.blog.com', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'youtu.be/dQw4w9WgXcQ', 'ok'],
  ['www.youtube.com', 'https://www.youtube.com/redirect?q=https%3A%2F%2Fwww.patreon.com%2Fx&v=1', 'patreon.com/x', 'ok'],
  ['www.youtube.com', 'https://accounts.google.com/ServiceLogin?continue=https%3A%2F%2Fwww.youtube.com%2F', 'Se connecter', 'ok'],
  ['www.netflix.com', 'https://help.netflix.com/fr/', 'help.netflix.com', 'ok'],
  ['www.twitch.tv', 'https://www.twitch.tv/directory', 'Parcourir', 'ok'],
  ['soundcloud.com', 'https://soundcloud.com/discover', 'soundcloud.com/discover', 'ok'],
  ['www.blog.com', 'https://music.apple.com/fr/album/123', 'Apple Music', 'ok'],
  ['www.blog.com', 'https://podcasts.apple.com/fr/podcast/123', 'podcasts.apple.com', 'ok'],
  ['www.disneyplus.com', 'https://www.disneyplus.com/fr-fr/home', 'disneyplus.com', 'ok'],
  ['www.primevideo.com', 'https://www.amazon.fr/gp/video/storefront', 'primevideo.com', 'soft'],

  // --- Big tech ----------------------------------------------------------------
  ['mail.google.com', 'https://drive.google.com/file/d/abc/view', 'drive.google.com', 'ok'],
  ['www.google.com', 'https://mail.google.com/mail/u/0/', 'Gmail.com', 'ok'],
  ['www.google.fr', 'https://www.google.com/intl/fr/about/', 'google.fr', 'ok'],
  ['www.google.com', 'https://www.google.com/url?q=https://www.wikipedia.org/&sa=U', 'wikipedia.org', 'ok'],
  ['outlook.live.com', 'https://www.microsoft365.com/', 'office.com', 'ok'],
  ['www.microsoft.com', 'https://dotnet.microsoft.com/apps/aspnet', 'ASP.NET', 'ok'],
  ['www.microsoft.com', 'https://learn.microsoft.com/', 'learn.microsoft.com', 'ok'],
  ['www.microsoft.com', 'https://teams.live.com/', 'teams.microsoft.com', 'ok'],
  ['www.blog.com', 'https://aka.ms/windows', 'aka.ms/windows', 'soft'],
  ['www.apple.com', 'https://apps.apple.com/fr/app/id123', 'apps.apple.com', 'ok'],
  ['www.apple.com', 'https://www.icloud.com/', 'iCloud.com', 'ok'],
  ['www.amazon.fr', 'https://www.amazon.fr/gp/cart/view.html', 'Panier', 'ok'],
  ['www.amazon.fr', 'https://www.amazon.com/', 'amazon.com', 'ok'],
  ['www.amazon.fr', 'https://aws.amazon.com/fr/', 'AWS', 'ok'],
  ['www.blog.com', 'https://amzn.to/3abc', 'amazon.fr/dp/B0123', 'soft'],
  ['www.blog.com', 'https://www.amazon.de/dp/B0123', 'amazon.fr', 'ok'],
  ['www.facebook.com', 'https://www.instagram.com/x', 'instagram.com/x', 'ok'],
  ['www.facebook.com', 'https://l.facebook.com/l.php?u=https%3A%2F%2Fwww.bbc.com%2Fnews&h=AT', 'bbc.com', 'ok'],
  ['www.instagram.com', 'https://l.instagram.com/?u=https%3A%2F%2Fwww.nike.com%2F&e=AT', 'nike.com', 'ok'],
  ['www.blog.com', 'https://wa.me/33612345678', 'WhatsApp', 'ok'],
  ['www.blog.com', 'https://api.whatsapp.com/send?text=https%3A%2F%2Fwww.blog.com%2Fpost', 'Partager sur WhatsApp', 'ok'],
  ['x.com', 'https://t.co/abc123', 'lemonde.fr/article…', 'soft'],
  ['x.com', 'https://twitter.com/elonmusk', 'twitter.com/elonmusk', 'ok'],
  ['www.blog.com', 'https://x.com/user', 'twitter.com/user', 'ok'],
  ['www.linkedin.com', 'https://lnkd.in/abc', 'linkedin.com/in/x', 'soft'],
  ['www.linkedin.com', 'https://www.linkedin.com/redir/redirect?url=https%3A%2F%2Fwww.bashouk.com&urlhash=x', 'bashouk.com', 'ok'],
  ['github.com', 'https://user.github.io/project/', 'user.github.io/project', 'ok'],
  ['github.com', 'https://raw.githubusercontent.com/u/r/main/README.md', 'README.md', 'ok'],
  ['github.com', 'https://github.com/login?return_to=https%3A%2F%2Fgithub.com%2Fu%2Fr', 'Sign in', 'ok'],
  ['www.reddit.com', 'https://out.reddit.com/t3_x?url=https%3A%2F%2Fwww.nytimes.com%2F&token=1', 'nytimes.com', 'ok'],
  ['discord.com', 'https://discord.gg/abc', 'discord.gg/abc', 'ok'],
  ['www.blog.com', 'https://discord.com/invite/abc', 'discord.gg/abc', 'ok'],
  ['www.blog.com', 'https://t.me/channel', 'telegram.me/channel', 'ok'],
  ['www.paypal.com', 'https://www.paypal.me/user', 'paypal.me/user', 'ok'],
  ['www.blog.com', 'https://www.paypal.com/donate?hosted_button_id=X', 'Faire un don', 'ok'],

  // --- Share buttons (url= in the query) --------------------------------------
  ['www.lemonde.fr', 'https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fwww.lemonde.fr%2Farticle', 'Partager', 'ok'],
  ['www.lemonde.fr', 'https://twitter.com/intent/tweet?url=https%3A%2F%2Fwww.lemonde.fr%2Farticle&text=x', 'Tweeter', 'ok'],
  ['www.lemonde.fr', 'https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fwww.lemonde.fr%2Farticle', 'LinkedIn', 'ok'],
  ['www.lemonde.fr', 'https://pinterest.com/pin/create/button/?url=https%3A%2F%2Fwww.lemonde.fr%2Fa&media=https%3A%2F%2Fimg.lemonde.fr%2Fa.jpg', 'Pin it', 'ok'],
  ['www.lemonde.fr', 'https://www.reddit.com/submit?url=https%3A%2F%2Fwww.lemonde.fr%2Farticle', 'Reddit', 'ok'],
  ['www.blog.com', 'https://web.archive.org/web/2024/https://www.blog.com/', 'Archive', 'ok'],

  // --- Login / SSO / payment flows ---------------------------------------------
  ['www.notion.so', 'https://accounts.google.com/o/oauth2/v2/auth?client_id=x&redirect_uri=https%3A%2F%2Fwww.notion.so%2Fgoogle', 'Continue with Google', 'ok'],
  ['www.canva.com', 'https://appleid.apple.com/auth/authorize?redirect_uri=https%3A%2F%2Fwww.canva.com%2Fapple', 'Continue with Apple', 'ok'],
  ['shop.example-store.com', 'https://checkout.stripe.com/c/pay/cs_live_abc', 'Payer', 'ok'],
  ['shop.example-store.com', 'https://example-store.myshopify.com/cart', 'Panier', 'ok'],
  ['www.vinted.fr', 'https://www.vinted.fr/member/signup?ref_url=https%3A%2F%2Fwww.vinted.fr%2F', "S'inscrire", 'ok'],
  ['www.booking.com', 'https://account.booking.com/sign-in?op_token=x', 'Se connecter', 'ok'],
  ['www.airbnb.fr', 'https://www.airbnb.com/rooms/123', 'airbnb.fr', 'ok'],
  ['www.blog.com', 'https://www.booking.com/hotel/fr/x.html?aid=123', 'Booking.com', 'ok'],
  ['www.etsy.com', 'https://www.etsy.com/signin?from_page=https%3A%2F%2Fwww.etsy.com%2Fcart', 'Sign in', 'ok'],

  // --- Dashboards that list domains ---------------------------------------------
  ['dash.cloudflare.com', 'https://dash.cloudflare.com/abc/bashouk.com', 'bashouk.com', 'ok'],
  ['ap.www.namecheap.com', 'https://ap.www.namecheap.com/domains/domaincontrolpanel/mysite.com', 'mysite.com', 'ok'],
  ['vercel.com', 'https://vercel.com/team/project', 'project.vercel.app', 'ok'],
  ['app.netlify.com', 'https://app.netlify.com/sites/x/overview', 'x.netlify.app', 'ok'],
  ['search.google.com', 'https://search.google.com/search-console?resource_id=sc-domain:bashouk.com', 'bashouk.com', 'ok'],
  ['www.ovh.com', 'https://www.ovh.com/manager/#/web/domain/bashouk.fr', 'bashouk.fr', 'ok'],
  ['console.firebase.google.com', 'https://console.firebase.google.com/project/x', 'x.web.app', 'ok'],
  ['analytics.google.com', 'https://analytics.google.com/analytics/web/#/p123', 'www.bashouk.com', 'ok'],

  // --- Government sites ---------------------------------------------------------
  ['govextra.gov.il', 'https://www.gov.il/he', 'GOV.IL', 'ok'],
  ['www.google.com', 'https://www.gov.il/he', 'www.gov.il', 'ok'],
  ['www.gov.il', 'https://my.gov.il/', 'my.gov.il', 'ok'],
  ['www.gov.il', 'https://www.btl.gov.il/', 'ביטוח לאומי', 'ok'],
  ['www.gov.uk', 'https://www.tax.service.gov.uk/', 'GOV.UK', 'ok'],
  ['www.service-public.fr', 'https://www.impots.gouv.fr/accueil', 'impots.gouv.fr', 'ok'],
  ['www.impots.gouv.fr', 'https://www.service-public.fr/', 'service-public.fr', 'ok'],
  ['www.impots.gouv.fr', 'https://franceconnect.gouv.fr/', 'FranceConnect', 'ok'],
  ['www.ameli.fr', 'https://assure.ameli.fr/', 'ameli.fr', 'ok'],
  ['www.usa.gov', 'https://www.irs.gov/', 'IRS.gov', 'ok'],
  ['www.usa.gov', 'https://www.irs.gov/', 'USA.gov', 'ok'],
  ['www.canada.ca', 'https://www.cra-arc.gc.ca/', 'canada.ca', 'soft'],
  ['www.mit.edu', 'https://web.mit.edu/', 'MIT.edu', 'ok'],
  ['www.ox.ac.uk', 'https://www.ox.ac.uk/admissions', 'ox.ac.uk', 'ok'],

  // --- News / newsletters / tracking --------------------------------------------
  ['mail.google.com', 'https://click.lemonde.fr/?qs=abc', 'www.lemonde.fr', 'ok'],
  ['mail.google.com', 'https://u123.ct.sendgrid.net/ls/click?upn=abc', 'www.lemonde.fr', 'soft'],
  ['mail.google.com', 'https://email.mg.substack.com/c/abc', 'substack.com', 'soft'],
  ['mail.google.com', 'https://links.ticketmaster.com/ctt?kn=1', 'ticketmaster.fr', 'soft'],
  ['mail.google.com', 'https://hs-123.s.hubspotemail.net/x', 'www.hubspot.com', 'soft'],
  ['www.reuters.com', 'https://www.reuters.com/markets/companies/AMZN.O', 'Amazon.com Inc', 'soft'],
  ['www.bfmtv.com', 'https://www.bfmtv.com/economie/booking', 'Booking.com', 'soft'],
  ['www.lemonde.fr', 'https://www.lemonde.fr/pixels/article/x', 'Le site Leboncoin.fr a été piraté', 'soft'],
  ['fr.wikipedia.org', 'https://fr.wikipedia.org/wiki/Amazon', 'Amazon.com', 'ok'],
  ['en.wikipedia.org', 'https://en.wikipedia.org/wiki/Booking.com', 'Booking.com', 'ok'],

  // --- Text that is not a domain --------------------------------------------------
  ['www.blog.com', 'https://drive.google.com/file/d/x', 'rapport.zip', 'ok'],
  ['www.blog.com', 'https://drive.google.com/file/d/x', 'video.mov', 'ok'],
  ['www.blog.com', 'https://nodejs.org/', 'Node.js', 'ok'],
  ['www.blog.com', 'https://vuejs.org/', 'Vue.js', 'ok'],
  ['www.blog.com', 'https://www.last.fm/user/x', 'Last.fm', 'ok'],
  ['github.com', 'https://github.com/u/r/blob/main/setup.py', 'setup.py', 'ok'],
  ['github.com', 'https://github.com/u/r/blob/main/index.ts', 'index.ts', 'ok'],
  ['www.blog.com', 'https://www.blog.com/v1.2.3', 'Version 1.2.3', 'ok'],
  ['www.blog.com', 'mailto:contact@bashouk.com', 'contact@bashouk.com', 'ok'],
  ['www.blog.com', 'https://www.blog.com/contact', 'contact@bashouk.com', 'ok'],
  ['www.blog.com', 'https://www.blog.com/p', 'Mr.Robot', 'ok'],
  ['www.blog.com', 'https://www.blog.com/p', 'Fin.Ok', 'ok'],

  // --- Brand moves / acquisitions / several domains --------------------------------
  ['www.blog.com', 'https://www.meta.com/', 'facebook.com', 'ok'],
  ['www.blog.com', 'https://www.x.com/', 'twitter.com', 'ok'],
  ['www.blog.com', 'https://www.microsoft.com/skype', 'skype.com', 'ok'],
  ['www.blog.com', 'https://www.paypal.com/fr/home', 'paypal.fr', 'ok'],
  ['www.blog.com', 'https://www.netflix.com/fr/', 'netflix.fr', 'ok'],
  ['www.blog.com', 'https://www.leboncoin.fr/', 'leboncoin.fr', 'ok'],
  ['www.blog.com', 'https://www.zalando.fr/', 'zalando.com', 'soft'],
  ['www.blog.com', 'https://www.ikea.com/fr/fr/', 'ikea.fr', 'soft'],

  // --- Real traps (must be red) -----------------------------------------------------
  ['mail.google.com', 'https://paypal-secure-login.com/signin', 'https://www.paypal.com/signin', 'trap'],
  ['mail.google.com', 'https://login.rnicr0soft.com/', 'login.microsoft.com', 'trap'],
  ['mail.google.com', 'https://bit.ly/3abc', 'www.paypal.com', 'soft'],
  ['mail.google.com', 'http://paypal.com.secure-login.verify-now.net/login', 'paypal.com', 'trap'],
  ['mail.google.com', 'https://xn--80ak6aa92e.com/', 'apple.com', 'trap'],
  ['mail.google.com', 'https://www.gov-il-refund.com/pay', 'GOV.IL', 'trap'],
  ['mail.google.com', 'https://gov.il.refund-portal.com/pay', 'www.gov.il', 'trap'],
  ['mail.google.com', 'https://impots-gouv-remboursement.fr/', 'impots.gouv.fr', 'trap'],
  ['mail.google.com', 'https://ameli-remboursement.info/', 'ameli.fr', 'trap'],
  ['mail.google.com', 'https://www.irs-gov-refund.com/', 'IRS.gov', 'trap'],
  ['mail.google.com', 'https://evil.co.il/', 'www.gov.il', 'trap'],
  ['mail.google.com', 'https://www.service-public-fr.com/', 'service-public.fr', 'trap'],
  ['mail.google.com', 'https://netflix-billing.help/', 'netflix.com', 'trap'],
  ['mail.google.com', 'https://spotify-premium-renew.com/', 'spotify.com', 'trap'],
  ['mail.google.com', 'https://open-spotify.co/track', 'open.spotify.com', 'trap'],
  ['mail.google.com', 'https://www.amazon.fr.order-check.net/', 'amazon.fr', 'trap'],
  ['mail.google.com', 'https://accounts.google.com.evil-site.ru/', 'accounts.google.com', 'trap'],
  ['mail.google.com', 'https://www.google.com/url?q=https://paypal-secure-login.com/', 'paypal.com', 'trap'],
  ['mail.google.com', 'https://l.facebook.com/l.php?u=https%3A%2F%2Fpaypal-secure-login.com%2F', 'paypal.com', 'trap'],
  ['www.blog.com', 'https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fpaypal-secure-login.com', 'Partager', 'trap'],
  ['mail.google.com', 'https://evil-site.com/', 'bashouk.com', 'soft'],
  ['mail.google.com', 'https://my-gov.il-services.com/', 'my.gov.il', 'trap'],
  ['mail.google.com', 'https://www.gov.uk.tax-refund.co/', 'GOV.UK', 'trap'],
  ['mail.google.com', 'https://gouv.fr-amendes.com/', 'antai.gouv.fr', 'trap'],
  // already on that exact page: the click goes nowhere new
  ['www.phish-shop.com', 'https://www.phish-shop.com/login', 'paypal.com', 'ok'],
  // user content on the webmail's own domain: still a lie
  ['mail.google.com', 'https://sites.google.com/view/paypal-verify', 'www.paypal.com', 'trap'],
  ['mail.google.com', 'https://docs.google.com/forms/d/e/abc/viewform', 'login.microsoftonline.com', 'trap'],
  ['outlook.live.com', 'https://onedrive.live.com/view?id=abc', 'docusign.com', 'trap'],
  // unknown site named in the text: yellow warning, no block
  ['mail.google.com', 'https://ikea.xyz/promo', 'ikea.fr', 'soft'],
  ['mail.google.com', 'https://ticketmaster.tk/', 'ticketmaster.fr', 'soft'],
  ['mail.google.com', 'https://ikea.netlify.app/', 'ikea.com', 'soft'],
  // login that returns to an evil site
  ['mail.google.com', 'https://accounts.google.com/ServiceLogin?continue=https%3A%2F%2Fpaypal-secure-login.com%2F', 'Se connecter', 'trap'],
  // a free hosting site pretending to be gov
  ['mail.google.com', 'https://gov-il.netlify.app/', 'gov.il', 'trap'],
  ['mail.google.com', 'https://gov-il.github.io/', 'www.gov.il', 'trap'],
];

const rank = { none: 0, caution: 1, danger: 2 };
let bad = 0;
const rows = [];
for (const [page, href, text, exp] of C) {
  let r;
  try { r = A.analyzeLink(href, text, null, 0, page); } catch (e) { r = { severity: 'CRASH ' + e.message, findings: [] }; }
  const sev = r ? r.severity : 'none';
  const s = rank[sev];
  const okay = exp === 'ok' ? s === 0 : exp === 'soft' ? s <= 1 : s === 2;
  if (!okay) bad++;
  const why = r && r.findings ? r.findings.filter(f => f.level === 'danger' || f.level === 'caution').map(f => f.level[0].toUpperCase() + ':' + f.title).join(' | ') : '';
  rows.push((okay ? '  ok  ' : ' FAIL ') + exp.padEnd(5) + sev.padEnd(8) + page.padEnd(24) + JSON.stringify(text).padEnd(40) + href.slice(0, 70) + (okay ? '' : '\n        -> ' + why));
}
const all = process.argv.includes('--all');
console.log('Show Yourself: real-world scenarios\n');
const shown = rows.filter(function (r) { return all || r.startsWith(' FAIL'); });
if (shown.length) console.log(shown.join('\n') + '\n');
console.log((C.length - bad) + ' passed, ' + bad + ' failed');
process.exit(bad ? 1 : 0);

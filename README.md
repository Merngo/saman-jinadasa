# saman-jinadasa

Personal website for Jayanath Saman Jinadasa. Plain HTML, CSS and JavaScript: no build step and no server.

```
index.html    page content
style.css     design
script.js     menu, filters, music corner, contact form (settings at the top)
assets/       portrait, project images, music photo, favicon, sharing image
```

To preview it, open `index.html` in a browser.

## Before going live

1. **Contact details.** Email, WhatsApp number and location are set at the top of `script.js`. If they change, update `index.html` too, which covers visitors without JavaScript. The form has no server: it opens the visitor's WhatsApp or email app with the inquiry written, and they press send.
2. **Photos (optional).** The current ones come from small originals. To swap in better ones, keep the same file names:
   - `assets/portrait.jpg` (square, shown as a circle, ideally 1000 x 1000 or larger)
   - `assets/music-portrait.jpg` (4:5)
3. **Sample projects.** Search `index.html` for `[Project Title]` and fill in or delete the three sample cards.
4. **Timeline.** Check that each role sits in the right era.

## Deploy to GitHub Pages

1. Commit the files and push them to the `main` branch.
2. On GitHub, open the repository's **Settings**, then **Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose the `main` branch and the `/ (root)` folder, then **Save**.
5. After a minute or two the site is at `https://merngo.github.io/saman-jinadasa/`.

GitHub Pages on a private repository needs a paid GitHub plan. On the free plan the repository must be public.

## Custom domain (optional)

Enter the domain under **Settings > Pages > Custom domain** and add the DNS records GitHub shows. GitHub then creates the `CNAME` file for you. Afterwards, replace `https://merngo.github.io/saman-jinadasa/` in the `<head>` of `index.html` with the new address so that link previews keep working.

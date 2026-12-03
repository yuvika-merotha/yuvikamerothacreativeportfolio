# Yuvika Merotha — Portfolio

Personal film and photography portfolio. Plain HTML, CSS and a tiny bit of JavaScript — no frameworks, nothing to install.

## What's in this folder

```
index.html        The page itself: all the text and the order of everything
css/style.css     How it looks: colors, fonts, spacing, layout
js/script.js      Two small effects: the progress line and the scrolling photo strip
images/           Every photo and film still
videos/hero.mp4   The video at the top of the page
```

## How to make changes

**Change text** — open `index.html`, find the words, edit them, save. (Tip: on GitHub, click the file, then the pencil icon.)

**Change a color** — open `css/style.css`. The colors are listed at the very top under "Colors & fonts".

**Swap a photo** — put the new image in the `images/` folder with the *same file name* as the one you're replacing.

**Add a film project** — in `index.html`, copy one whole `<article class="film"> ... </article>` block, paste it below the last project, then change the title, details and image paths.

## Put it online with GitHub Pages

1. On github.com, create a new **public** repository (for example `portfolio`).
2. Click **Add file → Upload files** and drag in everything from this folder (`index.html`, `css`, `js`, `images`, `videos`, `README.md`). Click **Commit changes**.
3. Go to **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, pick `main` and `/ (root)`, then **Save**.
4. After a minute or two your site is live at `https://YOUR-USERNAME.github.io/portfolio/`.

Tip: if you name the repository `YOUR-USERNAME.github.io`, the site lives at `https://YOUR-USERNAME.github.io/` with no extra path.

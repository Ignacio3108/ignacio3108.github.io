# Nachu2j's Blog

My personal blog and photo gallery made with plain HTML, CSS and JavaScript. There is no framework, build step or dependency: the files in this repository are the site.

## Running it

Open `index.html` in a browser, or serve the folder locally:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>. To publish, push to the repository that GitHub Pages serves.

## Structure

```
index.html        Home page: title and article cards
gallery.html      Image wall with a full-screen viewer
articles/         One HTML file per article
templates/        Starting points for new pages (copy them, don't edit them)
images/           All pictures
styles/style.css  All styling
scripts/main.js   Image reveal and full-screen viewer
```

## How it works

### Pages

Every page is a standalone HTML file that loads the same stylesheet and script. The header and footer are repeated in each file, so **a change to the menu or footer must be made in every page and template**.

Links are relative. Pages in the main folder use `./`, and pages in `articles/` or `templates/` use `../`.

### Styling

`style.css` is divided into numbered sections, listed at the top of the file.

- **Design tokens** (`:root`) hold the colours, font, weights, margins and easing curves. Change the look there first.
- **Font:** `Helvetica Neue`, then `Helvetica`, `Arial` and the system sans-serif. No fonts are downloaded. The thin headlines need Helvetica Neue, which mainly Apple devices have; other devices show a heavier substitute.

### Layout

Put content in `.wrap` (page margins and maximum width), then use `.grid` for 12 columns:

```html
<div class="wrap">
    <div class="grid">
        <div class="span-7">Wide column</div>
        <div class="span-4 start-9">Narrow column</div>
    </div>
</div>
```

`.span-N` sets the width and `.start-N` the starting column. Only the values defined in `style.css` exist. At 760px and below, every grid item becomes full width.

### Images

Each image sits in a `.frame`, with a class that sets its shape:

```html
<figure class="span-6">
    <div class="frame ratio-4x5" data-reveal>
        <img src="../images/photo.jpg" alt="Describe the image" loading="lazy">
    </div>
    <figcaption class="small muted">Caption</figcaption>
</figure>
```

Shapes are `ratio-1x1`, `4x5`, `3x4`, `3x2`, `16x9` and `21x9`, all of which crop the image. `ratio-auto` keeps its own proportions.

### Animation and JavaScript

- **Title:** each line of the home page heading slides up on load (CSS only). `--i` sets the order.
- **Reveal:** each page adds a `js` class to `<html>`. Frames with `data-reveal` then start under a cover, which slides away when `main.js` sees the frame scroll into view. Keep the cover approach: clipping the frame itself stops some browsers from detecting it.
- **Viewer:** a link with `data-lightbox` opens its `href` full screen. The image's `alt` text is the caption. Arrow keys move between images and Esc closes it.
- **Reduced motion:** animations are turned off for visitors who ask their device for less motion.

Without JavaScript, images show normally and gallery links open the image file.

## Adding content

### An article

1. Copy `templates/article.html` or `templates/photo-essay.html` into `articles/`. Name it by date, `DD-MM-YYYY.html`.
2. Change the tab title, heading, date, text and images. Delete the blocks you don't need, and the instruction comment.
3. In `index.html`, copy the commented "COPY THIS" card and point it to the new file.

### A gallery image

Add a `<figure>` block to `gallery.html`, copying an existing one. Set `href`, `src`, `alt`, and the image's real `width` and `height`.

### A new gallery page

Copy `templates/gallery.html` into the main folder, change every `../` to `./`, and link to it from the menu.

## Image files

- Use JPEG for photos, and check that the extension matches the real format (renaming a WebP to `.jpg` doesn't convert it).
- Avoid spaces in filenames.
- Names are case-sensitive on GitHub Pages.
- Around 2000px on the longest side is plenty.

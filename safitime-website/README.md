# Safitime Cleaning Services – Website

A simple static website (HTML + CSS + JavaScript). No installs, no build step.

## Files

```
index.html        the page shell (title, fonts, links to the files below)
css/styles.css    the whole design (colours are at the top of the "DESIGN" part)
js/app.js         all pages, content, menu, filters and the quote form
images/logo.png   the Safitime logo (transparent background)
```

## Common edits (all in `js/app.js`)

| To change…                     | Look for…                               |
| ------------------------------ | --------------------------------------- |
| Phone number / email           | `SETTINGS` at the top                   |
| Services and their descriptions| `const services`                        |
| Service areas                  | `const areas`                           |
| Blog topics                    | `const blogTopics`                      |
| Brand colours                  | `:root { --leaf: … }` in `css/styles.css` |

## Receiving quote requests by email

1. Create a free form at https://formspree.io and copy its address (looks like `https://formspree.io/f/abcdwxyz`).
2. Paste it into `FORM_ENDPOINT` at the top of `js/app.js`.

Until you do, the quote form opens the visitor's email app with the request already written.

## Preview on your computer

Just double-click `index.html`. 

## Publish with GitHub Pages

1. Put these files in a GitHub repository (index.html must be at the top level).
2. Repository → **Settings → Pages** → Source: **Deploy from a branch** → Branch: **main**, folder **/ (root)** → Save.
3. After about a minute your site is live at `https://YOUR-USERNAME.github.io/YOUR-REPO/`.

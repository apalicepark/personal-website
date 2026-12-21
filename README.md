# personal-website

live at https://apalicepark.github.io/personal-website/

## build

plain HTML, CSS and a little JavaScript, set in Geist. GitHub Pages serves it straight from `main`.

## files

- `index.html` home: bio, education, a few experiences, projects, skills
- `experience.html`, `projects.html`, `smartroutes.html`, `about.html`, `contact.html` one page each
- `style.css` layout and styling
- `script.js` scroll fade-in, the "is a ___" switcher, and the hover notes on the about page, and the phone menu button
- `images/` photos: `me.png` (self-portrait), `love-01.jpg` to `love-06.jpg`, project covers
- `files/resume.pdf` resume

## running it locally

```bash
git clone https://github.com/apalicepark/personal-website.git
cd personal-website
npx serve
```

then open the address it prints. links leave off `.html` (GitHub Pages handles that), so use `npx serve`, which does the same; `python3 -m http.server` won't.

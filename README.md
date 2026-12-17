# Chukwuebuka Ijezue — academic website

A static academic website hosted with GitHub Pages. It retains the original minimal layout, Segoe UI typography, white background, blue links, and circular profile photograph.

## Files

- `index.html`: academic profile, Ph.D. update, publications, teaching, and education.
- `projects.html`: research and software projects in the original card layout.
- `cv.html`: education, experience, skills, and resume links.
- `assets/site.css`: original site styles, content formatting, and optional dark mode.
- `assets/site.js`: light-by-default theme toggle, with saved visitor preferences.
- `files/Chukwuebuka_Ijezue_Resume.pdf`: current resume.
- `images/profile.jpg`: original profile photograph.

## Local preview

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000`. No installation or build step is needed.

## Updating

Edit the relevant HTML directly. Keep the shared navigation and email links consistent across pages. Replace the resume at its existing path to preserve its links. Push updates to the repository's configured GitHub Pages branch to publish.

The site opens in light mode unless a visitor has explicitly chosen dark mode. The header control saves that choice when local storage is available. Without JavaScript, the site remains in light mode and all content and navigation are available.

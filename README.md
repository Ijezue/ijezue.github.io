# Chukwuebuka Ijezue — academic website

A responsive, accessible academic website served directly by GitHub Pages. Built with plain HTML, CSS, and JavaScript; no framework, package installation, or build step is required.

## Pages and assets

- `index.html`: biography, research interests, updates, publications, teaching, and education.
- `projects.html`: research and software projects with topic filters.
- `cv.html`: education, experience, skills, and resume download.
- `assets/site.css`: shared styles, responsive layout, dark mode, and print styles.
- `assets/site.js`: theme preference and project filtering.
- `files/Chukwuebuka_Ijezue_Resume.pdf`: the current resume, linked from the CV page.
- `images/profile.jpg`: profile photograph.

## Preview locally

From the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000` in a browser.

## Updating content

Edit the relevant HTML page directly. The shared header, sidebar, and footer appear in all three pages, so keep those consistent when updating contact details or navigation. Replace the PDF at its existing path to update the resume without changing download links.

The visitor's operating system sets the initial color theme. The header toggle overrides it and saves the choice in local storage when available. All content and navigation remain available without JavaScript; JavaScript adds theme controls and project filters.

Publish through the repository's existing GitHub Pages configuration by pushing the updated files to its configured source branch. No separate hosting service is needed.

Content was refreshed in December 2026 using the supplied resume. Publication titles, authors, and paper links were checked against arXiv and ACL Anthology. The EMCAD work is explicitly labeled as a preprint.

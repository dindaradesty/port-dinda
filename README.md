# Dinda's Creative Journal

A vanilla HTML, CSS, and JavaScript portfolio for Dinda Radesti.

## Run locally

Open `index.html` directly in a browser, or serve this folder with any local web server. No build step or package installation is required.

The resume download links in the header and hero use `assets/resume-dinda-radesti.pdf`. Keep that file in sync when updating the profile, education, experience, projects, or skills in the portfolio.

## Replace the placeholders

The project now expects these two supplied portraits in `assets/images/`. They are automatically rendered in grayscale:

- `assets/images/dinda-hero.jpg` - the first supplied photo, used in the hero.
- `assets/images/dinda-about.jpg` - the second supplied photo, used in About.

If either portrait file is missing, the page keeps its CSS portrait fallback instead of showing a broken image. The apparel project includes its four PDL design views in `assets/images/`:

- `assets/images/pdl-abu.jpg`
- `assets/images/pdl-merah.jpg`
- `assets/images/pdl-coklat.jpg`
- `assets/images/celana-pdl.jpg`

The Education section uses `assets/images/smkn-1-karawang.png` for the SMK Negeri 1 Karawang crest.

The Certifications section shows the competency certificates, including the English certification and Gemini Certified Student credential, plus the Coding Camp 2026 completion certificate from `assets/certificates/`. Each certificate card links to its full document. Add future competition certificates to this section when they are available.

The PDL project opens as a framed, single-image teaser that keeps the full CorelDRAW screenshot visible without zooming or cropping. Click the teaser or its link to browse the four views with the gallery arrows, thumbnail buttons, keyboard arrows, or touch swipes. The Photo Journal's Cimory Dairyland and Kebun Raya Bogor collections read their photo lists from `cimoryPhotos` and `kebunRayaPhotos` in `script.js`. Both collections keep their images at a 16:9 ratio in the same varied scrapbook layout. Add photos to the matching folder under `assets/images/photography/`, then add entries to the corresponding list with each filename, alt text, title, and caption. Missing files remain clearly labeled placeholders instead of broken images.

The ANDÉ brand guidelines are a team graphic-design project with 23 ordered PNG pages in `assets/images/brand-guidelines/` (`bg-1.png` through `bg-23.png`). Open the project card to browse the guidelines with the gallery arrows, page thumbnails, keyboard arrows, or touch swipes.

The current photo files are `cimory1.jpg` through `cimory8.jpg` and `krb-1.jpg` through `krb-11.jpg`. To include another photo, copy an existing entry in the matching photo list, change its `filename`, `alt`, `title`, and `caption`, and put the matching file in that collection's folder. The project already has a lightbox for viewing gallery photos larger.

The Nekakultur project uses these supplied screens in `assets/images/`: `nk-welcome.jpg`, `nk-login.jpg`, `nk-daerah.jpg`, `nk-tari.jpg`, `nk-pakaian.jpg`, `nk-alat.jpg`, `nk-makanan.jpg`, and `nk-kuis.jpg`. Social profile URLs are intentionally not included because they were not provided.

## Main files

- `index.html` contains the content and page structure.
- `style.css` contains the scrapbook visual system and responsive layouts.
- `script.js` contains navigation, project filters, the photo lightbox, reveal animations, and the automatic footer year.

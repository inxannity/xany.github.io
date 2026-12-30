# Little Worlds — Art Portfolio Starter

A responsive, dreamy art portfolio made with plain HTML, CSS, and JavaScript for GitHub Pages.

## Files
- `index.html` — page structure and starter project content
- `style.css` — layout, colors, responsive styles, and decorative artwork placeholders
- `script.js` — palette shifting, category filters, and project detail popups
- `assets/images/` — put your artwork images here

## Preview locally
Open `index.html` in your browser. No build step or package install is needed.

## Personalize it
1. Replace the sample project names, dates, descriptions, and categories in `index.html`.
2. Put image files in `assets/images/`.
3. For each project card, replace the decorative `<span class="artwork ...">...</span>` with an image, for example:
   ```html
   <span class="artwork">
     <img src="assets/images/my-sculpture.jpg" alt="A ceramic sculpture on a studio table">
   </span>
   ```
4. Add this CSS so images fill the artwork area:
   ```css
   .artwork img {
     width: 100%;
     height: 100%;
     display: block;
     object-fit: cover;
   }
   ```
5. Replace `hello@example.com` in `index.html` with the email address you want to publish, or remove the contact link.

Project card details are stored in each card's `data-title`, `data-year`, `data-medium`, `data-description`, and `data-art` attributes. Keep these values in sync with the visible title and artwork class.

## Publish with GitHub Pages
1. Create a new GitHub repository, e.g. `little-worlds-portfolio`.
2. Upload the contents of this folder (the files `index.html`, `style.css`, `script.js`, and `assets/`), not just the outer folder.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose branch **main** and folder **/(root)**, then click **Save**.
6. Wait for the deployment to finish. The URL will appear on the Pages settings screen. For a project repository it is usually `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

If you want the URL `https://YOUR-USERNAME.github.io/` without a repository suffix, the repository needs to be named exactly `YOUR-USERNAME.github.io`.

## Notes
- The sample artwork blocks are CSS-made visual placeholders, not images of your real work.
- Google Fonts are loaded from Google Fonts when visitors are online; fallback fonts are included.
- No build step, backend, or paid hosting is required.

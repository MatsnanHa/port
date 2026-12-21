# Matsnan Haqqi — Portfolio Website

A responsive, editorial-style one-page portfolio with content stored separately from the design. It is built as a lightweight static website and prepared for Decap CMS.

## What's included

- `index.html` — portfolio layout and page sections.
- `assets/css/styles.css` — responsive visual styling.
- `assets/js/main.js` — loads profile and project information from JSON and renders the category filters.
- `content/profile.json` — editable home introduction and contact details.
- `content/projects.json` — editable projects and experiences.
- `admin/` — Decap CMS dashboard files.
- `assets/images/` — starter illustrations, including an anonymized Odoo intercompany flowchart and placeholders for SAP rollout photos and other project visuals.
- `assets/uploads/` — upload destination for images added through the CMS.

## Important: update before publishing

1. Replace `your.email@example.com` and `+62 8XX-XXXX-XXXX` in the CMS or `content/profile.json` with the correct public contact details.
2. Review every project description for accuracy and add links to the relevant repositories, articles, thesis, or publications.
3. Replace the SAP and creative-project placeholder visuals with photographs you are allowed to publish. Do not publish customer data, internal screenshots, credentials, or confidential company information.
4. Add the exact production title, dates, and role for the theatre and modeling experiences.
5. Add the URL of the separate book/film writing website once it is ready.

## Preview locally

Because the portfolio loads JSON files with `fetch()`, open it through a local web server rather than double-clicking `index.html`.

With Python installed, open a terminal in this folder and run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Recommended publishing setup: GitHub + Cloudflare Pages + Decap CMS Turbo

### A. Put the website in GitHub

1. Create a new GitHub repository, for example `matsnan-portfolio`.
2. Upload the contents of this folder to the root of the repository. The repository should contain `index.html`, `content/`, `assets/`, and `admin/` at the top level.
3. Use the `main` branch.

### B. Publish with Cloudflare Pages

1. Sign in to Cloudflare and open **Workers & Pages**.
2. Create a Pages project and connect the GitHub repository.
3. Use these settings for this plain HTML website:
   - Production branch: `main`
   - Build command: `exit 0`
   - Build output directory: `.`
4. Deploy the project and copy the public URL, for example `https://your-project.pages.dev`.

Cloudflare Pages can automatically redeploy when changes are pushed to the connected Git repository.

### C. Add the editing dashboard with Decap Turbo

1. Create an account at `https://turbo.decapcms.org/`.
2. Create an organization. The documented Free plan starts with one site and one seat.
3. In the organization, connect GitHub and install/authorize the Decap GitHub App for the repository that contains this portfolio.
4. Create a Decap Turbo site using the same repository and the `main` branch.
5. Set the site's Admin interface URL to the Cloudflare Pages URL followed by `/admin/`, for example `https://your-project.pages.dev/admin/`.
6. Copy the **Site ID** shown on the site's Overview page.
7. Open `admin/config.yml` in this repository and replace:

   ```yaml
   turbo_site_id: REPLACE_WITH_YOUR_DECAP_TURBO_SITE_ID
   ```

   with the Site ID from your Decap Turbo dashboard.
8. Commit and push the change to GitHub. Cloudflare Pages will redeploy the site.
9. Open `https://your-project.pages.dev/admin/` and sign in with the account invited to the Decap Turbo site.

### D. Edit the portfolio

Inside `/admin/`:

- **Home & Contact** changes the introduction, professional title, focus areas, email, phone, and LinkedIn URL.
- **Projects & Experiences** changes project descriptions, categories, years, highlights, links, and cover images. You can add new entries here as your experience grows.
- Uploaded images are saved under `assets/uploads/` in the Git repository. A CMS save commits the updated content to GitHub; the hosting platform then rebuilds the published site.

## Notes about the CMS

Decap CMS is a Git-based CMS. It does not silently edit the website design. It provides a dashboard for editing the structured content and media files defined in `admin/config.yml`. The visual design remains in HTML/CSS/JavaScript. The starter config uses Decap Turbo (`turbo-github`) for authentication and the GitHub connection; it will not be ready for login until the Site ID and Turbo site setup are completed.

If you choose to use Netlify instead of Cloudflare Pages, the same static site can be hosted there. The CMS still needs its own configured backend and authentication; uploading the site folder to Netlify alone does not create a content editor.

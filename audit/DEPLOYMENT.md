# GitHub Pages deployment (Mac / VS Code)

## Local preview

Extract `medical-imaging-final.zip`, open the `medical-imaging-final` directory in VS Code and run in its terminal:

```bash
python3 -m http.server 8000
```

Visit http://localhost:8000. Stop the server using Control-C. Use the same origin/port for saved quiz progress; storage is local to the browser and origin.

## Publish using GitHub web interface

1. Sign in to GitHub and create a new repository named `medical-imaging` (public if using GitHub Free and you want Pages hosting). Do not add any private data.
2. In the repository, select Add file > Upload files. Upload the **contents** of the extracted folder, preserving `css/`, `js/`, `assets/` and `audit/`. `index.html` and `.nojekyll` must be at the repository root. The Git method below handles hidden files reliably.
3. Commit changes to `main`. Open Settings > Pages. Under Build and deployment, choose Deploy from a branch. Select `main` and `/(root)` and Save.
4. Check the deployment result under Actions and use the site URL shown in Settings > Pages. The usual project URL is `https://YOUR-USERNAME.github.io/medical-imaging/` (replace YOUR-USERNAME with your actual username).
5. Visit all nine pages and test filters, citations, sliders, quiz resume after refresh and mobile navigation. The site does not require a build pipeline or API keys.

## Publish using Terminal

For a NEW empty remote repository (do not initialize it with a README):

```bash
cd ~/Downloads/medical-imaging-final
git init
git add .
git commit -m "Publish medical imaging educational website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/medical-imaging.git
git push -u origin main
```

Replace the URL with your actual repository URL. Authenticate using GitHub-supported credentials; do not put secrets in source files. Enable Pages as above. If updating an existing repository, clone it first, copy the project files into that checkout, inspect `git diff` and commit/push normally. Do not overwrite unrelated work or force push.

## Updating and troubleshooting

After editing files in a cloned repository: `git add .`, `git commit -m "Update educational reference"`, `git push`. Recheck the Pages deployment. If you see a 404, verify the source branch, publishing folder and lowercase file names. Relative paths let the site work at a GitHub project subpath. Quiz records do not transfer automatically from localhost to the hosted origin. Use the existing JSON export for your records; no import/sync is implemented.

GitHub Pages availability: public repositories on GitHub Free; private repository support depends on plan, and a private repository does not automatically imply a private Pages site. Check site visibility before deployment.

Official documentation (checked 2026-12-13):
- https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

No GitHub repository was created or deployed by this release.

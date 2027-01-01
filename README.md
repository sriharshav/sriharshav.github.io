# sriharsha.net

Astro site for www.sriharsha.net: a portfolio home page with short notes, plus a blog of notes and articles.

## Portfolio

Edit `src/data/portfolio.ts` to change the intro, work, experience, patents and education.
The home page shows the three latest notes. Its Notes section is hidden until one is published.

## Write

    nvm use
    npm run note -- "Something short"
    npm run article -- "The title of something longer"

Posts are Markdown files in `src/content/notes` and `src/content/articles`.
Posts with `draft: true` appear in the local preview only.

## Preview

    npm install
    npm run dev

## Settings

Name, description and time zone are in `src/site.ts`. Colours are at the top of `src/styles/global.css`.

## Publish

Pushing to `master` runs `.github/workflows/deploy.yml`. Before the first push, set
Settings → Pages → Source to "GitHub Actions" in the repository.

# Playroom

A responsive, static catalog for browsing this game collection. It uses the game
records in `data/games.json` and cover art in `gallery/`; no backend, build step,
or third-party runtime dependencies are required.

## Published on Github Pages

[https://ropaolle.github.io/copilot/](https://ropaolle.github.io/copilot/)

## Features

- Search game names, IDs, and descriptions.
- Filter by platform, genre, region, and collection status.
- Open a game to view its cover, description, release date, region, and status.
- Browse the responsive catalog on desktop or mobile.

## Preview locally

The page loads JSON with `fetch`, so serve the repository over HTTP rather than
opening `index.html` directly:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Publish with GitHub Pages

1. Push the repository to GitHub.
2. Open the repository's **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the default branch and the `/ (root)` folder, then save.

GitHub Pages will publish the static files from the repository root. The site
uses relative URLs for its scripts, styles, data, cover art, and favicon so it
also works when hosted at a project-site URL.

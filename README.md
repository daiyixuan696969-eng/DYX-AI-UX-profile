# Personal Website

This folder contains the stable working copy of your portfolio site.

Main files:
- `index.html`: page structure
- `styles.css`: visual styles
- `script.js`: gallery and interactions
- `assets/`: images, audio, and video assets

Local preview:

```bash
cd /Users/zishuo/Documents/核心项目/personal-website
python3 -m http.server 4173
```

Recommended:

- Open `http://localhost:4173/`
- Do not open `index.html` with a `file://` path when checking the gallery
- You can also double-click `start-local.command` to launch the local preview

GitHub-friendly notes:
- `.nojekyll` is included for static hosting
- backup files and desktop-only clutter were not migrated
- this folder is ready to live inside your Git repo and be edited over time

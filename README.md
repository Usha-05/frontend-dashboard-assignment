# Frontend Dashboard Assignment (React + Redux Toolkit + Vite)

A single-page dashboard where categories contain widgets. Users can:
- Add a widget (name + text) to one or more categories
- Remove a widget from a category (cross icon)
- Search widgets
- Manage membership of any widget across categories via the **Widget Library** panel
- App state is JSON-driven and managed with Redux Toolkit

## Tech
- React 18 + Vite
- Redux Toolkit + react-redux
- Vanilla CSS (glassmorphism dark UI)
- JSON bootstrapped data

## Getting Started (Local)
```bash
# 1) Install deps
npm install

# 2) Run dev server
npm run dev
# Vite will print a local URL like http://localhost:5173
```

## Build
```bash
npm run build
npm run preview
```

## Project Structure
```
src/
  components/
    AddWidgetModal.jsx
    Category.jsx
    SearchBar.jsx
    WidgetCard.jsx
    WidgetLibraryPanel.jsx
  data/
    initialData.json
  store/
    dashboardSlice.js
    index.js
  App.jsx
  main.jsx
  styles.css
index.html
vite.config.js
package.json
```

## Features Mapped to Requirements
1. **JSON-driven**: `src/data/initialData.json` holds categories and widgets.
2. **Add/Remove Widgets**:
   - `+ Add Widget` button in each category opens a modal where you provide name & text and select categories to add it to.
   - Each widget card has a **✕** button to remove from that specific category.
3. **Search**: Search bar filters widgets by name/text.
4. **Category Manage via List**: **Widget Library** panel lists all widgets and lets you **check/uncheck** membership per category (like the “uncheck from category list” requirement).
5. **State Management**: Redux Toolkit slice in `src/store/dashboardSlice.js`.
6. **Random text**: Widgets display simple placeholder text.

## Deploy
### Option A: Vercel (recommended for Vite)
1. Push this project to a new GitHub repo.
2. Go to https://vercel.com/new and **Import GitHub Repo**.
3. Framework preset: **Vite** (auto-detected). Build command and output:
   - **Build Command**: `npm run build`
   - **Output Dir**: `dist`
4. Click **Deploy**. Done!

### Option B: Netlify
1. Push to GitHub.
2. In Netlify, **New site from Git** → pick your repo.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy.

### Option C: GitHub Pages
1. Install plugin: `npm i -D gh-pages`
2. In `package.json` add:
   ```json
   "homepage": "https://<your-username>.github.io/<repo-name>/",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist",
     ...
   }
   ```
3. `npm run deploy`

## How to Share
- **GitHub link**: Create a public repo and push the code.
- **Live link**: Use Vercel/Netlify/GitHub Pages and share the deployed URL.

## Notes
- This app uses local Redux state (no backend) as required.
- Feel free to customize the initial JSON to mirror your own widget taxonomy.
"# frontend-dashboard-assignment" 

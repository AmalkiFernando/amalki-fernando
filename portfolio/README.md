# Amalki Fernando — Portfolio (v2)

Vite + React, plain CSS. No backend.

    npm install
    npm run dev      # http://localhost:5173
    npm run build    # outputs dist/

## Updating things

| What | Where |
| --- | --- |
| **CV** | Replace `public/Amalki_Fernando_CV.pdf` with your new PDF (keep the same file name). The nav "Resume" button opens it in a new tab. |
| **Profile photo** | Replace `public/profile.jpg` (square, ~900x900 works best). It shows in the About section. |
| Projects, skills, education, certifications, links | `src/data.js` |
| Project screenshots | Put the image in `public/projects/` and add `image: "/projects/name.png"` to the project in `src/data.js` |
| Colours and fonts | Tokens at the top of `src/styles.css` |

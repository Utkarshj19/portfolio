# Utkarsh Jaiswal — Personal Portfolio- live

A responsive multi-page static portfolio using HTML, CSS and vanilla JavaScript.

## Pages
- `index.html` — original editorial-style homepage: intro, 3 featured projects, About, **Experience preview**, skills, certificates shortcut and contact.
- `projects.html` — detailed case studies, category filters, skills and role-relevant project evidence.
- `experience.html` — detailed internship/fellowship responsibilities, role-relevant strengths and document links.
- `credentials.html` — seven resume certifications and links for offer letters, LORs and experience letters.
- `resume.pdf` — supplied CV.
- `drive-links.js` — central configuration for every Google Drive URL.

## Add Drive links
1. Upload the video or document to Google Drive.
2. For public portfolio links, set General access to **Anyone with the link — Viewer**. Do not share private documents publicly.
3. Copy the full share URL.
4. Paste the URL into the matching empty field in `drive-links.js`.
   - `videos`: project walkthroughs.
   - `evidence`: certificates and experience documents.
5. Save and redeploy. Videos play in an in-page modal; certificate and letter links open in Drive.

## Run locally
Open `index.html` in a browser or run:
```bash
python -m http.server 8000
```

## Deploy
### Cloudflare Pages
Connect the GitHub repository in Workers & Pages → Create → Pages. Leave build command blank and set output directory to `/`.

### Vercel
Import the GitHub repository. Framework preset: Other. Leave build command blank and set output directory to `.`.

## Accuracy notes
- Homepage "Experience preview" scrolls to the homepage timeline; "Experience details" opens the separate detailed page. Company names link to their corresponding offer letters once Drive URLs are filled in.
- QA and SEO/digital marketing are presented as role-relevant capabilities supported by testing/debugging, SiteScout website analysis, research and reporting — not as invented separate job titles. The cross-role explanation appears on the projects page only, not duplicated on experience.
- QBank is identified as an EyeCapsule LMS module, not falsely represented as an unrelated employer project.
- Replace the generic LinkedIn and GitHub URLs in `index.html` with your actual profile links.

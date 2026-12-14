# AITSL Proficient Teacher Evidence Portfolio – Tyson Olson

A one-page website that lists every focus area of the Australian Professional Standards for Teachers, with the write-up, preview images and a link to each piece of evidence.

## What's in this folder

| Path | What it is |
| --- | --- |
| `index.html` | The page. Don't edit it to change content. |
| `data/portfolio.js` | **All the content:** write-ups, evidence titles, links and image names. Edit this file. |
| `images/` | Preview images (first page or key slide of each document). All checked for student names. |
| `assets/` | Styles and the script that builds the page. |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are. |

## 1. Store the evidence files (department access only)

Keep the full documents on your **Department for Education Google Drive** (tyson.olson663@schools.sa.edu.au), in the *AITSL Portfolio Evidence* folder. Most links in `data/portfolio.js` already point there.

1. In Google Drive, right-click the **AITSL Portfolio Evidence** folder → **Share**.
2. Under **General access**, choose **Department for Education** (your school domain), set to **Viewer**.
3. Anyone signed in with a @schools.sa.edu.au account can then open the files. People outside the department cannot.

Do **not** put the evidence documents themselves in GitHub: a GitHub Pages site is public on the internet.

## 2. Add the last five links

These files are in `Documents\2026\AITSL upload` but not yet in the Drive folder. Upload them, then **Share → Copy link** and paste each link between the quotes after `link:` in `data/portfolio.js`:

- 4.5 Forte 20 Strong Campaign Film – Plan with Consent and Safety Checklist

To add more evidence later, do the same: upload to Drive, copy the link, add an item in `data/portfolio.js`.

## 3. Put the site on GitHub Pages

1. Sign in at github.com and click **New repository**. Name it, for example, `aitsl-portfolio`. Leave it **Public** (free GitHub Pages needs a public repository).
2. On the new repository page, click **uploading an existing file**, drag in everything from this folder (keep the `assets`, `data` and `images` folders), and click **Commit changes**.
3. Go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
4. After a minute the site is live at `https://<your-username>.github.io/aitsl-portfolio/`.

To update later: open `data/portfolio.js` on GitHub, click the pencil icon, edit, and **Commit changes**. The site updates within a minute.

## 4. Before you publish: privacy check

The site is public, so:

- **Preview images must not show student names, faces, signatures or personal details.** The 6.2 Quality Teaching Rounds preview has student details covered; the Drive original still has them, so keep it department-only.
- Use only de-identified student work (5.2 uses the de-identified peer feedback).
- Don't add photos of students unless you have media consent and the school is happy for them to be online.
- The 3.7 letter preview shows your school email and the school phone number. Remove `images/3-7.jpg` from both 3.7 and 7.3 if you'd rather not show it.
- Check with your principal if you're unsure about putting department teaching materials on a public site.

## 5. Change the write-ups or images

- **Write-up:** edit the `writeUp:` text for that focus area in `data/portfolio.js`. Keep the text inside the quotes; put `\"` before any double quote inside the text.
- **New image:** save a JPG in `images/` (about 1000 px wide), then set `image: "images/your-file.jpg"`.
- **Empty focus areas (4.5, 5.5):** add the write-up and at least one evidence item; the "being prepared" card disappears automatically.

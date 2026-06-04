# ShapBill Launch Page

This folder hosts the public ShapBill download page, privacy page, Android APK, Windows desktop ZIP, and optional AI proxy API routes.

## What is live here

- `index.html`: single-page Android and Windows download site
- `styles.css`: green and black ShapBill/NelviusGrey Tech launch styling
- `downloads/shapbill-1.0.0+1-release.apk`: current Android release APK
- `downloads/shapbill-1.0.0+1-windows-x64.zip`: current Windows desktop build
- `media/nelviusgrey-tech-logo.png`: NelviusGrey Tech brand logo
- `media/app-screen-desktop.png`: Windows desktop screenshot used in the laptop mockup
- `privacy/index.html`: privacy page
- `api/`: optional Vercel serverless API routes for AI features
- `vercel.json`: download headers for release file hosting

## Local preview

From this folder:

```powershell
python -m http.server 4173
```

Then open:

```text
http://localhost:4173
```

## Free launch path

For today's free launch, use a static host:

1. Push the full ShapBill project to GitHub.
2. Deploy `distribution_portal` on Vercel, Netlify, or GitHub Pages.
3. Keep the APK at `downloads/shapbill-1.0.0+1-release.apk`.
4. Keep the Windows ZIP at `downloads/shapbill-1.0.0+1-windows-x64.zip`.
5. Share the deployed URL with users.

Vercel or Netlify is easiest because this folder can be deployed directly and the optional `api/` routes can still work later.

## Android install note

Users downloading outside Google Play may see an Android warning and may need to allow installs from their browser. That is normal for direct APK distribution.

## Windows install note

The Windows desktop package is a ZIP because Flutter Windows apps need `shapbill.exe`, DLL files, and the `data` folder together. Users should extract the ZIP first and open `shapbill.exe` from the extracted folder.

## Optional AI API environment variables

Do not commit secrets. If the AI routes are used, add these in the hosting dashboard:

- `HF_TOKEN`
- `HF_CHAT_MODEL`
- `HF_STRUCTURED_MODEL`

## Contact

NelviusGrey Tech

- Email: `nelviusgrey@gmail.com`
- Phone: `+2349043708371`
- LinkedIn: `https://www.linkedin.com/company/nelviusgrey-tech`

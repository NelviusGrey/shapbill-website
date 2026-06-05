# ShapBill Launch Page

This folder hosts the public ShapBill download page, privacy page, Android APK, Windows desktop ZIP, and optional AI proxy API routes.

## What is live here

- `index.html`: single-page Android and Windows download site
- `styles.css`: green and black ShapBill/NelviusGrey Tech launch styling
- `downloads/shapbill-1.0.0+1-release.apk`: current Android release APK
- `downloads/ShapBill-Setup-1.0.0-1.exe`: current Windows desktop installer
- `downloads/shapbill-1.0.0+1-windows-x64.zip`: Windows desktop ZIP fallback
- `media/nelviusgrey-tech-logo.png`: NelviusGrey Tech brand logo
- `media/shapbill-laptop-realistic-mockup.png`: realistic Windows laptop hero mockup
- `media/app-screen-desktop.png`: Windows desktop screenshot fallback/source mockup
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
4. Keep the Windows installer at `downloads/ShapBill-Setup-1.0.0-1.exe`.
5. Share the deployed URL with users.

Vercel or Netlify is easiest because this folder can be deployed directly and the optional `api/` routes can still work later.

## Android install note

Users downloading outside Google Play may see an Android warning and may need to allow installs from their browser. That is normal for direct APK distribution.

## Windows install note

The preferred Windows download is `downloads/ShapBill-Setup-1.0.0-1.exe`. It installs ShapBill into the user's local Programs folder, creates shortcuts, and adds an uninstall entry without requiring admin access. Keep the ZIP fallback only for manual troubleshooting.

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

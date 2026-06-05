# ShapBill Launch Page

This folder hosts the public ShapBill download page, privacy page, and optional AI proxy API routes. App downloads are served from GitHub Releases.

## What is live here

- `index.html`: single-page Android and Windows download site
- `styles.css`: green and black ShapBill/NelviusGrey Tech launch styling
- GitHub Release `NelviusGrey/shapbill-app@v1.0.0`: Android APK and Windows installer downloads
- `media/nelviusgrey-tech-logo.png`: NelviusGrey Tech brand logo
- `media/shapbill-laptop-realistic-mockup.png`: realistic Windows laptop hero mockup
- `media/app-screen-desktop.png`: Windows desktop screenshot fallback/source mockup
- `privacy/index.html`: privacy page
- `api/`: optional Vercel serverless API routes for AI features
- `netlify.toml`: Netlify static hosting configuration
- `vercel.json`: optional Vercel fallback configuration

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

1. Push `shapbill-app` and `shapbill-website` to GitHub.
2. Create GitHub Release `v1.0.0` in `NelviusGrey/shapbill-app`.
3. Upload `shapbill-1.0.0+1-release.apk` and `ShapBill-Setup-1.0.0-1.exe` as release assets.
4. Deploy `shapbill-website` on Netlify with publish directory `.`.
5. Share `https://shapbill.netlify.app`.

Netlify is the preferred free host because ShapBill is a public product launch, while the large app downloads live on GitHub Releases.

## Android install note

Users downloading outside Google Play may see an Android warning and may need to allow installs from their browser. That is normal for direct APK distribution.

## Windows install note

The preferred Windows download is `ShapBill-Setup-1.0.0-1.exe` from the GitHub Release. It installs ShapBill into the user's local Programs folder, creates shortcuts, and adds an uninstall entry without requiring admin access.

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

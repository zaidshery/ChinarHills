Copy local gallery images into the project

1) From the project root run the included Node script and point it at your local images folder. Example (PowerShell / cmd):

```
node scripts/copy-gallery-images.mjs "C:\Users\Lenovo\OneDrive\Desktop\Mr. Zaid Shery\Chinarhills\# 3 Development images"
```

2) The script will recursively copy supported image files (jpg, jpeg, png, webp, gif, avif) into `public/chinar-hills/gallery`.

3) Start the dev server and visit the Gallery page at `/gallery`.

```
npm run dev
```

Notes:
- The gallery page will show both CMS-published images and any images placed in `public/chinar-hills/gallery`.
- Do not commit private or large original files to the repository; consider keeping originals locally and committing optimized versions only.

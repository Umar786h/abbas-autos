IMAGES
======
Each car in /data/vehicles.ts now has an `image` field pointing at a real
Unsplash photo, so the site looks like a live for-sale listing out of the box.

To use the client's ACTUAL inventory photos (recommended for a real dealership):
1. Drop photos in /public (e.g. /public/cars/porsche-911.jpg)
2. Point each vehicle's `image` field at that path, e.g. image: "/cars/porsche-911.jpg"

The <CarImage> component (components/CarImage.tsx) already handles loading and
falls back to a clean branded panel if any photo fails, so nothing looks broken.

next.config.mjs is configured to allow images.unsplash.com and picsum.photos.
Add any other image host there under images.remotePatterns.

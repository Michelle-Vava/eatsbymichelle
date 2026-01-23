# Logo Setup Instructions

## Your Food Image as Logo

Save your food image (the one you just showed) to this folder as:
- **logo.jpg** or **logo.png** - Main logo/favicon
- **icon-192.png** - 192x192px version for PWA
- **icon-512.png** - 512x512px version for PWA  
- **apple-touch-icon.png** - 180x180px for iOS
- **social-preview.jpg** - 1200x630px for social media sharing

### Quick Steps:
1. Save the food photo you showed to this folder as `logo.png`
2. Use an online tool to resize it:
   - [Squoosh.app](https://squoosh.app) - Free image compressor
   - [ResizeImage.net](https://resizeimage.net) - Quick resize tool

### Or Use This Command (if you have ImageMagick):
```bash
# Create all sizes from one image
magick logo.png -resize 192x192 icon-192.png
magick logo.png -resize 512x512 icon-512.png
magick logo.png -resize 180x180 apple-touch-icon.png
magick logo.png -resize 1200x630 social-preview.jpg
```

The site is already configured to use these files!

# Product Images Directory

## Overview
This directory contains all product images for the phone case e-commerce website.

## Image Requirements

### Product Images
- **Recommended Size**: 800x800px (square format)
- **Format**: JPG, PNG, or WebP
- **File Naming**: Use descriptive names like `clear-case-1.jpg`, `leather-wallet-case.png`
- **Background**: White or transparent background preferred

### Hero Image
- **Name**: `hero-phone.png`
- **Recommended Size**: 600x600px
- **Format**: PNG with transparency
- **Content**: Showcase multiple phone cases or a featured product

## Current Status
The website currently uses SVG placeholders for all product images. These are embedded directly in the JavaScript code and will display automatically.

## Adding Real Images

### Option 1: Replace Placeholder with Real Images
1. Add product images to this directory
2. Update the `products` array in `assets/js/script.js`
3. Change the `image` property from SVG data to the actual file path:
   ```javascript
   image: './assets/images/your-product-image.jpg'
   ```

### Option 2: Keep Using Placeholders
The current SVG placeholders are production-ready and will display correctly. They're color-coded by category:
- **Clear Cases**: Blue tones
- **Leather Cases**: Brown/Orange tones
- **Rugged Cases**: Gray tones
- **Premium Cases**: Purple tones

## Tips
- Optimize images before uploading (use tools like TinyPNG)
- Use consistent naming conventions
- Keep file sizes under 200KB for fast loading
- Consider using WebP format for better compression

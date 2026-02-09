# 🎓 Negros Occidental High School Website

A professional, modern, multi-page school website featuring a maroon, gold, and white color theme with beautiful gradients. Built with HTML, CSS, and vanilla JavaScript.

## ✨ NEW FEATURES

### Multi-Page Navigation
- **Separate pages** for Home, About, News, Developers, and Contact
- Each section now has its own dedicated page
- Smooth navigation between pages

### Real Banner Images Integrated
- **Banner 1**: Senior High School Tracks (banner2.png) - Shows the statue with track listings
- **Banner 2**: Pride and Excellence (banner2_bg.jpg) - Students photo with school motto
- **Banners 3-5**: Reserved with beautiful gradient backgrounds ready for your images

### NOHS Logo Integration
- Real school logo displayed in header
- Interactive with hover and click animations
- Visible on all pages

### Enhanced Gradients
- Maroon-to-gold gradient text for headings
- Gradient backgrounds on buttons, cards, icons
- Smooth gradient transitions throughout

## 📁 File Structure

```
website/
├── index.html                    # Homepage
├── about.html                    # About page
├── news.html                     # News page
├── developers.html               # Team page
├── contact.html                  # Contact page
├── styles.css                    # Styling
├── script.js                     # JavaScript
├── banner1_hd.jpg               # Banner 1 - HD 1920x1080
├── banner2_hd.jpg               # Banner 2 - HD 1920x1080
├── banner2.png                   # Original Banner 1 (backup)
├── banner2_bg.jpg               # Original Banner 2 (backup)
├── negros_occidental_logo.png   # School logo
└── README.md                    # Documentation
```

## 🎨 Color Scheme with Gradients

### Gradients Used
- **Headings**: Maroon gradient text
- **Buttons**: Gold gradient backgrounds
- **Icons**: Maroon gradient circles
- **Cards**: Gradient borders and effects
- **Footer**: Full maroon gradient background

## 🖼️ Banner Management

### Current Setup - High Quality Full HD Banners
1. **Banner 1** (banner1_hd.jpg) - Senior High Tracks - 1920x1080 Full HD
2. **Banner 2** (banner2_hd.jpg) - Pride and Excellence - 1920x1080 Full HD
3. **Banner 3** - Reserved (gradient, has text overlay)
4. **Banner 4** - Reserved (gradient, has text overlay)
5. **Banner 5** - Reserved (gradient, has text overlay)

**Note:** Banners 1 and 2 have been professionally resized to 1920x1080 (Full HD) with design-enhanced backgrounds that match the school colors. The original content is centered and displayed at maximum quality, with gradient-filled maroon backgrounds on the sides for a polished, professional look.

### Adding Your Images to Reserved Banners

Open `index.html` and find the carousel section. Replace this:

```html
<div class="carousel-slide" style="background-image: url('your-image.jpg');">
```

**Recommended specs:**
- Size: 1920x1080 pixels
- Format: JPG or PNG
- Keep under 500KB

## 🎯 Interactive Logo

The NOHS logo in the header:
- Rotates on hover
- Spins 360° when clicked
- Gradient background circle
- Present on all pages

## 📄 Pages Overview

- **index.html** - Homepage with carousel, highlights, announcements
- **about.html** - School info, mission/vision, timeline
- **news.html** - News articles in grid layout
- **developers.html** - Team profiles with social links
- **contact.html** - Contact info + Google Maps

## 🔧 Quick Customization

### Change Colors
Edit `styles.css` at the top:
```css
:root {
    --color-maroon: #7D1E1E;
    --color-gold: #D4AF37;
}
```

### Change Carousel Speed
Edit `script.js` (line ~50):
```javascript
setInterval(nextSlide, 6000); // 6000 = 6 seconds
```

### Update Content
Each page has clear sections - just edit the HTML text in the respective file.

## 📱 Fully Responsive

Works perfectly on:
- Desktop computers
- Tablets
- Mobile phones
- Small screens

## ⚡ Features

- Fixed navigation header
- Auto-sliding carousel (6 seconds)
- Smooth scroll animations
- Hover effects on all cards
- Scroll-to-top button
- Mobile hamburger menu
- Gradient text and backgrounds
- Interactive logo
- Google Maps integration

## 🚀 Getting Started

1. Download all files to one folder
2. Keep all images in the same folder as HTML files
3. Open `index.html` in your browser
4. Navigate using the menu

## 📝 Adding More Pages

1. Copy any existing HTML file
2. Rename it
3. Update content
4. Add link to navigation menu in all HTML files

## 💡 Pro Tips

- All files must be in the same folder
- Logo and banners will display automatically
- Test on mobile devices
- Gradients work in all modern browsers

## 📞 Support

Check inline comments in the code files for detailed explanations of each section.

---

**© 2026 Negros Occidental High School**  
**Developed with ❤️ by the NOHS Web Team**

# Etah Morning Club Website

A personalized community website for Etah Morning Club, inspired by modern community organization designs.

## 🚀 Quick Start

1. Open `index.html` in your browser to view the website
2. Configure Cloudinary for images (see below)
3. Add your social media links

## 📸 Cloudinary Setup

### Step 1: Create a Cloudinary Account

1. Go to [Cloudinary](https://cloudinary.com/) and sign up for a free account
2. After signing in, note your **Cloud Name** from the dashboard

### Step 2: Upload Your Images

1. In Cloudinary dashboard, go to **Media Library**
2. Create a folder called `emc` (optional, for organization)
3. Upload your images:
   - Hero background image
   - Join Club image
   - Virtual Sessions image
   - Mission section image

### Step 3: Configure the Website

Open `script.js` and update the following:

```javascript
const CLOUDINARY_CONFIG = {
  cloudName: "YOUR_CLOUD_NAME", // Replace with your actual cloud name
  images: {
    hero: "emc/hero-image", // Replace with your image public ID
    joinClub: "emc/join-club",
    virtualSessions: "emc/virtual-sessions",
    mission: "emc/mission-image",
  },
};
```

## 🔗 Social Media Links

Update the social media links in `script.js`:

```javascript
const SOCIAL_LINKS = {
  facebook: "https://facebook.com/your-page",
  instagram: "https://instagram.com/your-profile",
  youtube: "https://youtube.com/your-channel",
  whatsapp: "https://wa.me/your-number",
  linkedin: "https://linkedin.com/company/your-page",
};
```

## 📁 Project Structure

```
emc/
├── index.html      # Main HTML file
├── styles.css      # All styles
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## 🎨 Customization

### Colors

Edit the CSS variables in `styles.css`:

```css
:root {
  --primary-color: #c8102e; /* Main brand color */
  --secondary-color: #1a1a1a; /* Dark color */
  --accent-color: #f5a623; /* Accent color */
}
```

### Content

Edit `index.html` to update:

- Organization name
- Taglines and descriptions
- Program information
- Contact details

## 📱 Features

- ✅ Fully responsive design
- ✅ Mobile-friendly navigation
- ✅ Smooth scrolling
- ✅ Scroll animations
- ✅ Cloudinary image integration
- ✅ Social media integration
- ✅ YouTube video embed support

## 🌐 Deployment

You can deploy this website to:

- **GitHub Pages** (free)
- **Netlify** (free)
- **Vercel** (free)
- Any web hosting service

## 📞 Need Help?

For any questions about customization or setup, refer to the inline comments in the code files.

---

Made with ❤️ for Etah Morning Club

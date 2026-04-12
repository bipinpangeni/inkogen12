# Inkogent — AI Automation Agency Website

A fully functional, responsive landing page for **Inkogent**, built with pure HTML, CSS, and JavaScript. No frameworks or build tools required.

---

## 🚀 Quick Setup

### 1. Add Your Email (Resend API)

Open `js/main.js` and update the config at the top:

```js
const CONFIG = {
  RESEND_API_KEY: "re_xxxxxxxxxxxxxxxx",  // Your Resend API key
  TO_EMAIL: "you@yourdomain.com",          // Where to receive bookings
  FROM_EMAIL: "onboarding@resend.dev",     // Use resend.dev for testing
                                           // Or your verified domain sender
};
```

**How to get a Resend API key:**
1. Go to [resend.com](https://resend.com) and create a free account
2. Go to **API Keys** → **Create API Key**
3. Copy the key and paste it in `js/main.js`

> **Note:** For testing, `onboarding@resend.dev` works as the sender.  
> For production, verify your own domain in the Resend dashboard.

---

## 📁 File Structure

```
inkogent/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # All styles
├── js/
│   └── main.js         # All functionality + Resend integration
├── README.md           # This file
└── .gitignore
```

---

## 🌐 Deploy to GitHub Pages

1. **Create a new GitHub repository** (e.g. `inkogent-website`)

2. **Push this folder:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/inkogent-website.git
   git push -u origin main
   ```

3. **Enable GitHub Pages:**
   - Go to your repo → **Settings** → **Pages**
   - Source: **Deploy from a branch**
   - Branch: `main` / `/ (root)`
   - Click **Save**

4. Your site will be live at:  
   `https://YOUR_USERNAME.github.io/inkogent-website/`

---

## ✅ Features

- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ "Book a Consultation" modal on every package button
- ✅ Resend API integration — bookings arrive in your email instantly
- ✅ Contact form with email notifications
- ✅ Animated hero section with floating particles
- ✅ Scroll animations (custom lightweight AOS)
- ✅ Hamburger mobile menu
- ✅ FAQ accordion
- ✅ Toast notifications for success/error feedback
- ✅ No build tools needed — pure HTML/CSS/JS
- ✅ GitHub Pages ready

---

## ⚙️ Customization

### Update Contact Info
In `index.html`, search for and replace:
- `info@inkogent.ai` — your email
- `+92 300 000 0000` — your phone number
- `Silicon Valley Hub, Sector 32, Noida` — your address

### Update Prices
All prices are in `index.html` inside `.pkg-price` elements.

### Change Colors
In `css/style.css`, update the `:root` variables:
```css
--red: #E50914;      /* Primary accent color */
--dark: #0A1128;     /* Dark sections */
```

---

## 📧 Email Testing

To test without a verified domain:
- Use `from: "onboarding@resend.dev"` (Resend's test sender)
- This works immediately after signing up

For production:
- Verify your domain in Resend → Domains
- Then use `from: "noreply@yourdomain.com"`

---

## 🛡️ Security Note

> The Resend API key is exposed in client-side JS. This is fine for simple contact forms, but for production at scale, consider:
> - Using a backend proxy (Netlify Functions, Vercel Edge Functions)
> - Restricting the API key in Resend to "sending emails only"
> - Adding rate limiting

---

Made with ❤️ for Inkogent

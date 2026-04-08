# Arush Padmawar — Portfolio Website

A Netflix/Disney+ Hotstar-inspired dark portfolio website.
Built with pure HTML, CSS, JavaScript, and PHP.

---

## Folder Structure

```
portfolio/
├── index.html        ← Intro animation page (entry point)
├── home.html         ← Main portfolio page
├── style.css         ← All styles (shared across both pages)
├── script.js         ← All JavaScript (used by home.html)
├── contact.php       ← PHP contact form backend
├── messages.txt      ← Auto-created when someone submits the form
└── README.md         ← This file
```

---

## How to Run Locally

### Option A — PHP Built-in Server (Recommended)

You need PHP installed. Check with:
```bash
php --version
```

Then in your project folder, run:
```bash
php -S localhost:8000
```

Open your browser at:
```
http://localhost:8000/index.html
```

The intro animation plays, then redirects to home.html.
The contact form will work fully (saves to messages.txt).

---

### Option B — XAMPP / WAMP / MAMP

1. Copy the entire `portfolio/` folder into:
   - XAMPP: `C:/xampp/htdocs/portfolio/`
   - WAMP:  `C:/wamp/www/portfolio/`
   - MAMP:  `/Applications/MAMP/htdocs/portfolio/`
2. Start Apache from the control panel
3. Visit: `http://localhost/portfolio/index.html`

---

### Option C — HTML only (no PHP)

Open `index.html` directly in your browser.
Everything works EXCEPT the contact form backend.
The form will show a preview message instead.

---

## Configuration

### Change your email address (contact form)

Open `contact.php` and edit line 18:
```php
'to_email' => 'arush@example.com',  // ← Put your real email here
```

### Customize your projects

Open `home.html` and find the cards section.
Each card looks like this — edit the title, description, and tags:

```html
<div class="card" tabindex="0">
  <div class="card-img" style="background: linear-gradient(...);">
    <div class="card-img-icon">&#128187;</div>  <!-- emoji icon -->
  </div>
  <div class="card-overlay">
    <div class="card-overlay-badge">Web App</div>
    <h3 class="card-title">Your Project Name</h3>
    <p class="card-desc">Your project description here.</p>
    <div class="card-tags">
      <span class="tag">HTML</span>
    </div>
  </div>
</div>
```

### Add a real background image to hero

In `style.css`, find `#hero` and add:
```css
#hero {
  background-image: url('your-image.jpg');
  background-size: cover;
  background-position: center;
}
```

### Update achievement numbers

In `home.html`, find elements like:
```html
<div class="achievement-num" data-target="12">0</div>
```
Change `data-target="12"` to any number.

### Update skill bar percentages

In `home.html`, find:
```html
<div class="skill-bar-fill" data-width="90" ...>
```
Change `data-width` to your actual skill level (0–100).

---

## Features

- Intro animation: curved arc SVG + shooting star + name reveal
- Auto-redirect from intro to homepage
- Sticky navbar with scroll detection
- Hero section with floating particles + animated name
- Netflix-style horizontally scrollable project cards
- Card hover: scale + glow + overlay with title/description
- Skills grid with animated progress bars
- Achievement counters (count up on scroll)
- PHP contact form with validation + email + local storage
- Scroll reveal animations throughout
- Cursor trail effect on desktop
- Fully responsive (mobile-friendly)
- Dark theme with blue glow aesthetic

---

## Deployment (Live Hosting)

Upload all files to any PHP-capable web host:
- Hostinger, InfinityFree, 000webhost, etc.
- Or a VPS with Apache/Nginx + PHP

Make sure `messages.txt` is writable:
```bash
chmod 666 messages.txt
```
Or let PHP create it automatically on first submission.

---

Built by Arush Padmawar © 2025

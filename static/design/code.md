# Trend Alanya - Global Technical Implementation

## 1. Global CSS Variables (Root)
/* These variables ensure color consistency across all sections */
:root {
  --color-primary: #0B2240;
  --color-secondary: #345DAE;
  --color-accent: #C5A059;
  --color-accent-hover: #A88544;
  --color-light-blue: #A5ADC4;
  --color-light-gray: #D8DEE1;
  --color-white: #ffffff;
  --color-text: #333333;
  --color-text-light: #666666;
  --color-bg-light: #f8f9fa;
  
  --font-serif: 'Cormorant Garamond', serif;
  --font-sans: 'Montserrat', sans-serif;
}

## 2. Typography Rules
h1, h2, h3, .serif-title {
  font-family: var(--font-serif);
  font-weight: 500;
  text-transform: uppercase;
}

p, body, .sans-text {
  font-family: var(--font-sans);
  color: var(--color-text);
  line-height: 1.6;
}

## 3. Section Specific Components

### A. Hero Area (Reference: ok-01.jpg)
- **Heading:** Extra large (approx. 5rem - 6rem), color: `--color-accent`.
- **Layout:** Text overlaps part of the image for an "editorial" look.
- **Divider:** Thin gold underline beneath the main headline.

### B. Property Cards (Reference: ok-2.jpg & ok-5.jpg)
- **Card Design:** Clean lines, no rounded corners (sharp edges) for a modern look.
- **Title:** Serif font, smaller size than the Hero section.
- **Labels:** Montserrat, Bold, Uppercase, color: `--color-secondary`.
- **Hover Effect:** Gentle image shift or button color change to `--color-accent-hover`.

### C. Who We Are (New Section)
- **Layout:** Asymmetric split (50/50).
- **Image Frame:** Use `box-shadow: 20px 20px 0px var(--color-primary);` to create that distinct navy border seen in the Trendy Cleopatra section.

## 4. UI Elements (Buttons)
.btn-outline-gold {
  border: 2px solid var(--color-accent);
  color: var(--color-accent);
  padding: 12px 30px;
  font-family: var(--font-sans);
  text-transform: uppercase;
  transition: 0.3s;
}

.btn-outline-gold:hover {
  background-color: var(--color-accent);
  color: var(--color-white);
}

## 5. Decorative Frames & Overlays
/* Implementation for the intertwined gold lines and offset frames */

.accent-frame-container {
  position: relative;
  display: inline-block;
}

.decorative-outline {
  position: absolute;
  top: -20px;
  left: -20px;
  width: 100%;
  height: 100%;
  border: 1px solid var(--color-accent);
  z-index: 1; /* Sits behind the image */
  pointer-events: none;
}

.featured-image {
  position: relative;
  z-index: 2; /* Sits on top of the frame */
  display: block;
}

/* For sections like Who We Are where the frame overlaps differently */
.frame-overlap-top {
  z-index: 3; /* Sits on top of the image */
  border-bottom: none;
  border-right: none;
}
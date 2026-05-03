# Design Specification: Trend Alanya Construction

## 1. Visual Identity & Brand Essence
The design follows a high-end, editorial real estate aesthetic, combining classical elegance with modern layouts. It prioritizes white space, sharp edges, and sophisticated typography.

## 2. Color Palette
- **Primary:** `#0B2240` (Deep Navy) — Used for main headings and strong structural blocks[cite: 2].
- **Secondary:** `#345DAE` (Royal Blue) — Used for subheadings and labels[cite: 2].
- **Accent:** `#C5A059` (Gold) — Used for decorative lines, icons, and CTA borders[cite: 2].
- **Accent Hover:** `#A88544` (Deep Gold)[cite: 2].
- **Background:** `#FFFFFF` (White) — To maintain a clean, magazine-like feel[cite: 2].
- **Text:** `#333333` (Primary copy) and `#666666` (Secondary details)[cite: 2].

## 3. Typography (Google Fonts)
- **Headings (Serif):** **Cormorant Garamond** (Weights: 400, 500)[cite: 2].
  - *Application:* All-caps for main titles like "WHO WE ARE" or "DEFINING COASTAL LUXURY"[cite: 2].
- **Body & UI (Sans-Serif):** **Montserrat** (Weights: 400, 500, 600)[cite: 2].
  - *Application:* Paragraphs, navigation, buttons, and uppercase labels[cite: 2].

## 4. Layout & Structural Rules
- **Grid System:** 12-column responsive grid, use bootstrap 4 [cite: 2].
- **The "Asymmetric Split":** 
    - Use unbalanced columns (e.g., 5/7 or 6/6 with offsets) to create a dynamic flow[cite: 2].
    - Images should often feature decorative elements like offset frames or solid blocks in `--color-primary`[cite: 2].
- **White Space:** High margins and padding (typically `100px` to `120px` for section spacing) to ensure a premium feel[cite: 2].

## 5. Component Specifics
- **Section Labels:** Montserrat, Bold, Uppercase, 2px to 3px letter-spacing[cite: 2].
- **Dividers:** Thin horizontal lines in `--color-accent`[cite: 2].
- **Buttons:** Transparent background with 2px solid border in `--color-accent`, using Montserrat Semi-bold[cite: 2].

## 6. Visual References
- **Hero Area:** Refer to `ok-1.jpg` for typography scale and image integration.
- **Trendy Cleopatra:** Refer to `ok-2.jpg` for the specific layout of the Cleopatrea section
- **Property Sections:** Refer to `ok-5.jpg` for card layouts and iconography styles.
- **Team/Who We Are:** Refer to `ok-6.jpg` for the specific layout of the about section.
- **Footer section:** Refer to `ok-7.jpg` for the specific layout of the footer section.

## 7. Intertwined Decorative Lines (Accent Frames)
To achieve the sophisticated "overlapping" look seen in the reference images:
- **Geometry:** Use thin 1px or 2px solid lines in `--color-accent`.
- **Positioning:** Use absolute positioning to offset these lines from the image container.
- **Intertwining Effect:** 
    - The frame should be slightly larger than the image and shifted (e.g., top: -20px; left: -20px).
    - Some lines should appear behind the image, while others (like specific borders) can sit on top to create a "woven" effect[cite: 2].
- **Visual Consistency:** Ensure the gap between the line and the image is consistent across all sections (e.g., 20px offset)[cite: 2].
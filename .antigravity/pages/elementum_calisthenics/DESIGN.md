# Design System Specification

## 1. Overview & Creative North Star: "Kinetic Precision"
This design system is built upon the philosophy of **Kinetic Precision**. In calisthenics, progress is measured by the mastery of one's own weight against gravity; the UI must reflect this by feeling light, structurally sound, and radically focused. 

We move away from the "cluttered dashboard" aesthetic of traditional fitness apps. Instead, we embrace a **High-End Editorial** approach. This is characterized by aggressive typography scales, intentional asymmetry, and "breathing" layouts. We do not use borders to contain data; we use spatial rhythm and tonal shifts to guide the eye. The experience should feel like a premium digital training boutique—stripped of the "noise" of heavy gym equipment, focusing entirely on the human form and its movement.

---

## 2. Colors & Tonal Architecture
The palette is rooted in a deep, nocturnal foundation (`background: #131313`) to minimize eye strain during intense workouts and to make the muscle-group accents vibrate with energy.

### Muscle-Group Mapping
To provide instant cognitive recognition, specific accents are tied to physiological zones:
*   **The Back (Electric Blue):** Utilizes `primary` (`#b8c3ff`) and `primary_container` (`#2e5bff`).
*   **The Chest (Vibrant Pink):** Utilizes `secondary` (`#ffb0cb`) and `secondary_container` (`#e10181`).
*   **The Legs (Mint Green):** Utilizes `tertiary` (`#00e1ab`) and `tertiary_fixed` (`#36ffc4`).

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders for sectioning or containment. Structural integrity is achieved through:
*   **Background Shifts:** Distinguish a workout card from the background by placing a `surface_container_low` card on a `surface` background.
*   **Tonal Transitions:** Use a subtle shift to `surface_container_high` for active states rather than a stroke.

### Signature Textures & Glassmorphism
For floating action elements (like a "Pause Workout" modal), use **Glassmorphism**. Apply `surface_variant` at 60% opacity with a `24px` backdrop blur. This creates a "frosted" depth that feels premium and integrated into the environment rather than a flat overlay.

---

## 3. Typography: The Editorial Scale
We pair **Manrope** (for impact and data) with **Inter** (for utility and instruction). The contrast between massive display numbers and technical labels is the hallmark of this system.

*   **Display & Headlines (Manrope):** Use `display-lg` (`3.5rem`) for timers and rep counts. The weight should be bold to convey strength.
*   **Titles & Body (Inter):** Use `title-md` (`1.125rem`) for exercise names. Inter provides the technical, Swiss-style legibility required for secondary data.
*   **Data Labels:** Use `label-md` (`0.75rem`) in uppercase with 5% letter spacing to create an authoritative, "spec-sheet" feel for metrics like "TEMPO" or "REST."

---

## 4. Elevation & Depth: Tonal Layering
Traditional dropshadows are largely replaced by **Tonal Layering**. We treat the UI as a series of physical plates.

*   **The Layering Principle:** 
    *   Base Layer: `surface` (`#131313`)
    *   Sectional Layer: `surface_container_low` (`#1c1b1b`)
    *   Interactive Layer: `surface_container_high` (`#2a2a2a`)
*   **Ambient Shadows:** If a floating element requires a shadow (e.g., a floating Start button), use a 32px blur with 8% opacity using the `on_surface` color. It should feel like an ambient occlusion glow, not a hard shadow.
*   **The "Ghost Border":** For secondary inputs where a boundary is vital for accessibility, use the `outline_variant` token at **15% opacity**. This creates a "whisper" of a container that satisfies usability without breaking the minimalist aesthetic.

---

## 5. Components

### Circular Adjustment Buttons
Designed for high-stress interaction (sweaty hands, high heart rate). 
*   **Form:** Perfect circles using `roundedness: full`.
*   **Styling:** Use `primary_container` for the "Increase" action and `surface_container_highest` for "Decrease." 
*   **Size:** Minimum 64x64dp hit area to ensure ease of use during movement.

### Minimalist Progress Rings
*   **Stroke:** 4dp thickness.
*   **Color:** Use the muscle-group accent (e.g., `tertiary` for a leg-day circuit).
*   **Unfilled Track:** Use `surface_container_highest` at 30% opacity. Avoid grey; let the background bleed through.

### Performance Cards
*   **Constraint:** No borders, no shadows.
*   **Separation:** Use `surface_container_low` backgrounds.
*   **Spacing:** Use a strict `2rem` (xl) vertical gap between exercise groups to create an editorial "white space" feel.

### Ghost Inputs
*   **Style:** No background fill. Only a bottom-aligned "Ghost Border" (10% opacity `outline_variant`). 
*   **Focus State:** The border transitions to 100% opacity of the relevant muscle-group accent color (e.g., `secondary` for chest exercises).

---

## 6. Do’s and Don’ts

### Do:
*   **Embrace Asymmetry:** Align primary metrics (Reps) to the left and secondary metrics (Tempo) to the far right to create a sophisticated, non-template look.
*   **Use High-Contrast Scales:** Make your `display-lg` numbers massive. Let them be the hero of the screen.
*   **Tint Your Blacks:** Ensure all "neutrals" are derived from the `surface` palette, maintaining a warm, premium charcoal vibe rather than a cold #000000.

### Don’t:
*   **Don't use Divider Lines:** Never use a 1px line to separate list items. Use 16px of vertical space or a subtle shift in `surface` color.
*   **Don't use Sketched Icons:** Use solid, geometric, high-weight icons that match the "Kinetic Precision" of the typography.
*   **Don't use Standard Grids:** Avoid perfectly centered, boxy layouts. Allow elements to "float" within their tonal containers to maintain an airy, bodyweight-centric feel.
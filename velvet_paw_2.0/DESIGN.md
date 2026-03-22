# Design System Strategy: Tactile Minimalism

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Organic Sanctuary."** 

Moving away from the rigid, sterile grids of traditional pet-tech, this system embraces a high-end editorial feel that mimics the warmth and tactile comfort of a premium home environment. We avoid "template-style" layouts by using intentional asymmetry and a "Soft-Stack" layering philosophy. The interface should feel less like a software tool and more like a curated digital lifestyle magazine—expensive, breathable, and deeply human.

We achieve this through:
*   **Volumetric Depth:** Using tonal shifts instead of lines to create a sense of physical objects resting on soft surfaces.
*   **Asymmetric Breathing Room:** Utilizing the Spacing Scale (specifically `spacing.12` to `spacing.24`) to create "active voids" that guide the eye naturally.
*   **Curvaceous Integrity:** Leveraging the `xl` (3rem) and `full` roundedness tokens to mirror the organic forms found in nature.

## 2. Colors & Surface Philosophy
The palette is a sophisticated study in warm neutrals, moving beyond basic beige into a spectrum of "sandy" depth.

### The "No-Line" Rule
**Strict Mandate:** Designers are prohibited from using 1px solid borders to define sections or cards. Structure must be achieved exclusively through:
1.  **Background Color Shifts:** A `surface_container_low` card sitting on a `surface` background.
2.  **Tonal Transitions:** Using `surface_variant` to anchor a footer or header against the main `background`.
3.  **Negative Space:** Using `spacing.8` or `spacing.10` to imply boundaries without physical marks.

### Surface Hierarchy & Nesting
Treat the UI as a series of stacked, fine-milled paper sheets. 
*   **Base Layer:** `surface` (#fff8f2)
*   **Secondary Content Areas:** `surface_container_low` (#fff2de)
*   **Interactive Cards:** `surface_container` (#ffeccb)
*   **Floating Elements/Modals:** `surface_container_highest` (#f3e0c0)

### Glass & Gradient Signature
To move beyond a flat "out-of-the-box" Material look, apply a **Soft-Glow Gradient** to primary CTAs. Transition from `primary` (#78582f) to `primary_container` (#dbb281) at a 135-degree angle. For floating navigation bars, use **Glassmorphism**: apply `surface_container_lowest` at 80% opacity with a `20px` backdrop-blur to allow the "fur-toned" backgrounds to bleed through softly.

## 3. Typography: The Editorial Voice
We use **Plus Jakarta Sans** not just for legibility, but as a brand anchor. 

*   **The Power of Scale:** Create high-end editorial layouts by pairing `display-lg` headlines with `body-md` copy. The vast difference in scale creates a "premium boutique" feel.
*   **Color-Coded Hierarchy:** 
    *   **Hero Text:** Always `on_surface` (#231a06) for maximum authority.
    *   **Secondary Info:** Use `on_surface_variant` (#4d453c) to create a soft, low-contrast elegance that is still accessible.
    *   **Micro-Labels:** Use `label-sm` in `primary` (#78582f) to draw attention to interactive metadata without cluttering the visual field.

## 4. Elevation & Depth
In this design system, "Elevation" is a feeling, not a drop-shadow.

*   **Tonal Layering:** Avoid the `elevation` tokens of standard Material Design. Instead, "stack" your containers. Place a `surface_container_lowest` (#ffffff) element inside a `surface_container` (#ffeccb) parent to create a natural, "sun-bleached" highlight effect.
*   **Ambient Shadows:** If a floating action is required (e.g., a "Book Appointment" FAB), use a shadow with a `48px` blur and `6%` opacity. The shadow color must be a tint of `on_surface` (#231a06), never pure black, to maintain the warm, organic atmosphere.
*   **The Ghost Border Fallback:** If a boundary is required for accessibility (e.g., in high-contrast modes), use the `outline_variant` token at **15% opacity**. It should be felt, not seen.

## 5. Components

### Buttons & Interaction
*   **Primary:** Rounded `full`. Gradient fill (`primary` to `primary_container`). Typography: `title-sm` in `on_primary`. 
*   **Secondary:** Rounded `xl`. Fill: `secondary_container`. No border.
*   **Tertiary:** No fill. Typography: `label-md` in `primary`. Interaction state: `surface_container_low` background on hover.

### Content Cards
*   **Rule:** Forbid divider lines.
*   **Structure:** Use `rounded.lg` (2rem) for all main feed cards. Separate internal elements (e.g., Pet Name vs. Description) using `spacing.4` (1rem) of vertical white space rather than a line.
*   **Nesting:** Place a `surface_container_highest` tag (e.g., "Available") inside a `surface_container_low` card for a sophisticated "tone-on-tone" look.

### Input Fields
*   **Style:** Pill-shaped (`rounded.full`) with a `surface_container_low` fill. 
*   **Focus State:** Shift background to `surface_container` and add a `ghost-border` using `primary` at 20% opacity.

### Featured "Pet-Bio" Component (Custom)
*   An asymmetric layout where a circular image (`rounded.full`) overflows the container. The background of the container uses `primary_fixed` (#ffddb7) to evoke the warmth of sunlight on fur.

## 6. Do's and Don'ts

### Do:
*   **DO** use varying font weights in Plus Jakarta Sans to create hierarchy without changing colors.
*   **DO** lean into "Warm White Space." If the layout feels empty, add more space, not more lines.
*   **DO** use `tertiary_container` for "soft" success states or helpful tips; it provides a mossy, natural contrast to the sandy tones.

### Don't:
*   **DON'T** use pure black (#000000) or pure grey (#808080). Every neutral must be warmed with khaki/sandy undertones.
*   **DON'T** use `rounded.none` or `rounded.sm`. This system is built on soft, approachable geometry. Sharp corners break the "Sanctuary" metaphor.
*   **DON'T** use standard 1px dividers between list items. Use a background toggle (`surface` to `surface_container_low`) or `spacing.2` gaps.

### Accessibility Note
While maintaining a "soft pastel" aesthetic, always ensure that text on `surface_container` maintains at least a 4.5:1 contrast ratio by utilizing the `on_surface` and `on_primary_container` tokens. Aesthetics must never compromise the ability of a user to care for their pet.
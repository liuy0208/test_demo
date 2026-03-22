# Design System Strategy: The Tactile Sanctuary

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Digital Nest."** Unlike standard utility apps that feel like rigid spreadsheets, this system treats the interface as a soft, living environment. We move away from "Default Digital" by embracing **Organic Asymmetry** and **Tonal Depth**.

The goal is to evoke the feeling of high-end, bespoke stationery combined with the intelligence of a premium concierge. We achieve this by breaking the standard 12-column grid with overlapping "floating" containers, intentional whitespace (breathing room), and a rejection of harsh structural lines in favor of soft, chromatic transitions.

## 2. Color Theory & Surface Logic
The palette is a sophisticated blend of warmth and precision. We avoid pure grays, opting instead for a "Living Background" (`#f7f6f3`) that feels more like organic paper than a screen.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders to section content. Boundaries must be defined solely through:
- **Tonal Shifts:** A `surface-container-low` section sitting on a `background`.
- **Nesting:** Using the `surface-container` tiers (Lowest to Highest) to create physical layers.
- **Example:** A pet’s health profile card (`surface-container-lowest`) should sit atop a general dashboard area (`surface-container-low`).

### Surface Hierarchy
Treat the UI as a series of stacked sheets of fine paper or frosted glass:
- **Base Level:** `background` (#f7f6f3)
- **Secondary Level:** `surface-container` (#e8e8e5) for secondary grouped content.
- **Tertiary Level:** `surface-container-highest` (#ddddd9) for interactive, high-priority utility zones.

### The "Glass & Soul" Rule
To elevate the "AI-assisted" aspect, use **Glassmorphism** for floating elements (like AI suggestions or pop-overs). Use semi-transparent versions of `surface` with a `backdrop-blur` of 20px. 
**Signature Textures:** Apply subtle linear gradients (e.g., `primary` to `primary-container`) on hero CTAs to give them a "pillowy" 3D volume that flat colors cannot achieve.

## 3. Typography: Editorial Warmth
We utilize a dual-font approach to balance "High-End Editorial" with "Pet-Friendly Tech."

- **The Voice (Display/Headline):** *Plus Jakarta Sans*. This typeface offers a modern, geometric clarity with an approachable, open-aperture feel. Use `display-lg` for high-impact emotional moments (e.g., "Welcome home, Max").
- **The Utility (Body/Label):** *Be Vietnam Pro*. Selected for its exceptional legibility and slightly wider stance, which feels friendly and premium.
- **Hierarchy Logic:** Always maintain a high contrast between Headline and Body. For example, pair a `headline-lg` title with a `body-md` description to create a sophisticated, spacious layout that feels "designed" rather than "filled."

## 4. Elevation, Depth & The "Ghost Border"
We do not use shadows to represent "darkness," but rather to represent "lift."

- **The Layering Principle:** Depth is achieved by "stacking." A `surface-container-lowest` card on a `surface-container-low` background creates a natural, soft lift without a single pixel of shadow.
- **Ambient Shadows:** For floating elements (Modals/AI Bubbles), use an extra-diffused shadow: `Box-shadow: 0 20px 40px rgba(46, 47, 45, 0.06)`. Note the low opacity—it should feel like an ambient glow, not a drop shadow.
- **The Ghost Border Fallback:** If a border is required for accessibility, use the `outline-variant` token at **15% opacity**. 100% opaque borders are strictly forbidden as they break the "soft" aesthetic.

## 5. Components & Primitive Logic

### Buttons (The "Pillow" Interaction)
- **Primary:** Uses `primary` (#9b3d37) with `on-primary` text. Border-radius: `full`.
- **Secondary:** Uses `secondary-container` (#90dbff). This "soft blue" provides a calming alternative to the warmer primary tones.
- **Interaction:** On tap, buttons should scale down slightly (98%) to mimic a tactile press.

### Cards & Lists (Zero-Line Architecture)
- **Cards:** Forbid the use of dividers. Separate internal card content using `spacing-3` or `spacing-4`.
- **Lists:** Use vertical white space (`spacing-4`) and `surface-container-low` backgrounds for alternate items if necessary, rather than horizontal lines.

### Input Fields (The "Soft Well")
- Inputs should not look like boxes; they should look like "wells." Use `surface-container` with a `full` or `xl` (3rem) border-radius. Labels use `label-md` in `on-surface-variant`.

### Signature AI "Spark" Component
Since this is an AI-assisted app, create a "Spark" container using a `primary` to `secondary` gradient at 10% opacity, with a `Glassmorphism` blur. This container is reserved exclusively for AI-generated pet insights.

## 6. Do’s and Don'ts

| Do | Don't |
| :--- | :--- |
| **Do** use `rounded-xl` (3rem) for main containers to emphasize the "Soft" personality. | **Don't** use any corner radius smaller than `sm` (0.5rem). Sharp corners are prohibited. |
| **Do** use asymmetrical layouts (e.g., image offset to the left, text floating right). | **Don't** align every element to a rigid, centered grid. It feels too "templated." |
| **Do** use `primary-container` for soft, large-area backgrounds. | **Don't** use high-saturation `primary` for large backgrounds; keep it for CTAs. |
| **Do** use "Ghost Borders" at 15% opacity for accessibility. | **Don't** ever use a #000000 shadow or a 1px solid black border. |

## 7. Spacing & Rhythm
The system relies on "Generous Breath." 
- **The Standard Gap:** Use `spacing-6` (2rem) as the default padding for containers.
- **The Emotional Gap:** Use `spacing-12` (4rem) between major sections to allow the user's eyes to rest, reinforcing the "High-End" premium feel.
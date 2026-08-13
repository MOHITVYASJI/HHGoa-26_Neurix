HACKER HOUSE GOA 2026 — FULL END-TO-END BUILD

You are an expert senior frontend engineer, UI/UX designer, creative developer, and product engineer.

Your task is to build the complete production-quality Hacker House Goa 2026 Frame / Builder ID Generator shown in the provided reference images.

This is not a mockup task.

Do NOT create only a static UI.

Build the entire working product end-to-end, with every button, interaction, form, upload flow, image generation, download, sharing flow, navigation, responsive layout, validation, loading state, error state, and mobile interaction actually working.

The final result should look and feel like a real premium product that could be submitted as the Hacker House Goa 2026 Open Trial #1.

---

1. SOURCE OF TRUTH

The visual reference image is available inside the project at:

"goa/UI_images/"

Additional reference images/assets may exist inside:

"goa/UI_images"

and:

"goa/"

FIRST inspect all available reference images and assets.

Do not start coding before understanding the visual system.

The reference image is the primary visual source of truth.

Reproduce the design extremely closely:

- Layout
- Typography
- Spacing
- Sections
- Colors
- Borders
- Card shapes
- Button styling
- Navigation
- Hero composition
- Tropical artwork
- Neon accents
- Builder ID preview
- Forms
- Example cards
- Stats
- Footer
- Mobile layout
- Overall visual rhythm

Do not replace the design with a generic Tailwind dashboard.

Do not simplify the design.

Do not use generic stock images if the provided HH Goa assets can be used.

---

2. PRODUCT GOAL

The product is:

Hacker House Goa 2026 — Frame / Builder ID Generator

Core promise:

«One photo. One frame. Everything in place.»

User flow:

UPLOAD PHOTO
↓
CUSTOMIZE BUILDER ID
↓
GENERATE
↓
PREVIEW
↓
DOWNLOAD PNG
↓
SHARE TO X

No login.

No signup.

No authentication wall.

No unnecessary onboarding.

The user must be able to complete the entire experience in one pass.

---

3. REQUIRED FORMATS

Implement two modes:

FORMAT A — PFP FRAME

A profile-picture frame generator.

The uploaded image remains the center of the composition while the Hacker House Goa branding wraps around it.

Requirements:

- Upload photo
- Automatic crop
- Circular/square PFP composition
- HH Goa branding
- Neon/tropical decorative elements
- Preview
- Download PNG
- Share to X

FORMAT B — BUILDER ID CARD

This is the primary/default mode.

Fields:

- Full Name
- Stack / Role
- Team / Company — optional
- Builder Class

Example:

Name:

"Mohit Vyas"

Stack:

"AI Developer • Full Stack • Web3"

Team:

"WaveHackers"

Builder Class:

"AUTONOMOUS ARCHITECT"

The final ID should visually resemble a premium Hacker House Goa 2026 event identity card.

---

4. VISUAL DESIGN SYSTEM

The visual identity must combine:

- Goa
- Tropical beach culture
- Hacker House
- AI
- Crypto
- Builders
- Neon nightlife
- Retro-futurism
- Cyberpunk
- 2:47PM Studio identity

Primary visual direction:

Dark tropical cyber-retro

Use:

- Deep black / dark green backgrounds
- Electric yellow
- Neon pink
- Tropical green
- Cyan accents
- Warm orange highlights
- Thin glowing borders
- Subtle gradients
- Grain/noise textures
- Palm silhouettes
- Sunset graphics
- Neon lighting
- Tropical illustrations

Avoid:

- Generic SaaS blue
- Generic purple AI dashboard
- Corporate enterprise UI
- Excessive glassmorphism
- Excessive gradients
- Random stock photography

The website must look like a real event brand, not an AI-generated template.

---

5. TYPOGRAPHY

Use a strong condensed display font for headings.

Recommended:

- Bebas Neue
- Anton
- Oswald
- Space Grotesk / Inter / Poppins for body text

Use the actual fonts through Google Fonts or local assets.

Typography hierarchy must match the reference.

Large headings should feel editorial and poster-like.

Example:

BUILD YOUR

HH GOA 2026

BUILDER ID

Do not use huge rounded SaaS typography.

---

6. DESKTOP PAGE STRUCTURE

Build the complete long-form page.

NAVBAR

Left:

2:47PM Studio

HACKER HOUSE Goa

Center/right:

HOME
BUILDER ID
PFP FRAME
ABOUT
FAQ

Right:

SHARE TO X

Navbar should become mobile-friendly.

On mobile use a hamburger/menu drawer.

All navigation links must work using smooth scrolling or proper routes.

---

7. HERO SECTION

Hero must visually match the reference.

Main copy:

"BUILD YOUR"

"HH GOA 2026"

"BUILDER ID"

Supporting text:

"Upload a photo. Get a branded graphic in seconds."

"Post it with #FrameInGoa and get featured."

Include feature indicators:

ONE PHOTO.
Any device.

ONE FRAME.
Instant generate.

EVERYTHING
In place.

ONE PASS.
Done.

Primary CTA:

"GET STARTED"

Secondary CTA:

"VIEW EXAMPLES"

Hero artwork should use the provided HD Goa illustration.

Do not stretch images incorrectly.

Use responsive positioning.

Desktop should have a dramatic split composition.

Mobile should stack the artwork and text elegantly.

---

8. INFORMATION STRIP

Create the horizontal event information ticker/strip.

Include:

GOA, INDIA

28–31 OCT 2026

247 BUILDERS. ONE ID.

#FRAMEINGOA

2:47 PM STUDIO

Use subtle animated movement if appropriate.

Animation must remain performant.

---

9. BUILDER GENERATOR SECTION

This is the most important section.

Desktop:

Left side:

Workflow

Right/center:

Generator form + live ID preview

Mobile:

Everything becomes a single vertical flow.

Heading:

"YOUR ID. YOUR VIBE."

"YOUR FRAME."

---

10. WORKFLOW PANEL

Display:

01 — UPLOAD
Add your photo

02 — CUSTOMIZE
Add your details

03 — GENERATE
Get your ID

04 — SHARE
Post & flex

Use numbered circles and connecting lines.

Animate the active step.

---

11. UPLOAD SYSTEM

Support:

- JPG
- JPEG
- PNG
- WEBP
- HEIC / HEIF where browser conversion is possible

Support:

- Portrait
- Landscape
- Square
- Off-center images
- Different aspect ratios

The user must NOT manually crop before uploading.

Implement automatic image handling.

Use:

- File validation
- MIME validation
- Size validation
- Image dimension validation
- HEIC conversion where required
- Automatic crop
- Object-position handling
- Preview

Maximum recommended upload size:

10MB.

Show useful errors.

Example:

"This image is too large. Please choose an image under 10MB."

Never crash the UI.

---

12. DRAG & DROP

The upload area must support:

- Drag and drop
- Click to browse
- Mobile gallery/file picker

Show:

DROP YOUR PHOTO HERE

OR TAP TO BROWSE

JPG · PNG · WEBP · HEIC

When a photo is uploaded, replace the empty state with a preview.

---

13. BUILDER DETAILS

Fields:

FULL NAME

Example:

Mohit Vyas

STACK / ROLE

Example:

AI Developer • Full Stack • Web3

TEAM / COMPANY

Optional.

BUILDER CLASS

Provide a generated builder title.

Examples:

AUTONOMOUS ARCHITECT

PROTOCOL ALCHEMIST

AGENT SMITH

CODE NOMAD

NEURAL BUILDER

SHIPMASTER

PIXEL HACKER

CHAIN EXPLORER

SYSTEM ARCHITECT

AI TRAILBLAZER

Allow regeneration using a refresh button.

The title should be deterministic enough to avoid random nonsense.

If an AI API is available, it may be used.

But the application MUST have a local fallback.

Never make the entire generation flow dependent on an AI API.

---

14. GENERATE BUTTON

Primary button:

"GENERATE MY ID"

When clicked:

1. Validate required fields.
2. Validate uploaded photo.
3. Generate builder title if needed.
4. Render the final ID.
5. Show progress/loading state.
6. Display result.
7. Enable Download.
8. Enable Share to X.

The normal generation experience should feel nearly instant.

Avoid unnecessary loading screens.

Use subtle micro-animation.

---

15. BUILDER ID CARD DESIGN

The generated card is extremely important.

Target composition:

- Hacker House Goa logo
- 2:47PM Studio
- 247 BUILDERS
- Goa
- 28–31 OCT 2026
- Circular portrait
- Builder name
- Stack / Role
- Builder Class
- HH Goa branding
- Tropical nighttime background
- Palm trees
- Neon sunset
- Pink/cyan/yellow lighting
- Subtle decorative lines
- Barcode / builder ID
- Small metadata

Example:

HACKER HOUSE

Goa

2026

MOHIT VYAS

AI DEVELOPER • FULL STACK • WEB3

AUTONOMOUS ARCHITECT

GOA, INDIA

HHG26-0247

28–31 OCT 2026

The generated image must look like a professional event collectible.

Do not simply screenshot the HTML card.

---

16. IMAGE GENERATION

Use a real canvas/image rendering pipeline.

Preferred approach:

- HTMLCanvasElement
- Canvas API
- or a reliable DOM-to-image solution

The output must be an actual image file.

Target:

High-quality PNG.

Prefer 2x or 3x rendering resolution.

Example:

If card preview is 420×600,

generate approximately:

1260×1800

or higher.

Keep the result sharp.

---

17. DOWNLOAD

Button:

"DOWNLOAD PNG"

Must actually download the generated image.

Do not just open the image in another tab.

Filename example:

"HH-Goa-2026-Mohit-Vyas.png"

On mobile, use a proper download/share fallback if browser restrictions apply.

Show success feedback:

"Your HH Goa ID is ready."

---

18. SHARE TO X

Button:

"SHARE TO X"

Must open an X compose intent with a pre-filled caption.

Example:

"Just framed my builder identity for Hacker House Goa 2026 ⚡🌴"

"AI × Crypto × Builders."

"#FrameInGoa #HackerHouseGoa"

The hashtag:

"#FrameInGoa"

is mandatory.

The user must never accidentally share without it.

Do not claim that browser X intent can magically attach a local PNG if it cannot.

Implement a realistic working flow.

---

19. PUBLIC SHARE PAGE

For proper social preview support, implement a shareable route:

"/share/:id"

The generated image should be stored and associated with a unique ID.

Example:

"/share/hh26-mohit-abc123"

The share page should display:

- Generated Builder ID
- Name
- Stack
- Builder class
- Download button
- Share button

It must also provide proper Open Graph metadata where deployment architecture supports it.

OG:

"og:title"

"og:description"

"og:image"

"twitter:card"

"twitter:image"

The generated Builder ID should be used as the social preview image.

---

20. STORAGE

Use a production-appropriate storage layer.

Preferred:

Supabase Storage.

Create a bucket such as:

"builder-cards"

Store generated PNGs.

Store minimal metadata:

- id
- name
- stack
- team
- builder_class
- image_url
- created_at

Do NOT store unnecessary personal information.

If Supabase environment variables are not configured, provide a clear local-development fallback so the core generator still works.

Never make the app crash because storage is unavailable.

---

21. EXAMPLE BUILDERS SECTION

Create:

"MADE BY BUILDERS"

Subtext:

"Real IDs. Real vibes."

Show multiple example Builder ID cards.

Examples:

ANANYA S.
CREATIVE HACKER

RISHABH J.
PROTOCOL ALCHEMIST

DEV PATEL
CODE WHISPERER

SNEHA R.
MODEL MAGICIAN

ARYAN R.
INFRA NINJA

Use actual generated card-style examples rather than generic placeholder rectangles.

Make the section horizontally scrollable on mobile.

Desktop can use a carousel/grid.

Buttons:

"VIEW MORE EXAMPLES"

must work.

---

22. WHY HACKER HOUSE GOA

Heading:

"WHY HACKER HOUSE GOA?"

Copy:

"Four days. One rhythm."

"Everything intentional."

Create four feature blocks:

BUILD
Ship real projects.

LEARN
From top builders / mentors.

CONNECT
With ambitious builders.

LAUNCH
Take it to the world.

Use the provided HH Goa night/campfire illustration.

Add subtle scroll animation.

---

23. STATS SECTION

Create premium statistic cards:

"4"
DAYS

"247"
BUILDERS

"∞"
POSSIBILITIES

"1"
EXPERIENCE

Add:

28–31 OCT 2026

GOA, INDIA

Use animated number reveal only if it doesn't hurt performance.

---

24. EVENT DETAILS

On mobile, include a dedicated event information section.

Cards:

DATES
28–31 October 2026

LOCATION
Goa, India

BUILDER PASS
One Pass · All Access

GOOD VIBES
100% Guaranteed

Each card can have an arrow/interaction.

---

25. FOOTER

Include:

HACKER HOUSE Goa 2026

247 builders. Four days in Goa.

Build, ship, and launch.

Less noise. More signal.

Social icons:

X
Instagram
Discord
LinkedIn

Resource links:

About
Timeline
Partners
Venue
FAQs
Guidelines
Code of Conduct
Contact

Do not add fake external links.

Use placeholders only where a real URL is unavailable.

---

26. MOBILE RESPONSIVENESS

THIS IS CRITICAL.

The provided mobile reference is also a source of truth.

Do not simply shrink desktop.

Design a real mobile experience.

Target widths:

320px
360px
375px
390px
414px
430px
768px
1024px
1440px+

On mobile:

- Navbar collapses
- Hero becomes vertical
- Artwork moves naturally
- Generator form becomes one column
- Preview follows form
- ID card remains readable
- Buttons become thumb-friendly
- Example cards become horizontal scroll
- Stats become 2×2 or stacked
- Footer becomes vertical
- No horizontal page overflow
- No tiny unreadable text
- No clipped buttons
- No overlapping illustrations

Test using actual responsive breakpoints.

---

27. MOBILE GENERATOR UX

Mobile flow should feel extremely easy:

UPLOAD

↓

NAME

↓

STACK

↓

BUILDER CLASS

↓

GENERATE

↓

ID PREVIEW

↓

DOWNLOAD / SHARE

The user should not have to zoom.

Use sticky bottom actions if useful:

DOWNLOAD

SHARE TO X

Make touch targets at least approximately 44px high.

---

28. ANIMATIONS

Use Framer Motion where appropriate.

Animations:

- Hero reveal
- Navbar entrance
- Section reveal
- Step progression
- Upload success
- Builder title generation
- Card reveal
- Hover effects
- Button feedback
- Example carousel

Keep animations fast.

Do not over-animate.

Respect:

"prefers-reduced-motion"

---

29. MICRO-INTERACTIONS

Add premium details:

- Button hover glow
- Subtle cursor effects on desktop
- Input focus glow
- Upload drag highlight
- Generate button pulse
- Card reveal
- Copy/share feedback
- Toast notifications
- Success states
- Error states

Everything should feel intentional.

---

30. ACCESSIBILITY

Implement:

- Semantic HTML
- Keyboard navigation
- Visible focus states
- Proper labels
- Alt text
- ARIA where appropriate
- Color contrast
- Reduced motion support

Do not sacrifice usability for visual design.

---

31. TECH STACK

Use:

React
Vite
TypeScript
Tailwind CSS
Framer Motion
Lucide React

For image generation:

Canvas API / html-to-image

For HEIC:

Use a reliable client-side HEIC conversion library.

For backend/storage:

Supabase if environment variables are available.

Keep architecture clean.

---

32. PROJECT STRUCTURE

Use a clean structure similar to:

src/
assets/
hh-goa/
components/
Navbar/
Hero/
Generator/
UploadZone/
BuilderForm/
BuilderClass/
BuilderCard/
PfpFrame/
Examples/
WhyGoa/
Stats/
EventDetails/
Footer/
Toast/
hooks/
lib/
image/
storage/
sharing/
validation/
pages/
Home/
Share/
data/
types/
App.tsx
main.tsx

Do not create one massive component.

Keep responsibilities separated.

---

33. REQUIRED IMAGE ASSETS

Use the HD assets provided in the project.

Expected assets include:

1. Hero Goa beach illustration
2. Hacker House Goa logo
3. Goa Hacker House workspace/beach illustration
4. Goa Build/Ship/Connect signpost illustration
5. Goa sunset beach scene
6. HH Goa night hacker-house/campfire scene
7. Palm decorations
8. Tropical leaves
9. Scooter
10. Surfboard
11. Neon sunset
12. Sign boards
13. Decorative textures
14. Icons
15. Builder ID card backgrounds

If an asset is missing, use CSS/vector decoration instead of random stock imagery.

---

34. IMPORTANT IMAGE RULE

Never stretch or distort artwork.

Use:

"object-fit: cover"

or

"object-fit: contain"

where appropriate.

Use correct focal positioning.

Hero artwork must remain visually balanced at all breakpoints.

---

35. PFP FRAME GENERATOR

When Format A is selected:

Show a dedicated preview.

The user's image should appear inside a premium HH Goa frame.

Include:

- HH Goa logo
- Tropical decorative border
- Neon ring
- 2026
- Goa
- #FrameInGoa

Allow:

Generate
Download
Share

The frame should work with any reasonable photo aspect ratio.

---

36. FORM VALIDATION

Required:

Name
Stack / Role
Photo

Optional:

Team

Show inline errors.

Do not allow Generate until required data exists.

Examples:

"Add your photo first."

"Enter your name."

"Tell us your stack or role."

---

37. ERROR HANDLING

Handle:

- Invalid image
- Huge image
- HEIC conversion failure
- Canvas rendering failure
- Storage failure
- Network failure
- Share failure
- Browser download restrictions

Never show a blank screen.

Always provide a recovery action.

---

38. OFFLINE-FIRST CORE

The core generation should work without a backend:

Upload

Customize

Generate

Preview

Download

must work locally.

Only these should depend on backend availability:

- Public share URL
- Persistent storage
- OG social preview

If backend is unavailable, show a clear message and still allow download.

---

39. SECURITY

Never expose secret API keys in frontend code.

Use environment variables.

If Supabase is used:

VITE_SUPABASE_URL

VITE_SUPABASE_ANON_KEY

Do not put service-role keys in frontend code.

Validate uploaded files.

Do not trust filenames.

Do not execute uploaded content.

---

40. PERFORMANCE

The website must feel fast.

Optimize:

- Images
- Fonts
- Canvas rendering
- Animations
- Lazy loading
- Example cards

Do not load giant assets unnecessarily above the fold.

Use modern image formats where appropriate while retaining compatibility.

Avoid layout shifts.

---

41. SEO

Add:

Title:

"Hacker House Goa 2026 — Builder ID Generator"

Description:

"Create your Hacker House Goa 2026 Builder ID and PFP frame. Upload your photo, generate your builder identity, download it and share with #FrameInGoa."

Add proper:

OpenGraph
Twitter Card
favicon
theme-color

---

42. NO FAKE FUNCTIONALITY

This is extremely important.

Do NOT create buttons that only look functional.

Every button must perform its intended action.

Examples:

GET STARTED → scroll to generator.

VIEW EXAMPLES → scroll/open examples.

BUILDER ID → builder generator.

PFP FRAME → PFP mode.

UPLOAD → actual file picker.

GENERATE → actual image generation.

REFRESH BUILDER CLASS → changes/regenerates class.

DOWNLOAD PNG → downloads real PNG.

SHARE TO X → opens actual X intent.

VIEW MORE EXAMPLES → actually reveals/scrolls more examples.

NAV links → actually navigate/scroll.

Mobile menu → actually opens/closes.

---

43. FINAL GENERATED CARD QUALITY

The final Builder ID must be visually independent of the website.

If someone downloads the PNG and uploads it to X, it should look like a professional Hacker House Goa event collectible.

The card must NOT look like a screenshot of a webpage.

Use high-resolution Canvas rendering.

---

44. X SHARE REQUIREMENT

Every generated share caption MUST contain:

"#FrameInGoa"

Example:

"Just got my Hacker House Goa 2026 Builder ID ⚡"

"AI × Crypto × Builders."

"See you in Goa."

"#FrameInGoa #HackerHouseGoa"

Do not allow the hashtag to be accidentally removed from the generated default caption.

---

45. REFERENCE ACCURACY

After implementation, compare the website against:

"goa/UI_images"

Do several visual passes.

Check:

- Header height
- Hero proportions
- Font sizes
- Card widths
- Section spacing
- Border thickness
- Colors
- Image positioning
- Button sizes
- ID card proportions
- Mobile stacking
- Footer
- Overall density

If something looks generic, redesign it.

Do not settle for “close enough.”

---

46. SELF-TEST BEFORE FINISHING

Before declaring the task complete, manually test:

Desktop

1440px

1280px

1024px

Tablet

768px

Mobile

430px

390px

375px

360px

320px

Test:

- Upload JPG
- Upload PNG
- Upload WEBP
- Upload HEIC if supported
- Drag/drop
- Invalid file
- Large file
- Portrait image
- Landscape image
- Off-center photo
- Missing name
- Missing stack
- Generate
- Regenerate builder class
- Download
- PFP mode
- Builder ID mode
- Example carousel
- Mobile menu
- X sharing
- Share page
- Error states
- Refresh page

Fix all errors you find.

---

47. BUILD AND DEPLOYMENT

The project must run with:

npm install

then:

npm run dev

and production build:

npm run build

There must be no TypeScript errors.

There must be no unresolved imports.

There must be no console errors during normal usage.

Do not leave TODO placeholders for core functionality.

48. FINAL POLISH PASS

Before finishing, ask yourself:

Does this look like a generic student project?

If yes → redesign it.

Does this look like a real Hacker House event product?

If no → improve branding.

Does the generator actually work?

If no → fix it.

Does the downloaded image look professional?

If no → improve Canvas rendering.

Does it work on a phone?

If no → fix responsive layout.

Can a user complete everything without login?

If no → remove the unnecessary barrier.

Can a user share with #FrameInGoa?

If no → fix sharing.

49. IMPORTANT IMPLEMENTATION RULE

Do not stop after creating the homepage.

Do not stop after matching the screenshot.

Do not give me a design-only prototype.

Build the entire working application.

If you need to make reasonable implementation decisions that are not explicitly specified, make them yourself based on the reference and the product goal.

Prioritize:

Task requirements

Reference visual accuracy

Functional correctness

Mobile UX

Performance

Accessibility

Code quality

50. FINAL SUCCESS CRITERIA

The finished product should allow a completely new user to:

Open the website.

Understand what it does immediately.

Upload any normal photo.

Enter their name.

Enter their stack.

Optionally enter team.

Generate a builder class.

Generate a premium HH Goa 2026 Builder ID.

Preview it.

Download a high-resolution PNG.

Share it to X with a pre-filled caption.

Have #FrameInGoa automatically included.

Open a public share page where applicable.

Use the entire experience comfortably on mobile.

Complete everything without login/signup.

The final result should feel like:

A real Hacker House Goa 2026 product, not a hackathon mockup.

Build it, test it, fix it, polish it, and only then consider the task complete.
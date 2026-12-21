Rebuild the AquiraCraft homepage in this repository on the current feature branch. You have full creative freedom on art direction, but the result must feel extremely premium, advance-modern, cinematic, and emotional — a customer should say "wow" in the first 3 seconds and feel excited to buy. We cannot settle for average.

REFERENCE CODE ALREADY IN THIS REPO
- `reference/lantern-glow-store.html` is a free MotionSites template we downloaded legally. Study it first. Its core interaction is the base of our hero: three lanterns, each with an unlit and a lit image plate; tapping one crossfades it into warm light. It also has an item list with prices and brightness + light-tone sliders.
- Do NOT copy it as-is and do NOT keep its external CloudFront/Higgs image URLs. Rebuild the same interaction in our React codebase with our own generated/CSS visuals, our brand, our copy, our sections. The reference is a technique base, not the final design.

CONCEPT — "Light it for someone"
AquiraCraft makes interactive celebration experiences, not generic greeting pages. Two products only: Birthday Experience and Valentine's Week. Do not invent more products, prices, testimonials, ratings, or customer numbers. Where a price or number is needed and not given, use a clearly editable placeholder like "Starting at ₹—" in one central data file.

HERO (the one hero moment)
- Warm cream silk-like background (subtle flowing light, CSS/canvas, no heavy video), terracotta and deep-pink accents, elegant serif headline: "A celebration they can open, not just receive."
- Center: three glass lanterns/cards — Birthday Experience, Valentine's Week, Coming Soon. Tapping/clicking one lights it terracotta-to-deep-pink with a slow, luxurious crossfade and glow bloom, exactly the feeling of the reference code.
- When a lantern lights, golden sparks rise and briefly form a heart, then dissolve. One canvas maximum, adaptive particle count, reduced-motion respect, static poster fallback on weak devices.
- Under the lanterns, one glass pill input: "Who is this for?" Typing a name makes the sparks briefly spell that name, then fade. This personalization demo is the selling moment — make it smooth and magical, not gimmicky.
- Primary CTA: "Create theirs — see a live preview". Secondary: "Watch how it works" scrolling to the demo section.
- Keep the brightness/glow slider idea from the reference as a small elegant "glow" control in the hero. Customer plays with light = customer stays.

REFERENCE SITES — what each looks like and exactly what to take
1. MotionSites Lantern Glow Store — https://motionsites.ai/design/lantern-glow-store — three glowing paper lanterns in a dark cinematic store, tap to light. TAKE: the tap-to-light interaction and shop structure. CHANGE: invert palette to cream/dusk-terracotta celebration, never Halloween-dark.
2. ThreeUI Spark Badge — https://threeui.com/backgrounds/spark-badge — thousands of sparks gather into a glowing emblem reacting to cursor. TAKE: lightweight particle layer for heart/name reveal. It is Canvas 2D and light; keep it that way.
3. MotionSites Letterbloom — https://motionsites.ai/design/poppy-type — type a word and flowers sprout from the letters. TAKE: name-typing personalization feeling.
4. React Bits Silk — https://www.reactbits.dev/c/backgrounds/silk — slow flowing silk with light across folds. TAKE: cream background texture idea, with CSS-gradient fallback.
5. ThreeUI Vow Atelier — https://threeui.com/landing-pages/vow-atelier-landing-page — museum-quiet wedding atelier, editorial serif, generous cream space, configurator. TAKE ONLY: trust architecture — "anatomy of an experience" section and live personalization configurator layout. Do not copy its design or assets.
6. MotionSites free library — https://motionsites.ai/templates/free — cinematic scroll-camera journeys. TAKE: scroll choreography rhythm for sections below the hero.

PAGE STRUCTURE
1. Glass top nav: AquiraCraft wordmark, Experiences, How it works, Pricing, FAQ, CTA "Create a surprise".
2. Hero as above, experience selector built in.
3. Experience listings: two large glass cards (Birthday Experience, Valentine's Week) with live-preview style visual, what is inside, duration/steps, editable starting-price placeholder, "Preview" and "Create" buttons. Third card: Coming Soon, elegant, not fake.
4. How it works: 3 steps — Tell us who it is for, We craft their experience, They open it and light up. Warm, simple, trust-building.
5. Anatomy of an experience: reveal, message, photos/music, interactive moment, finale — layer by layer, editorial layout.
6. Personalization preview: name, date, message, theme colour inputs updating a phone-frame preview live.
7. Pricing: transparent packages with editable placeholders, what is included, delivery time, no surprise fees. No invented numbers presented as real.
8. Trust & FAQ: how delivery works, when to order, privacy of photos/messages, payment security.
9. Final CTA: one lit lantern on deep-pink/plum, "Light one for someone you love", single button.
10. Footer: contact placeholder, policies, socials, copyright.

DESIGN RULES
- One concept, one hero moment. Do not stack every effect everywhere.
- Editorial typography: elegant serif display, clean body, generous negative space, pixel-perfect alignment.
- Lifted warm neutrals, never pure black, one restrained accent family (terracotta to deep pink), readable contrast everywhere.
- Glass only where it serves depth; no glass on random gradient blobs, no purple-blue SaaS gradient, no emoji icons, no generic three-card template look.
- Motion: entrances 600-900ms, hero 1000-1400ms, micro-interactions 150-250ms, expo/power3 easing, stagger 40-80ms. Maximum one pinned scene. No scroll-jacking. Tilt disabled on touch.
- Mobile is a design requirement: fast load, lazy-load below the fold, cap canvas DPR, touch targets large, text readable without zoom, reduced-motion fallback.
- Keep existing good sections/content from the current homepage where they fit; improve, do not throw away working product information.

QUALITY GATE — self-review before finishing
Score yourself honestly: WOW/art direction, trust + buy excitement, brand fit, typography/spacing, motion quality, mobile performance. If any category is below 8.5/10, keep improving that category before you finish. Average is not acceptable.

FINISHING
- Build must pass. Commit and push immediately to the current feature branch (do not create another branch, do not push main).
- Reply only with: branch name, commit hash, and preview link if available. No long report.

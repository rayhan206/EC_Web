# E-CELL IIIT Pune website

The public club website for the Entrepreneurship and Incubation Cell at IIIT Pune. The tagline is **Inspire. Aspire. Be.** The home page also uses **THINK. BUILD. LEAD.   needs to be chNGED TO ORIGINAL TAGLINE THINK.INSPIRE.PROSPER.SELL**

## Start the website on your laptop

Install **Node.js 24.x** and **pnpm 11.9.0**. Node includes npm.

```bash
node --version
npm install --global pnpm@11.9.0
pnpm --version
git clone https://github.com/rayhan206/EC_Web.git
cd EC_Web
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000. Keep the terminal running. Press **Ctrl+C** to stop the server. Run commands from the repository root, where package.json lives.

| Command                                   | What it does                                                  |
| ----------------------------------------- | ------------------------------------------------------------- |
| git clone                                 | Downloads the repository to your laptop.                      |
| cd EC_Web                                 | Enters the project directory.                                 |
| pnpm install --frozen-lockfile            | Installs versions recorded in the lockfile.                   |
| pnpm dev                                  | Starts development mode with live updates after saving files. |
| pnpm dev --hostname 127.0.0.1 --port 3001 | Uses a specific address and an alternative port.              |
| pnpm typecheck                            | Checks TypeScript without emitting application output.        |
| pnpm lint                                 | Runs ESLint with warnings treated as failures.                |
| pnpm format:check                         | Checks formatting using Prettier.                             |
| pnpm exec prettier --write path/to/file   | Formats an individual file.                                   |
| pnpm build                                | Creates the production build in .next.                        |
| pnpm start                                | Serves the completed production build.                        |

For production-style local testing, stop the development server and run pnpm build followed by pnpm start.

The current frontend needs no database, OAuth credentials or environment variables. Builds fetch fonts through Google Fonts and need access to that service.

## Current features

- Responsive shared header, navigation, footer and skip-to-content link.
- Dark and light themes. Light mode uses beige/white and yellow accents.
- Saved theme preference in browser local storage under ecell-theme. The initial preference follows the system when no choice has been saved.
- Four-photo home carousel with previous/next, slide selection and pause/play. Automatic advance is every 5.2 seconds. It pauses on hover and respects reduced motion.
- Large E-CELL identity, real club photographs and home previews linking to detailed pages.
- Club background, vision, initiatives, events, history, speakers and gallery.
- Team sidebar buttons for batches '28, '29 and '30, plus a dropdown for '24 through '30.
- Batch '28 has 7 members, '29 has 23 and '30 has 19. Each earlier batch has eight empty placards.
- Initials act as portrait placeholders until individual photographs are supplied.
- Inquiry form with browser validation and visible success/error feedback.

**The inquiry form is a demonstration. It does not call an API, send email or store submissions.** Its success message explains this.

The current site has no video preloader. Earlier preloader experiments and videos are outside this recovered source.

## Routes and editing guide

| Route     | Source                    | Purpose                                   |
| --------- | ------------------------- | ----------------------------------------- |
| /         | src/app/page.tsx          | Composes the home sections.               |
| /about    | src/app/about/page.tsx    | Club background and vision.               |
| /programs | src/app/programs/page.tsx | Initiative focus areas.                   |
| /events   | src/app/events/page.tsx   | Flagship events, archive and timeline.    |
| /speakers | src/app/speakers/page.tsx | Speaker information.                      |
| /gallery  | src/app/gallery/page.tsx  | Supplied photos and media placeholders.   |
| /team     | src/app/team/page.tsx     | Team directory entry point.               |
| /contact  | src/app/contact/page.tsx  | Contact/inquiry page.                     |
| /support  | src/app/support/page.tsx  | Founder support and demonstration intake. |

## Structure and architecture

```text
public/assets/                  Club photos, flyer and logo
src/
  app/
    layout.tsx                  Shared layout, fonts and initial theme
    globals.css                 Shared styles and theme variables
    page.tsx                    Home page
    about/, events/, ...        Dedicated route folders
    team/
      page.tsx
      team-directory.tsx        Interactive batch selector and member cards
      team.module.css           Scoped directory styles
  components/
    home/                       Home sections, carousel and inquiry form
    layout/                     Header, footer and theme switch
    ui/                         Shared page headings and media placeholder
  content/
    site-content.ts             Navigation, programs, events, speakers, timeline
    team-rosters.ts             Batch choices and member name/role pairs
```

The app uses **Next.js App Router, React, TypeScript, Tailwind CSS 4, Motion, Phosphor icons and Zod**. Exact dependency versions are pinned in package.json and pnpm-lock.yaml.

Pages use Server Components by default. Files beginning with the use client directive handle browser interactions, including navigation, themes, carousel controls, batch selection and form validation. Imports beginning with @/ resolve to src/.

Content is maintained in source files. A backend, database, authentication, payment processing and admin content editor have not been implemented.

## Common changes

### Club copy, events and speakers

Start with src/content/site-content.ts. It contains navigation items, programs, flagship events, event archive, notable speakers and the event timeline. Detailed paragraphs and captions also appear directly in pages and home-section components. Search for the visible sentence when it is absent from the content file.

Check both the home preview and the detailed page after editing.

### Team names and batches

Edit src/content/team-rosters.ts. Each member is a pair such as:

```ts
["Member Name", "Role"];
```

Add the pair inside the appropriate batch array. Batch keys use short strings such as "28". Preserve the existing type definitions. To populate an older batch, add its array under its key, such as "24". A batch without a roster shows eight empty placards automatically.

The current supplied roster lists Anshika Dhuria in both '28 and '30. Confirm with the club before changing this.

Individual portraits and social profile links are not wired into the current model. When approved details arrive, extend the roster data and the card in team-directory.tsx. Use actual member photos and verified links.

### Images and carousel

Add approved media to public/assets and reference it as /assets/file-name.png. Replacing an existing filename updates every component that uses it. New filenames require updating references.

Carousel slides are defined in src/components/home/hero-carousel.tsx. Each slide has a path, alt text, label, detail and fit setting. AUTO_ADVANCE_MS controls its interval.

The gallery is in src/app/gallery/page.tsx. The home preview is in src/components/home/gallery-section.tsx. Some gallery slots remain placeholders for approved future media.

Check cropping on phones. Components using next/image with fill require a positioned parent with a defined size or aspect ratio. Keep alternative text descriptive.

### Colors and fonts

Theme variables are at the top of src/app/globals.css. Dark defaults use :root and light overrides use :root[data-theme="light"]. Use these variables in new components so both themes remain readable.

Team-specific styles are in src/app/team/team.module.css. The root layout loads Geist and Baskervville through next/font/google. The batch heading uses system font fallbacks.

### Pages and navigation

Create src/app/your-route/page.tsx with a default exported page component. Add a navigation entry in src/content/site-content.ts when needed. The root layout already supplies the shared header and footer.

Use one main region with id="main-content" so the skip link works.

### Real inquiry submissions

Validation and the submit handler are in src/components/home/contact-section.tsx. A production implementation needs a server endpoint, server-side validation, approved storage or email delivery, abuse protection and privacy wording. Keep credentials on the server and show success only after receipt is confirmed.

## Checks before sharing a change

```bash
pnpm typecheck
pnpm lint
pnpm format:check
pnpm build
```

Inspect desktop and mobile widths, both themes, links, carousel controls, batch choices, keyboard focus and form errors.

Original automated tests and their configuration were not recovered. Testing libraries remain installed, but this recovered source currently has no automated test suite.

## Troubleshooting

- Node or pnpm is unrecognized. Install Node 24.x, reopen the terminal, then install pnpm using npm.
- PowerShell blocks pnpm.ps1. Use pnpm.cmd in the same commands.
- Port 3000 is occupied. Stop the existing server or run pnpm dev --port 3001.
- Next.js reports another development server. Use that server or stop its terminal/process before starting another.
- Frozen lockfile fails after an intentional dependency edit. Run pnpm install, review changes and commit both package.json and pnpm-lock.yaml.
- An image is missing. Check its filename and capitalization. Linux hosting is case-sensitive.
- Font downloads fail. Check access to Google Fonts.
- Form reports demonstration complete. This is the current intended behavior; there is no submission service.
- Next.js reports a vulnerability. The restored Next.js 16.4.4 dependency has emitted a security warning. A dependency security upgrade and verification are still needed before public production deployment.

## Recovery history and limitations

On 1 December 2026, the local source files were found missing. Git history and the Recycle Bin did not contain them.

Thirty-two source files were recovered from surviving Next.js source maps, including the latest team directory and rosters. Nine referenced images were recovered from the optimized image cache. Their resolution or encoding can differ from the original uploads. Some PNG-named files contain recovered JPEG data that currently displays in browsers. Replace them with correctly exported originals when available.

The package manifest was rebuilt from the installed dependency lockfile. The pnpm lockfile was copied from the installed dependency store. TypeScript, Next.js, PostCSS and ESLint configurations were reconstructed.

Original tests, earlier documentation, unreferenced media and preloader video work remain unrecovered. This repository contains the recovered public club website.

Next content tasks include supplying original photographs and member portraits, confirming contact information and roster details, reviewing remaining placeholders, and connecting real intake if required. Dependency security maintenance is also pending.

## Git workflow for the next maintainer

```bash
git pull --ff-only
git switch -c feature/describe-your-change
# Edit files and run checks.
git add src public README.md
git commit -m "feat: describe the website change"
git push -u origin feature/describe-your-change
```

Open a pull request for review. Commit source, assets, configuration and the lockfile. Installed packages, generated builds and local secrets are excluded by .gitignore.

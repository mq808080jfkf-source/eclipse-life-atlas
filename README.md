# Eclipse Life Atlas

Build a polished, mobile-first personal companion app named ECLIPSE. The user requested an Android phone app, futuristic/technical visual style, and all previously proposed sections. Important platform constraint: build this as an installable Progressive Web App (PWA) optimized for Android Chrome, not a native APK. Do not claim it is a native Android app.

PRODUCT / EXPERIENCE
- Product name: ECLIPSE
- Tagline: "Beyond the ordinary."
- Primary language: Arabic with full RTL layout and natural Iraqi-friendly Arabic copy where appropriate. Keep ECLIPSE and selected section names in English as brand styling.
- Visual direction: futuristic, premium, restrained sci-fi. Near-black / graphite surfaces, midnight navy, cool electric blue and subtle violet accents, fine borders, restrained glow, clear typography, subtle motion. Avoid clutter and excessive neon.
- Must feel like a real usable personal dashboard, not a static mockup.
- Mobile-first for Android screen sizes, responsive on desktop. Add PWA manifest, app icons/placeholders as appropriate, install guidance, and sensible theme-color metadata.

INFORMATION ARCHITECTURE
1. Home / Command Center: greeting, date, quick actions, recent entries, compact overview cards for journal, archive, chess, collection, and goals. Use realistic empty states and useful sample content only where clearly marked as examples.
2. Inner World: private journal with create/edit/delete entries, date, optional mood tag and categories. Do not present mood tracking as diagnosis or mental-health assessment.
3. The Archive: save and organize quotes, poems, personal writing, tags, favorites, search, edit/delete, and copy.
4. Strategy Room: chess progress tracker with rating history, game notes, goals, and a simple playable chessboard/puzzle area only if it can be implemented reliably. Do not fake engine analysis; clearly label manually entered game notes if no engine is connected.
5. The Collection: anime, films, and series watchlist with status (planned / watching / completed / paused), personal rating, notes, genre, search, and filters. Use user-entered titles; don't depend on external media APIs.
6. Evolution: study and personal goals, tasks, progress tracking, milestones, and a simple weekly overview. No restrictive health/body goals.
7. Settings: profile nickname editable locally, appearance options if practical, Arabic/English language toggle if practical, privacy information, export and import of user data, clear-data confirmation.

FUNCTIONAL REQUIREMENTS
- All navigation, buttons, forms, filters, search, add/edit/delete actions, and settings must work. No dead buttons or fake integrations.
- Persist user data locally in browser storage for the MVP; avoid collecting sensitive diary content on a remote backend. Explain that local browser data can be lost if browser storage is cleared and that export/backup is available.
- Implement JSON export/import for user data, validate imported files, and confirm destructive actions.
- Include empty states, validation, toast/inline feedback, loading states where relevant, accessible labels, keyboard support, and touch-friendly controls.
- Seed only a few clearly labeled demo examples, with a way to remove them.
- Avoid requiring sign-in for the MVP.
- Use reusable components, clean TypeScript, and maintainable structure.
- Check responsive behavior and fix obvious runtime/build errors before finishing.

DELIVERABLE
Create the complete first MVP, prioritize a coherent working experience across all seven sections. At completion, summarize what is implemented, any limitations, and how to install the PWA on Android.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/dffd323c-c31a-4cff-a5fe-fff764b22266).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

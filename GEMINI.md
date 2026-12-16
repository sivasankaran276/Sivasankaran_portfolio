# Project Rules: Sivasankaran G Portfolio

## Design Philosophy (Strict)
- Inspired directly by adhamdannaway.com: ultra-clean editorial minimalism.
- Light-first palette: pure white hero canvas (#FFFFFF), soft off-white section bands (#F7F7F7), crisp hairline dividers (#E5E5E5), slim jet-black top navbar (#111111), charcoal body text (#222222 / #666666), and subtle copper/teal hardware accents ONLY on hover states and charts.
- NEGATIVE CONSTRAINTS: Do NOT use dark cyber/neon themes, glowing particle backgrounds, glassmorphism blobs, or generic gradient hero banners. The interactive split-face portrait MUST remain the undisputed focal point above the fold.

## Technical Stack
- React + Vite + TypeScript + Tailwind CSS + Framer Motion + Lucide icons.
- Keep all portfolio data cleanly separated in src/data/portfolio.ts so projects, internships, and certificates are easy to update.
- Every certificate PDF in public/docs/ must open cleanly in a modal preview or new tab.

## Verification
- After implementing or editing UI, always run `npm run build` to verify zero TypeScript/Vite errors before reporting completion.

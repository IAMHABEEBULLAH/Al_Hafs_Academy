# Al-Hafs Academy Website

A responsive React + Vite website concept for Al-Hafs Academy, Unguwan Dosa, Kaduna.

## Run locally

1. Install Node.js (LTS).
2. Extract this ZIP.
3. Open a terminal in this project folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

To create a production build:

```bash
npm run build
```

The production files will be in `dist/`.

## Brand direction

- Royal blue: `#174A91`
- Deep blue: `#0E3268`
- Sky blue: `#238EC4`
- Accent red: `#C52D3A`
- Soft background: `#F3F7FC`
- Fonts: Open Sans (headings), Roboto (navigation/UI), Lato (body copy).

## Images already included

- `public/images/school-building-hero.png` — supplied school exterior photo; used as the landing-page hero and About image.
- `public/images/school-signage-reference.jpg` — supplied signboard photo for reference only.

## Images you need to provide

Replace the labelled placeholders in the Gallery and Tahfiz sections with genuine school photographs. Recommended files and locations:

| Suggested filename | What to provide | Where it appears |
|---|---|---|
| `classroom.jpg` | Bright, tidy classroom with pupils or learning materials | Gallery: Classroom & learning |
| `students-teachers.jpg` | Students with teachers during a real school activity | Gallery: Students & teachers |
| `facilities.jpg` | Library, ICT room, science lab or other actual facility | Gallery: School facilities |
| `tahfiz-class.jpg` | Real Qur'anic / Tahfiz lesson (with appropriate permissions) | Tahfiz section |
| `school-logo.png` | High-resolution transparent PNG or SVG of the official school logo | Header and footer |
| `principal.jpg` | Principal / head teacher portrait, if a welcome message is added | Future leadership section |
| `school-uniform.jpg` | Students wearing the official school uniform | Optional homepage / school-life section |

**Important:** The supplied school building photograph is already installed as the landing-page hero image. It is not a placeholder. The other image areas are visibly marked `IMAGE NEEDED` so you can identify them easily.

To add images later, place them in `public/images/` and replace the relevant `<ImagePlaceholder ... />` component in `src/main.jsx` with an `<img>` element using `/images/your-file-name.jpg`.

## Before publishing — information to confirm

1. Confirm the current official admission/WhatsApp phone number. The initial signboard supplied these numbers: 08063919992, 08059988500 and 0703953909. A later admission sign in the building photo appears to show a different number. The WhatsApp enquiry link currently uses 08063919992 as a provisional contact.
2. Confirm the exact school address and whether the email is still `alhafsacademy@gmail.com`.
3. Confirm the admission status and current academic session. The hero currently does not claim that admissions are open.
4. Supply the official logo and social media URLs if available.
5. Confirm exact curriculum details, facilities, school leadership, timetable and admission requirements before adding claims about them.

## Current scope

This ZIP contains the public-facing website frontend and a working responsive enquiry form interface. The enquiry form currently prepares a confirmation state and provides an email link; it does not save submissions to a database or send email automatically. There is no admin dashboard, student portal, payment gateway or backend yet. Those can be added as a separate development phase.

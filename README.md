# Hussain Abbas — Portfolio

A single-page portfolio with 3D scroll animations, in purple and white. Plain HTML, CSS and JavaScript, with no build step and no libraries.

## What's inside

- **Hero:** a name that animates in letter by letter, a rotating 3D sphere of skills that follows the mouse, and a moving perspective grid.
- **Laptop scene:** as you scroll, a closed laptop opens in 3D and its screen flips through the websites. Each site page scrolls inside the screen, and the URL bar updates.
- **Phone scene:** three stacked phones fan out in 3D and their app screens scroll.
- **Scroll effects:** a skills marquee tied to scroll, count-up stats, 3D flip-in cards with mouse tilt, a timeline whose line fills as you scroll, and a contact section with rotating rings.
- Works on phones and respects the "reduce motion" setting.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Edit content

All projects, apps and skills are in the data arrays at the top of `script.js`:

- `SITES`: websites shown on the laptop screen
- `ALL_PROJECTS`: the "More live work" list
- `APPS`: app names under the phones. The phone screens themselves are in `appScreens`.
- `SKILLS`: expertise cards

Colors are CSS variables at the top of `style.css`.

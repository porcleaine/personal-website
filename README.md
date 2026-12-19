# Porcelain ♡ internet angel

Personal website by **Kayla Briggs!** This is a pastel moe themed personal website with a angelgotchi, fake live-stream overlay and animations. It has an about me, portfolio and a contacts page.

## Summary of the redesign

-   Rebuilt from a tab-style page into separate pages (home, about, portfolio, contact) with HTML5 (`header`, `nav`, `main`, `section`, `article`, `aside`, `figure`, `footer`).
-   New 2000s unicorn art moe pastel theme: gradient background, floating blobs, rounded windows like windows xp themed 'applications' on a windows xp computer.
-   Animations: scroll-reveal, bobbing logo, marquee ticker, hover wobbles, pointer sparkle trail, animated pet. All disabled for `prefers-reduced-motion`.
-   Added another project and an online image; moved files into a clean folder structure.

## Technologies

HTML5, CSS3, JavaScript, Google Fonts, GitHub desktop & GitHub.

## Directory structure

```
├── index.html
├── about.html
├── portfolio.html
├── contact.html
├── README.md
├── css/style.css
├── js/ (scripts.js shared, pet.js home only)
├── images/   (profile.jpg, plushies.png)
└── videos/   (project demos)
```

## Viewing the website

Open `index.html` in a browser, or visit the GitHub Pages URL: porcleaine.github.io/personal-website/

## Responsive design approach

Mobile-friendly flexible layout using relative units, `clamp()`, CSS Grid `auto-fit` for the portfolio, and media queries at 860px (tablet: home stacks) and 560px (mobile: about section stacks). Images and videos use `max-width:100%`; the table scrolls inside its own container to avoid sideways scrolling.

## Image credits

-   `images/profile.jpg: Needy Streamer Overload`.
-   Online photo: [Lorem Picsum](https://picsum.photos) (Unsplash licence).

## Reflection

*I really enjoyed working on this project, it posed many challenges with my github push/pull/fetch knowledge though. I got really irritated with writing the description and titles on the push and pull requests but I have come to understand the importance of these features! Althought, I think I'm bad at writing good ones; without it I probably would've lost my entire project at some point while coding. I think it counts as a learning lesson for if I want to create something like this again in the future.*

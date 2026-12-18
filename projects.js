// Edit this file to change what the site shows.
// Add one { ... } block per project; the page builds the cards from this list.
// Optional fields per project: year, status, highlights, tags, image, live, repo.
window.PORTFOLIO = {
  name: "Ghostfire",
  role: "Developer",
  intro: "I build Android apps, websites and browser games, and design the products behind them. This is a selection of what I have made.",
  github: "https://github.com/Ghostfire2024",
  skills: [
    "Kotlin", "Jetpack Compose", "Material 3", "Room", "JavaScript", "HTML & CSS",
    "Tailwind CSS", "Next.js", "Prisma", "Node.js", "Canvas & Web Audio", "WebGPU / ONNX Runtime Web",
  ],
  projects: [
    {
      title: "Sidestream",
      year: "2026",
      status: "Live",
      summary: "A directory of 113 researched, legal ways to earn outside employment, each with honest pay ranges and a risk rating.",
      highlights: [
        "Every entry carries the same comparable fields: pay range, startup cost, time to first payment, effort, skill, scale and risk",
        "A matcher scores and ranks options against your situation and explains each result",
        "Search, quick-tag filters and shareable URLs, backed by 66 automated tests",
      ],
      tags: ["JavaScript", "Tailwind CSS", "Static site", "Open source"],
      live: "https://ghostfire2024.github.io/sidestream/",
      repo: "https://github.com/Ghostfire2024/sidestream",
    },
    {
      title: "Aurelia",
      year: "2026",
      status: "Release build",
      summary: "A private notes and wellness journal for Android. The app requests no internet permission, so everything you write stays on the device.",
      highlights: [
        "Notes editor that saves as you leave, with mood, cycle and habit tracking",
        "PIN and biometric lock",
        "Backup and import that merges with existing entries",
      ],
      tags: ["Kotlin", "Jetpack Compose", "Material 3", "Room", "DataStore"],
    },
    {
      title: "Kokoro TTS Studio",
      year: "2026",
      status: "Working build",
      summary: "A text-to-speech site that runs the Kokoro-82M voice model entirely in the browser: no backend, no API key, and no text leaves your machine.",
      highlights: [
        "Speech streams sentence by sentence, with seek, volume, history and WAV download",
        "Synthesis runs in a Web Worker on WebGPU and falls back to CPU automatically",
        "Works offline once the model is cached",
      ],
      tags: ["JavaScript", "kokoro-js", "ONNX Runtime Web", "WebGPU"],
    },
    {
      title: "Transit Solutions",
      year: "2026",
      summary: "A single-page site for a transport service covering Johannesburg, Pretoria and Sandton, with services, fleet, rates, service areas and a booking form.",
      highlights: [
        "Booking form built into the page",
        "Open Graph tags and LocalBusiness structured data for search and sharing",
      ],
      tags: ["HTML", "CSS", "JavaScript"],
      repo: "https://github.com/Ghostfire2024/transport-project",
    },
    {
      title: "Life Tracker",
      year: "2026",
      status: "In development",
      summary: "An offline Android productivity app that puts tasks, habits, a calendar and alarms in one place.",
      highlights: [
        "Tasks with subtasks, priorities and repeat rules",
        "Habits with streaks and a 15-week heatmap",
        "Alarms with a full-screen wake display and snooze, restored after a reboot",
        "Countdown, pomodoro and stopwatch timers",
      ],
      tags: ["Kotlin", "Jetpack Compose", "Room", "AlarmManager", "MVVM"],
    },
    {
      title: "Lighter",
      year: "2026",
      status: "In development",
      summary: "An Android weight-loss app built around calorie targets, daily habits and a BMI calculator.",
      highlights: [
        "Weight chart with a trend line, weekly rate and projected goal date",
        "Food log of about 60 foods, each with healthier swaps",
        "BMI screen in metric or imperial, with healthy range, BMR and target calories",
        "A five-minute timer for riding out cravings",
      ],
      tags: ["Kotlin", "Jetpack Compose", "Unit tested"],
    },
    {
      title: "Discover SA",
      year: "2026",
      status: "In development",
      summary: "A business-discovery site for Gauteng where visitors search, browse by category or city, and compare businesses side by side.",
      highlights: [
        "Search, category, city, business profile and comparison pages",
        "Sitemap, robots rules and JSON-LD structured data wired in from the start",
      ],
      tags: ["Next.js", "Prisma"],
    },
    {
      title: "Math Racer",
      year: "2026",
      status: "In development",
      summary: "A browser arcade game where you drive a car and answer maths problems to stay ahead.",
      highlights: [
        "Canvas rendering with Web Audio sound",
        "Generated maths problems and progress saved in the browser",
      ],
      tags: ["JavaScript", "HTML Canvas", "Web Audio"],
    },
    {
      title: "Cliff",
      year: "2026",
      status: "Design prototype",
      summary: "A mobile app concept for short AI-generated serial dramas, where viewers vote to steer the story and creators pitch a premise to earn a pilot.",
      highlights: [
        "Onboarding, home, series and player screens, with voting built into comments and sharing",
        "Episode unlocks, wallet and transaction history",
        "A studio dashboard for creators",
      ],
      tags: ["Product design", "Mobile UI", "Clickable prototype"],
    },
    {
      title: "Yearling",
      year: "2026",
      status: "Design prototype",
      summary: "A text life simulator concept: live a life one year at a time, make choices, and carry on as your child when it ends.",
      highlights: [
        "Seven linked phone screens, from rolling a new life to the end-of-life summary",
        "Yearly decisions, a three-action activity limit, careers and relationships",
      ],
      tags: ["Game design", "Mobile UI", "Clickable prototype"],
    },
  ],
};

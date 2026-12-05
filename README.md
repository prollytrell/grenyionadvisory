# Grenyion Advisory

Website for **[Grenyion Advisory](https://grenyionadvisory.com)**, Terrell Grenyion's freelance cybersecurity practice. It offers plain-English security and AI risk assessments for nonprofits, startups and small businesses in the U.S. and Jamaica.

Live site: <https://grenyionadvisory.com>

## Services

| Service | What the client gets |
|---|---|
| **Free Security & AI Risk Review** | Questionnaire-based look at the top 3–5 risks, AI tool use, and prioritized recommendations |
| **Security Health & Risk Assessment** | Interviews, a key systems review, ranked risks, a 30/60/90-day plan, and a starter policy pack |
| **Risk Register & Policy Package** | A maintainable risk register and policies mapped to NIST CSF or CIS Controls |
| **Ongoing Security Advisory** | Monthly retainer for on-call security guidance |

```mermaid
flowchart LR
    A[Questionnaire] --> B[Review against<br/>NIST CSF & CIS Controls]
    B --> C[Prioritized findings]
    C --> D[Walkthrough &<br/>policy pack]
```

## Structure

```
/
├── index.html          Home: value proposition, example findings, how it works
├── services/           Services and pricing
├── about/              About the founder
├── contact/            Contact (mailto flow)
├── free-review/        Free review intake
├── styles.css          Shared styles
├── script.js           Mobile menu and small interactions
├── fonts/              Self-hosted web fonts
├── logo*.svg / *.png   Brand marks
├── .nojekyll           Serve files as-is (skip GitHub's Jekyll build)
└── CNAME               grenyionadvisory.com
```

It's a plain static site with no build step, hosted on GitHub Pages.

## Local preview

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

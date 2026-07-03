# KoinX — Tax Loss Harvesting Tool

A responsive React application for simulating tax loss harvesting strategies on a crypto portfolio. Built as a Frontend Intern assignment for KoinX.

## 🚀 Live Demo

> Deploy to [Vercel](https://vercel.com) or [Netlify](https://netlify.com) — see **Deployment** section below.

---

## ✨ Features

- **Capital Gains Overview** — Pre-harvesting card (dark) shows current gains from the API
- **After Harvesting Card** (blue) — Updates in real-time as you select holdings to simulate selling
- **Holdings Table** — Full table with 25 assets sorted by impact, with select-all/deselect-all support
- **Savings Banner** — Shows "You're going to save ₹X in taxes" when harvesting reduces your tax burden
- **Skeleton Loading** — Smooth loading states while mock APIs resolve
- **Responsive Design** — Works on mobile, tablet, and desktop
- **TypeScript** — Fully typed codebase
- **Zero backend dependency** — APIs are mocked in-app using Promises

---

## 🛠️ Tech Stack

| Tool | Purpose |
|---|---|
| React 18 + Vite | UI framework + build tool |
| TypeScript | Type safety |
| Vanilla CSS + CSS Variables | Styling, design tokens |
| Lucide React | Icons |
| In-app Promises | Mock API layer |

---

## 📁 Project Structure

```
src/
├── api/
│   ├── holdings.ts          # Mock Holdings API (700ms delay)
│   └── capitalGains.ts      # Mock Capital Gains API (400ms delay)
├── components/
│   ├── Header/              # Sticky navigation header
│   ├── CapitalGainsCard/    # Reusable card (dark + blue variants)
│   └── HoldingsTable/       # Interactive holdings table
├── hooks/
│   └── useTaxHarvesting.ts  # Core business logic hook
├── types/
│   └── index.ts             # TypeScript interfaces
├── utils/
│   └── formatters.ts        # INR currency + number formatters
├── App.tsx                  # Root component
├── App.css                  # App-level styles
└── index.css                # Global design tokens & resets
```

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js 18+
- npm 9+

### Install & Run

```bash
# Clone the repository
git clone <your-repo-url>
cd "Loss Harvesting"

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

Output is in `dist/`.

---

## 🧠 Business Logic

### Pre-Harvesting (from API)
```
Net STCG = stcg.profits - stcg.losses
Net LTCG = ltcg.profits - ltcg.losses
Realised Capital Gains = Net STCG + Net LTCG
```

### After Harvesting (computed in real-time)
For each **selected** holding:
- If `stcg.gain > 0` → added to `stcg.profits`
- If `stcg.gain < 0` → absolute value added to `stcg.losses`
- Same logic applies for `ltcg`

```
After Realised = After Net STCG + After Net LTCG
Savings = Pre Realised - After Realised (shown only when > 0)
```

---

## 🚀 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Import the repo at [vercel.com/new](https://vercel.com/new)
3. Vercel auto-detects Vite — click **Deploy**

### Netlify
1. Push to GitHub
2. Connect at [netlify.com](https://app.netlify.com/)
3. Build command: `npm run build` | Publish directory: `dist`

---

## 📝 Assumptions

1. **Currency**: All monetary values are treated as Indian Rupees (₹)
2. **Sorting**: Holdings are sorted by `|stcg.gain| + |ltcg.gain|` descending (highest impact first)
3. **Negligible gains**: Holdings with gains smaller than `1e-10` show `—` in the gain columns
4. **API mocking**: Both APIs are mocked in-app using Promises with realistic delays (400ms and 700ms). No backend server is needed — the deployed build is fully self-contained
5. **Losses display**: The "Losses" row shows the loss value as a negative number for clarity
6. **Amount to Sell**: Populated with `totalHolding` when a row is selected, as per the assignment spec

---

## 📄 License

MIT

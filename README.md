# CalmSpend

A calm, minimal web app designed to reduce financial decision fatigue. CalmSpend watches quietly and intervenes gently only when spending patterns suggest a purchase might be regretted.

## Philosophy

CalmSpend is **not** a traditional budgeting app. Instead:
- It thinks on behalf of the user
- It intervenes only when a spending decision is likely to be regretted
- Silence is a feature; the UI feels calm, human, and non-judgmental
- No charts, dashboards, or graphs—just quiet observation

## Features

- **Automatic Bucket Allocation**: Enter your monthly amount and it's automatically split into Food (35%), Fun (25%), Travel (25%), and Emergency (15%)
- **Regret-Aware Logic**: Rule-based pattern detection that learns from your feedback
- **Gentle Interventions**: A pause screen appears when patterns match previously regretted behavior
- **Simple Feedback**: After each purchase, provide quick feedback (👍 Worth it / 👎 Not really)
- **Privacy-First**: All data stored locally in your browser

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to the URL shown (typically `http://localhost:5173`)

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## How It Works

1. **Onboarding**: Enter your monthly budget amount
2. **Automatic Split**: The app divides your amount into four buckets
3. **Spending**: Tap a bucket to record a purchase
4. **Intervention**: If the purchase matches a regret pattern, a gentle pause screen appears
5. **Feedback**: After spending, provide quick feedback to help the app learn
6. **Learning**: The app uses simple rule-based logic to detect patterns (e.g., late-night food purchases with previous regrets)

## Regret Detection Rules

The app uses explainable, rule-based logic (no machine learning) to detect patterns:

- **Late-night food purchases** with previous regrets
- **Repeated regrets** in the same category
- **Weekend impulse spending** patterns
- **Large amounts** relative to remaining budget

## Tech Stack

- React 18
- Vite
- Local Storage for data persistence
- Pure CSS (no UI frameworks)

## Design Principles

- Calming colors (#8b9a8f green, soft grays)
- Large spacing and clear typography
- Minimal text, soft language
- No alerts spam
- Feels like watching quietly rather than controlling

## License

MIT

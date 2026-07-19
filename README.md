# Logistics — Gulf AI Systems

React + Tailwind logistics subdomain site for Gulf AI Systems, styled to match [gulfaisystems.com.sa](https://gulfaisystems.com.sa/).

## Pages

- `/` — Logistics hub
- `/copilot-training` — Copilot training deep dive
- `/ai-agents` — AI agents deep dive

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Form submission

Assessment forms post to FormSubmit by default (`info@gulfaisystems.com.sa`). Override with:

```
VITE_FORM_ENDPOINT=https://your-api.example/assessment
```

## Tech stack

- React 19 + Vite
- React Router
- Tailwind CSS v4
- Lucide React icons

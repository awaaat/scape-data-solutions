import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "supply-chain-analytics",
  "h1": "Supply Chain Analytics",
  "title": "Supply Chain Analytics: Forecasting and Inventory",
  "desc": "Find where stock, lead time and cost go wrong. Free quote in 24 hours.",
  "intro": "Find where stock, lead time and cost go wrong.",
  "problems": [
    "How much safety stock?",
    "Which suppliers delay orders?",
    "How accurate is the forecast?"
  ],
  "gets": [
    "Data review",
    "Inventory and lead-time analysis",
    "Dashboards"
  ],
  "faq": [
    [
      "What should I send for a supply chain analytics quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function SupplyChainAnalyticsPage() {
  return <MoneyPage page={page} />;
}

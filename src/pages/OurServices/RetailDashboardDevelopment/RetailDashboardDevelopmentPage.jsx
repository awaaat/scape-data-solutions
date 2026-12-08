import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "retail-dashboard-development",
  "h1": "Retail Dashboard Development",
  "title": "Retail Dashboard Development: Sales and Stock Reporting",
  "desc": "See sales, margin and stock in one dashboard. Free quote in 24 hours.",
  "intro": "See sales, margin and stock in one dashboard.",
  "problems": [
    "Which products are slowing?",
    "Which stores lag?",
    "Where are stockouts?"
  ],
  "gets": [
    "KPI definitions",
    "Data connections",
    "Dashboard build"
  ],
  "faq": [
    [
      "What should I send for a retail dashboard development quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function RetailDashboardDevelopmentPage() {
  return <MoneyPage page={page} />;
}

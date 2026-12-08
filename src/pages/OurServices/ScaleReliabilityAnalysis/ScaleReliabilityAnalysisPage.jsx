import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "scale-reliability-analysis",
  "h1": "Scale Reliability Analysis",
  "title": "Scale Reliability Analysis: Alpha, Omega, ICC",
  "desc": "Show that your measure is consistent. Free quote in 24 hours.",
  "intro": "Show that your measure is consistent.",
  "problems": [
    "Alpha or omega?",
    "When do I use ICC?",
    "How is test-retest assessed?"
  ],
  "gets": [
    "Statistic selection",
    "Item analysis",
    "Reporting guidance"
  ],
  "faq": [
    [
      "What should I send for a scale reliability analysis quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function ScaleReliabilityAnalysisPage() {
  return <MoneyPage page={page} />;
}

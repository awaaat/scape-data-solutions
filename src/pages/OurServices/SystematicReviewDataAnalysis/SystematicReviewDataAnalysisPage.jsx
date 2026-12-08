import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "systematic-review-data-analysis",
  "h1": "Systematic Review Data Analysis",
  "title": "Systematic Review Data Analysis: Extraction and Synthesis",
  "desc": "Organise and synthesise the studies you included. Free quote in 24 hours.",
  "intro": "Organise and synthesise the studies you included.",
  "problems": [
    "What should I extract?",
    "Narrative or pooled synthesis?",
    "How do I rate bias?"
  ],
  "gets": [
    "Extraction sheet",
    "Risk-of-bias guidance",
    "Synthesis tables"
  ],
  "faq": [
    [
      "What should I send for a systematic review data analysis quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function SystematicReviewDataAnalysisPage() {
  return <MoneyPage page={page} />;
}

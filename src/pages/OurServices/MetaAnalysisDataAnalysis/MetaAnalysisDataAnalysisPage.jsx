import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "meta-analysis-data-analysis",
  "h1": "Meta-Analysis Data Analysis",
  "title": "Meta-Analysis Data Analysis: Effect Sizes and Forest Plots",
  "desc": "Pool extracted study data correctly. Free quote in 24 hours.",
  "intro": "Pool extracted study data correctly.",
  "problems": [
    "Fixed or random effects?",
    "How do I handle high I²?",
    "How do I convert effect sizes?"
  ],
  "gets": [
    "Effect size calculation",
    "Forest and funnel plots",
    "Heterogeneity analysis"
  ],
  "faq": [
    [
      "What should I send for a meta-analysis data analysis quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function MetaAnalysisDataAnalysisPage() {
  return <MoneyPage page={page} />;
}

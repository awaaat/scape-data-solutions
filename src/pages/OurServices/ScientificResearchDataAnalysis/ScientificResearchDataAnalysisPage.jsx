import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "scientific-research-data-analysis",
  "h1": "Scientific Data Analysis",
  "title": "Scientific Data Analysis: Lab and Field Data",
  "desc": "Analyse experimental or observational data reproducibly. Free quote in 24 hours.",
  "intro": "Analyse experimental or observational data reproducibly.",
  "problems": [
    "How do I treat outliers?",
    "Do I need a mixed model?",
    "How do I correct for multiple tests?"
  ],
  "gets": [
    "Data screening",
    "Statistical modelling",
    "Reproducible code"
  ],
  "faq": [
    [
      "What should I send for a scientific data analysis quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function ScientificResearchDataAnalysisPage() {
  return <MoneyPage page={page} />;
}

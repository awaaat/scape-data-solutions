import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "meta-analysis-services",
  "h1": "Meta-Analysis Consulting",
  "title": "Meta-Analysis Consulting: Protocol to Pooled Results",
  "desc": "Plan a meta-analysis that reviewers can follow. Free quote in 24 hours.",
  "intro": "Plan a meta-analysis that reviewers can follow.",
  "problems": [
    "Are my studies poolable?",
    "How many studies do I need?",
    "How do I assess bias?"
  ],
  "gets": [
    "Protocol advice",
    "Extraction template",
    "Analysis plan"
  ],
  "faq": [
    [
      "What should I send for a meta-analysis consulting quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function MetaAnalysisServicesPage() {
  return <MoneyPage page={page} />;
}

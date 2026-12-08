import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "factor-analysis-help",
  "h1": "Factor Analysis Help",
  "title": "Factor Analysis Help: EFA and CFA",
  "desc": "Get a factor structure you can explain and defend. Free quote in 24 hours.",
  "intro": "Get a factor structure you can explain and defend.",
  "problems": [
    "How many factors should I keep?",
    "Which rotation?",
    "What about cross-loadings?"
  ],
  "gets": [
    "KMO and Bartlett checks",
    "Extraction and rotation",
    "Loading tables explained"
  ],
  "faq": [
    [
      "What should I send for a factor analysis help quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function FactorAnalysisHelpPage() {
  return <MoneyPage page={page} />;
}

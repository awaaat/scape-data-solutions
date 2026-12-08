import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "econometrics-assignment-help",
  "h1": "Econometrics Assignment Help",
  "title": "Econometrics Assignment Help: Regression, IV, Time Series",
  "desc": "Get your econometric model specified and explained properly. Free quote in 24 hours.",
  "intro": "Get your econometric model specified and explained properly.",
  "problems": [
    "Is my regressor endogenous?",
    "Is my series stationary?",
    "Which standard errors?"
  ],
  "gets": [
    "Model specification",
    "Diagnostic tests",
    "Coefficient interpretation"
  ],
  "faq": [
    [
      "What should I send for a econometrics assignment help quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function EconometricsAssignmentHelpPage() {
  return <MoneyPage page={page} />;
}

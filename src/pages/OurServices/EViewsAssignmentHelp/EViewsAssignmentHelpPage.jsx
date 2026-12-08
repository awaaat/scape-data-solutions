import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "eviews-assignment-help",
  "h1": "EViews Assignment Help",
  "title": "EViews Assignment Help: ARIMA, VAR, Cointegration",
  "desc": "Get unstuck on time-series work in EViews. Free quote in 24 hours.",
  "intro": "Get unstuck on time-series work in EViews.",
  "problems": [
    "How do I read the ADF test?",
    "VAR or VECM?",
    "How do I pick lag length?"
  ],
  "gets": [
    "Unit root testing",
    "Model estimation guidance",
    "Output interpretation"
  ],
  "faq": [
    [
      "What should I send for a eviews assignment help quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function EViewsAssignmentHelpPage() {
  return <MoneyPage page={page} />;
}

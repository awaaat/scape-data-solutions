import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "regression-analysis-help",
  "h1": "Regression Analysis Help",
  "title": "Regression Analysis Help: Linear and Logistic",
  "desc": "Choose, check and interpret your regression model. Free quote in 24 hours.",
  "intro": "Choose, check and interpret your regression model.",
  "problems": [
    "Which regression do I need?",
    "Is multicollinearity a problem?",
    "What do the coefficients mean?"
  ],
  "gets": [
    "Model selection",
    "Assumption diagnostics",
    "Interpretation and tables"
  ],
  "faq": [
    [
      "What should I send for a regression analysis help quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function RegressionAnalysisHelpPage() {
  return <MoneyPage page={page} />;
}

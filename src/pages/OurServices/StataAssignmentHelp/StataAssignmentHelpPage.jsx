import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "stata-assignment-help",
  "title": "Stata Assignment Help: Do-Files, Regression, Panel Data",
  "desc": "Need help with a Stata assignment? Get tutoring on do-files, errors, regression, panel data and output interpretation. Free quote in 24 hours.",
  "h1": "Stata Assignment Help",
  "intro": "Your do-file throws an error, or the regression runs and you cannot explain the coefficients. Get one-to-one Stata help that shows you how to solve it.",
  "problems": [
    "Why does my do-file return r(111) or r(198)?",
    "Should I use fixed effects or random effects?",
    "How do I interpret logit odds ratios and marginal effects?",
    "How do I merge, reshape and clean my dataset?"
  ],
  "gets": [
    "Commented do-file walkthrough and debugging",
    "OLS, logit, probit, panel and time-series guidance",
    "Diagnostics: heteroskedasticity, multicollinearity, autocorrelation",
    "Output interpretation in plain English"
  ],
  "faq": [
    [
      "Can you help me debug my own code?",
      "Yes. Send the do-file, the data and the error message."
    ],
    [
      "Do you cover econometrics coursework concepts?",
      "Yes, including panel models, instrumental variables and time series."
    ],
    [
      "What should I send for a quote?",
      "The task brief, your dataset, your Stata version and your deadline."
    ]
  ]
};

export default function StataAssignmentHelpPage() {
  return <MoneyPage page={page} />;
}

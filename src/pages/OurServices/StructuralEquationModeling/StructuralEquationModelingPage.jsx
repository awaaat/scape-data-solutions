import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "structural-equation-modeling",
  "h1": "Structural Equation Modeling Help",
  "title": "Structural Equation Modeling Help: CFA, Model Fit, Mediation",
  "desc": "SEM help: confirmatory factor analysis, model fit (CFI, TLI, RMSEA, SRMR), mediation and reporting. Free quote in 24 hours.",
  "intro": "Poor model fit or a model that will not identify. Get help diagnosing it and defending the changes you make.",
  "problems": [
    "Why is my model fit poor?",
    "What does a negative error variance mean?",
    "Can I justify correlating error terms?",
    "Should I use AMOS, lavaan or PLS-SEM?"
  ],
  "gets": [
    "CFA and measurement model assessment",
    "Fit indices explained",
    "Structural paths, mediation and moderation",
    "Reporting tables and interpretation"
  ],
  "faq": [
    [
      "Which software do you support?",
      "AMOS, lavaan in R and SmartPLS."
    ],
    [
      "What should I send for a quote?",
      "Your framework, data description, any output and your deadline."
    ]
  ]
};

export default function StructuralEquationModelingPage() {
  return <MoneyPage page={page} />;
}

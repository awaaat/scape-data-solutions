import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "pls-sem-analysis",
  "title": "PLS-SEM Analysis Help with SmartPLS",
  "desc": "SmartPLS help for dissertations and papers: measurement model, HTMT, bootstrapping, mediation and moderation. Free quote in 24 hours.",
  "h1": "PLS-SEM Analysis Help (SmartPLS)",
  "intro": "Low loadings, an HTMT value over the threshold, or a reviewer asking why you chose PLS-SEM. Get the model assessed properly and learn how to report it.",
  "problems": [
    "Should I delete indicators with low outer loadings?",
    "My AVE or HTMT fails. What now?",
    "How do I test mediation and moderation in SmartPLS?",
    "Should I use PLS-SEM or CB-SEM?"
  ],
  "gets": [
    "Measurement model: loadings, reliability, AVE, HTMT",
    "Structural model: VIF, path coefficients, R², f²",
    "Bootstrapping, mediation and moderation",
    "Reporting tables and an explanation of each decision"
  ],
  "faq": [
    [
      "Can you review a model I already built?",
      "Yes. Send the SmartPLS project, data and conceptual framework."
    ],
    [
      "Will you help justify the method?",
      "Yes. We match the justification to your research aim, model and data."
    ],
    [
      "What should I send for a quote?",
      "Your framework diagram, questionnaire, sample size and deadline."
    ]
  ]
};

export default function PLSSEMAnalysisPage() {
  return <MoneyPage page={page} />;
}

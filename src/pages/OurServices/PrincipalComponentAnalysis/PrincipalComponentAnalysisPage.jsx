import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "principal-component-analysis",
  "h1": "Principal Component Analysis Help",
  "title": "Principal Component Analysis Help: PCA in SPSS, R, Python",
  "desc": "Reduce many variables and explain what remains. Free quote in 24 hours.",
  "intro": "Reduce many variables and explain what remains.",
  "problems": [
    "Should I standardise?",
    "How many components?",
    "PCA or factor analysis?"
  ],
  "gets": [
    "Data preparation",
    "Scree plot and loadings",
    "Interpretation"
  ],
  "faq": [
    [
      "What should I send for a principal component analysis help quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function PrincipalComponentAnalysisPage() {
  return <MoneyPage page={page} />;
}

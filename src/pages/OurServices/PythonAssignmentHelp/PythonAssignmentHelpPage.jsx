import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "python-assignment-help",
  "h1": "Python Assignment Help",
  "title": "Python Assignment Help: pandas, NumPy, scikit-learn",
  "desc": "Help with a Python data assignment: debug code, use pandas and NumPy, build and evaluate models. Free quote in 24 hours.",
  "intro": "A traceback you cannot read, or a model that scores suspiciously well. Get Python help that explains the cause.",
  "problems": [
    "What does this KeyError or ValueError mean?",
    "How do I merge and clean data in pandas?",
    "Is my model overfitting or leaking data?",
    "Which evaluation metric should I report?"
  ],
  "gets": [
    "Debugging walkthrough",
    "pandas and NumPy data preparation",
    "scikit-learn modelling and evaluation",
    "Charts with matplotlib or seaborn"
  ],
  "faq": [
    [
      "Do you cover Jupyter notebooks?",
      "Yes. Send the notebook and data."
    ],
    [
      "What should I send for a quote?",
      "The task brief, your code and your deadline."
    ]
  ]
};

export default function PythonAssignmentHelpPage() {
  return <MoneyPage page={page} />;
}

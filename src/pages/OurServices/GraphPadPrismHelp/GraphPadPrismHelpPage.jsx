import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "graphpad-prism-help",
  "h1": "GraphPad Prism Help",
  "title": "GraphPad Prism Help: Tests, Curves, Figures",
  "desc": "Choose the right test and make clear figures in Prism. Free quote in 24 hours.",
  "intro": "Choose the right test and make clear figures in Prism.",
  "problems": [
    "One-way or two-way ANOVA?",
    "Which post hoc test?",
    "How do I fit a dose-response curve?"
  ],
  "gets": [
    "Test selection",
    "Curve fitting",
    "Figure guidance"
  ],
  "faq": [
    [
      "What should I send for a graphpad prism help quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function GraphPadPrismHelpPage() {
  return <MoneyPage page={page} />;
}

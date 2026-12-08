import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "mixed-methods-research",
  "h1": "Mixed Methods Research Help",
  "title": "Mixed Methods Research Help: Design and Integration",
  "desc": "Connect your numbers and your interviews. Free quote in 24 hours.",
  "intro": "Connect your numbers and your interviews.",
  "problems": [
    "Sequential or convergent?",
    "How do I integrate findings?",
    "What if they disagree?"
  ],
  "gets": [
    "Design selection",
    "Integration plan",
    "Joint display guidance"
  ],
  "faq": [
    [
      "What should I send for a mixed methods research help quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function MixedMethodsResearchPage() {
  return <MoneyPage page={page} />;
}

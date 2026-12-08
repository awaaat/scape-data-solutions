import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "experimental-design-consulting",
  "h1": "Experimental Design Consulting",
  "title": "Experimental Design Consulting: Power, Randomisation, ANOVA",
  "desc": "Design the study before you collect data you cannot use. Free quote in 24 hours.",
  "intro": "Design the study before you collect data you cannot use.",
  "problems": [
    "How many subjects?",
    "Factorial or repeated measures?",
    "How should I randomise?"
  ],
  "gets": [
    "Design options",
    "Power analysis",
    "Analysis plan"
  ],
  "faq": [
    [
      "What should I send for a experimental design consulting quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function ExperimentalDesignConsultingPage() {
  return <MoneyPage page={page} />;
}

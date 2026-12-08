import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "scientific-research-writing",
  "h1": "Scientific Writing Support",
  "title": "Scientific Writing Support: Editing and Coaching",
  "desc": "Improve how you present your own findings. Free quote in 24 hours.",
  "intro": "Improve how you present your own findings.",
  "problems": [
    "Is the methods section complete?",
    "Are results separated from discussion?",
    "Which reporting guideline applies?"
  ],
  "gets": [
    "Draft feedback",
    "Reporting checklist",
    "Language editing"
  ],
  "faq": [
    [
      "What should I send for a scientific writing support quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function ScientificResearchWritingPage() {
  return <MoneyPage page={page} />;
}

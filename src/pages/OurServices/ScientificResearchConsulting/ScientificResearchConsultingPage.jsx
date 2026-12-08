import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "scientific-research-consulting",
  "h1": "Scientific Research Consulting",
  "title": "Scientific Research Consulting: Study Planning",
  "desc": "Get methodological advice for a research project. Free quote in 24 hours.",
  "intro": "Get methodological advice for a research project.",
  "problems": [
    "Is the study feasible?",
    "What should we measure?",
    "How will we analyse it?"
  ],
  "gets": [
    "Study plan review",
    "Methods advice",
    "Analysis roadmap"
  ],
  "faq": [
    [
      "What should I send for a scientific research consulting quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function ScientificResearchConsultingPage() {
  return <MoneyPage page={page} />;
}

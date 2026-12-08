import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "research-paper-writing",
  "h1": "Research Paper Writing Support",
  "title": "Research Paper Writing Support: Coaching and Feedback",
  "desc": "Get coaching while you write your own paper. Free quote in 24 hours.",
  "intro": "Get coaching while you write your own paper.",
  "problems": [
    "How do I frame the gap?",
    "How do I structure the discussion?",
    "How do I avoid weak claims?"
  ],
  "gets": [
    "Outline coaching",
    "Section feedback",
    "Revision plan"
  ],
  "faq": [
    [
      "What should I send for a research paper writing support quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function ResearchPaperWritingPage() {
  return <MoneyPage page={page} />;
}

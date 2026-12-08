import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "research-design-consulting",
  "h1": "Research Design Consulting",
  "title": "Research Design Consulting: Methods and Sampling",
  "desc": "Match your design to your research question. Free quote in 24 hours.",
  "intro": "Match your design to your research question.",
  "problems": [
    "Qualitative or quantitative?",
    "How do I sample?",
    "How do I limit bias?"
  ],
  "gets": [
    "Design options",
    "Sampling plan",
    "Measurement advice"
  ],
  "faq": [
    [
      "What should I send for a research design consulting quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function ResearchDesignConsultingPage() {
  return <MoneyPage page={page} />;
}

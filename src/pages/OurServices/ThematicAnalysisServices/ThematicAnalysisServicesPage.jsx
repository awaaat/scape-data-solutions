import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "thematic-analysis-services",
  "h1": "Thematic Analysis Help",
  "title": "Thematic Analysis Help: Codes to Themes",
  "desc": "Develop themes that go beyond topic summaries. Free quote in 24 hours.",
  "intro": "Develop themes that go beyond topic summaries.",
  "problems": [
    "Inductive or deductive?",
    "Are these themes or topics?",
    "How do I use quotes?"
  ],
  "gets": [
    "Coding feedback",
    "Theme development",
    "Write-up guidance"
  ],
  "faq": [
    [
      "What should I send for a thematic analysis help quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function ThematicAnalysisServicesPage() {
  return <MoneyPage page={page} />;
}

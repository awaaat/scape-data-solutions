import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "minitab-assignment-help",
  "h1": "Minitab Assignment Help",
  "title": "Minitab Assignment Help: SPC, DOE, Capability",
  "desc": "Get help with quality and statistics work in Minitab. Free quote in 24 hours.",
  "intro": "Get help with quality and statistics work in Minitab.",
  "problems": [
    "Which control chart?",
    "What does Cpk mean?",
    "How do I set up a factorial design?"
  ],
  "gets": [
    "Control charts",
    "Capability analysis",
    "DOE interpretation"
  ],
  "faq": [
    [
      "What should I send for a minitab assignment help quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function MinitabAssignmentHelpPage() {
  return <MoneyPage page={page} />;
}

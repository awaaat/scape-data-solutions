import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "jamovi-assignment-help",
  "h1": "Jamovi Assignment Help",
  "title": "Jamovi Assignment Help: Tests and Output Explained",
  "desc": "Run your analysis in jamovi and understand each table. Free quote in 24 hours.",
  "intro": "Run your analysis in jamovi and understand each table.",
  "problems": [
    "Which menu do I use?",
    "Did I meet the assumptions?",
    "What does the p-value mean?"
  ],
  "gets": [
    "Test selection",
    "Assumption checks",
    "Output interpretation"
  ],
  "faq": [
    [
      "What should I send for a jamovi assignment help quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function JAMOVIAssignmentHelpPage() {
  return <MoneyPage page={page} />;
}

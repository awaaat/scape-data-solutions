import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "excel-assignment-help",
  "h1": "Excel Assignment Help",
  "title": "Excel Assignment Help: Formulas, Pivot Tables, Solver",
  "desc": "Fix broken formulas and understand how your spreadsheet works. Free quote in 24 hours.",
  "intro": "Fix broken formulas and understand how your spreadsheet works.",
  "problems": [
    "Why does my lookup return #N/A?",
    "How do I build a pivot table?",
    "How do I set up Solver?"
  ],
  "gets": [
    "Formula debugging",
    "Pivot and chart guidance",
    "Model walkthrough"
  ],
  "faq": [
    [
      "What should I send for a excel assignment help quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function ExcelAssignmentHelpPage() {
  return <MoneyPage page={page} />;
}

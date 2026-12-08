import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "publication-ready-manuscript",
  "h1": "Manuscript Preparation Support",
  "title": "Manuscript Preparation Support: Editing Before Submission",
  "desc": "Polish your own manuscript before reviewers see it. Free quote in 24 hours.",
  "intro": "Polish your own manuscript before reviewers see it.",
  "problems": [
    "Do results match the claims?",
    "Are tables compliant?",
    "Is the abstract clear?"
  ],
  "gets": [
    "Structure review",
    "Language editing",
    "Table and reference checks"
  ],
  "faq": [
    [
      "What should I send for a manuscript preparation support quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function PublicationReadyManuscriptPage() {
  return <MoneyPage page={page} />;
}

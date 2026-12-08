import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "journal-publication-support",
  "h1": "Journal Publication Support",
  "title": "Journal Publication Support: Journal Choice and Revisions",
  "desc": "Get your own manuscript ready for peer review. Free quote in 24 hours.",
  "intro": "Get your own manuscript ready for peer review.",
  "problems": [
    "Which journal fits?",
    "How do I answer reviewers?",
    "Why was it desk rejected?"
  ],
  "gets": [
    "Journal shortlist",
    "Manuscript feedback",
    "Response letter guidance"
  ],
  "faq": [
    [
      "What should I send for a journal publication support quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function JournalPublicationSupportPage() {
  return <MoneyPage page={page} />;
}

import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "systematic-literature-review",
  "h1": "Systematic Literature Review Help",
  "title": "Systematic Literature Review Help: PRISMA and Search Strategy",
  "desc": "Run a review that is transparent and repeatable. Free quote in 24 hours.",
  "intro": "Run a review that is transparent and repeatable.",
  "problems": [
    "How do I build the search string?",
    "What are my inclusion criteria?",
    "How do I complete PRISMA?"
  ],
  "gets": [
    "Protocol guidance",
    "Search strategy",
    "Screening workflow"
  ],
  "faq": [
    [
      "What should I send for a systematic literature review help quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function SystematicLiteratureReviewPage() {
  return <MoneyPage page={page} />;
}

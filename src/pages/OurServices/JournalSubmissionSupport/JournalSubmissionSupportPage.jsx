import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "journal-submission-support",
  "h1": "Journal Submission Support",
  "title": "Journal Submission Support: Formatting and Cover Letters",
  "desc": "Avoid having your submission returned on technical grounds. Free quote in 24 hours.",
  "intro": "Avoid having your submission returned on technical grounds.",
  "problems": [
    "Does it meet author guidelines?",
    "What goes in the cover letter?",
    "Which files are required?"
  ],
  "gets": [
    "Guideline check",
    "Formatting",
    "Submission checklist"
  ],
  "faq": [
    [
      "What should I send for a journal submission support quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function JournalSubmissionSupportPage() {
  return <MoneyPage page={page} />;
}

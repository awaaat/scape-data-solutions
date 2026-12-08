import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "conference-paper-writing",
  "h1": "Conference Paper Writing Support",
  "title": "Conference Paper Writing Support: Structure, Abstract, Format",
  "desc": "Turn your own research into a paper that fits the call. Free quote in 24 hours.",
  "intro": "Turn your own research into a paper that fits the call.",
  "problems": [
    "How do I cut my study to the page limit?",
    "What belongs in the abstract?",
    "Which template applies?"
  ],
  "gets": [
    "Outline feedback",
    "Draft review",
    "Template formatting"
  ],
  "faq": [
    [
      "What should I send for a conference paper writing support quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function ConferencePaperWritingPage() {
  return <MoneyPage page={page} />;
}

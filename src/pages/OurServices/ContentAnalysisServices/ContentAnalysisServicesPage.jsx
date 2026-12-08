import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "content-analysis-services",
  "h1": "Content Analysis Help",
  "title": "Content Analysis Help: Coding Frames and Reliability",
  "desc": "Make sense of documents, interviews or media text systematically. Free quote in 24 hours.",
  "intro": "Make sense of documents, interviews or media text systematically.",
  "problems": [
    "How do I build a coding frame?",
    "How do I check intercoder agreement?",
    "Counts or themes?"
  ],
  "gets": [
    "Coding frame design",
    "Reliability checks",
    "Reporting guidance"
  ],
  "faq": [
    [
      "What should I send for a content analysis help quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function ContentAnalysisServicesPage() {
  return <MoneyPage page={page} />;
}

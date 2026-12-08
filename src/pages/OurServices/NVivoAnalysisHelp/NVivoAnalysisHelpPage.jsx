import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "nvivo-analysis-help",
  "h1": "NVivo Analysis Help",
  "title": "NVivo Analysis Help: Coding, Nodes, Themes",
  "desc": "Organise qualitative data in NVivo and keep an audit trail. Free quote in 24 hours.",
  "intro": "Organise qualitative data in NVivo and keep an audit trail.",
  "problems": [
    "How should I structure codes?",
    "How do I run a matrix query?",
    "How do codes become themes?"
  ],
  "gets": [
    "Project setup",
    "Coding guidance",
    "Queries and visuals"
  ],
  "faq": [
    [
      "What should I send for a nvivo analysis help quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function NVivoAnalysisHelpPage() {
  return <MoneyPage page={page} />;
}

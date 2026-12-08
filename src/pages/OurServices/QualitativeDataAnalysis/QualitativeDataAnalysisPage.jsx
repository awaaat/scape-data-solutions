import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "qualitative-data-analysis",
  "h1": "Qualitative Data Analysis Help",
  "title": "Qualitative Data Analysis Help: Interviews and Focus Groups",
  "desc": "Move from transcripts to findings you can justify. Free quote in 24 hours.",
  "intro": "Move from transcripts to findings you can justify.",
  "problems": [
    "Which approach fits?",
    "How do I code transcripts?",
    "How do I show rigour?"
  ],
  "gets": [
    "Method selection",
    "Codebook development",
    "Findings structure"
  ],
  "faq": [
    [
      "What should I send for a qualitative data analysis help quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function QualitativeDataAnalysisPage() {
  return <MoneyPage page={page} />;
}

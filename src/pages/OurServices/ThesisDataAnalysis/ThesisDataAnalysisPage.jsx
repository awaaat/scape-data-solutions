import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "thesis-data-analysis",
  "title": "Thesis Data Analysis Help for Master’s and PhD",
  "desc": "Thesis data analysis support for master’s and PhD researchers: survey, experimental and secondary data, with clear explanations. Free quote in 24 hours.",
  "h1": "Thesis Data Analysis Help",
  "intro": "You have collected your data and the deadline is close. Get help cleaning it, analysing it and understanding what to report.",
  "problems": [
    "How do I clean survey data with missing values?",
    "How do I analyse Likert-scale responses?",
    "My results are not significant. Is my thesis ruined?",
    "How do I present findings against my objectives?"
  ],
  "gets": [
    "Data cleaning and coding",
    "Reliability and validity checks",
    "Descriptive and inferential analysis tied to your objectives",
    "Tables, charts and interpretation guidance"
  ],
  "faq": [
    [
      "What if my results are not significant?",
      "That is a valid finding. We help you report it honestly and discuss why it may have happened."
    ],
    [
      "Do you handle qualitative data?",
      "Tell us your method and data type, and we confirm fit before quoting."
    ],
    [
      "What should I send for a quote?",
      "Objectives, questionnaire or data description, preferred software and deadline."
    ]
  ]
};

export default function ThesisDataAnalysisPage() {
  return <MoneyPage page={page} />;
}

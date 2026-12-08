import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "cronbach-alpha-analysis",
  "h1": "Cronbach’s Alpha Analysis Help",
  "title": "Cronbach’s Alpha Analysis Help: Reliability in SPSS and R",
  "desc": "Find out why your scale reliability is low and what to report. Free quote in 24 hours.",
  "intro": "Find out why your scale reliability is low and what to report.",
  "problems": [
    "Is my alpha acceptable?",
    "Should I delete an item?",
    "Did I forget reverse coding?"
  ],
  "gets": [
    "Item-total statistics",
    "Reverse-coding checks",
    "APA reporting guidance"
  ],
  "faq": [
    [
      "What should I send for a cronbach’s alpha analysis help quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function CronbachAlphaAnalysisPage() {
  return <MoneyPage page={page} />;
}

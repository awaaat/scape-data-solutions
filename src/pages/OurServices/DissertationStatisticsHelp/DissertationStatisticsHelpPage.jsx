import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "dissertation-statistics-help",
  "title": "Dissertation Statistics Help: Hire a Statistician",
  "desc": "Stuck on dissertation statistics? A statistician helps you choose tests, run the analysis and understand the results. Free quote in 24 hours.",
  "h1": "Dissertation Statistics Help",
  "intro": "Your committee wants the statistics fixed, or you have data and no idea which test to run. Work with a statistician who explains each decision, so you can defend it.",
  "problems": [
    "Which statistical test should I use for my research questions?",
    "My committee rejected my analysis. What went wrong?",
    "How do I justify my sample size with a power analysis?",
    "What do these results actually mean?"
  ],
  "gets": [
    "Analysis plan matched to each research question and hypothesis",
    "Power and sample size calculation",
    "Data screening and assumption checks",
    "Output, APA tables and a plain-English explanation",
    "Preparation for defense questions"
  ],
  "faq": [
    [
      "Can you work from my committee’s comments?",
      "Yes. Send the comments, your proposal and your data. We go through each point with you."
    ],
    [
      "Which software do you use?",
      "SPSS, Stata, R and SmartPLS. Tell us what your program requires."
    ],
    [
      "What should I send for a quote?",
      "Research questions, a description of your data, your deadline and any supervisor feedback."
    ]
  ]
};

export default function DissertationStatisticsHelpPage() {
  return <MoneyPage page={page} />;
}

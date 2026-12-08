import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "rstudio-assignment-help",
  "h1": "RStudio Help",
  "title": "RStudio Help: Projects, Packages, Knitting",
  "desc": "Get RStudio working so you can finish your analysis. Free quote in 24 hours.",
  "intro": "Get RStudio working so you can finish your analysis.",
  "problems": [
    "Why will a package not install?",
    "Why is my file not found?",
    "Why will it not knit?"
  ],
  "gets": [
    "Setup troubleshooting",
    "Project organisation",
    "R Markdown guidance"
  ],
  "faq": [
    [
      "What should I send for a rstudio help quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function RStudioAssignmentHelpPage() {
  return <MoneyPage page={page} />;
}

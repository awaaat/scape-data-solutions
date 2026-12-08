import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "r-programming-assignment-help",
  "h1": "R Programming Assignment Help",
  "title": "R Programming Assignment Help: RStudio, ggplot2, R Markdown",
  "desc": "Help with an R assignment: fix errors, wrangle data, build ggplot2 charts, run models and understand output. Free quote in 24 hours.",
  "intro": "Your script stops with an error, or the output makes no sense. Get one-to-one R help that shows you how to fix it.",
  "problems": [
    "Why do I get “object not found” or “could not find function”?",
    "How do I reshape data with dplyr and tidyr?",
    "How do I make this ggplot2 chart readable?",
    "Why will my R Markdown file not knit?"
  ],
  "gets": [
    "Code walkthrough and debugging",
    "Data wrangling with tidyverse",
    "Regression, ANOVA and model diagnostics",
    "ggplot2 and R Markdown guidance"
  ],
  "faq": [
    [
      "Can you work with my own script?",
      "Yes. Send the script, data and error message."
    ],
    [
      "What should I send for a quote?",
      "The task brief, your files and your deadline."
    ]
  ]
};

export default function RProgrammingAssignmentHelpPage() {
  return <MoneyPage page={page} />;
}

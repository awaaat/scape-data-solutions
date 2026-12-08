import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "jasp-assignment-help",
  "h1": "JASP Assignment Help",
  "title": "JASP Assignment Help: Frequentist and Bayesian",
  "desc": "Understand frequentist and Bayesian results in JASP. Free quote in 24 hours.",
  "intro": "Understand frequentist and Bayesian results in JASP.",
  "problems": [
    "What is a Bayes factor?",
    "Which prior is used?",
    "How do I report this?"
  ],
  "gets": [
    "Analysis setup",
    "Bayesian output explained",
    "APA reporting guidance"
  ],
  "faq": [
    [
      "What should I send for a jasp assignment help quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function JASPAssignmentHelpPage() {
  return <MoneyPage page={page} />;
}

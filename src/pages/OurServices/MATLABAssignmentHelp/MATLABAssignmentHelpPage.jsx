import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "matlab-assignment-help",
  "h1": "MATLAB Assignment Help",
  "title": "MATLAB Assignment Help: Scripts, Matrices, Plots",
  "desc": "Debug MATLAB code and learn what went wrong. Free quote in 24 hours.",
  "intro": "Debug MATLAB code and learn what went wrong.",
  "problems": [
    "Why do matrix dimensions disagree?",
    "How do I vectorise this loop?",
    "How do I label this plot?"
  ],
  "gets": [
    "Debugging walkthrough",
    "Function design",
    "Plotting guidance"
  ],
  "faq": [
    [
      "What should I send for a matlab assignment help quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function MATLABAssignmentHelpPage() {
  return <MoneyPage page={page} />;
}

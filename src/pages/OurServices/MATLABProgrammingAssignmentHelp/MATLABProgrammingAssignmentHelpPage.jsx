import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "matlab-programming-assignment-help",
  "h1": "MATLAB Programming Help",
  "title": "MATLAB Programming Help: Functions, Loops, Debugging",
  "desc": "Learn to structure and test your own MATLAB programs. Free quote in 24 hours.",
  "intro": "Learn to structure and test your own MATLAB programs.",
  "problems": [
    "Why is my index out of bounds?",
    "How do I write a function file?",
    "Why is it slow?"
  ],
  "gets": [
    "Code review",
    "Debugger walkthrough",
    "Performance tips"
  ],
  "faq": [
    [
      "What should I send for a matlab programming help quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function MATLABProgrammingAssignmentHelpPage() {
  return <MoneyPage page={page} />;
}

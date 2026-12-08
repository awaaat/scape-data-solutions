import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "sas-assignment-help",
  "h1": "SAS Assignment Help",
  "title": "SAS Assignment Help: DATA Step and PROCs",
  "desc": "Read the SAS log and fix your program. Free quote in 24 hours.",
  "intro": "Read the SAS log and fix your program.",
  "problems": [
    "Why is my variable uninitialised?",
    "How do I merge datasets?",
    "Which PROC do I need?"
  ],
  "gets": [
    "Log debugging",
    "DATA step guidance",
    "PROC output explained"
  ],
  "faq": [
    [
      "What should I send for a sas assignment help quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function SASAssignmentHelpPage() {
  return <MoneyPage page={page} />;
}

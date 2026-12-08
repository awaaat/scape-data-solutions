import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "research-proposal-help",
  "h1": "Research Proposal Help",
  "title": "Research Proposal Help: Questions and Methods",
  "desc": "Strengthen the proposal you are drafting. Free quote in 24 hours.",
  "intro": "Strengthen the proposal you are drafting.",
  "problems": [
    "Is my question researchable?",
    "Is the method justified?",
    "Is the timeline realistic?"
  ],
  "gets": [
    "Question refinement",
    "Method feedback",
    "Structure review"
  ],
  "faq": [
    [
      "What should I send for a research proposal help quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function ResearchProposalHelpPage() {
  return <MoneyPage page={page} />;
}

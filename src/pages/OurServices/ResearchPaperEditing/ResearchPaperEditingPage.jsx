import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "research-paper-editing",
  "h1": "Research Paper Editing",
  "title": "Research Paper Editing: Clarity, Grammar, Style",
  "desc": "Have an editor sharpen the paper you wrote. Free quote in 24 hours.",
  "intro": "Have an editor sharpen the paper you wrote.",
  "problems": [
    "Is my argument clear?",
    "Are citations consistent?",
    "Is the tone academic?"
  ],
  "gets": [
    "Language editing",
    "Tracked suggestions",
    "Reference style check"
  ],
  "faq": [
    [
      "What should I send for a research paper editing quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function ResearchPaperEditingPage() {
  return <MoneyPage page={page} />;
}

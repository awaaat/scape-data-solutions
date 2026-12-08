import MoneyPage from '../../../components/MoneyPage/MoneyPage';

const page = {
  "slug": "sql-assignment-help",
  "h1": "SQL Assignment Help",
  "title": "SQL Assignment Help: Joins, Grouping, Subqueries",
  "desc": "Understand why your query returns the wrong rows. Free quote in 24 hours.",
  "intro": "Understand why your query returns the wrong rows.",
  "problems": [
    "Why are rows duplicated?",
    "WHERE or HAVING?",
    "How do window functions work?"
  ],
  "gets": [
    "Query debugging",
    "Join walkthrough",
    "Schema design guidance"
  ],
  "faq": [
    [
      "What should I send for a sql assignment help quote?",
      "Your brief, any files or data you have, and your deadline."
    ]
  ]
};

export default function SQLAssignmentHelpPage() {
  return <MoneyPage page={page} />;
}

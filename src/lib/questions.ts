import type { Question } from "./types";

export const MAX_ATTEMPTS = 1;
export const QUESTION_COUNT = 10;

export const questions: Question[] = [
  {
    id: "q1",
    questionText: "What does HTML stand for?",
    options: [
      "Hyper Trainer Marking Language",
      "Hyper Text Markup Language",
      "Hyper Text Marketing Language",
      "Hyperlink and Text Markup Language",
    ],
    correctOptionIndex: 1,
  },
  {
    id: "q2",
    questionText: "Which HTML tag is used to define an internal style sheet?",
    options: ["<script>", "<style>", "<css>", "<link>"],
    correctOptionIndex: 1,
  },
  {
    id: "q3",
    questionText: "Which is the correct HTML element for the largest heading?",
    options: ["<heading>", "<h1>", "<h6>", "<head>"],
    correctOptionIndex: 1,
  },
  {
    id: "q4",
    questionText: "What is the correct HTML element for inserting a line break?",
    options: ["<lb>", "<break>", "<br>", "<brk>"],
    correctOptionIndex: 2,
  },
  {
    id: "q5",
    questionText: "Which character is used to indicate an end tag?",
    options: ["/", "*", "<", "^"],
    correctOptionIndex: 0,
  },
  {
    id: "q6",
    questionText: "How can you make a numbered list?",
    options: ["<ul>", "<ol>", "<dl>", "<list>"],
    correctOptionIndex: 1,
  },
  {
    id: "q7",
    questionText: "How can you make a bulleted list?",
    options: ["<ol>", "<ul>", "<list>", "<bl>"],
    correctOptionIndex: 1,
  },
  {
    id: "q8",
    questionText: "What is the correct HTML for creating a hyperlink?",
    options: [
      '<a href="http://www.example.com">Example</a>',
      "<a>http://www.example.com</a>",
      '<a url="http://www.example.com">Example</a>',
      '<link>http://www.example.com</link>',
    ],
    correctOptionIndex: 0,
  },
  {
    id: "q9",
    questionText: "Which HTML element is used to specify a footer for a document or section?",
    options: ["<bottom>", "<section>", "<footer>", "<foot>"],
    correctOptionIndex: 2,
  },
  {
    id: "q10",
    questionText: "In HTML, what does the <aside> element define?",
    options: [
      "A section of a page that is not important",
      "Content aside from the page content",
      "A navigation list",
      "The main content of the page",
    ],
    correctOptionIndex: 1,
  },
  {
    id: "q11",
    questionText: "Which input type is for a checkbox?",
    options: ["check", "checkbox", "box", "input type='check'"],
    correctOptionIndex: 1,
  },
  {
    id: "q12",
    questionText: "The HTML <canvas> element is used to:",
    options: ["draw graphics", "display videos", "show tabular data", "create forms"],
    correctOptionIndex: 0,
  },
  {
    id: "q13",
    questionText: "Which HTML element is used to display a scalar measurement within a known range?",
    options: ["<gauge>", "<range>", "<meter>", "<measure>"],
    correctOptionIndex: 2,
  },
  {
    id: "q14",
    questionText: "What is the purpose of the `alt` attribute on an `<img>` tag?",
    options: [
      "It provides alternative text for an image if the user for some reason cannot view it.",
      "It sets the alignment of the image.",
      "It is a required attribute for all images.",
      "It provides a title for the image.",
    ],
    correctOptionIndex: 0,
  },
  {
    id: "q15",
    questionText: "Which doctype is correct for HTML5?",
    options: [
      '<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01//EN">',
      "<!DOCTYPE html>",
      "<!DOCTYPE HTML5>",
      "<!DOCTYPE html5-strict>",
    ],
    correctOptionIndex: 1,
  }
];

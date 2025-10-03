
import type { Question } from "./types";

export const MAX_ATTEMPTS = 1;
export const QUESTION_COUNT = 10;
export const QUIZ_DURATION = 10 * 60 * 1000; // 10 minutes in milliseconds
export const PASSING_PERCENTAGE = 35; // 35% to pass

export const questions: Question[] = [
  {
    id: "q1",
    questionText: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "Hyperlinks and Text Markup Language",
      "Home Tool Markup Language",
      "Hyper Tooling Markup Language",
    ],
    correctOptionIndex: 0,
    explanation: "HTML stands for Hyper Text Markup Language. It's the standard markup language for documents designed to be displayed in a web browser."
  },
  {
    id: "q2",
    questionText: "Which is the correct HTML element for the largest heading?",
    options: ["<heading>", "<h6>", "<h1>", "<head>"],
    correctOptionIndex: 2,
    explanation: "HTML headings are defined with the <h1> to <h6> tags. <h1> defines the most important (or largest) heading, and <h6> defines the least important."
  },
  {
    id: "q3",
    questionText: "What is the correct HTML element for inserting a line break?",
    options: ["<break>", "<lb>", "<br>", "<p>"],
    correctOptionIndex: 2,
    explanation: "The <br> tag is an empty tag used to insert a single line break. It has no end tag."
  },
  {
    id: "q4",
    questionText: "What is the correct HTML for adding a background color?",
    options: [
      "<body style='background-color:yellow;'>",
      "<body bg='yellow'>",
      "<background>yellow</background>",
      "<body color='yellow'>",
    ],
    correctOptionIndex: 0,
    explanation: "To add a background color in HTML, you should use the CSS `background-color` property on an element, often within a `style` attribute for inline styling."
  },
  {
    id: "q5",
    questionText: "Which HTML element is used to define important text?",
    options: ["<i>", "<important>", "<strong>", "<b>"],
    correctOptionIndex: 2,
    explanation: "The <strong> tag is used to define text with strong importance. The content is typically displayed in bold."
  },
  {
    id: "q6",
    questionText: "Which HTML element is used to define emphasized text?",
    options: ["<italic>", "<em>", "<i>", "<emphasize>"],
    correctOptionIndex: 1,
    explanation: "The <em> tag is used to define emphasized text. The content is typically displayed in italics. Screen readers will pronounce the words in `<em>` with an emphasis."
  },
  {
    id: "q7",
    questionText: "What is the correct HTML for creating a hyperlink?",
    options: [
      "<a href='http://www.example.com'>Example</a>",
      "<a>http://www.example.com</a>",
      "<a url='http://www.example.com'>Example</a>",
      "<link>http://www.example.com</link>",
    ],
    correctOptionIndex: 0,
    explanation: "The <a> (anchor) tag defines a hyperlink. The `href` attribute specifies the URL of the page the link goes to."
  },
  {
    id: "q8",
    questionText: "Which character is used to indicate an end tag?",
    options: ["^", "*", "<", "/"],
    correctOptionIndex: 3,
    explanation: "An end tag is written like a start tag, but with a forward slash (/) inserted before the element name. For example, </p>."
  },
  {
    id: "q9",
    questionText: "How can you make a numbered list?",
    options: ["<dl>", "<ol>", "<ul>", "<list>"],
    correctOptionIndex: 1,
    explanation: "An ordered (numbered) list is created with the <ol> (ordered list) tag. Each list item starts with the <li> tag."
  },
  {
    id: "q10",
    questionText: "Which HTML element is used to specify a footer for a document or section?",
    options: ["<bottom>", "<footer>", "<section>", "<end>"],
    correctOptionIndex: 1,
    explanation: "The <footer> element defines a footer for a document or section. It typically contains authorship information, copyright information, contact information, etc."
  }
];

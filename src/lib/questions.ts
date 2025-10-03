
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
      "Hyper Trainer Marking Language",
      "Hyper Text Markup Language",
      "Hyper Text Marketing Language",
      "Hyperlink and Text Markup Language",
    ],
    correctOptionIndex: 1,
    explanation: "HTML stands for Hyper Text Markup Language. It's the standard markup language for documents designed to be displayed in a web browser."
  },
  {
    id: "q2",
    questionText: "Which is the correct HTML element for the largest heading?",
    options: ["<heading>", "<h1>", "<h6>", "<head>"],
    correctOptionIndex: 1,
    explanation: "HTML headings are defined with the <h1> to <h6> tags. <h1> defines the most important (or largest) heading, and <h6> defines the least important."
  },
  {
    id: "q3",
    questionText: "What is the correct HTML element for inserting a line break?",
    options: ["<lb>", "<br>", "<break>", "<p>"],
    correctOptionIndex: 1,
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
    explanation: "To add a background color in HTML, you should use the CSS `background-color` property on an element, often within a `style` attribute. For example: `<body style='background-color:lightblue;'>`"
  },
  {
    id: "q5",
    questionText: "Which HTML element is used to define an unordered (bulleted) list?",
    options: ["<ol>", "<ul>", "<list>", "<li>"],
    correctOptionIndex: 1,
    explanation: "An unordered (bulleted) list is created with the <ul> (unordered list) tag. Each list item starts with the <li> tag."
  },
  {
    id: "q6",
    questionText: "Which HTML element is used to define an ordered (numbered) list?",
    options: ["<ul>", "<ol>", "<list>", "<li>"],
    correctOptionIndex: 1,
    explanation: "An ordered (numbered) list is created with the <ol> (ordered list) tag. Each list item starts with the <li> tag."
  },
  {
    id: "q7",
    questionText: "What is the correct HTML for creating a hyperlink?",
    options: [
      "<a url='http://www.example.com'>Example</a>",
      "<a>http://www.example.com</a>",
      "<a href='http://www.example.com'>Example</a>",
      "<link>http://www.example.com</link>",
    ],
    correctOptionIndex: 2,
    explanation: "The <a> (anchor) tag defines a hyperlink. The `href` attribute specifies the URL of the page the link goes to."
  },
  {
    id: "q8",
    questionText: "Which HTML element is used to display an image?",
    options: ["<img>", "<image>", "<picture>", "<src>"],
    correctOptionIndex: 0,
    explanation: "The <img> tag is used to embed an image in an HTML page. It is an empty tag, containing attributes only, and does not have a closing tag."
  },
  {
    id: "q9",
    questionText: "What does the `alt` attribute in an `<img>` tag provide?",
    options: [
      "The alignment of the image",
      "A tooltip for the image",
      "Alternative text if the image cannot be displayed",
      "The URL for the image",
    ],
    correctOptionIndex: 2,
    explanation: "The `alt` attribute provides alternative text for an image, for screen readers or if the image fails to load. It is also important for accessibility."
  },
  {
    id: "q10",
    questionText: "Which HTML element defines a table?",
    options: ["<tab>", "<table>", "<tr>", "<td>"],
    correctOptionIndex: 1,
    explanation: "The <table> tag defines an HTML table. A table is divided into rows (with the <tr> tag), and each row is divided into data cells (with the <td> tag)."
  }
];

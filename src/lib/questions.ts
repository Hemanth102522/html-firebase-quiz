import type { Question } from "./types";

export const MAX_ATTEMPTS = 1;
export const QUESTION_COUNT = 30;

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
  },
  {
    id: "q16",
    questionText: "Which CSS property is used to change the background color of an element?",
    options: ["color", "bgcolor", "background-color", "background"],
    correctOptionIndex: 2
  },
  {
    id: "q17",
    questionText: "Which CSS property controls the text size?",
    options: ["font-style", "text-size", "font-size", "text-style"],
    correctOptionIndex: 2
  },
  {
    id: "q18",
    questionText: "What is the correct CSS syntax for making all the <p> elements bold?",
    options: ["p {font-weight:bold;}", "p {text-size:bold;}", "<p style='font-size:bold;'>", "p {style:bold;}"],
    correctOptionIndex: 0
  },
  {
    id: "q19",
    questionText: "How do you add a comment in a CSS file?",
    options: ["// this is a comment", "<!-- this is a comment -->", "/* this is a comment */", "' this is a comment"],
    correctOptionIndex: 2
  },
  {
    id: "q20",
    questionText: "Which property is used to change the font of an element?",
    options: ["font-weight", "font-family", "font-style", "font-variant"],
    correctOptionIndex: 1
  },
  {
    id: "q21",
    questionText: "Inside which HTML element do we put the JavaScript?",
    options: ["<js>", "<javascript>", "<scripting>", "<script>"],
    correctOptionIndex: 3
  },
  {
    id: "q22",
    questionText: "How do you write 'Hello World' in an alert box?",
    options: ["msgBox('Hello World');", "alert('Hello World');", "msg('Hello World');", "alertBox('Hello World');"],
    correctOptionIndex: 1
  },
  {
    id: "q23",
    questionText: "How do you create a function in JavaScript?",
    options: ["function:myFunction()", "function = myFunction()", "function myFunction()", "create function myFunction()"],
    correctOptionIndex: 2
  },
  {
    id: "q24",
    questionText: "How do you call a function named 'myFunction'?",
    options: ["call myFunction()", "myFunction()", "call function myFunction()", "execute myFunction()"],
    correctOptionIndex: 1
  },
  {
    id: "q25",
    questionText: "How to write an IF statement in JavaScript?",
    options: ["if i = 5 then", "if (i == 5)", "if i == 5", "if i = 5"],
    correctOptionIndex: 1
  },
  {
    id: "q26",
    questionText: "How does a WHILE loop start?",
    options: ["while (i <= 10; i++)", "while (i <= 10)", "while i = 1 to 10", "while loop (i <= 10)"],
    correctOptionIndex: 1
  },
  {
    id: "q27",
    questionText: "How can you add a comment in a JavaScript?",
    options: ["'This is a comment", "<!--This is a comment-->", "//This is a comment", "*This is a comment*"],
    correctOptionIndex: 2
  },
  {
    id: "q28",
    questionText: "What is the correct way to write a JavaScript array?",
    options: ["var colors = (1:'red', 2:'green', 3:'blue')", "var colors = ['red', 'green', 'blue']", "var colors = 'red', 'green', 'blue'", "var colors = 1 = ('red'), 2 = ('green'), 3 = ('blue')"],
    correctOptionIndex: 1
  },
  {
    id: "q29",
    questionText: "How do you round the number 7.25, to the nearest integer?",
    options: ["Math.round(7.25)", "round(7.25)", "Math.rnd(7.25)", "rnd(7.25)"],
    correctOptionIndex: 0
  },
  {
    id: "q30",
    questionText: "Which event occurs when the user clicks on an HTML element?",
    options: ["onmouseclick", "onchange", "onclick", "onmouseover"],
    correctOptionIndex: 2
  }
];


import type { Question } from "./types";

export const MAX_ATTEMPTS = 1;
export const QUESTION_COUNT = 15;
export const QUIZ_DURATION = 15 * 60 * 1000; // 15 minutes in milliseconds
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
    explanation: "HTML stands for Hyper Text Markup Language. It's the standard markup language for documents designed to be displayed in a web browser. For example, a simple HTML document looks like this: \n```html\n<!DOCTYPE html>\n<html>\n<head>\n<title>Page Title</title>\n</head>\n<body>\n\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>\n\n</body>\n</html>\n```"
  },
  {
    id: "q2",
    questionText: "Which HTML tag is used to define an internal style sheet?",
    options: ["<script>", "<style>", "<css>", "<link>"],
    correctOptionIndex: 1,
    explanation: "The `<style>` tag is used to define style information (CSS) for an HTML document. It is placed inside the `<head>` section. \n```html\n<head>\n  <style>\n    body {\n      background-color: lightblue;\n    }\n  </style>\n</head>\n```"
  },
  {
    id: "q3",
    questionText: "Which is the correct HTML element for the largest heading?",
    options: ["<heading>", "<h1>", "<h6>", "<head>"],
    correctOptionIndex: 1,
    explanation: "HTML headings are defined with the `<h1>` to `<h6>` tags. `<h1>` defines the most important (or largest) heading, and `<h6>` defines the least important. \n```html\n<h1>This is a large heading</h1>\n<h2>This is a smaller heading</h2>\n```"
  },
  {
    id: "q4",
    questionText: "What is the correct HTML element for inserting a line break?",
    options: ["<lb>", "<break>", "<br>", "<brk>"],
    correctOptionIndex: 2,
    explanation: "The `<br>` tag inserts a single line break. It is an empty tag, which means it has no end tag. \n```html\n<p>This is a paragraph.<br>This is a new line.</p>\n```"
  },
  {
    id: "q5",
    questionText: "Which character is used to indicate an end tag?",
    options: ["/", "*", "<", "^"],
    correctOptionIndex: 0,
    explanation: "An end tag is written like a start tag, but with a forward slash (/) inserted before the element name. \n```html\n<p>This is a paragraph.</p> <!-- </p> is the end tag -->\n```"
  },
  {
    id: "q6",
    questionText: "How can you make a numbered list?",
    options: ["<ul>", "<ol>", "<dl>", "<list>"],
    correctOptionIndex: 1,
    explanation: "An ordered (numbered) list is created with the `<ol>` (ordered list) tag. Each list item starts with the `<li>` tag. \n```html\n<ol>\n  <li>Coffee</li>\n  <li>Tea</li>\n  <li>Milk</li>\n</ol>\n```"
  },
  {
    id: "q7",
    questionText: "How can you make a bulleted list?",
    options: ["<ol>", "<ul>", "<list>", "<bl>"],
    correctOptionIndex: 1,
    explanation: "An unordered (bulleted) list is created with the `<ul>` (unordered list) tag. Each list item starts with the `<li>` tag. \n```html\n<ul>\n  <li>Coffee</li>\n  <li>Tea</li>\n  <li>Milk</li>\n</ul>\n```"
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
    explanation: "The `<a>` (anchor) tag defines a hyperlink. The `href` attribute specifies the URL of the page the link goes to. \n```html\n<a href=\"https://www.google.com\">Visit Google</a>\n```"
  },
  {
    id: "q9",
    questionText: "Which HTML element is used to specify a footer for a document or section?",
    options: ["<bottom>", "<section>", "<footer>", "<foot>"],
    correctOptionIndex: 2,
    explanation: "The `<footer>` element defines a footer for a document or section. It typically contains authorship information, copyright information, etc. \n```html\n<footer>\n  <p>Author: John Doe</p>\n  <p><a href=\"mailto:john@example.com\">john@example.com</a></p>\n</footer>\n```"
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
    explanation: "The `<aside>` element defines some content aside from the content it is placed in, like a sidebar. \n```html\n<p>My family and I visited The Epcot center this summer.</p>\n\n<aside>\n  <h4>Epcot Center</h4>\n  <p>Epcot is a theme park at Walt Disney World Resort.</p>\n</aside>\n```"
  },
  {
    id: "q11",
    questionText: "Which input type defines a checkbox?",
    options: ["check", "checkbox", "box", "input type='check'"],
    correctOptionIndex: 1,
    explanation: "`<input type='checkbox'>` defines a checkbox. Checkboxes let a user select zero or more options. \n```html\n<form>\n  <input type=\"checkbox\" id=\"vehicle1\" name=\"vehicle1\" value=\"Bike\">\n  <label for=\"vehicle1\"> I have a bike</label><br>\n</form>\n```"
  },
  {
    id: "q12",
    questionText: "The HTML <canvas> element is used to:",
    options: ["draw graphics", "display videos", "show tabular data", "create forms"],
    correctOptionIndex: 0,
    explanation: "The `<canvas>` element is used to draw graphics on a web page via scripting (usually JavaScript). \n```html\n<canvas id=\"myCanvas\" width=\"200\" height=\"100\" style=\"border:1px solid #000000;\">\n</canvas>\n```"
  },
  {
    id: "q13",
    questionText: "Which HTML element is used to display a scalar measurement within a known range?",
    options: ["<gauge>", "<range>", "<meter>", "<measure>"],
    correctOptionIndex: 2,
    explanation: "The `<meter>` tag defines a scalar measurement within a known range, or a fractional value (a gauge). \n```html\n<label for=\"disk_c\">Disk usage C:</label>\n<meter id=\"disk_c\" value=\"2\" min=\"0\" max=\"10\">2 out of 10</meter><br>\n```"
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
    explanation: "The `alt` attribute provides alternate text for an image, for screen readers or if the image fails to load. It is also required for ADA compliance. \n```html\n<img src=\"img_girl.jpg\" alt=\"Girl in a jacket\" width=\"500\" height=\"600\">\n```"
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
    explanation: "The DOCTYPE declaration for HTML5 is `<!DOCTYPE html>`. It is not case-sensitive and is the very first thing in your HTML document. \n```html\n<!DOCTYPE html>\n<html>\n  <head>...</head>\n</html>\n```"
  }
];

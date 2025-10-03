import type { Question } from "./types";

export const MAX_ATTEMPTS = 1;
export const QUESTION_COUNT = 30;
export const QUIZ_DURATION = 30 * 60 * 1000; // 30 minutes in milliseconds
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
    questionText: "Which input type is for a checkbox?",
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
    explanation: "The `alt` attribute provides alternate text for an image, for screen readers or if the image fails to load. \n```html\n<img src=\"img_girl.jpg\" alt=\"Girl in a jacket\" width=\"500\" height=\"600\">\n```"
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
  },
  {
    id: "q16",
    questionText: "Which CSS property is used to change the background color of an element?",
    options: ["color", "bgcolor", "background-color", "background"],
    correctOptionIndex: 2,
    explanation: "The `background-color` property in CSS is used to set the background color of an element. \n```css\nbody {\n  background-color: lightblue;\n}\n```"
  },
  {
    id: "q17",
    questionText: "Which CSS property controls the text size?",
    options: ["font-style", "text-size", "font-size", "text-style"],
    correctOptionIndex: 2,
    explanation: "The `font-size` property is used to control the size of the text. \n```css\np {\n  font-size: 16px;\n}\n```"
  },
  {
    id: "q18",
    questionText: "What is the correct CSS syntax for making all the <p> elements bold?",
    options: ["p {font-weight:bold;}", "p {text-size:bold;}", "<p style='font-size:bold;'>", "p {style:bold;}"],
    correctOptionIndex: 0,
    explanation: "To make all paragraphs bold, you use the `p` selector and set the `font-weight` property to `bold`. \n```css\np {\n  font-weight: bold;\n}\n```"
  },
  {
    id: "q19",
    questionText: "How do you add a comment in a CSS file?",
    options: ["// this is a comment", "<!-- this is a comment -->", "/* this is a comment */", "' this is a comment"],
    correctOptionIndex: 2,
    explanation: "Comments in CSS start with `/*` and end with `*/`. \n```css\n/* This is a single-line comment */\np {\n  color: red;\n}\n```"
  },
  {
    id: "q20",
    questionText: "Which property is used to change the font of an element?",
    options: ["font-weight", "font-family", "font-style", "font-variant"],
    correctOptionIndex: 1,
    explanation: "The `font-family` property is used to specify the font for an element. \n```css\np {\n  font-family: \"Times New Roman\", Times, serif;\n}\n```"
  },
  {
    id: "q21",
    questionText: "Inside which HTML element do we put the JavaScript?",
    options: ["<js>", "<javascript>", "<scripting>", "<script>"],
    correctOptionIndex: 3,
    explanation: "The `<script>` tag is used to embed or refer to an executable script. \n```html\n<script>\n  document.getElementById(\"demo\").innerHTML = \"Hello JavaScript!\";\n</script>\n```"
  },
  {
    id: "q22",
    questionText: "How do you write 'Hello World' in an alert box?",
    options: ["msgBox('Hello World');", "alert('Hello World');", "msg('Hello World');", "alertBox('Hello World');"],
    correctOptionIndex: 1,
    explanation: "The `alert()` method displays an alert box with a specified message and an OK button. \n```javascript\nalert(\"Hello, World!\");\n```"
  },
  {
    id: "q23",
    questionText: "How do you create a function in JavaScript?",
    options: ["function:myFunction()", "function = myFunction()", "function myFunction()", "create function myFunction()"],
    correctOptionIndex: 2,
    explanation: "You can define a function using the `function` keyword. \n```javascript\nfunction myFunction(p1, p2) {\n  return p1 * p2;   // The function returns the product of p1 and p2\n}\n```"
  },
  {
    id: "q24",
    questionText: "How do you call a function named 'myFunction'?",
    options: ["call myFunction()", "myFunction()", "call function myFunction()", "execute myFunction()"],
    correctOptionIndex: 1,
    explanation: "To execute a function, you 'call' it by using its name followed by parentheses. \n```javascript\nfunction myFunction() {\n  alert(\"Hello World!\");\n}\n\nmyFunction(); // This calls the function\n```"
  },
  {
    id: "q25",
    questionText: "How to write an IF statement in JavaScript?",
    options: ["if i = 5 then", "if (i == 5)", "if i == 5", "if i = 5"],
    correctOptionIndex: 1,
    explanation: "An IF statement is written with the `if` keyword, followed by a condition in parentheses. Note that `==` is for comparison, while `=` is for assignment. \n```javascript\nif (hour < 18) {\n  greeting = \"Good day\";\n} else {\n  greeting = \"Good evening\";\n}\n```"
  },
  {
    id: "q26",
    questionText: "How does a WHILE loop start?",
    options: ["while (i <= 10; i++)", "while (i <= 10)", "while i = 1 to 10", "while loop (i <= 10)"],
    correctOptionIndex: 1,
    explanation: "A `while` loop starts with the `while` keyword, followed by a condition in parentheses. The incrementor `i++` happens inside the loop. \n```javascript\nlet i = 0;\nwhile (i < 10) {\n  text += \"The number is \" + i;\n  i++;\n}\n```"
  },
  {
    id: "q27",
    questionText: "How can you add a comment in a JavaScript?",
    options: ["'This is a comment", "<!--This is a comment-->", "//This is a comment", "*This is a comment*"],
    correctOptionIndex: 2,
    explanation: "Single-line comments in JavaScript start with `//`. Multi-line comments start with `/*` and end with `*/`. \n```javascript\n// This is a single-line comment\nlet x = 5;\n```"
  },
  {
    id: "q28",
    questionText: "What is the correct way to write a JavaScript array?",
    options: ["var colors = (1:'red', 2:'green', 3:'blue')", "var colors = ['red', 'green', 'blue']", "var colors = 'red', 'green', 'blue'", "var colors = 1 = ('red'), 2 = ('green'), 3 = ('blue')"],
    correctOptionIndex: 1,
    explanation: "JavaScript arrays are written with square brackets `[]`, and the items are separated by commas. \n```javascript\nconst cars = [\"Saab\", \"Volvo\", \"BMW\"];\n```"
  },
  {
    id: "q29",
    questionText: "How do you round the number 7.25, to the nearest integer?",
    options: ["Math.round(7.25)", "round(7.25)", "Math.rnd(7.25)", "rnd(7.25)"],
    correctOptionIndex: 0,
    explanation: "`Math.round()` is a method that returns the value of a number rounded to the nearest integer. \n```javascript\nlet num = Math.round(7.25); // returns 7\nlet num2 = Math.round(7.85); // returns 8\n```"
  },
  {
    id: "q30",
    questionText: "Which event occurs when the user clicks on an HTML element?",
    options: ["onmouseclick", "onchange", "onclick", "onmouseover"],
    correctOptionIndex: 2,
    explanation: "The `onclick` event attribute fires when the user clicks on an element. \n```html\n<button onclick=\"alert('Button clicked!')\">Click me</button>\n```"
  }
];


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
  },
  {
    id: "q11",
    questionText: "How do you create an unordered (bulleted) list?",
    options: ["<ol>", "<li>", "<list>", "<ul>"],
    correctOptionIndex: 3,
    explanation: "An unordered list starts with the <ul> tag. Each list item starts with the <li> tag."
  },
  {
    id: "q12",
    questionText: "Which attribute is used to specify a path to an image in an <img> tag?",
    options: ["link", "href", "src", "path"],
    correctOptionIndex: 2,
    explanation: "The `src` attribute specifies the path (URL) to the image."
  },
  {
    id: "q13",
    questionText: "Which HTML tag is used to define a table?",
    options: ["<tbl>", "<table>", "<tr>", "<td>"],
    correctOptionIndex: 1,
    explanation: "The <table> tag defines an HTML table."
  },
  {
    id: "q14",
    questionText: "Which tag is used to define a table row?",
    options: ["<td>", "<th>", "<tr>", "<table-row>"],
    correctOptionIndex: 2,
    explanation: "The <tr> element defines a row in an HTML table."
  },
  {
    id: "q15",
    questionText: "Which HTML attribute specifies an alternate text for an image, if the image cannot be displayed?",
    options: ["title", "alt", "src", "longdesc"],
    correctOptionIndex: 1,
    explanation: "The `alt` attribute provides alternative information for an image if a user for some reason cannot view it."
  },
  {
    id: "q16",
    questionText: "Which doctype is correct for HTML5?",
    options: ["<!DOCTYPE html>", "<!DOCTYPE HTML5>", "<!DOCTYPE HTML PUBLIC...>", "<!DOCTYPE html5>"],
    correctOptionIndex: 0,
    explanation: "All HTML documents must start with a document type declaration: <!DOCTYPE html>."
  },
  {
    id: "q17",
    questionText: "Which HTML element is used to create a form?",
    options: ["<form>", "<input>", "<button>", "<form-group>"],
    correctOptionIndex: 0,
    explanation: "The <form> element is a container for different types of input elements, such as text fields, checkboxes, radio buttons, submit buttons, etc."
  },
  {
    id: "q18",
    questionText: "Which input type defines a button for submitting form data?",
    options: ["<input type='button'>", "<input type='submit'>", "<input type='send'>", "<input type='form'>"],
    correctOptionIndex: 1,
    explanation: "<input type='submit'> defines a button for submitting the form data to a form-handler."
  },
  {
    id: "q19",
    questionText: "Which HTML element defines the title of a document?",
    options: ["<head>", "<meta>", "<title>", "<body>"],
    correctOptionIndex: 2,
    explanation: "The <title> element defines the title of the document, which is shown in the browser's title bar or in the page's tab."
  },
  {
    id: "q20",
    questionText: "Which HTML element is a container for metadata (data about data)?",
    options: ["<body>", "<head>", "<meta>", "<header>"],
    correctOptionIndex: 1,
    explanation: "The <head> element is a container for metadata and is placed between the <html> tag and the <body> tag."
  },
  {
    id: "q21",
    questionText: "Which tag defines the main content of an HTML page?",
    options: ["<body>", "<main>", "<content>", "<section>"],
    correctOptionIndex: 0,
    explanation: "The <body> element defines the document's body. It contains all the contents of an HTML document, such as headings, paragraphs, images, hyperlinks, tables, lists, etc."
  },
  {
    id: "q22",
    questionText: "What does CSS stand for?",
    options: ["Colorful Style Sheets", "Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets"],
    correctOptionIndex: 2,
    explanation: "CSS stands for Cascading Style Sheets. It is used to format the layout of a webpage."
  },
  {
    id: "q23",
    questionText: "Which HTML tag is used to link to an external style sheet?",
    options: ["<style>", "<script>", "<stylesheet>", "<link>"],
    correctOptionIndex: 3,
    explanation: "The <link> tag is used to link to external style sheets, with the `rel='stylesheet'` attribute."
  },
  {
    id: "q24",
    questionText: "Where in an HTML document is the correct place to refer to an external style sheet?",
    options: ["In the <body> section", "At the end of the document", "In the <head> section", "After the </html> tag"],
    correctOptionIndex: 2,
    explanation: "The <link> tag must be inside the <head> section."
  },
  {
    id: "q25",
    questionText: "Which HTML attribute is used to define inline styles?",
    options: ["style", "styles", "font", "class"],
    correctOptionIndex: 0,
    explanation: "The `style` attribute is used to add styles to an element, such as color, font, size, and more."
  },
  {
    id: "q26",
    questionText: "What is the purpose of the `<div>` tag?",
    options: ["To format text", "To create a hyperlink", "To define a division or a section", "To display a video"],
    correctOptionIndex: 2,
    explanation: "The <div> tag is a block-level container for other HTML elements and is often used to group elements for styling purposes."
  },
  {
    id: "q27",
    questionText: "Which tag is used for creating a comment in HTML?",
    options: ["<!-- ... -->", "<comment> ... </comment>", "// ...", "/* ... */"],
    correctOptionIndex: 0,
    explanation: "Comments are started with `<!--` and ended with `-->`. They are not displayed by the browser but can help document your HTML source code."
  },
  {
    id: "q28",
    questionText: "What is the `<span>` element commonly used for?",
    options: ["Grouping block-level elements", "Grouping and applying styles to inline elements", "Adding extra space", "Creating a new line"],
    correctOptionIndex: 1,
    explanation: "The <span> tag is an inline container used to mark up a part of a text, or a part of a document. It is easily styled by CSS or manipulated with JavaScript."
  },
  {
    id: "q29",
    questionText: "Which attribute sets the 'name' of a form, used when submitting data?",
    options: ["id", "name", "action", "method"],
    correctOptionIndex: 1,
    explanation: "The `name` attribute of an input element is used to reference the form data after it has been submitted."
  },
  {
    id: "q30",
    questionText: "Which HTML5 element is used to display a video?",
    options: ["<media>", "<movie>", "<video>", "<youtube>"],
    correctOptionIndex: 2,
    explanation: "The <video> tag is used to embed video content in a document, such as a movie clip or other video streams."
  }
];

    
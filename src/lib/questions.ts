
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
    explanation: "HTML stands for Hyper Text Markup Language. It's the standard markup language for creating web pages. \n```html\n<!DOCTYPE html>\n<html>\n<head>\n  <title>My Page</title>\n</head>\n<body>\n  <h1>Hello, World!</h1>\n</body>\n</html>\n```"
  },
  {
    id: "q2",
    questionText: "Which is the correct HTML element for the largest heading?",
    options: ["<heading>", "<h6>", "<h1>", "<head>"],
    correctOptionIndex: 2,
    explanation: "HTML headings are defined with `<h1>` to `<h6>` tags. `<h1>` defines the most important heading, and `<h6>` defines the least important. \n```html\n<h1>This is the largest heading</h1>\n<h2>This is a smaller heading</h2>\n```"
  },
  {
    id: "q3",
    questionText: "What is the correct HTML element for inserting a line break?",
    options: ["<break>", "<lb>", "<br>", "<p>"],
    correctOptionIndex: 2,
    explanation: "The `<br>` tag is an empty tag used to insert a single line break. It does not have an end tag. \n```html\n<p>This is a paragraph.<br>This text appears on a new line.</p>\n```"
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
    explanation: "To add a background color, use the CSS `background-color` property inside a `style` attribute. \n```html\n<body style=\"background-color: lightblue;\">\n  <h1>My Page</h1>\n</body>\n```"
  },
  {
    id: "q5",
    questionText: "Which HTML element is used to define important text?",
    options: ["<i>", "<important>", "<strong>", "<b>"],
    correctOptionIndex: 2,
    explanation: "The `<strong>` tag is used to define text with strong importance. The content is typically displayed in bold and has semantic meaning for screen readers. \n```html\n<p><strong>Warning:</strong> Be careful!</p>\n```"
  },
  {
    id: "q6",
    questionText: "Which HTML element is used to define emphasized text?",
    options: ["<italic>", "<em>", "<i>", "<emphasize>"],
    correctOptionIndex: 1,
    explanation: "The `<em>` (emphasis) tag is used to define emphasized text. The content is typically displayed in italics and gives the text semantic importance. \n```html\n<p>You <em>must</em> complete this task.</p>\n```"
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
    explanation: "The `<a>` (anchor) tag defines a hyperlink. The `href` attribute specifies the URL of the page the link goes to. \n```html\n<a href=\"https://www.google.com\">Visit Google</a>\n```"
  },
  {
    id: "q8",
    questionText: "Which character is used to indicate an end tag?",
    options: ["^", "*", "<", "/"],
    correctOptionIndex: 3,
    explanation: "An end tag is written like a start tag, but with a forward slash (/) inserted before the element name. \n```html\n<p>This is a paragraph.</p> <!-- </p> is the end tag -->\n```"
  },
  {
    id: "q9",
    questionText: "How can you make a numbered list?",
    options: ["<dl>", "<ol>", "<ul>", "<list>"],
    correctOptionIndex: 1,
    explanation: "An ordered (numbered) list is created with the `<ol>` (ordered list) tag. Each list item starts with the `<li>` tag. \n```html\n<ol>\n  <li>First item</li>\n  <li>Second item</li>\n</ol>\n```"
  },
  {
    id: "q10",
    questionText: "Which HTML element is used to specify a footer for a document or section?",
    options: ["<bottom>", "<footer>", "<section>", "<end>"],
    correctOptionIndex: 1,
    explanation: "The `<footer>` element defines a footer for a document or section. It typically contains information like authorship, copyright, or contact details. \n```html\n<footer>\n  <p>Posted by: Kalam Dream Labs</p>\n</footer>\n```"
  },
  {
    id: "q11",
    questionText: "How do you create an unordered (bulleted) list?",
    options: ["<ol>", "<li>", "<list>", "<ul>"],
    correctOptionIndex: 3,
    explanation: "An unordered list starts with the `<ul>` tag. Each list item starts with the `<li>` tag. \n```html\n<ul>\n  <li>Coffee</li>\n  <li>Tea</li>\n</ul>\n```"
  },
  {
    id: "q12",
    questionText: "Which attribute is used to specify a path to an image in an `<img>` tag?",
    options: ["link", "href", "src", "path"],
    correctOptionIndex: 2,
    explanation: "The `src` attribute specifies the source (path) of the image. \n```html\n<img src=\"image.jpg\" alt=\"A descriptive text\">\n```"
  },
  {
    id: "q13",
    questionText: "Which HTML tag is used to define a table?",
    options: ["<tbl>", "<table>", "<tr>", "<td>"],
    correctOptionIndex: 1,
    explanation: "The `<table>` tag defines an HTML table. It contains other elements like `<tr>`, `<th>`, and `<td>` to create the structure. \n```html\n<table>\n  <tr>\n    <th>Company</th>\n    <th>Contact</th>\n  </tr>\n</table>\n```"
  },
  {
    id: "q14",
    questionText: "Which tag is used to define a table row?",
    options: ["<td>", "<th>", "<tr>", "<table-row>"],
    correctOptionIndex: 2,
    explanation: "The `<tr>` (table row) element defines a row of cells in a table. \n```html\n<table>\n  <tr> <!-- This is the first row -->\n    <td>Cell 1</td>\n    <td>Cell 2</td>\n  </tr>\n</table>\n```"
  },
  {
    id: "q15",
    questionText: "Which HTML attribute specifies an alternate text for an image, if the image cannot be displayed?",
    options: ["title", "alt", "src", "longdesc"],
    correctOptionIndex: 1,
    explanation: "The `alt` attribute provides alternative text for an image, which is crucial for accessibility and is displayed if the image fails to load. \n```html\n<img src=\"wrong_path.jpg\" alt=\"Kalam Dream Labs Logo\">\n```"
  },
  {
    id: "q16",
    questionText: "Which doctype is correct for HTML5?",
    options: ["<!DOCTYPE html>", "<!DOCTYPE HTML5>", "<!DOCTYPE HTML PUBLIC...>", "<!DOCTYPE html5>"],
    correctOptionIndex: 0,
    explanation: "All HTML5 documents must start with the `<!DOCTYPE html>` declaration. It is case-insensitive. \n```html\n<!DOCTYPE html>\n<html>\n  <head>...</head>\n  <body>...</body>\n</html>\n```"
  },
  {
    id: "q17",
    questionText: "Which HTML element is used to create a form?",
    options: ["<form>", "<input>", "<button>", "<form-group>"],
    correctOptionIndex: 0,
    explanation: "The `<form>` element is a container for different types of input elements like text fields, checkboxes, and buttons. \n```html\n<form action=\"/submit-data\">\n  <label for=\"fname\">First name:</label><br>\n  <input type=\"text\" id=\"fname\" name=\"fname\">\n</form>\n```"
  },
  {
    id: "q18",
    questionText: "Which input type defines a button for submitting form data?",
    options: ["<input type='button'>", "<input type='submit'>", "<input type='send'>", "<input type='form'>"],
    correctOptionIndex: 1,
    explanation: "`<input type=\"submit\">` defines a button that, when clicked, submits the form data to the form's `action` URL. \n```html\n<form action=\"/login\">\n  <input type=\"submit\" value=\"Log In\">\n</form>\n```"
  },
  {
    id: "q19",
    questionText: "Which HTML element defines the title of a document?",
    options: ["<head>", "<meta>", "<title>", "<body>"],
    correctOptionIndex: 2,
    explanation: "The `<title>` element defines the document's title, which is shown in the browser's title bar or tab. It must be inside the `<head>` tag. \n```html\n<head>\n  <title>My Awesome Page</title>\n</head>\n```"
  },
  {
    id: "q20",
    questionText: "Which HTML element is a container for metadata (data about data)?",
    options: ["<body>", "<head>", "<meta>", "<header>"],
    correctOptionIndex: 1,
    explanation: "The `<head>` element is a container for metadata and is placed between the `<html>` and `<body>` tags. It can contain elements like `<title>`, `<style>`, `<meta>`, and `<link>`. \n```html\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Document Title</title>\n</head>\n```"
  },
  {
    id: "q21",
    questionText: "Which tag defines the main content of an HTML page?",
    options: ["<body>", "<main>", "<content>", "<section>"],
    correctOptionIndex: 0,
    explanation: "The `<body>` element defines the document's body. It contains all the visible contents, such as headings, paragraphs, images, etc. The `<main>` tag is used to specify the main content, but it lives inside the `<body>`. \n```html\n<body>\n  <main>\n    <h1>Main content</h1>\n  </main>\n</body>\n```"
  },
  {
    id: "q22",
    questionText: "What does CSS stand for?",
    options: ["Colorful Style Sheets", "Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets"],
    correctOptionIndex: 2,
    explanation: "CSS stands for Cascading Style Sheets. It is the language used to style the visual presentation of a document written in a markup language like HTML."
  },
  {
    id: "q23",
    questionText: "Which HTML tag is used to link to an external style sheet?",
    options: ["<style>", "<script>", "<stylesheet>", "<link>"],
    correctOptionIndex: 3,
    explanation: "The `<link>` tag is used to link to external style sheets. It is placed in the `<head>` section. \n```html\n<head>\n  <link rel=\"stylesheet\" href=\"styles.css\">\n</head>\n```"
  },
  {
    id: "q24",
    questionText: "Where in an HTML document is the correct place to refer to an external style sheet?",
    options: ["In the <body> section", "At the end of the document", "In the <head> section", "After the </html> tag"],
    correctOptionIndex: 2,
    explanation: "The `<link>` tag for an external style sheet must be placed inside the `<head>` section to ensure styles are loaded before the page content is rendered. \n```html\n<html>\n<head>\n  <link rel=\"stylesheet\" href=\"mystyle.css\">\n</head>\n<body>...</body>\n</html>\n```"
  },
  {
    id: "q25",
    questionText: "Which HTML attribute is used to define inline styles?",
    options: ["style", "styles", "font", "class"],
    correctOptionIndex: 0,
    explanation: "The `style` attribute is used to add styles directly to an element. \n```html\n<p style=\"color: red; font-size: 16px;\">This is a red paragraph.</p>\n```"
  },
  {
    id: "q26",
    questionText: "What is the purpose of the `<div>` tag?",
    options: ["To format text", "To create a hyperlink", "To define a division or a section", "To display a video"],
    correctOptionIndex: 2,
    explanation: "The `<div>` tag is a generic block-level container. It's often used to group elements together to apply CSS styles or for layout purposes. \n```html\n<div class=\"container\">\n  <h1>My Title</h1>\n  <p>Some text here.</p>\n</div>\n```"
  },
  {
    id: "q27",
    questionText: "Which tag is used for creating a comment in HTML?",
    options: ["<!-- ... -->", "<comment> ... </comment>", "// ...", "/* ... */"],
    correctOptionIndex: 0,
    explanation: "Comments are started with `<!--` and ended with `-->`. They are not displayed by the browser but can help document your source code. \n```html\n<!-- This is a comment and will not be displayed -->\n<p>This is a paragraph.</p>\n```"
  },
  {
    id: "q28",
    questionText: "What is the `<span>` element commonly used for?",
    options: ["Grouping block-level elements", "Grouping and applying styles to inline elements", "Adding extra space", "Creating a new line"],
    correctOptionIndex: 1,
    explanation: "The `<span>` tag is an inline container used to mark up a part of a text or document. It is useful for applying styles to a specific piece of text. \n```html\n<p>My mother has <span style=\"color:blue\">blue</span> eyes.</p>\n```"
  },
  {
    id: "q29",
    questionText: "Which attribute sets the 'name' of a form, used when submitting data?",
    options: ["id", "name", "action", "method"],
    correctOptionIndex: 1,
    explanation: "The `name` attribute of an input element is sent along with its value when the form is submitted. This allows the server to identify which data belongs to which input field. \n```html\n<form action=\"/search\">\n  <input type=\"text\" name=\"query\" placeholder=\"Search...\">\n  <button type=\"submit\">Search</button>\n</form>\n```"
  },
  {
    id: "q30",
    questionText: "Which HTML5 element is used to display a video?",
    options: ["<media>", "<movie>", "<video>", "<youtube>"],
    correctOptionIndex: 2,
    explanation: "The `<video>` tag is used to embed video content in a document. The `controls` attribute adds video controls, like play, pause, and volume. \n```html\n<video width=\"320\" height=\"240\" controls>\n  <source src=\"movie.mp4\" type=\"video/mp4\">\n</video>\n```"
  }
];

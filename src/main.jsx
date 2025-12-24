import { createRoot } from "react-dom/client";

let div = document.getElementById("root");

// h1
let Heading = () => {
  return (
    <h1>Introduction to React JS</h1>
  );
};

// p
let Paragraph = () => {
  return (
    <p>React is a popular JavaScript library for building user interfaces. It allows developers to create reusable components and efficiently update the UI using a virtual DOM.</p>
  );
};

// img
let Image = () => {
  return (
    <img src="https://reactjs.org/logo-og.png" alt="React Logo" width="200" />
  );
};

// list
let List = () => {
  return (
    <div>
      <ul>
        <li>React is a JavaScript library for building user interfaces.</li>
        <li>React allows developers to create reusable components.</li>
        <li>React efficiently updates the UI using a virtual DOM.</li>
      </ul>

      <ol>
        <li>React is a JavaScript library for building user interfaces.</li>
        <li>React allows developers to create reusable components.</li>
        <li>React efficiently updates the UI using a virtual DOM.</li>
      </ol>
    </div>
  );
};

// table
let Table = () => {
  return (
    <table border="1" cellPadding="8" cellSpacing="0">

      <thead>
        <tr>
          <th>React Concept </th>
          <th>Description</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td>Declarative UI </td>
          <td>Instead of telling the browser step by step, you describe how the UI should look. React takes care of updating the page when data changes.</td>
        </tr>

        <tr>
          <td>Reusable Components </td>
          <td>You can create small, independent pieces of UI called components and use them multiple times in your app. This saves time and keeps code organized.</td>
        </tr>

        <tr>
          <td>Virtual DOM </td>
          <td>React keeps a lightweight copy of the real DOM called the virtual DOM. It compares changes and updates only what is needed, making the page faster.</td>
        </tr>

        <tr>
          <td>JSX Syntax </td>
          <td>JSX allows you to write HTML-like code inside JavaScript. It makes your code easier to read and write when building React components.</td>
        </tr>

        <tr>
          <td>Component Lifecycle </td>
          <td>React components have different stages (mounting, updating, unmounting). You can run code at specific stages to control behavior, like fetching data or cleaning up.</td>
        </tr>
      </tbody>

    </table>
  );
};

createRoot(div).render(
  <div>
    <Heading />
    <Paragraph />
    <Image />
    <List />
    <Table />
  </div>
);
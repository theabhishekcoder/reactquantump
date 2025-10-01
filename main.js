import {
  render,
  createObjectElement,
  createDomElement,
  useState,
} from "./MyReact";

const root = document.getElementById("root");

// render(
//   createDomElement(
//     createObjectElement({
//       type: "div",
//       props: { class: "Container" },
//       children: [
//         createObjectElement({
//           type: "p",
//           props: {},
//           children: ["Bee"],
//         }),
//         createObjectElement({
//           type: "p",
//           props: {},
//           children: ["Be"],
//         }),
//       ],
//     })
//   ),
//   root
// );

function App() {
  console.log(this);
  const [count, setCount] = useState(0);

  console.log(setCount);

  return createDomElement(
    createObjectElement({
      type: "div",
      props: { class: "Container" },
      children: [
        createObjectElement({
          type: "p",
          props: {},
          children: [count],
        }),
        createObjectElement({
          type: "button",
          props: {onclick: () => {
            setCount(count + 1)} },
          children: ["increment"],
        }),
      ],
    })
  );
}

render(App, root);

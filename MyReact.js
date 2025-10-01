const StateArray = [];
let rootElemet = null;
let CurrentIndex = 0;
let currentCom = null;

class ComponentCreater {
  constructor(fun) {
    this.fun = fun.bind(this);
    this.hook = [];
    this.currentindex = 0;
  }

  render() {
     CurrentIndex = 0;
    currentCom = this;
    const elements = this.fun();
    return elements;
  }

  update() {
    const Elements = this.render();
    rootElemet.replaceChildren(Elements);
  }
}

export function useState(initialValue) {
  console.log(this);
  const index = CurrentIndex;
  let state;
  if (StateArray[index] === undefined) {
    StateArray[index] = initialValue;
  }
  function setState(updateValue) {
    StateArray[index] = updateValue;
    currentCom.update();
  }
 CurrentIndex++;
  state = StateArray[index];
  return [state, setState];
}

export function createObjectElement({ type, props = {}, children = [] }) {
  return {
    type,
    props,
    children: children.flat().filter((c) => c !== undefined),
  };
}

export function createDomElement(objElm) {
  const { type, props, children } = objElm;

  const Element = document.createElement(type);
  Object.keys(props).forEach((key) => {
    if (key.includes("on")) {
  
      Element.addEventListener(key.substring(2).toLowerCase(), props[key]);
    } else {
      Element.setAttribute(key.toLowerCase(), props[key]);
    }
  });

  children.forEach((node) => {
    if (["number", "string"].includes(typeof node)) {
      Element.innerText = node;
    }
    if (typeof node === "object") {
      Element.appendChild(createDomElement(node));
    }
  });

  return Element;
}

export function render(componentFn, element) {
  rootElemet = element;
  const Component = new ComponentCreater(componentFn);
  const vDomObject = Component.render();

  element.appendChild(vDomObject);
}

import JSXStudy from './JSXStudy';

function App01() {
  const currentComponent = "JSXStudy";

  const componentObj = {
    JSXStudy: <JSXStudy />,
  }

  return componentObj[currentComponent];
}

export default App01;
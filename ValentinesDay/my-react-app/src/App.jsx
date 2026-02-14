import "./App.css";
import VisualText from "./VisualText";
import Start from "./Start";
import { useState } from "react";
import script from "./Script";
import photo from "./photo.png";

function App() {
  const [started, setStarted] = useState(false);
  const [currentNode, setCurrentNode] = useState("start");
  const [yesScale, setYesScale] = useState(1);

  const node = script[currentNode];

  const handleNext = () => {
    if (node.next) {
      setCurrentNode(node.next);
    }
  };

  const handleChoice = (choice) => {
    if (choice.text === "Ні") {
      setYesScale((prev) => prev + 0.3);
    } else {
      setYesScale(1);
    }

    setCurrentNode(choice.next);
  };

  return (
    <div className="app-container">
      {!started && <Start onStart={() => setStarted(true)} />}

      {started && (
        <VisualText
          text={node.text}
          onNext={handleNext}
          choices={node.choices}
          onChoice={handleChoice}
          yesScale={yesScale}
          finalImage={currentNode === "yesEnding" ? { photo } : null}
        />
      )}
    </div>
  );
}

export default App;

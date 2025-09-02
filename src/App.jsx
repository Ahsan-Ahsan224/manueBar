import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  let [modelstatus, setShowModel] = useState(false);
  return (
    <div>
      <h1 className="homepage">This Is My Home Page</h1>
      <button className="enquiry" onClick={() => setShowModel(!modelstatus)}>
        Enquiry Now
      </button>
      <div className={`modelOverlay ${modelstatus ? "showModel" : ""}`}>
        <div className={`ModelDiv ${modelstatus ? "showModelDiv" : ""}`}>
          <h2>
            Enquiry Now{" "}
            <button
              className="butback"
              onClick={() => setShowModel(!modelstatus)}
            >
              &times;
            </button>
          </h2>
          <h5>Enter Your Name</h5>
          <h5>Enter your Enquiry</h5>
          <p>Feel free to ask</p>
        </div>
      </div>
    </div>
  );
}

export default App;

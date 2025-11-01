import "./App.scss";
import {useState} from "react";
const messages = ["Learn React", "Apply to jobs", "Invest your new income"];
function App() {
    const [number, setNumber] = useState(1);
    const [isOpen, setIsOpen] = useState(true);

    function handlePervious() {
        if (number > 1) {
            setNumber(number - 1);
        }
    }
    function handleNext() {
        if (number < 3) setNumber(number + 1);
        if (number === 3) setIsOpen(!isOpen)
    }
    return (
        <div>
            {isOpen && (
                <div className="steps">
                    <div className="numbers">
                        <div className={`number ${number >= 1 ? "active" : ""}`}>1</div>
                        <div className={`number ${number >= 2 ? "active" : ""}`}>2</div>
                        <div className={`number ${number >= 3 ? "active" : ""}`}>3</div>
                    </div>
                    <p className="message">
                        Step {number}: {messages[number - 1]}
                    </p>
                    <div className="buttons">
                        <button style={{backgroundColor: "#7950F2", color: "#fff"}} onClick={() => handlePervious()}>
                            Previous
                        </button>
                        <button style={{backgroundColor: "#7950F2", color: "#fff"}} onClick={() => handleNext()}>
                            Next
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
export default App;

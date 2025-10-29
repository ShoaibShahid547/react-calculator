import React, { useState } from "react";

function Calculator() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput(input + value);
  };

  const handleClear = () => {
    setInput("");
  };

  const handleCalculate = () => {
    try {
      setInput(eval(input).toString());
    } catch (error) {
      setInput("Error");
    }
  };

  return (
    <div style={styles.container}>
      <h2>Simple Calculator</h2>
      <input style={styles.input} type="text" value={input} readOnly />
      <div style={styles.buttons}>
        {["7", "8", "9", "/", "4", "5", "6", "*", "1", "2", "3", "-", "0", ".", "+", "="].map((btn) => (
          <button
            key={btn}
            style={styles.button}
            onClick={() => (btn === "=" ? handleCalculate() : handleClick(btn))}
          >
            {btn}
          </button>
        ))}
        <button style={styles.clearButton} onClick={handleClear}>
          C
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    width: "220px",
    margin: "40px auto",
    textAlign: "center",
    padding: "20px",
    border: "2px solid #333",
    borderRadius: "10px",
    backgroundColor: "#f8f8f8",
  },
  input: {
    width: "90%",
    height: "40px",
    fontSize: "20px",
    marginBottom: "10px",
    textAlign: "right",
  },
  buttons: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "5px",
  },
  button: {
    fontSize: "18px",
    padding: "10px",
    cursor: "pointer",
  },
  clearButton: {
    gridColumn: "span 4",
    backgroundColor: "red",
    color: "white",
    fontSize: "18px",
    padding: "10px",
    cursor: "pointer",
  },
};

export default Calculator;

import React, { useState, useEffect } from "react";

import axios from "axios";

const Calculator = () => {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3001/history")
      .then((res) => setHistory(res.data))
      .catch((err) => console.error("Error fetching history:", err));
  }, []);

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const handleClear = () => {
    setInput("");
  };

  const handleCalculate = () => {
    try {
      const result = eval(input).toString();
      setInput(result);
      axios
        .post("http://localhost:3001/history", { expression: input, result })
        .then((res) => setHistory([...history, res.data]))
        .catch((err) => console.error("Error saving history:", err));
    } catch (error) {
      setInput("Error");
    }
  };

  return (
    <div className="min-h-screen  flex items-center justify-center p-4">
      <div className="bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white rounded-2xl shadow-2xl p-6 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center mb-4">Calculator App</h2>

        <div className="bg-white dark:bg-gray-800 rounded-lg px-4 py-3 mb-4 text-2xl font-mono tracking-widest shadow-inner overflow-x-auto">
          {input || "0"}
        </div>

        <div className="grid grid-cols-4 gap-3 mb-6">
          {["7", "8", "9", "/", "4", "5", "6", "*", "1", "2", "3", "-", "0", ".", "=", "+"].map((btn) => (
            <button
              key={btn}
              onClick={() => (btn === "=" ? handleCalculate() : handleClick(btn))}
              className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-lg font-semibold py-3 rounded-lg shadow transition duration-200"
            >
              {btn}
            </button>
          ))}
          <button
            onClick={handleClear}
            className="col-span-4 bg-red-500 hover:bg-red-600 text-white font-bold py-3 rounded-lg shadow transition duration-200"
          >
            Clear
          </button>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 max-h-48 overflow-y-auto shadow-inner">
          <h3 className="text-xl font-semibold mb-2 text-gray-400">History</h3>
          <ul className="space-y-1 text-sm font-mono">
            {history.map((item, index) => (
              <li key={index} className="flex justify-between">
                <span>{item.expression}</span>
                <span>= {item.result}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Calculator;

import React, { useState } from "react";

function Calculator() {
  const [display, setDisplay] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const handleClick = (value) => {
    if (value === "AC") setDisplay("");
    else if (value === "C") setDisplay(display.slice(0, -1));
    else if (value === "=") {
      try {
        setDisplay(eval(display).toString());
      } catch {
        setDisplay("error");
      }
    } else setDisplay(display + value);
  };

  return (
    <div className="container">
      <div className={`main-box ${darkMode ? "bgc" : ""}`}>
        <div className="display">
          <div className={`d-n ${darkMode ? "invert" : ""}`}>
            <img
              src="night-mode.png"
              alt="mode"
              onClick={() => setDarkMode(!darkMode)}
            />
          </div>
          <input
            type="text"
            className={`display-input ${darkMode ? "color" : ""}`}
            value={display}
            readOnly
          />
        </div>
        <div className="buttons">
          {[
            "AC",
            "C",
            "%",
            "/",
            "7",
            "8",
            "9",
            "*",
            "4",
            "5",
            "6",
            "-",
            "1",
            "2",
            "3",
            "+",
            "0",
            ".",
            "=",
          ].map((btn, i) => (
            <button
              key={i}
              className={`button 
                ${btn === "AC" || btn === "C" ? "up" : ""} 
                ${["/", "*", "-", "+"].includes(btn) ? "right" : ""} 
                ${btn === "=" ? "equal" : ""}`}
              onClick={() => handleClick(btn)}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>

      {/* CSS yahi likh diya */}
      <style>{`
        *{margin:0;padding:0;}
        body{background-color:rgb(220,220,220);}
        .container{
          display:flex;flex-direction:column;
          justify-content:center;align-items:center;
          height:100vh;
        }
        .d-n{align-self:flex-start;margin:20px;filter:invert(1);}
        .d-n img{width:20px;cursor:pointer;}
        .main-box{
          height:500px;width:280px;background-color:black;
          border-radius:20px;border:none;
          box-shadow:#1c2d2d -17px 20px 11px 4px;
        }
        .display{height:30%;color:white;display:flex;align-items:flex-end;}
        .display-input{
          width:80%;border:none;background:0;color:white;
          padding:10%;font-size:25px;border-radius:20px 20px 0 0;
        }
        .buttons{
          height:70%;display:grid;
          grid-template-columns:60px 60px 60px 60px;
          grid-template-rows:60px 60px 60px 60px 60px;
          align-items:center;justify-content:center;justify-items:center;
        }
        .button{
          height:50px;width:50px;border-radius:25px;border:none;
          color:white;background-color:rgb(28,45,45);
          font-size:larger;cursor:pointer;transition:0.2s;
        }
        .button:hover{background-color:rgb(42,59,59);}
        .right{background-color:rgb(0,136,136);}
        .right:hover{background-color:rgb(0,176,176);}
        .up{background-color:#506261;}
        .up:hover{background-color:#647d7c;}
        .equal{background-color:rgb(0,170,85);width:100px;grid-column:span 2;}
        .equal:hover{background-color:rgb(10,227,118);}
        .invert{filter:invert(0);}
        .bgc{background-color:#ecffff;}
        .color{color:black;}
      `}</style>
    </div>
  );
}

export default Calculator;

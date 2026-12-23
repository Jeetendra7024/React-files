import { useState } from "react";

export const DynamicStyle = () => {
  const [cardStyle, setcardStyle] = useState({
    border: "1px solid black",
    width: "200px",
    boxShadow: "1px 2px 3px 1px blue",
    margin: "10px",
    padding: "10px",
  });

  const [textColor, settextColor] = useState("black");

  const [grid, setGrid] = useState(false);

  const updateTheme = (bgcolor, textColor) => {
    setcardStyle({ ...cardStyle, backgroundColor: bgcolor });
    settextColor(bgcolor);
  };

  return (
    <>
      <button onClick={() => updateTheme("grey", "red")}>Grey Theme</button>

      <br />
      <br />
      <br />

      <button onClick={() => updateTheme("white", "black")}>
        Default Theme
      </button>

      <br />
      <br />
      <br />

      <button onClick={() => setGrid(!grid)}>Toggle Grid</button>

      {/* main container */}
      <div style={{ display: grid ? "flex" : "block", flexWrap: "wrap" }}>
        {/* card */}
        <div style={{ ...cardStyle, color: textColor }}>
          <h2>Dynamic Card</h2>
          <p>This is a style Card</p>
        </div>
        <div style={{ ...cardStyle, color: textColor }}>
          <h2>Dynamic Card</h2>
          <p>This is a style Card</p>
        </div>
      </div>
    </>
  );
};

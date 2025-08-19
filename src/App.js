import React from "react";
import HeatMap from "react-heatmap-grid";

function App() {
  // Example data for the heatmap
  const xLabels = new Array(24).fill(0).map((_, i) => `${i}`);
  const yLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const data = new Array(yLabels.length)
    .fill(0)
    .map(() =>
      new Array(xLabels.length).fill(0).map(() => Math.floor(Math.random() * 10))
    );

  return (
    <div style={{ fontSize: "13px" }}>
      <h2 style={{ textAlign: "center" }}>React Heatmap Demo</h2>
      <HeatMap
        xLabels={xLabels}
        yLabels={yLabels}
        data={data}
        background={"#ddd"}
        height={30}
        squares
      />
    </div>
  );
}

export default App;

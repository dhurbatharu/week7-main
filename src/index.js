import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import reportWebVitals from "./reportWebVitals";

import MoodWeatherWidget from "./MoodWeatherWidget";
// import EmojiCounter from "./EmojiCounter";
// import Hook_ControlledButtonState from "./Counter";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <MoodWeatherWidget pic="Sunny" />
    <MoodWeatherWidget pic="Rainy" />
    <MoodWeatherWidget pic="Cloudy" />
  </React.StrictMode>
);

reportWebVitals();

import ReactDOM from "react-dom/client";

import { StrictMode, useState } from "react";
import StarRating from "./StarRating";
// import "./index.css";
// import App from "./App";
function Test() {
  const [movieRating, setMovieRating] = useState(0);
  return (
    <div>
      <StarRating maxRating={10} color="blue" onSetRating={setMovieRating} />;
      <p>This movies was rated {movieRating} stars</p>
    </div>
  );
}
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <StrictMode>
    {/* <App />
     */}
    <StarRating maxRating={5} />
    <StarRating
      maxRating={4}
      message={["terriable", "good", "amazing", "nice"]}
    />

    <StarRating size={24} color="red" className="test" defaultRating={3} />
    <Test />
  </StrictMode>
);

import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

import Header from "../Components/Header";
import Exploremenu from "../Components/Exploremenu";
import FoodDisplay from "../Components/FoodDisplay";
import Appdownload from "../Components/Appdownload";

function Home({ openPopup }) {
  const [category, setCategory] = useState("All");
  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollTo === "app-download") {
      const section = document.getElementById("app-download");
      section?.scrollIntoView({ behavior: "smooth" });
    }
  }, [location]);

  return (
    <div>
      <Header openPopup={openPopup} />

      <Exploremenu category={category} setCategory={setCategory} />

      <FoodDisplay category={category} />

      <div id="app-download" className="mt-10">
        <Appdownload />
      </div>
    </div>
  );
}

export default Home;

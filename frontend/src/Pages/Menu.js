import React, { useState } from "react";
import Exploremenu from "../Components/Exploremenu";
import FoodDisplay from "../Components/FoodDisplay";

function MenuPage() {
  const [category, setCategory] = useState("All");

  return (
    <div className="pt-20"> {/* Moves page content down below navbar */}
      <Exploremenu category={category} setCategory={setCategory} />
      <FoodDisplay category={category} />
    </div>
  );
}

export default MenuPage;

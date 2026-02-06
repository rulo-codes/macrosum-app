  export function formatDataToString(nutrition) {
  const labels = {
    calories: "Calories",
    fat: "Fat",
    carbohydrate: "Carbs",
    protein: "Protein",
  };


  const units = {
    calories: "kcal",
    fat: "g",
    carbohydrate: "g",
    protein: "g",
  };


  const parts = Object.entries(nutrition).map(([key, value]) => {
    const label = labels[key] ?? key;
    const unit = units[key] ?? "";
    return `${label}: ${Number(value).toFixed(2)}${unit}`;
  });

  return parts.join(" | ");
  }

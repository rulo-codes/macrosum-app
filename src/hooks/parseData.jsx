  export function parseData(text) {

    const caloriesMatch = text.match(/Calories:\s*([\d.]+)/i);
    const fatMatch      = text.match(/Fat:\s*([\d.]+)/i);
    const carbsMatch    = text.match(/Carbs:\s*([\d.]+)/i);
    const proteinMatch  = text.match(/Protein:\s*([\d.]+)/i);


    return {
      calories: caloriesMatch ? Number(caloriesMatch[1]) : null,
      fat:      fatMatch      ? Number(fatMatch[1]) : null,
      carbs:    carbsMatch    ? Number(carbsMatch[1]) : null,
      protein:  proteinMatch  ? Number(proteinMatch[1]) : null,
    };
  }
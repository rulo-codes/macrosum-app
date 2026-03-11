export function getTDEE(){

    let formData = JSON.parse(sessionStorage.getItem("user_data")) || [];

    let bmr;
      if (formData.gender === 'male') {
        bmr = 10 * formData.weight + 6.25 * formData.height - 5 * formData.age + 5;
      } else {
        bmr = 10 * formData.weight + 6.25 * formData.height - 5 * formData.age - 161;
      }

      const tdee = bmr * formData.activity;

      return Math.round(tdee);
}
// script.js
function calculateBMI() {
  const height = parseFloat(document.getElementById('height').value);
  const weight = parseFloat(document.getElementById('weight').value);
  const result = document.getElementById('result');

  if (!height || !weight || height <= 0 || weight <= 0) {
    result.innerHTML = "Please enter valid height and weight.";
    return;
  }

  const heightInMeters = height / 100;
  const bmi = weight / (heightInMeters ** 2);
  const bmiRounded = bmi.toFixed(2);

  let category = "";

  if (bmi < 18.5) {
    category = "Underweight";
  } else if (bmi < 24.9) {
    category = "Normal weight";
  } else if (bmi < 29.9) {
    category = "Overweight";
  } else {
    category = "Obese";
  }

  result.innerHTML = `Your BMI is <strong>${bmiRounded}</strong> (${category})`;
}

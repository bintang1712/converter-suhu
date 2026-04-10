const temperatureInput = document.getElementById("temperature");
const fromUnitSelect = document.getElementById("fromUnit");
const toUnitSelect = document.getElementById("toUnit");
const convertBtn = document.getElementById("convertBtn");
const result = document.getElementById("result");

const units = [
  { value: "celsius", label: "Celcius" },
  { value: "fahrenheit", label: "Fahrenheit" },
  { value: "kelvin", label: "Kelvin" },
  { value: "reamur", label: "Reamur" }
];

// Saat pilih satuan asal
fromUnitSelect.addEventListener("change", function () {
  updateToUnitOptions(this.value);
});

// Tombol konversi
convertBtn.addEventListener("click", function () {
  convertTemperature();
});

function updateToUnitOptions(fromUnit) {
  toUnitSelect.innerHTML = '<option value="">-- Ke --</option>';

  const filteredUnits = units.filter(unit => unit.value !== fromUnit);

  filteredUnits.forEach(unit => {
    const option = document.createElement("option");
    option.value = unit.value;
    option.textContent = unit.label;
    toUnitSelect.appendChild(option);
  });

  toUnitSelect.disabled = false;
}

function convertTemperature() {
  const value = parseFloat(temperatureInput.value);
  const fromUnit = fromUnitSelect.value;
  const toUnit = toUnitSelect.value;

  if (isNaN(value)) {
    result.textContent = "Masukkan angka terlebih dahulu!";
    return;
  }

  if (!fromUnit || !toUnit) {
    result.textContent = "Pilih satuan lengkap!";
    return;
  }

  let celsius;

  switch (fromUnit) {
    case "celsius":
      celsius = value;
      break;
    case "fahrenheit":
      celsius = (value - 32) * 5 / 9;
      break;
    case "kelvin":
      celsius = value - 273.15;
      break;
    case "reamur":
      celsius = value * 5 / 4;
      break;
  }

  let finalResult;

  switch (toUnit) {
    case "celsius":
      finalResult = celsius;
      break;
    case "fahrenheit":
      finalResult = (celsius * 9 / 5) + 32;
      break;
    case "kelvin":
      finalResult = celsius + 273.15;
      break;
    case "reamur":
      finalResult = celsius * 4 / 5;
      break;
  }

  const fromLabel = getUnitLabel(fromUnit);
  const toLabel = getUnitLabel(toUnit);

  result.textContent = `${value} ${fromLabel} = ${finalResult.toFixed(2)} ${toLabel}`;
}

function getUnitLabel(unitValue) {
  const unit = units.find(u => u.value === unitValue);
  return unit ? unit.label : "";
}
const ctx = document.getElementById("vegasWeatherChart").getContext("2d");
const toggleUnitBtn = document.getElementById("toggleUnitBtn");
const hottestStat = document.getElementById("hottestStat");
const coolestStat = document.getElementById("coolestStat");

const months = new Array(
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
);

const highsF = new Array(58, 63, 71, 79, 89, 100, 104, 102, 94, 80, 66, 57);
const lowsF  = new Array(39, 43, 49, 56, 65, 75, 81, 79, 71, 58, 46, 39);

let isFahrenheit = true;

function toCelsius(arr) {
  return arr.map(temp => Math.round(((temp - 32) * 5) / 9));
}

const weatherChart = new Chart(ctx, {
  type: "bar",
  data: {
    labels: months,
    datasets: [
      {
        label: "Average High (°F)",
        data: highsF,
        backgroundColor: "rgba(217, 83, 38, 0.8)",
        borderColor: "#b84315",
        borderWidth: 1,
        borderRadius: 6
      },
      {
        label: "Average Low (°F)",
        data: lowsF,
        type: "line",
        borderColor: "#2e7d32",
        backgroundColor: "#2e7d32",
        borderWidth: 3,
        pointRadius: 4,
        tension: 0.3
      }
    ]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        position: "top"
      }
    },
    scales: {
      y: {
        beginAtZero: false,
        title: {
          display: true,
          text: "Temperature (°F)"
        }
      }
    }
  }
});

// Toggle between Fahrenheit and Celsius
toggleUnitBtn.addEventListener("click", () => {
  isFahrenheit = !isFahrenheit;

  if (isFahrenheit) {
    weatherChart.data.datasets[0].data = highsF;
    weatherChart.data.datasets[0].label = "Average High (°F)";
    weatherChart.data.datasets[1].data = lowsF;
    weatherChart.data.datasets[1].label = "Average Low (°F)";
    weatherChart.options.scales.y.title.text = "Temperature (°F)";
    toggleUnitBtn.textContent = "Switch to Celsius (°C)";
    hottestStat.textContent = "July (104°F)";
    coolestStat.textContent = "December (39°F)";
  } else {
    weatherChart.data.datasets[0].data = toCelsius(highsF);
    weatherChart.data.datasets[0].label = "Average High (°C)";
    weatherChart.data.datasets[1].data = toCelsius(lowsF);
    weatherChart.data.datasets[1].label = "Average Low (°C)";
    weatherChart.options.scales.y.title.text = "Temperature (°C)";
    toggleUnitBtn.textContent = "Switch to Fahrenheit (°F)";
    hottestStat.textContent = "July (40°C)";
    coolestStat.textContent = "December (4°C)";
  }

  weatherChart.update();
});

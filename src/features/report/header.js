import Chart from '../../vendor/chart.min.js';

export function headerChart(data) {
  return new Chart(data.length > 0 ? data : null);
}

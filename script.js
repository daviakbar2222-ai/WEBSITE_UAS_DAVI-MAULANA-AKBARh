
const salesChart = new Chart(
  document.getElementById('salesChart'),
  {
    type: 'line',
    data: {
      labels: [
        'Sen, 7', 'Sel, 8', 'Rab, 9',
        'Kam, 10', 'Jum, 11', 'Sab, 12', 'Min, 13'
      ],
      datasets: [{
        label: 'Pendapatan',
        data: [45000, 25000, 110000, 18000, 38000, 28000, 2200000],
        borderColor: '#35c6ff',
        backgroundColor: '#35c6ff30',
        fill: true,
        tension: 0.4
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false }
      },
      scales: {
        x: { ticks: { color: '#ffffff' } },
        y: { ticks: { color: '#ffffff' } }
      }
    }
  }
);

new Chart(
  document.getElementById('categoryChart'),
  {
    type: 'doughnut',
    data: {
      labels: ['Buku', 'Alat Tulis', 'Perlengkapan', 'Kertas'],
      datasets: [{
        data: [8, 42, 42, 8],
        backgroundColor: [
          '#3686f5',
          '#8b5cf6',
          '#20c9df',
          '#ad88ff'
        ],
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          labels: { color: '#ffffff' }
        }
      }
    }
  }
);

function changeChart(period) {
  if (period === 'daily') {
    salesChart.data.labels = [
      'Sen, 7', 'Sel, 8', 'Rab, 9',
      'Kam, 10', 'Jum, 11', 'Sab, 12', 'Min, 13'
    ];
    salesChart.data.datasets[0].data =
      [45000, 25000, 110000, 18000, 38000, 28000, 2200000];
  } else {
    salesChart.data.labels =
      ['Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    salesChart.data.datasets[0].data =
      [450000, 720000, 580000, 1100000, 850000, 3070500];
  }

  salesChart.update();
}

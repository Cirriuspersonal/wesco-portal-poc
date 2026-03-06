// =============================================================================
// WESCO Customer Portal POC — Chart.js Configurations
// Dashboard visualizations using Chart.js
// =============================================================================

// ─── Color Palette ──────────────────────────────────────────────────────────
const CHART_COLORS = {
  navy: '#004684',
  navyLight: 'rgba(0, 70, 132, 0.7)',
  navyBg: 'rgba(0, 70, 132, 0.1)',
  green: '#00AA13',
  greenLight: 'rgba(0, 170, 19, 0.7)',
  greenBg: 'rgba(0, 170, 19, 0.1)',
  amber: '#f59e0b',
  amberLight: 'rgba(245, 158, 11, 0.7)',
  purple: '#8b5cf6',
  red: '#ef4444',
  gray: '#9ca3af',
  grayLight: '#e5e7eb'
};

// ─── Chart.js Global Defaults ───────────────────────────────────────────────
Chart.defaults.font.family = "'Inter', -apple-system, BlinkMacSystemFont, sans-serif";
Chart.defaults.font.size = 12;
Chart.defaults.color = '#6b7280';
Chart.defaults.plugins.legend.labels.usePointStyle = true;
Chart.defaults.plugins.legend.labels.padding = 16;

// ─── Project Status Donut ───────────────────────────────────────────────────
function createProjectStatusDonut(canvasId) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;

  const statusCounts = {
    'In Progress': WESCO_DATA.operations.filter(o => o.status === 'In Progress').length,
    'Planning': WESCO_DATA.operations.filter(o => o.status === 'Planning').length,
    'Complete': WESCO_DATA.operations.filter(o => o.status === 'Complete').length
  };

  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: Object.keys(statusCounts),
      datasets: [{
        data: Object.values(statusCounts),
        backgroundColor: [CHART_COLORS.navy, CHART_COLORS.amber, CHART_COLORS.green],
        borderWidth: 0,
        hoverOffset: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '70%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: { padding: 20 }
        },
        tooltip: {
          backgroundColor: '#1a1a2e',
          titleFont: { weight: '600' },
          padding: 12,
          cornerRadius: 8,
          callbacks: {
            label: function(ctx) {
              const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
              const pct = Math.round(ctx.raw / total * 100);
              return ` ${ctx.label}: ${ctx.raw} projects (${pct}%)`;
            }
          }
        }
      }
    },
    plugins: [{
      id: 'centerText',
      afterDraw(chart) {
        const { width, height, ctx } = chart;
        const total = chart.data.datasets[0].data.reduce((a, b) => a + b, 0);
        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        ctx.font = "800 28px 'Inter', sans-serif";
        ctx.fillStyle = '#1a1a2e';
        ctx.fillText(total, width / 2, height / 2 - 10);

        ctx.font = "500 12px 'Inter', sans-serif";
        ctx.fillStyle = '#6b7280';
        ctx.fillText('Total Projects', width / 2, height / 2 + 14);

        ctx.restore();
      }
    }]
  });
}

// ─── Budget vs Spend by Region ──────────────────────────────────────────────
function createBudgetChart(canvasId) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;

  const ops = WESCO_DATA.operations;
  const labels = ops.map(o => o.region);
  const budgets = ops.map(o => o.budget);
  const spends = ops.map(o => o.incurred);

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [
        {
          label: 'Budget',
          data: budgets,
          backgroundColor: CHART_COLORS.navyBg,
          borderColor: CHART_COLORS.navy,
          borderWidth: 2,
          borderRadius: 6,
          barPercentage: 0.7
        },
        {
          label: 'Incurred',
          data: spends,
          backgroundColor: CHART_COLORS.greenBg,
          borderColor: CHART_COLORS.green,
          borderWidth: 2,
          borderRadius: 6,
          barPercentage: 0.7
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { intersect: false, mode: 'index' },
      scales: {
        x: {
          grid: { display: false },
          ticks: { font: { weight: '500' } }
        },
        y: {
          grid: { color: '#f3f4f6' },
          ticks: {
            callback: v => '$' + (v / 1000000).toFixed(1) + 'M',
            font: { weight: '500' }
          }
        }
      },
      plugins: {
        legend: { position: 'top' },
        tooltip: {
          backgroundColor: '#1a1a2e',
          padding: 12,
          cornerRadius: 8,
          callbacks: {
            label: ctx => ` ${ctx.dataset.label}: $${(ctx.raw / 1000000).toFixed(2)}M`
          }
        }
      }
    }
  });
}

// ─── Completion Progress by Region ──────────────────────────────────────────
function createCompletionChart(canvasId) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;

  const ops = WESCO_DATA.operations;

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ops.map(o => o.region),
      datasets: [{
        label: '% Complete',
        data: ops.map(o => o.percentComplete),
        backgroundColor: ops.map(o => {
          if (o.percentComplete >= 80) return CHART_COLORS.green;
          if (o.percentComplete >= 50) return CHART_COLORS.navy;
          if (o.percentComplete >= 20) return CHART_COLORS.amber;
          return CHART_COLORS.grayLight;
        }),
        borderRadius: 6,
        barPercentage: 0.6
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          max: 100,
          grid: { color: '#f3f4f6' },
          ticks: { callback: v => v + '%' }
        },
        y: {
          grid: { display: false },
          ticks: { font: { weight: '500' } }
        }
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#1a1a2e',
          padding: 12,
          cornerRadius: 8,
          callbacks: {
            label: ctx => ` ${ctx.raw}% Complete`
          }
        }
      }
    }
  });
}

// ─── Work Order Status Donut ────────────────────────────────────────────────
function createWorkOrderDonut(canvasId) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;

  const wos = WESCO_DATA.workOrders;
  const statusCounts = {
    'In Progress': wos.filter(w => w.status === 'In Progress').length,
    'Open': wos.filter(w => w.status === 'Open').length,
    'Complete': wos.filter(w => w.status === 'Complete').length
  };

  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: Object.keys(statusCounts),
      datasets: [{
        data: Object.values(statusCounts),
        backgroundColor: [CHART_COLORS.navy, CHART_COLORS.amber, CHART_COLORS.green],
        borderWidth: 0,
        hoverOffset: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '68%',
      plugins: {
        legend: { position: 'bottom', labels: { padding: 16 } },
        tooltip: {
          backgroundColor: '#1a1a2e',
          padding: 12,
          cornerRadius: 8
        }
      }
    }
  });
}

// ─── Monthly Spend Trend Line ───────────────────────────────────────────────
function createSpendTrendChart(canvasId) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;

  const months = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  const planned = [450000, 680000, 920000, 1100000, 1350000, 1600000, 1900000, 2200000, 2500000];
  const actual = [420000, 650000, 880000, 1050000, 1280000, 1520000, null, null, null];

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: months,
      datasets: [
        {
          label: 'Planned Spend',
          data: planned,
          borderColor: CHART_COLORS.navy,
          backgroundColor: CHART_COLORS.navyBg,
          borderWidth: 2,
          borderDash: [6, 4],
          fill: false,
          tension: 0.3,
          pointRadius: 4,
          pointHoverRadius: 6
        },
        {
          label: 'Actual Spend',
          data: actual,
          borderColor: CHART_COLORS.green,
          backgroundColor: CHART_COLORS.greenBg,
          borderWidth: 2.5,
          fill: true,
          tension: 0.3,
          pointRadius: 5,
          pointHoverRadius: 7,
          pointBackgroundColor: CHART_COLORS.green
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { intersect: false, mode: 'index' },
      scales: {
        x: { grid: { display: false } },
        y: {
          grid: { color: '#f3f4f6' },
          ticks: {
            callback: v => '$' + (v / 1000000).toFixed(1) + 'M'
          }
        }
      },
      plugins: {
        legend: { position: 'top' },
        tooltip: {
          backgroundColor: '#1a1a2e',
          padding: 12,
          cornerRadius: 8,
          callbacks: {
            label: ctx => ` ${ctx.dataset.label}: $${(ctx.raw / 1000).toFixed(0)}K`
          }
        }
      }
    }
  });
}

// ─── Installation Progress Chart ────────────────────────────────────────────
function createInstallProgressChart(canvasId) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;

  const ops = WESCO_DATA.operations.filter(o => o.totalExpectedQty > 0);

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ops.map(o => o.region),
      datasets: [
        {
          label: 'Installed',
          data: ops.map(o => o.totalInstalledQty),
          backgroundColor: CHART_COLORS.green,
          borderRadius: 4,
          barPercentage: 0.6
        },
        {
          label: 'Remaining',
          data: ops.map(o => o.totalExpectedQty - o.totalInstalledQty),
          backgroundColor: CHART_COLORS.grayLight,
          borderRadius: 4,
          barPercentage: 0.6
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          stacked: true,
          grid: { display: false },
          ticks: { font: { weight: '500' } }
        },
        y: {
          stacked: true,
          grid: { color: '#f3f4f6' },
          title: { display: true, text: 'Fixtures', font: { weight: '600' } }
        }
      },
      plugins: {
        legend: { position: 'top' },
        tooltip: {
          backgroundColor: '#1a1a2e',
          padding: 12,
          cornerRadius: 8
        }
      }
    }
  });
}

// ─── Invoice Status Summary ─────────────────────────────────────────────────
function createInvoiceChart(canvasId) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;

  const invoices = WESCO_DATA.invoices;
  const paid = invoices.filter(i => i.status === 'Paid').reduce((s, i) => s + i.amount, 0);
  const pending = invoices.filter(i => i.status === 'Pending').reduce((s, i) => s + i.amount, 0);
  const overdue = invoices.filter(i => i.status === 'Overdue').reduce((s, i) => s + i.amount, 0);

  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Paid', 'Pending', 'Overdue'],
      datasets: [{
        data: [paid, pending, overdue],
        backgroundColor: [CHART_COLORS.green, CHART_COLORS.amber, CHART_COLORS.red],
        borderWidth: 0,
        hoverOffset: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '65%',
      plugins: {
        legend: { position: 'bottom', labels: { padding: 16 } },
        tooltip: {
          backgroundColor: '#1a1a2e',
          padding: 12,
          cornerRadius: 8,
          callbacks: {
            label: ctx => ` ${ctx.label}: $${(ctx.raw / 1000).toFixed(0)}K`
          }
        }
      }
    }
  });
}

// ─── Energy Savings Gauge (for detail page) ─────────────────────────────────
function createEnergySavingsGauge(canvasId, savingsPercent) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;

  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Savings', 'Remaining'],
      datasets: [{
        data: [savingsPercent, 100 - savingsPercent],
        backgroundColor: [CHART_COLORS.green, CHART_COLORS.grayLight],
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '78%',
      rotation: -90,
      circumference: 180,
      plugins: {
        legend: { display: false },
        tooltip: { enabled: false }
      }
    },
    plugins: [{
      id: 'gaugeText',
      afterDraw(chart) {
        const { width, height, ctx } = chart;
        ctx.save();
        ctx.textAlign = 'center';

        ctx.font = "800 32px 'Inter', sans-serif";
        ctx.fillStyle = CHART_COLORS.green;
        ctx.fillText(savingsPercent + '%', width / 2, height / 2 + 10);

        ctx.font = "500 12px 'Inter', sans-serif";
        ctx.fillStyle = '#6b7280';
        ctx.fillText('Energy Savings', width / 2, height / 2 + 30);

        ctx.restore();
      }
    }]
  });
}

// ─── Site Completion Map (simplified) ───────────────────────────────────────
function createSiteCompletionChart(canvasId) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;

  const ops = WESCO_DATA.operations;

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ops.map(o => o.region),
      datasets: [
        {
          label: 'Completed Sites',
          data: ops.map(o => o.completedSites),
          backgroundColor: CHART_COLORS.green,
          borderRadius: 4,
          barPercentage: 0.5
        },
        {
          label: 'Remaining Sites',
          data: ops.map(o => o.siteCount - o.completedSites),
          backgroundColor: CHART_COLORS.grayLight,
          borderRadius: 4,
          barPercentage: 0.5
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          stacked: true,
          grid: { display: false }
        },
        y: {
          stacked: true,
          grid: { color: '#f3f4f6' },
          title: { display: true, text: 'Sites', font: { weight: '600' } }
        }
      },
      plugins: {
        legend: { position: 'top' },
        tooltip: {
          backgroundColor: '#1a1a2e',
          padding: 12,
          cornerRadius: 8
        }
      }
    }
  });
}

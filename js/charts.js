/* 
  CHOTA Forecasting - Analytics & Charting Module
  Uses Chart.js to render animated climate trend lines and bars, supporting theme switching.
*/

const CHOTA_Charts = {
  chartInstance: null,
  hourlyData: [],
  weeklyData: [],
  themeDark: true,

  init: function(hourly, weekly, isDark) {
    this.hourlyData = hourly || [];
    this.weeklyData = weekly || [];
    this.themeDark = isDark;
    
    // Draw default chart (Hourly Temperature)
    this.drawHourlyTempChart();
  },

  updateTheme: function(isDark) {
    this.themeDark = isDark;
    if (this.chartInstance) {
      // Re-draw active chart with updated theme settings
      const activeBtn = document.querySelector('.chart-btn.active');
      const chartType = activeBtn ? activeBtn.dataset.chart : 'hourly-temp';
      this.draw(chartType);
    }
  },

  draw: function(type) {
    switch(type) {
      case 'hourly-temp':
        this.drawHourlyTempChart();
        break;
      case 'weekly-temp':
        this.drawWeeklyTempChart();
        break;
      case 'humidity-wind':
        this.drawHumidityWindChart();
        break;
      case 'pressure':
        this.drawPressureChart();
        break;
      default:
        this.drawHourlyTempChart();
    }
  },

  getThemeColors: function() {
    return {
      gridColor: this.themeDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)',
      textColor: this.themeDark ? '#94a3b8' : '#475569',
      accentColor: this.themeDark ? '#38bdf8' : '#0284c7',
      accentGlow: this.themeDark ? 'rgba(56, 189, 248, 0.25)' : 'rgba(2, 132, 199, 0.15)',
      yellowColor: '#f59e0b',
      roseColor: '#f43f5e'
    };
  },

  destroyChart: function() {
    if (this.chartInstance) {
      this.chartInstance.destroy();
      this.chartInstance = null;
    }
  },

  /**
   * Chart 1: 24-Hour Temperature vs Precipitation Probability
   */
  drawHourlyTempChart: function() {
    this.destroyChart();
    const ctx = document.getElementById('weather-trend-chart');
    if (!ctx) return;

    const colors = this.getThemeColors();
    // Sample every 2 hours to fit mobile/desktop nicely
    const filteredHours = this.hourlyData.filter((_, idx) => idx % 2 === 0);
    const labels = filteredHours.map(h => {
      const parts = h.time.split(' ')[1].split(':');
      return `${parts[0]}:${parts[1]}`;
    });
    const temps = filteredHours.map(h => h.temp_c);
    const rainChances = filteredHours.map(h => h.chance_of_rain);

    this.chartInstance = new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Temp (°C)',
            data: temps,
            borderColor: colors.accentColor,
            backgroundColor: colors.accentGlow,
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            yAxisID: 'y'
          },
          {
            label: 'Rain Chance (%)',
            data: rainChances,
            borderColor: 'rgba(56, 189, 248, 0.4)',
            backgroundColor: 'rgba(56, 189, 248, 0.05)',
            borderWidth: 2,
            borderDash: [5, 5],
            fill: false,
            tension: 0.4,
            yAxisID: 'y1'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: { color: colors.textColor, font: { family: 'Poppins' } }
          },
          tooltip: {
            mode: 'index',
            intersect: false
          }
        },
        scales: {
          x: {
            grid: { color: colors.gridColor },
            ticks: { color: colors.textColor, font: { family: 'Poppins', size: 10 } }
          },
          y: {
            position: 'left',
            grid: { color: colors.gridColor },
            ticks: { color: colors.textColor, font: { family: 'Poppins' } },
            title: { display: true, text: 'Temperature (°C)', color: colors.textColor }
          },
          y1: {
            position: 'right',
            grid: { drawOnChartArea: false },
            ticks: { color: colors.textColor, font: { family: 'Poppins' } },
            title: { display: true, text: 'Precipitation %', color: colors.textColor },
            min: 0,
            max: 100
          }
        }
      }
    });
  },

  /**
   * Chart 2: 7-Day Min vs Max Temperature bars
   */
  drawWeeklyTempChart: function() {
    this.destroyChart();
    const ctx = document.getElementById('weather-trend-chart');
    if (!ctx) return;

    const colors = this.getThemeColors();
    const labels = this.weeklyData.map(d => {
      const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      return days[new Date(d.date).getDay()];
    });
    const maxTemps = this.weeklyData.map(d => d.day.maxtemp_c);
    const minTemps = this.weeklyData.map(d => d.day.mintemp_c);

    this.chartInstance = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Max Temp (°C)',
            data: maxTemps,
            backgroundColor: colors.roseColor,
            borderRadius: 6,
            borderWidth: 0
          },
          {
            label: 'Min Temp (°C)',
            data: minTemps,
            backgroundColor: colors.accentColor,
            borderRadius: 6,
            borderWidth: 0
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: { color: colors.textColor, font: { family: 'Poppins' } }
          }
        },
        scales: {
          x: {
            grid: { color: colors.gridColor },
            ticks: { color: colors.textColor, font: { family: 'Poppins' } }
          },
          y: {
            grid: { color: colors.gridColor },
            ticks: { color: colors.textColor, font: { family: 'Poppins' } },
            title: { display: true, text: 'Temperature (°C)', color: colors.textColor }
          }
        }
      }
    });
  },

  /**
   * Chart 3: Humidity and Wind Speed trends
   */
  drawHumidityWindChart: function() {
    this.destroyChart();
    const ctx = document.getElementById('weather-trend-chart');
    if (!ctx) return;

    const colors = this.getThemeColors();
    // Sample every 2 hours
    const filteredHours = this.hourlyData.filter((_, idx) => idx % 2 === 0);
    const labels = filteredHours.map(h => {
      const parts = h.time.split(' ')[1].split(':');
      return `${parts[0]}:${parts[1]}`;
    });
    const humidities = filteredHours.map(h => h.humidity);
    const windSpeeds = filteredHours.map(h => h.wind_kph);

    this.chartInstance = new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Humidity (%)',
            data: humidities,
            borderColor: colors.yellowColor,
            backgroundColor: 'rgba(245, 158, 11, 0.1)',
            borderWidth: 3,
            tension: 0.4,
            yAxisID: 'y'
          },
          {
            label: 'Wind Speed (km/h)',
            data: windSpeeds,
            borderColor: colors.accentColor,
            backgroundColor: colors.accentGlow,
            borderWidth: 2,
            tension: 0.4,
            yAxisID: 'y1'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: { color: colors.textColor, font: { family: 'Poppins' } }
          }
        },
        scales: {
          x: {
            grid: { color: colors.gridColor },
            ticks: { color: colors.textColor, font: { family: 'Poppins' } }
          },
          y: {
            position: 'left',
            grid: { color: colors.gridColor },
            ticks: { color: colors.textColor, font: { family: 'Poppins' } },
            title: { display: true, text: 'Humidity (%)', color: colors.textColor },
            min: 0,
            max: 100
          },
          y1: {
            position: 'right',
            grid: { drawOnChartArea: false },
            ticks: { color: colors.textColor, font: { family: 'Poppins' } },
            title: { display: true, text: 'Wind Speed (km/h)', color: colors.textColor }
          }
        }
      }
    });
  },

  /**
   * Chart 4: Air Pressure curve
   */
  drawPressureChart: function() {
    this.destroyChart();
    const ctx = document.getElementById('weather-trend-chart');
    if (!ctx) return;

    const colors = this.getThemeColors();
    const filteredHours = this.hourlyData.filter((_, idx) => idx % 2 === 0);
    const labels = filteredHours.map(h => {
      const parts = h.time.split(' ')[1].split(':');
      return `${parts[0]}:${parts[1]}`;
    });
    const pressures = filteredHours.map(h => h.pressure_mb);

    this.chartInstance = new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Pressure (mb)',
            data: pressures,
            borderColor: '#34d399', // Success green
            backgroundColor: 'rgba(52, 211, 153, 0.1)',
            borderWidth: 3,
            fill: true,
            tension: 0.3
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: { color: colors.textColor, font: { family: 'Poppins' } }
          }
        },
        scales: {
          x: {
            grid: { color: colors.gridColor },
            ticks: { color: colors.textColor, font: { family: 'Poppins' } }
          },
          y: {
            grid: { color: colors.gridColor },
            ticks: { color: colors.textColor, font: { family: 'Poppins' } },
            title: { display: true, text: 'Barometric Pressure (mb)', color: colors.textColor }
          }
        }
      }
    });
  }
};

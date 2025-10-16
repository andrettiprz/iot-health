// IoT Health Dashboard - JavaScript
class IoTHealthDashboard {
    constructor() {
        this.chart = null;
        this.sensorData = {
            temperature: 22.5,
            humidity: 45,
            pm25: 15,
            pm10: 25,
            co2: 450,
            voc: 120,
            dust: 0.8
        };
        this.historicalData = [];
        this.alerts = [];
        this.isConnected = true;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.generateHistoricalData();
        this.initializeChart();
        this.startDataSimulation();
        this.updateLastUpdateTime();
        this.checkAirQuality();
        this.hideLoading();
    }

    setupEventListeners() {
        // Chart period buttons
        document.querySelectorAll('.chart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.chart-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.updateChartPeriod(e.target.dataset.period);
            });
        });
    }

    generateHistoricalData() {
        const now = new Date();
        const data = [];
        
        // Generate 24 hours of data
        for (let i = 23; i >= 0; i--) {
            const time = new Date(now.getTime() - (i * 60 * 60 * 1000));
            data.push({
                time: time,
                temperature: 20 + Math.random() * 8,
                humidity: 40 + Math.random() * 20,
                pm25: 10 + Math.random() * 20,
                pm10: 15 + Math.random() * 30,
                co2: 400 + Math.random() * 200,
                voc: 100 + Math.random() * 100,
                dust: 0.5 + Math.random() * 1.5
            });
        }
        
        this.historicalData = data;
    }

    initializeChart() {
        const ctx = document.getElementById('airQualityChart').getContext('2d');
        
        this.chart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: this.historicalData.map(d => this.formatTime(d.time)),
                datasets: [
                    {
                        label: 'PM2.5 (μg/m³)',
                        data: this.historicalData.map(d => d.pm25),
                        borderColor: '#ef4444',
                        backgroundColor: 'rgba(239, 68, 68, 0.1)',
                        tension: 0.4,
                        yAxisID: 'y'
                    },
                    {
                        label: 'PM10 (μg/m³)',
                        data: this.historicalData.map(d => d.pm10),
                        borderColor: '#f59e0b',
                        backgroundColor: 'rgba(245, 158, 11, 0.1)',
                        tension: 0.4,
                        yAxisID: 'y'
                    },
                    {
                        label: 'CO₂ (ppm)',
                        data: this.historicalData.map(d => d.co2),
                        borderColor: '#3b82f6',
                        backgroundColor: 'rgba(59, 130, 246, 0.1)',
                        tension: 0.4,
                        yAxisID: 'y1'
                    },
                    {
                        label: 'Temperatura (°C)',
                        data: this.historicalData.map(d => d.temperature),
                        borderColor: '#10b981',
                        backgroundColor: 'rgba(16, 185, 129, 0.1)',
                        tension: 0.4,
                        yAxisID: 'y2'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            usePointStyle: true,
                            padding: 5,
                            font: {
                                size: 8
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        },
                        ticks: {
                            font: {
                                size: 7
                            }
                        }
                    },
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        title: {
                            display: true,
                            text: 'PM (μg/m³)',
                            font: {
                                size: 8
                            }
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        },
                        ticks: {
                            font: {
                                size: 7
                            }
                        }
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        title: {
                            display: true,
                            text: 'CO₂ (ppm)',
                            font: {
                                size: 8
                            }
                        },
                        grid: {
                            drawOnChartArea: false,
                        },
                        ticks: {
                            font: {
                                size: 7
                            }
                        }
                    },
                    y2: {
                        type: 'linear',
                        display: false
                    }
                },
                interaction: {
                    intersect: false,
                    mode: 'index'
                }
            }
        });
    }

    updateChartPeriod(period) {
        // This would normally fetch data from the server based on the period
        console.log(`Updating chart for period: ${period}`);
    }

    startDataSimulation() {
        setInterval(() => {
            this.simulateSensorData();
            this.updateDashboard();
            this.checkAirQuality();
            this.updateLastUpdateTime();
        }, 5000); // Update every 5 seconds
    }

    simulateSensorData() {
        // Simulate realistic sensor data changes
        this.sensorData.temperature += (Math.random() - 0.5) * 0.5;
        this.sensorData.humidity += (Math.random() - 0.5) * 2;
        this.sensorData.pm25 += (Math.random() - 0.5) * 3;
        this.sensorData.pm10 += (Math.random() - 0.5) * 4;
        this.sensorData.co2 += (Math.random() - 0.5) * 20;
        this.sensorData.voc += (Math.random() - 0.5) * 10;
        this.sensorData.dust += (Math.random() - 0.5) * 0.2;

        // Keep values within realistic ranges
        this.sensorData.temperature = Math.max(15, Math.min(35, this.sensorData.temperature));
        this.sensorData.humidity = Math.max(20, Math.min(80, this.sensorData.humidity));
        this.sensorData.pm25 = Math.max(0, Math.min(100, this.sensorData.pm25));
        this.sensorData.pm10 = Math.max(0, Math.min(150, this.sensorData.pm10));
        this.sensorData.co2 = Math.max(300, Math.min(1000, this.sensorData.co2));
        this.sensorData.voc = Math.max(0, Math.min(500, this.sensorData.voc));
        this.sensorData.dust = Math.max(0, Math.min(5, this.sensorData.dust));
    }

    updateDashboard() {
        // Update sensor values
        document.getElementById('temperature').textContent = this.sensorData.temperature.toFixed(1);
        document.getElementById('humidity').textContent = Math.round(this.sensorData.humidity);
        document.getElementById('pm25').textContent = Math.round(this.sensorData.pm25);
        document.getElementById('pm10').textContent = Math.round(this.sensorData.pm10);
        document.getElementById('co2').textContent = Math.round(this.sensorData.co2);
        document.getElementById('voc').textContent = Math.round(this.sensorData.voc);
        document.getElementById('dust').textContent = this.sensorData.dust.toFixed(1);

        // Update progress bars
        this.updateProgressBar('pm25Progress', this.sensorData.pm25, 50);
        this.updateProgressBar('pm10Progress', this.sensorData.pm10, 75);
        this.updateProgressBar('co2Progress', this.sensorData.co2, 1000);
        this.updateProgressBar('vocProgress', this.sensorData.voc, 300);
        this.updateProgressBar('dustProgress', this.sensorData.dust, 3);

        // Update sensor status indicators
        this.updateSensorStatus('temperature', this.sensorData.temperature, 18, 28);
        this.updateSensorStatus('humidity', this.sensorData.humidity, 30, 60);
        this.updateSensorStatus('pm25', this.sensorData.pm25, 0, 25);
        this.updateSensorStatus('pm10', this.sensorData.pm10, 0, 50);
        this.updateSensorStatus('co2', this.sensorData.co2, 0, 600);
        this.updateSensorStatus('voc', this.sensorData.voc, 0, 200);
        this.updateSensorStatus('dust', this.sensorData.dust, 0, 1.5);
    }

    updateProgressBar(elementId, value, maxValue) {
        const percentage = Math.min((value / maxValue) * 100, 100);
        document.getElementById(elementId).style.width = `${percentage}%`;
    }

    updateSensorStatus(sensorType, value, goodMax, warningMax) {
        const card = document.querySelector(`[id="${sensorType}"]`).closest('.sensor-card');
        const statusElement = card.querySelector('.sensor-status');
        
        if (value <= goodMax) {
            statusElement.className = 'sensor-status good';
            statusElement.innerHTML = '<i class="fas fa-check-circle"></i><span>Bueno</span>';
        } else if (value <= warningMax) {
            statusElement.className = 'sensor-status warning';
            statusElement.innerHTML = '<i class="fas fa-exclamation-triangle"></i><span>Moderado</span>';
        } else {
            statusElement.className = 'sensor-status danger';
            statusElement.innerHTML = '<i class="fas fa-exclamation-circle"></i><span>Alto</span>';
        }
    }

    checkAirQuality() {
        const airQualityScore = this.calculateAirQualityScore();
        const qualityLevel = this.getQualityLevel(airQualityScore);
        
        // Update quality meter
        const meter = document.getElementById('qualityMeter');
        const rotation = (airQualityScore / 100) * 360;
        meter.style.transform = `translateX(-50%) rotate(${rotation}deg)`;
        
        // Update quality status
        document.getElementById('qualityStatus').textContent = qualityLevel.text;
        document.getElementById('qualityStatus').style.color = qualityLevel.color;
        document.getElementById('qualityScore').textContent = Math.round(airQualityScore);
        
        // Update recommendations
        this.updateRecommendations(qualityLevel);
        
        // Check for alerts
        this.checkAlerts();
    }

    calculateAirQualityScore() {
        let score = 100;
        
        // PM2.5 scoring
        if (this.sensorData.pm25 > 25) score -= 20;
        else if (this.sensorData.pm25 > 15) score -= 10;
        
        // PM10 scoring
        if (this.sensorData.pm10 > 50) score -= 20;
        else if (this.sensorData.pm10 > 30) score -= 10;
        
        // CO2 scoring
        if (this.sensorData.co2 > 800) score -= 25;
        else if (this.sensorData.co2 > 600) score -= 15;
        
        // VOC scoring
        if (this.sensorData.voc > 300) score -= 15;
        else if (this.sensorData.voc > 200) score -= 10;
        
        // Temperature scoring
        if (this.sensorData.temperature < 18 || this.sensorData.temperature > 28) score -= 10;
        
        // Humidity scoring
        if (this.sensorData.humidity < 30 || this.sensorData.humidity > 60) score -= 10;
        
        return Math.max(0, score);
    }

    getQualityLevel(score) {
        if (score >= 80) {
            return { text: 'Excelente', color: '#10b981' };
        } else if (score >= 60) {
            return { text: 'Bueno', color: '#3b82f6' };
        } else if (score >= 40) {
            return { text: 'Moderado', color: '#f59e0b' };
        } else {
            return { text: 'Pobre', color: '#ef4444' };
        }
    }

    updateRecommendations(qualityLevel) {
        const recommendationsElement = document.getElementById('recommendations');
        let recommendation = '';
        
        if (qualityLevel.text === 'Excelente') {
            recommendation = 'El aire está en excelente condición. Mantén las ventanas abiertas para ventilación natural.';
        } else if (qualityLevel.text === 'Bueno') {
            recommendation = 'La calidad del aire es buena. Considera ventilar la habitación ocasionalmente.';
        } else if (qualityLevel.text === 'Moderado') {
            recommendation = 'La calidad del aire es moderada. Abre las ventanas y evita usar productos químicos.';
        } else {
            recommendation = 'La calidad del aire es pobre. Ventila inmediatamente y considera usar un purificador de aire.';
        }
        
        recommendationsElement.innerHTML = `
            <i class="fas fa-lightbulb"></i>
            <p>${recommendation}</p>
        `;
    }

    checkAlerts() {
        const alertsContainer = document.getElementById('alertsContainer');
        alertsContainer.innerHTML = '';
        
        // Check for critical alerts
        if (this.sensorData.pm25 > 50) {
            this.addAlert('danger', 'Alerta PM2.5', 'Los niveles de PM2.5 son peligrosos. Ventila inmediatamente.');
        }
        
        if (this.sensorData.co2 > 800) {
            this.addAlert('warning', 'Alerta CO₂', 'Los niveles de CO₂ son altos. Ventila la habitación.');
        }
        
        if (this.sensorData.temperature > 30 || this.sensorData.temperature < 16) {
            this.addAlert('warning', 'Alerta Temperatura', 'La temperatura está fuera del rango óptimo.');
        }
        
        if (this.sensorData.humidity > 70) {
            this.addAlert('warning', 'Alerta Humedad', 'La humedad es muy alta. Considera usar un deshumidificador.');
        }
        
        // If no alerts, show normal status
        if (alertsContainer.children.length === 0) {
            this.addAlert('info', 'Sistema Funcionando Normalmente', 'Todos los sensores están operando dentro de parámetros seguros.');
        }
    }

    addAlert(type, title, message) {
        const alertsContainer = document.getElementById('alertsContainer');
        const alertElement = document.createElement('div');
        alertElement.className = `alert-card ${type}`;
        
        const icon = type === 'danger' ? 'exclamation-circle' : 
                    type === 'warning' ? 'exclamation-triangle' : 'info-circle';
        
        alertElement.innerHTML = `
            <i class="fas fa-${icon}"></i>
            <div class="alert-content">
                <h4>${title}</h4>
                <p>${message}</p>
            </div>
        `;
        
        alertsContainer.appendChild(alertElement);
    }

    updateLastUpdateTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('es-ES', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });
        document.getElementById('lastUpdate').textContent = `Última actualización: ${timeString}`;
    }

    formatTime(date) {
        return date.toLocaleTimeString('es-ES', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });
    }

    hideLoading() {
        setTimeout(() => {
            document.getElementById('loadingOverlay').classList.remove('show');
        }, 2000);
    }

    // Simulate device status updates
    updateDeviceStatus() {
        // Simulate battery drain
        const batteryElement = document.getElementById('batteryLevel');
        let battery = parseInt(batteryElement.textContent);
        if (Math.random() < 0.1) { // 10% chance to decrease battery
            battery = Math.max(20, battery - 1);
            batteryElement.textContent = `${battery}%`;
        }
        
        // Simulate uptime
        const uptimeElement = document.getElementById('uptime');
        // This would normally calculate actual uptime
    }
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new IoTHealthDashboard();
});

// Add some utility functions for future API integration
class APIManager {
    static async fetchSensorData() {
        // This would normally fetch data from your ESP32
        // For now, return simulated data
        return {
            temperature: 22.5 + (Math.random() - 0.5) * 2,
            humidity: 45 + (Math.random() - 0.5) * 10,
            pm25: 15 + (Math.random() - 0.5) * 5,
            pm10: 25 + (Math.random() - 0.5) * 8,
            co2: 450 + (Math.random() - 0.5) * 50,
            voc: 120 + (Math.random() - 0.5) * 20,
            dust: 0.8 + (Math.random() - 0.5) * 0.3
        };
    }
    
    static async sendAlert(alertData) {
        // This would send alerts to your backend or notification service
        console.log('Sending alert:', alertData);
    }
}

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { IoTHealthDashboard, APIManager };
}

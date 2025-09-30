/**
 * Baseline Guard Interactive Dashboard
 * Advanced analytics and visualization for Baseline compliance
 */

// Global state
let dashboardData = {
    complianceScore: 94,
    filesScanned: 247,
    featuresFound: 1247,
    issuesFound: 23,
    compliantFiles: 224,
    warningFiles: 18,
    errorFiles: 5,
    trends: [],
    issues: [],
    activities: []
};

// Chart instances
let complianceChart = null;
let featureChart = null;

// Initialize dashboard
document.addEventListener('DOMContentLoaded', () => {
    console.log('🛡️ Baseline Guard Dashboard Initializing...');
    
    initializeCharts();
    loadDashboardData();
    setupEventListeners();
    
    // Add entrance animations
    setTimeout(() => {
        document.querySelectorAll('.grid > div').forEach((el, index) => {
            setTimeout(() => {
                el.classList.add('animate-fadeInUp');
            }, index * 100);
        });
    }, 300);
});

// Initialize Chart.js charts
function initializeCharts() {
    // Compliance Trend Chart
    const complianceCtx = document.getElementById('complianceChart').getContext('2d');
    complianceChart = new Chart(complianceCtx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
            datasets: [{
                label: 'Compliance Score',
                data: [78, 82, 85, 87, 89, 91, 92, 93, 94],
                borderColor: '#8b5cf6',
                backgroundColor: 'rgba(139, 92, 246, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#8b5cf6',
                pointBorderColor: '#ffffff',
                pointBorderWidth: 2,
                pointRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: 'rgba(255, 255, 255, 0.7)'
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    }
                },
                y: {
                    ticks: {
                        color: 'rgba(255, 255, 255, 0.7)',
                        callback: function(value) {
                            return value + '%';
                        }
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    min: 70,
                    max: 100
                }
            },
            interaction: {
                intersect: false,
                mode: 'index'
            }
        }
    });

    // Feature Breakdown Chart
    const featureCtx = document.getElementById('featureChart').getContext('2d');
    featureChart = new Chart(featureCtx, {
        type: 'doughnut',
        data: {
            labels: ['CSS Features', 'JavaScript APIs', 'HTML Elements', 'Web APIs', 'Other'],
            datasets: [{
                data: [35, 28, 15, 12, 10],
                backgroundColor: [
                    '#8b5cf6',
                    '#06b6d4',
                    '#10b981',
                    '#f59e0b',
                    '#ef4444'
                ],
                borderColor: 'rgba(255, 255, 255, 0.2)',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: 'rgba(255, 255, 255, 0.8)',
                        padding: 20,
                        usePointStyle: true
                    }
                }
            },
            cutout: '60%'
        }
    });
}

// Load dashboard data
function loadDashboardData() {
    // Update stats
    updateStats();
    
    // Load issues table
    loadIssuesTable();
    
    // Load activity feed
    loadActivityFeed();
    
    console.log('✅ Dashboard data loaded');
}

// Update dashboard statistics
function updateStats() {
    document.getElementById('compliance-score').textContent = `${dashboardData.complianceScore}%`;
    document.getElementById('files-scanned').textContent = dashboardData.filesScanned.toLocaleString();
    document.getElementById('features-found').textContent = dashboardData.featuresFound.toLocaleString();
    document.getElementById('issues-found').textContent = dashboardData.issuesFound;
    document.getElementById('compliant-files').textContent = dashboardData.compliantFiles;
    document.getElementById('warning-files').textContent = dashboardData.warningFiles;
    document.getElementById('error-files').textContent = dashboardData.errorFiles;
}

// Load issues table
function loadIssuesTable() {
    const issues = [
        {
            file: 'src/components/Dashboard.tsx',
            feature: 'CSS Container Queries',
            severity: 'warning',
            status: 'newly-available',
            line: 42
        },
        {
            file: 'src/utils/animations.js',
            feature: 'View Transitions API',
            severity: 'error',
            status: 'limited',
            line: 18
        },
        {
            file: 'styles/global.css',
            feature: ':has() pseudo-class',
            severity: 'warning',
            status: 'newly-available',
            line: 156
        },
        {
            file: 'src/hooks/useStorage.ts',
            feature: 'Web Locks API',
            severity: 'error',
            status: 'limited',
            line: 23
        },
        {
            file: 'src/components/Form.jsx',
            feature: 'Popover API',
            severity: 'warning',
            status: 'newly-available',
            line: 78
        }
    ];

    const tableBody = document.getElementById('issues-table');
    tableBody.innerHTML = issues.map(issue => `
        <tr class="hover:bg-white/5 transition-colors">
            <td class="py-3">
                <div class="font-medium">${issue.file}</div>
                <div class="text-sm text-gray-400">Line ${issue.line}</div>
            </td>
            <td class="py-3">
                <div class="font-medium">${issue.feature}</div>
            </td>
            <td class="py-3">
                <span class="status-badge status-${issue.severity}">${issue.severity}</span>
            </td>
            <td class="py-3">
                <span class="status-badge ${getStatusClass(issue.status)}">${formatStatus(issue.status)}</span>
            </td>
            <td class="py-3">
                <button onclick="viewIssueDetails('${issue.file}', ${issue.line})" 
                        class="text-purple-400 hover:text-purple-300 transition-colors">
                    View Details
                </button>
            </td>
        </tr>
    `).join('');
}

// Load activity feed
function loadActivityFeed() {
    const activities = [
        {
            type: 'success',
            icon: '✅',
            title: 'Scan completed successfully',
            description: 'Scanned 247 files in 2.3 seconds',
            time: '2 minutes ago'
        },
        {
            type: 'warning',
            icon: '⚠️',
            title: 'New compatibility issues found',
            description: '3 newly available features detected in recent changes',
            time: '15 minutes ago'
        },
        {
            type: 'success',
            icon: '🎯',
            title: 'Compliance improved',
            description: 'Project compliance increased from 89% to 94%',
            time: '1 hour ago'
        },
        {
            type: 'error',
            icon: '🚨',
            title: 'Critical issue detected',
            description: 'Web Locks API usage found in production code',
            time: '2 hours ago'
        },
        {
            type: 'success',
            icon: '📊',
            title: 'Report generated',
            description: 'HTML compliance report exported successfully',
            time: '3 hours ago'
        }
    ];

    const activityFeed = document.getElementById('activity-feed');
    activityFeed.innerHTML = activities.map(activity => `
        <div class="activity-item">
            <div class="activity-icon ${activity.type}">
                ${activity.icon}
            </div>
            <div class="activity-content">
                <div class="activity-title">${activity.title}</div>
                <div class="activity-description">${activity.description}</div>
                <div class="activity-time">${activity.time}</div>
            </div>
        </div>
    `).join('');
}

// Event listeners
function setupEventListeners() {
    // Auto-refresh every 30 seconds
    setInterval(refreshData, 30000);
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey) {
            switch(e.key) {
                case 'r':
                    e.preventDefault();
                    refreshData();
                    break;
                case 'e':
                    e.preventDefault();
                    exportReport();
                    break;
            }
        }
    });
}

// Utility functions
function getStatusClass(status) {
    switch(status) {
        case 'widely-available': return 'status-compliant';
        case 'newly-available': return 'status-warning';
        case 'limited': return 'status-error';
        default: return 'status-warning';
    }
}

function formatStatus(status) {
    return status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase());
}

function viewIssueDetails(file, line) {
    // Simulate opening detailed view
    showNotification(`📝 Opening details for ${file}:${line}`, 'info');
    
    // In a real implementation, this would open a modal or navigate to details
    console.log(`Opening issue details for ${file} at line ${line}`);
}

// Dashboard actions
function refreshData() {
    showNotification('🔄 Refreshing dashboard data...', 'info');
    
    // Simulate API call delay
    setTimeout(() => {
        // Simulate small data changes
        dashboardData.complianceScore = Math.min(100, dashboardData.complianceScore + Math.random() * 2 - 1);
        dashboardData.issuesFound = Math.max(0, dashboardData.issuesFound + Math.floor(Math.random() * 3 - 1));
        
        updateStats();
        updateCharts();
        
        showNotification('✅ Dashboard refreshed successfully', 'success');
    }, 1500);
}

function exportReport() {
    showNotification('📊 Generating export...', 'info');
    
    // Simulate report generation
    setTimeout(() => {
        // Create and download a sample report
        const reportData = {
            timestamp: new Date().toISOString(),
            complianceScore: dashboardData.complianceScore,
            summary: dashboardData,
            issues: document.getElementById('issues-table').innerHTML
        };
        
        const dataStr = JSON.stringify(reportData, null, 2);
        const dataBlob = new Blob([dataStr], {type: 'application/json'});
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = `baseline-guard-report-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        
        showNotification('✅ Report exported successfully', 'success');
    }, 1000);
}

function updateCharts() {
    // Update compliance chart with new data point
    if (complianceChart) {
        const newData = [...complianceChart.data.datasets[0].data];
        newData.shift(); // Remove first element
        newData.push(dashboardData.complianceScore); // Add new data point
        
        complianceChart.data.datasets[0].data = newData;
        complianceChart.update('active');
    }
}

// Notification system
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 transition-all duration-300 ${getNotificationClass(type)}`;
    notification.innerHTML = `
        <div class="flex items-center space-x-2">
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" class="ml-2 text-white/80 hover:text-white">
                ✕
            </button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function getNotificationClass(type) {
    switch(type) {
        case 'success': return 'bg-green-600 text-white';
        case 'warning': return 'bg-yellow-600 text-white';
        case 'error': return 'bg-red-600 text-white';
        default: return 'bg-purple-600 text-white';
    }
}

// Advanced features
function setupAdvancedFeatures() {
    // Real-time WebSocket connection (simulated)
    setTimeout(() => {
        showNotification('🔗 Connected to real-time updates', 'success');
    }, 2000);
    
    // Progressive Web App features
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js')
            .then(() => console.log('📱 PWA Service Worker registered'))
            .catch(err => console.log('❌ PWA Service Worker registration failed'));
    }
}

// Initialize advanced features
setTimeout(setupAdvancedFeatures, 1000);

// Export for testing
window.BaselineGuardDashboard = {
    refreshData,
    exportReport,
    showNotification,
    dashboardData
};
// moodEntries at the top before anything else
let moodEntries = JSON.parse(localStorage.getItem('moodEntries')) || [];

// Show selected mood number dynamically
const moodRange = document.getElementById('moodRange');
const moodValueDisplay = document.getElementById('moodValueDisplay');

moodRange.addEventListener('input', () => {
    moodValueDisplay.textContent = `Selected Mood: ${moodRange.value}`;
});

// Clear mood history button logic
document.getElementById('clearHistoryBtn').addEventListener('click', () => {
    if (confirm("Are you sure you want to clear all mood history?")) {
        moodEntries = [];
        localStorage.removeItem('moodEntries');
        updateChart();
        updateMoodHistory();
        alert('Mood history cleared.');
    }
});


// Initialize Chart.js
let moodChart;
const ctx = document.createElement('canvas');
document.getElementById('moodChart').appendChild(ctx);



// Create or update chart
function updateChart() {
    const data = {
        labels: moodEntries.map(entry => entry.date),
        datasets: [{
            label: 'Mood Level',
            data: moodEntries.map(entry => entry.mood),
            borderColor: '#f43f5e',
            backgroundColor: 'rgba(244, 63, 94, 0.1)',
            tension: 0.4,
            fill: true
        }]
    };

    const config = {
        type: 'line',
        data: data,
        options: {
            responsive: true,
            scales: {
                y: {
                    min: 1,
                    max: 10,
                    ticks: {
                        stepSize: 1
                    }
                }
            },
            plugins: {
                tooltip: {
                    callbacks: {
                        afterLabel: function(context) {
                            const entry = moodEntries[context.dataIndex];
                            return entry.notes ? `Notes: ${entry.notes}` : '';
                        }
                    }
                }
            }
        }
    };

    if (moodChart) {
        moodChart.destroy();
    }
    moodChart = new Chart(ctx, config);
}

// Handle form submission
document.getElementById('moodForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const mood = parseInt(document.getElementById('moodRange').value);
    const notes = document.getElementById('moodNotes').value;
    const date = new Date().toISOString().split('T')[0];

    const newEntry = { date, mood, notes };
    moodEntries.push(newEntry);
    
    // Save to localStorage
    localStorage.setItem('moodEntries', JSON.stringify(moodEntries));
    
    // Update chart
    updateChart();
    
    // Reset form
    document.getElementById('moodNotes').value = '';
    
    // Show success message
    //alert('Mood logged successfully!');
});

// Initialize chart on page load
if (moodEntries.length > 0) {
    updateChart();
}





// Function to update the mood history
function updateMoodHistory() {
    const historyList = document.getElementById('historyList');
    historyList.innerHTML = ""; // Clear current list

    if (moodEntries.length === 0) {
        historyList.innerHTML = "<li>No mood entries found.</li>";
        return;
    }

    moodEntries.forEach(entry => {
        const listItem = document.createElement('li');
        listItem.textContent = `${entry.date} - Mood: ${entry.mood} - Notes: ${entry.notes || 'No notes'}`;
        historyList.appendChild(listItem);
    });
}

// Function to toggle the visibility of the mood history
function toggleMoodHistory(event) {
    event.preventDefault();
    
    const moodHistoryDiv = document.getElementById('moodHistory');
    
    // Always update history before showing
    updateMoodHistory();

    if (moodHistoryDiv.style.display === "none") {
        moodHistoryDiv.style.display = "block";
    } else {
        moodHistoryDiv.style.display = "none";
    }
}


// Event listener to toggle the mood history visibility
document.getElementById('toggleHistoryBtn').addEventListener('click', toggleMoodHistory);


// Initialize the page with stored mood entries from localStorage
window.addEventListener('load', () => {
    
    if (moodEntries.length > 0) {
        moodEntries = storedEntries;
        updateChart(); // Rebuild the chart with existing data
        updateMoodHistory(); // Show the mood history on page load
    }
});

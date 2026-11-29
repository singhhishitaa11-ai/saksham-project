
function showPage(pageName) {

    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active-page');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });

    const selectedPage = document.getElementById(pageName + '-page');

    if (selectedPage) {
        selectedPage.classList.add('active-page');
    }

    const selectedLink = document.querySelector(
        `.nav-link[data-page="${pageName}"]`
    );

    if (selectedLink) {
        selectedLink.classList.add('active');
    }

    const headings = {
        dashboard: 'Dashboard',
        cases: 'All Cases',
        register: 'Register Case',
        matching: 'AI Matching',
        districts: 'District Network',
        analytics: 'Analytics'
    };

    document.getElementById('page-heading').textContent =
        headings[pageName] || 'Dashboard';
}


// SIDEBAR NAVIGATION

document.querySelectorAll('.nav-link').forEach(link => {

    link.addEventListener('click', function(event) {

        event.preventDefault();

        const page = this.getAttribute('data-page');

        showPage(page);

    });

});


// CASE ACTIVITY CHART

new Chart(document.getElementById('caseChart'), {

    type: 'line',

    data: {

        labels: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],

        datasets: [

            {
                label: 'Registered Cases',

                data: [28, 35, 42, 38, 55, 50],

                borderColor: '#087f78',

                backgroundColor: 'rgba(8,127,120,0.08)',

                fill: true,

                tension: 0.4,

                borderWidth: 2,

                pointRadius: 3
            },

            {
                label: 'Resolved Cases',

                data: [18, 25, 30, 32, 41, 45],

                borderColor: '#e5a45c',

                backgroundColor: 'transparent',

                tension: 0.4,

                borderWidth: 2,

                pointRadius: 3
            }

        ]

    },

    options: {

        responsive: true,

        maintainAspectRatio: false,

        plugins: {

            legend: {
                position: 'bottom',

                labels: {
                    usePointStyle: true,
                    boxWidth: 7,
                    font: {
                        size: 10
                    }
                }
            }

        },

        scales: {

            y: {
                beginAtZero: true,

                grid: {
                    color: '#edf0f3'
                }
            },

            x: {
                grid: {
                    display: false
                }
            }

        }

    }

});


// CASE DISTRIBUTION CHART

new Chart(document.getElementById('distributionChart'), {

    type: 'doughnut',

    data: {

        labels: ['Active', 'Resolved'],

        datasets: [{

            data: [86, 162],

            backgroundColor: ['#3978d6', '#27b38d'],

            borderWidth: 0,

            hoverOffset: 6

        }]

    },

    options: {

        responsive: true,

        maintainAspectRatio: false,

        cutout: '75%',

        plugins: {

            legend: {
                display: false
            }

        }

    }

});

// SAKSHAM CASE REGISTRATION SYSTEM

const caseForm = document.getElementById('caseForm');

let savedCases = JSON.parse(
    localStorage.getItem('sakshamCases') || '[]'
);

// Generate unique demo case ID
function generateCaseID() {

    const nextNumber = savedCases.length + 1;

    return 'SK' + String(nextNumber).padStart(3, '0');

}


// PHOTO PREVIEW
const photoInput = document.getElementById('personPhoto');

photoInput.addEventListener('change', function() {

    const file = this.files[0];
    const preview = document.getElementById('photoPreview');

    preview.innerHTML = '';

    if (!file) return;

    if (!file.type.startsWith('image/')) {
        alert('Please select an image file.');
        this.value = '';
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        alert('Image must be smaller than 5 MB.');
        this.value = '';
        return;
    }

    const imageURL = URL.createObjectURL(file);

    const image = document.createElement('img');

    image.src = imageURL;
    image.alt = 'Selected demo photograph';

    preview.appendChild(image);

});


// SAVE NEW CASE

caseForm.addEventListener('submit', function(event) {

    event.preventDefault();

    const today = new Date();
    today.setHours(23, 59, 59, 999);

    const selectedDate = new Date(
        document.getElementById('missingDate').value + 'T00:00:00'
    );

    if (selectedDate > today) {
        alert('Last seen date cannot be in the future.');
        return;
    }

    const newCase = {

        id: generateCaseID(),

        name: document.getElementById('personName').value.trim(),

        age: document.getElementById('personAge').value,

        gender: document.getElementById('personGender').value,

        location: document.getElementById('personLocation').value.trim(),

        date: document.getElementById('missingDate').value,

        priority: document.getElementById('casePriority').value,

        description: document.getElementById('personDescription').value.trim(),

        status: 'Active'

    };


    savedCases.push(newCase);

    localStorage.setItem(
        'sakshamCases',
        JSON.stringify(savedCases)
    );


    updateDashboard();


    document.getElementById('formMessage').textContent =
        '✓ Demo case ' + newCase.id + ' registered successfully!';


    caseForm.reset();

    document.getElementById('photoPreview').innerHTML = '';

    showPage('dashboard');

    alert('Demo case registered successfully! Case ID: ' + newCase.id);

});


// UPDATE DASHBOARD

function updateDashboard() {

    const total = savedCases.length;

    const active = savedCases.filter(
        item => item.status === 'Active'
    ).length;

    const resolved = savedCases.filter(
        item => item.status === 'Resolved'
    ).length;


    document.getElementById('totalCases').textContent = 248 + total;

    document.getElementById('activeCases').textContent = 86 + active;

    document.getElementById('resolvedCases').textContent = 162 + resolved;


    const table = document.getElementById('recentCases');

    table.innerHTML = '';


    const recent = [...savedCases].reverse().slice(0, 5);

    recent.forEach(item => {

        const row = document.createElement('tr');

        const values = [
            item.id,
            item.name,
            item.location,
            item.date,
            item.status
        ];

        values.forEach((value, index) => {

            const cell = document.createElement('td');

            if (index === 4) {

                const status = document.createElement('span');

                status.className = 'status active';

                status.textContent = value;

                cell.appendChild(status);

            } else {

                cell.textContent = value;

            }

            row.appendChild(cell);

        });

        table.appendChild(row);

    });

}


// LOAD SAVED DEMO CASES WHEN WEBSITE OPENS

updateDashboard();


// SET LAST SEEN DATE LIMIT TO TODAY

const dateInput = document.getElementById('missingDate');

const todayDate = new Date();

const localToday = [
    todayDate.getFullYear(),
    String(todayDate.getMonth() + 1).padStart(2, '0'),
    String(todayDate.getDate()).padStart(2, '0')
].join('-');

dateInput.max = localToday;

const aiMatchForm = document.getElementById("aiMatchForm");

if (aiMatchForm) {
    aiMatchForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const results = document.getElementById("matchResults");

        const personData = {
            age: document.getElementById("matchAge").value,
            gender: document.getElementById("matchGender").value,
            location: document.getElementById("matchLocation").value.trim(),
            description: document.getElementById("matchDescription").value.trim()
        };

        results.innerHTML = "<p>Finding possible matches...</p>";

        try {
            const response = await fetch("fetch("https://saksham-project-2.onrender.com/match", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(personData)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Matching request failed");
            }

            results.innerHTML = "<h3>Possible Matches</h3>";

            data.matches.forEach(match => {
                const card = document.createElement("div");
                card.className = "match-card";

                const title = document.createElement("h3");
                title.textContent = "Record " + match.id;

                const score = document.createElement("p");
                score.className = "match-score";
                score.textContent = match.score + "% Similarity";

                const details = document.createElement("p");
                details.textContent =
                    "Age: " + match.age +
                    " | Gender: " + match.gender +
                    " | Location: " + match.location;

                const reasons = document.createElement("p");
                reasons.textContent = "Reasons: " + match.reasons.join(", ");

                const warning = document.createElement("p");
                warning.className = "review-note";
                warning.textContent =
                    "Human verification required. Similarity is not proof of identity.";

                card.append(title, score, details, reasons, warning);
                results.appendChild(card);
            });

        } catch (error) {
            results.textContent =
                "Connection error: " + error.message +
                ". Please check whether the Python backend is running.";
        }
    });
}

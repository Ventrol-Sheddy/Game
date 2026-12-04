const loginForm = document.getElementById('login-form');
const loginContainer = document.getElementById('login-container');
const dashboardContainer = document.getElementById('dashboard-container');
const logoutBtn = document.getElementById('logout-btn');

const grade9Form = document.getElementById('grade9-form');
const totalSchoolsEl = document.getElementById('total-schools');
const totalLearnersEl = document.getElementById('total-learners');

let schoolCount = 0;
let learnerCountTotal = 0;

// Handle Login Action
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    loginContainer.classList.add('hidden');
    dashboardContainer.classList.remove('hidden');
});

// Handle Logout Action
logoutBtn.addEventListener('click', () => {
    dashboardContainer.classList.add('hidden');
    loginContainer.classList.remove('hidden');
    loginForm.reset();
});

// Handle Grade 9 School Data Addition
grade9Form.addEventListener('submit', (e) => {
    e.preventDefault();
    const schoolName = document.getElementById('school-name').value;
    const learnersNum = parseInt(document.getElementById('learner-count').value);

    if (schoolName && !isNaN(learnersNum)) {
        schoolCount += 1;
        learnerCountTotal += learnersNum;

        totalSchoolsEl.textContent = schoolCount;
        totalLearnersEl.textContent = learnerCountTotal;

        grade9Form.reset();
    }
});
const taskInput = document.querySelector('#taskInput');
const taskList = document.querySelector('#taskList');
const storageStatus = document.querySelector('#storageStatus');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
updateUI();
handleVisit();

function addTask() {
    const text = taskInput.value.trim();
    if (text === "") return;

    const newTask = {
        id: Date.now(),
        text: text,
        isCompleted: false 
    }

    tasks.push(newTask);
    saveAndRefresh();
    taskInput.value = "";
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveAndRefresh();
}

function toggleTask(id) {
    tasks = tasks.map(task =>
        task.id === id
            ? { ...task, isCompleted: !task.isCompleted }
            : task
    );

    saveAndRefresh();
}

function saveAndRefresh() {
    localStorage.setItem('tasks', JSON.stringify(tasks)); 
    updateUI();
}

function updateUI() {
    taskList.innerHTML = '';

    tasks.forEach(task => {
        const li = document.createElement('li');

        li.classList.toggle('completed', task.isCompleted);

        li.innerHTML = `
            <div>
                <span onclick="toggleTask(${task.id})" style="cursor:pointer;">
                    ${task.text}
                </span>
                <button onclick="deleteTask(${task.id})">Delete</button>
            </div>
        `;

        taskList.appendChild(li);
    });

    updateStats();
}

function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.isCompleted).length;

    document.getElementById("stats").textContent =
        `Всего задач: ${total}, выполнено: ${completed}`;
}

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
    themeToggle.onclick = () => {
        const isDark = document.body.classList.toggle('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    };
}

document.body.classList.toggle(
    'dark',
    localStorage.getItem('theme') === 'dark'
);

function handleVisit() {
    const lastVisitEl = document.getElementById('lastVisit');
    const previous = localStorage.getItem('lastVisit');

    if (lastVisitEl) {
        if (previous) {
            lastVisitEl.textContent = `Предыдущий визит: ${previous}`;
            console.log('Предыдущий визит:', previous);
        } else {
            lastVisitEl.textContent = 'Это ваш первый визит ';
        }
    }

    localStorage.setItem('lastVisit', new Date().toLocaleString());
}

function clearStorage() {
    if (confirm("Are you sure you want to clear all tasks?")) {
        localStorage.removeItem('tasks');
        tasks = [];
        updateUI();
    }
}
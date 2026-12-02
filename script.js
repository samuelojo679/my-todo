let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

displayTasks();

function show() {
    let userInput = document.getElementById('input').value;
    let today = new Date();

    let taskDate = today.toLocaleDateString();
    let taskTime = today.toLocaleTimeString();

    tasks.push({
        name: userInput,
        date: taskDate,
        time: taskTime
    });

    localStorage.setItem('tasks', JSON.stringify(tasks));

    displayTasks();

    document.getElementById('input').value = '';
}

function displayTasks() {
    let displayArea = document.getElementById('display');

    displayArea.innerHTML = '';

    for (let i = 0; i < tasks.length; i++) {
        displayArea.innerHTML +=
            '<p>' + tasks[i].name +
            '<br>Date: ' + tasks[i].date +
            '<br>Time: ' + tasks[i].time +
            '</p>';
    }
}


// Récupération des éléments HTML
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskPriority = document.getElementById("task-priority");
const taskDeadline = document.getElementById("task-deadline");
const taskList = document.getElementById("task-list");
const remainingCount = document.getElementById("remaining-count");
const emptyMessage = document.getElementById("empty-message");
// Éléments du dashboard
const totalCount = document.getElementById("total-count");
const completedCount = document.getElementById("completed-count");
const activeCount = document.getElementById("active-count");
const progressPercentage = document.getElementById("progress-percentage");
const progressFill = document.getElementById("progress-fill");
const filterButtons = document.querySelectorAll(".filter-btn");
// Gestion du mode sombre
const themeToggle = document.getElementById("theme-toggle");

// Charger le thème sauvegardé
const savedTheme = localStorage.getItem("taskora-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️ Mode clair";
} else {
    themeToggle.textContent = "🌙 Mode sombre";
}

// Changer le thème au clic
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    if (isDark) {
        themeToggle.textContent = "☀️ Mode clair";
        localStorage.setItem("taskora-theme", "dark");
    } else {
        themeToggle.textContent = "🌙 Mode sombre";
        localStorage.setItem("taskora-theme", "light");
    }
});
// Chargement des tâches sauvegardées
let tasks = JSON.parse(localStorage.getItem("taskora-tasks")) || [];
let currentFilter = "all";

// Sauvegarder les tâches dans localStorage
function saveTasks() {
    localStorage.setItem("taskora-tasks", JSON.stringify(tasks));
}
// Mise à jour des statistiques
function updateDashboard() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const active = total - completed;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    totalCount.textContent = total;
    completedCount.textContent = completed;
    activeCount.textContent = active;

    progressPercentage.textContent = percentage + "%";
    progressFill.style.width = percentage + "%";
}
// Afficher les tâches
function displayTasks() {
    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(task => {
        if (currentFilter === "active") return !task.completed;
        if (currentFilter === "completed") return task.completed;
        return true;
    });

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task-item";

        const taskText = document.createElement("span");
        taskText.className = "task-text";
        taskText.textContent = task.text;
        
const taskInfo = document.createElement("div");
taskInfo.className = "task-info";


const priority = document.createElement("span");
priority.className = "priority " + task.priority;

const priorityNames = {
    haute: "🔴 Haute",
    moyenne: "🟠 Moyenne",
    basse: "🟢 Basse"
};

priority.textContent = priorityNames[task.priority] || "🟠 Moyenne";

const deadline = document.createElement("span");
deadline.className = "task-deadline";

if (task.deadline) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const deadlineDate = new Date(task.deadline + "T00:00:00");

    if (deadlineDate < today && !task.completed) {
        deadline.textContent = "⚠️ En retard : " + task.deadline;
        deadline.classList.add("late-deadline");
    } else {
        deadline.textContent = "📅 " + task.deadline;
    }
} else {
    deadline.textContent = "📅 Sans date";
}

taskInfo.appendChild(priority);
taskInfo.appendChild(deadline);

        if (task.completed) {
            taskText.classList.add("completed");
        }

        // Bouton terminer / réactiver
        const completeButton = document.createElement("button");
        completeButton.className = "complete-btn";
        completeButton.textContent = task.completed ? "↩" : "✓";
        completeButton.title = task.completed
            ? "Réactiver la tâche"
            : "Terminer la tâche";

        completeButton.addEventListener("click", () => {
            task.completed = !task.completed;
            saveTasks();
            displayTasks();
        });

        // Bouton modifier
        const editButton = document.createElement("button");
        editButton.className = "edit-btn";
        editButton.textContent = "✎";
        editButton.title = "Modifier la tâche";

        editButton.addEventListener("click", () => {
            const newText = prompt("Modifier votre tâche :", task.text);

            if (newText !== null && newText.trim() !== "") {
                task.text = newText.trim();
                saveTasks();
                displayTasks();
            }
        });

        // Bouton supprimer
        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "✕";
        deleteButton.title = "Supprimer la tâche";

        deleteButton.addEventListener("click", () => {
            tasks = tasks.filter(t => t.id !== task.id);
            saveTasks();
            displayTasks();
        });

        const actions = document.createElement("div");
        actions.className = "task-actions";

        actions.appendChild(completeButton);
        actions.appendChild(editButton);
        actions.appendChild(deleteButton);

        li.appendChild(taskText);
        li.appendChild(taskInfo);
        li.appendChild(actions);

        taskList.appendChild(li);
    });

    // Nombre de tâches restantes
    const activeTasks = tasks.filter(task => !task.completed);
    remainingCount.textContent = activeTasks.length;

    // Message si aucune tâche à afficher
    emptyMessage.style.display =
        filteredTasks.length === 0 ? "block" : "none";
    updateDashboard();
}

// Ajouter une nouvelle tâche
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Veuillez saisir une tâche !");
        return;
    }

    const newTask = {
    id: Date.now(),
    text: taskText,
    completed: false,
    priority: taskPriority.value,
    deadline: taskDeadline.value
    };

    tasks.push(newTask);

    saveTasks();
    taskInput.value = "";
    taskPriority.value = "moyenne";
    taskDeadline.value = "";
    displayTasks();
});

// Gestion des filtres
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        displayTasks();
    });
});

// Affichage initial
displayTasks();

import { showTodosByFilter, populateProjectDropdown } from "./dom-manipulation.js";
import { getProjects } from "./projects.js";
import { createProjectDialog, createDeleteDialog, createRenameDialog } from "./project-dialogs.js";


function addAllTasks(sidebar) {
    const allTasks = document.createElement("div");
    allTasks.textContent = "All Tasks";

    sidebar.appendChild(allTasks);

    allTasks.addEventListener("click", () => {
        showTodosByFilter("all");
    });
}

function addDateFilters(sidebar) {
    const dateFiltersTitle = document.createElement("h3");
    dateFiltersTitle.textContent = "Date Filters";

    const dateFilters= document.createElement("ul");

    const overdue = document.createElement("li");
    overdue.textContent = "Overdue";

    const today = document.createElement("li");
    today.textContent = "Today";

    const thisWeek = document.createElement("li");
    thisWeek.textContent = "This Week";

    const thisMonth = document.createElement("li");
    thisMonth.textContent = "This Month";

    sidebar.appendChild(dateFiltersTitle);
    sidebar.appendChild(dateFilters);
    dateFilters.appendChild(overdue);
    dateFilters.appendChild(today);
    dateFilters.appendChild(thisWeek);
    dateFilters.appendChild(thisMonth);


    overdue.addEventListener("click", () => {
        showTodosByFilter("date", "Overdue");
    });

    today.addEventListener("click", () => {
        showTodosByFilter("date", "Today");
    });

    thisWeek.addEventListener("click", () => {
        showTodosByFilter("date", "This Week");
    });

    thisMonth.addEventListener("click", () => {
        showTodosByFilter("date", "This Month");
    });
}

function refreshProjectUI() {
    addSidebarContent();
    populateProjectDropdown();
}


function renderProjects(projects, openDeleteDialog, openRenameDialog) {
    getProjects().forEach(projectName => {
        const project = document.createElement("li");

        const projectNameText = document.createElement("span");
        projectNameText.textContent = projectName;

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "x";
        deleteButton.setAttribute("aria-label", `Delete ${projectName}`);

        const renameButton = document.createElement("button");
        renameButton.type = "button";
        renameButton.textContent = "edit";

        project.append(projectNameText, renameButton, deleteButton);
        projects.appendChild(project);

        projectNameText.addEventListener("click", () => {
            showTodosByFilter("project", projectName);
        });

        deleteButton.addEventListener("click", () => {
            openDeleteDialog(projectName);
        });

        renameButton.addEventListener("click", () => {
            openRenameDialog(projectName);
        });
    });
}

function addProjectButton(projects, projectDialog) {
    const item = document.createElement("li");

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "+ Add Project";

    item.appendChild(button);
    projects.appendChild(item);

    button.addEventListener("click", () => {
        projectDialog.open();
    });
}

function addProjects(sidebar) {
    const projectsTitle = document.createElement("h3");
    projectsTitle.textContent = "Projects";

    const projects = document.createElement("ul");

    const projectDialog = createProjectDialog(refreshProjectUI);

    const deleteDialog = createDeleteDialog(() => {
        refreshProjectUI();
        showTodosByFilter("all");
    });

    const renameDialog = createRenameDialog(() => {
        refreshProjectUI();
        showTodosByFilter("all");
    });

    sidebar.append(projectsTitle, projects);

    sidebar.append(projectDialog.dialog, deleteDialog.dialog, renameDialog.dialog);

    renderProjects(projects, deleteDialog.open, renameDialog.open);

    addProjectButton(projects, projectDialog);
}


export function addSidebarContent() {
    const sidebar = document.querySelector("#sidebar");

    sidebar.replaceChildren();

    addAllTasks(sidebar);
    addDateFilters(sidebar);
    addProjects(sidebar);
     
}


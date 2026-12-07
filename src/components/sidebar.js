import { showTodosByFilter, populateProjectDropdown } from "./dom-manipulation.js";
import { getProjects } from "./projects.js";
import { createProjectDialog, createDeleteDialog, createRenameDialog } from "./project-dialogs.js";
import { createIcons, ListChecks, LayoutGrid, AlertCircle, Sun, CalendarDays, Calendar, Folder } from "lucide";


function addSidebarHeader(sidebar) {
    const header = document.createElement("div");
    header.className = "sidebar-header";

    const logo = document.createElement("i"); 
    logo.setAttribute("data-lucide", "list-checks"); 

    const title = document.createElement("h1");
    title.textContent = "Todo List";

    header.append(logo, title);
    sidebar.appendChild(header);

    createIcons({
        icons: {
            ListChecks
        }
    });
}

function setActiveSidebarItem(sidebar, selectedItem) {
    sidebar.querySelectorAll(".sidebar-item.active").forEach(item => {
        item.classList.remove("active");
    });

    selectedItem.classList.add("active");
}

function addDateFilters(sidebar) {

    const allTasks = document.createElement("div");
    allTasks.className = "sidebar-item";

    const allTasksIcon = document.createElement("i");
    allTasksIcon.setAttribute("data-lucide", "layout-grid");

    const allTasksText = document.createElement("span"); 
    allTasksText.textContent = "All Tasks"; 

    allTasks.append(allTasksIcon, allTasksText);


    const dateFilters = document.createElement("ul");
    dateFilters.id = "date-filters-container";

    sidebar.appendChild(allTasks);
    sidebar.appendChild(dateFilters);

    const overdue = document.createElement("li");
    overdue.className = "sidebar-item";

    const overdueIcon = document.createElement("i");
    overdueIcon.setAttribute("data-lucide", "alert-circle");
    overdueIcon.id = "overdue-icon";

    const overdueText = document.createElement("span"); 
    overdueText.textContent = "Overdue"; 

    overdue.append(overdueIcon, overdueText);

    const today = document.createElement("li");
    today.className = "sidebar-item";

    const todayIcon = document.createElement("i"); 
    todayIcon.setAttribute("data-lucide", "sun"); 
    todayIcon.id = "today-icon"

    const todayText = document.createElement("span"); 
    todayText.textContent = "Today"; 

    today.append(todayIcon, todayText); 


    const thisWeek = document.createElement("li");
    thisWeek.className = "sidebar-item";

    const thisWeekIcon = document.createElement("i"); 
    thisWeekIcon.setAttribute("data-lucide", "calendar-days"); 

    const thisWeekText = document.createElement("span");
    thisWeekText.textContent = "This Week"; 

    thisWeek.append(thisWeekIcon, thisWeekText); 


    const thisMonth = document.createElement("li");
    thisMonth.className = "sidebar-item";

    const thisMonthIcon = document.createElement("i"); 
    thisMonthIcon.setAttribute("data-lucide", "calendar"); 

    const thisMonthText = document.createElement("span"); 
    thisMonthText.textContent = "This Month"; 

    thisMonth.append(thisMonthIcon, thisMonthText); 


    dateFilters.append(overdue, today, thisWeek, thisMonth); 

    allTasks.classList.add("active");



    createIcons({
        icons: {
            LayoutGrid,
            AlertCircle,
            Sun,
            CalendarDays,
            Calendar
        }
    });

    allTasks.addEventListener("click", () => {
        showTodosByFilter("all");
        setActiveSidebarItem(sidebar, allTasks);
    });

    overdue.addEventListener("click", () => {
        showTodosByFilter("date", "Overdue");
        setActiveSidebarItem(sidebar, overdue);
    });

    today.addEventListener("click", () => {
        showTodosByFilter("date", "Today");
        setActiveSidebarItem(sidebar, today);
    });

    thisWeek.addEventListener("click", () => {
        showTodosByFilter("date", "This Week");
        setActiveSidebarItem(sidebar, thisWeek);
    });

    thisMonth.addEventListener("click", () => {
        showTodosByFilter("date", "This Month");
        setActiveSidebarItem(sidebar, thisMonth);
    });
}

function refreshProjectUI() {
    addSidebarContent();
    populateProjectDropdown();
}

const projectColors = [
    "#60a5fa",
    "#c084fc",
    "#fb923c",
    "#f472b6",
    "#4ade80",
    "#facc15"
];


function renderProjects(sidebar, projects, openDeleteDialog, openRenameDialog) {
    getProjects().forEach((projectName, index) => {
        const project = document.createElement("li");
        project.className = "sidebar-item";

        const projectNameText = document.createElement("span");
        projectNameText.textContent = projectName;

        const folderIcon = document.createElement("i");
        folderIcon.setAttribute("data-lucide", "folder");
        folderIcon.className = "project-folder-icon";
        folderIcon.style.color = projectColors[index % projectColors.length];

        const menuButton = document.createElement("button");
        menuButton.className = "project-menu-button";
        menuButton.textContent = "⋯";
        menuButton.setAttribute("aria-label", `Options for ${projectName}`);

        const menu = document.createElement("div");
        menu.className = "project-menu";
        menu.setAttribute("popover", "");

        const renameButton = document.createElement("button");
        renameButton.textContent = "Rename Project";
        renameButton.className = "project-menu-option";

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete Project";
        deleteButton.className = "project-menu-option delete-option";

        project.append(folderIcon, projectNameText);
        projects.appendChild(project);

        menu.append(renameButton, deleteButton);
        projects.parentElement.appendChild(menu);
        project.append(menuButton);

        project.addEventListener("click", () => {
            showTodosByFilter("project", projectName);
            setActiveSidebarItem(sidebar, project);
        });

        menuButton.addEventListener("click", (event) => {
            event.stopPropagation();

            if (menu.matches(":popover-open")) {
                menu.hidePopover();
            } else {
                menu.showPopover();

                const buttonRect = menuButton.getBoundingClientRect();

                menu.style.top = `${buttonRect.bottom}px`;
                menu.style.left = `${buttonRect.right - menu.offsetWidth}px`;
            }
        });

        renameButton.addEventListener("click", () => {
            menu.hidePopover(); 
            openRenameDialog(projectName);
        });

        deleteButton.addEventListener("click", () => {
            menu.hidePopover();
            openDeleteDialog(projectName);
        });
    });

    createIcons({
        icons: {
            Folder
        }
    });
}

function addProjects(sidebar) {
    const projectHeader = document.createElement("div");
    projectHeader.id = "project-header";

    const projectsTitle = document.createElement("h3");
    projectsTitle.textContent = "Projects";
    projectsTitle.id = "project-title";

    const addProjectButton = document.createElement("button");
    addProjectButton.textContent = "+";

    const projectsContainer = document.createElement("div");
    projectsContainer.id = "projects-list-container";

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

    projectHeader.append(projectsTitle, addProjectButton);
    sidebar.append(projectHeader, projectsContainer)
    projectsContainer.appendChild(projects);

    sidebar.append(projectDialog.dialog, deleteDialog.dialog, renameDialog.dialog);

    renderProjects(sidebar, projects, deleteDialog.open, renameDialog.open);

    addProjectButton.addEventListener("click", () => {
        projectDialog.open();
    });
}


export function addSidebarContent() {
    const sidebar = document.querySelector("#sidebar");

    sidebar.replaceChildren();

    addSidebarHeader(sidebar);
    addDateFilters(sidebar);
    addProjects(sidebar);
     
}


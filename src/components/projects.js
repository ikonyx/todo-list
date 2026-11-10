import { renameTodosProject, deleteTodosByProject } from "./todos.js"; 

const defaultProjects = ["Work", "Hobbies", "The Odin Project", "Bucket List"];

let myProjects = [...defaultProjects];


export function getProjects() {
    return [...myProjects];
}


export function saveProjects() {
    localStorage.setItem("projects", JSON.stringify(myProjects));
}


export function loadProjects() {
    const savedProjects = localStorage.getItem("projects");

    if (savedProjects === null) {
        saveProjects();
        return;
    }

    myProjects = JSON.parse(savedProjects);
}


export function createProject(name) {
    const projectName = name.trim();

    if (!projectName) return false;

    const alreadyExists = myProjects.some(
        project => project.toLowerCase() === projectName.toLowerCase()
    );

    if (alreadyExists) return false;

    myProjects.push(projectName);
    saveProjects();

    return true;
}



export function renameProject(oldName, newName) {
    const projectName = newName.trim();

    if (!projectName) return false;

    const projectIndex = myProjects.findIndex(
        project => project === oldName
    );

    if (projectIndex === -1) return false;

    const alreadyExists = myProjects.some(
        (project, index) =>
            index !== projectIndex &&
            project.toLowerCase() === projectName.toLowerCase()
    );

    if (alreadyExists) return false;

    renameTodosProject(oldName, projectName);

    myProjects[projectIndex] = projectName;
    saveProjects();

    return true;
}



export function deleteProject(projectName) {
    const projectIndex = myProjects.findIndex(
        project => project === projectName
    );

    if (projectIndex === -1) return false;

    deleteTodosByProject(projectName);

    myProjects.splice(projectIndex, 1);
    saveProjects();

    return true;
}

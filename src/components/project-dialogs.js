import { createProject, deleteProject, renameProject } from "./projects.js";

export function createProjectDialog(onProjectCreated) {
    const dialog = document.createElement("dialog");
    const form = document.createElement("form");

    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Project name";
    input.required = true;

    const submitButton = document.createElement("button");
    submitButton.type = "submit";
    submitButton.textContent = "Create";

    const cancelButton = document.createElement("button");
    cancelButton.type = "button";
    cancelButton.textContent = "Cancel";

    form.append(input, submitButton, cancelButton);
    dialog.appendChild(form);

    cancelButton.addEventListener("click", () => {
        form.reset();
        input.setCustomValidity("");
        dialog.close();
    });

    input.addEventListener("input", () => {
        input.setCustomValidity("");
    });

    form.addEventListener("submit", event => {
        event.preventDefault();

        const success = createProject(input.value);

        if (!success) {
            input.setCustomValidity("Project name is empty or already exists.");
            input.reportValidity();
            return;
        }

        dialog.close();
        form.reset();

        onProjectCreated();
    });

    return {dialog, open() {
            dialog.showModal();
            input.focus();
        }
    };
}

export function createDeleteDialog(onProjectDeleted) {
    const dialog = document.createElement("dialog");
    const form = document.createElement("form");

    const message = document.createElement("p");

    const confirmButton = document.createElement("button");
    confirmButton.type = "submit";
    confirmButton.textContent = "Delete";

    const cancelButton = document.createElement("button");
    cancelButton.type = "button";
    cancelButton.textContent = "Cancel";

    form.append(message, confirmButton, cancelButton);
    dialog.appendChild(form);

    let projectToDelete = null;

    function open(projectName) {
        projectToDelete = projectName;

        message.textContent =
            `Are you sure you want to delete "${projectName}" and all its todos?`;

        dialog.showModal();
    }

    form.addEventListener("submit", event => {
        event.preventDefault();

        if (projectToDelete === null) return;

        deleteProject(projectToDelete);

        projectToDelete = null;
        dialog.close();

        onProjectDeleted();
    });

    cancelButton.addEventListener("click", () => {
        projectToDelete = null;
        dialog.close();
    });

    return { dialog, open };
}



export function createRenameDialog(onProjectRenamed) {
    const dialog = document.createElement("dialog");
    const form = document.createElement("form");

    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "New project name";
    input.required = true;

    const submitButton = document.createElement("button");
    submitButton.type = "submit";
    submitButton.textContent = "Save";

    const cancelButton = document.createElement("button");
    cancelButton.type = "button";
    cancelButton.textContent = "Cancel";

    form.append(input, submitButton, cancelButton);
    dialog.appendChild(form);

    let projectToRename = null;

    function open(projectName) {
        projectToRename = projectName;
        input.value = projectName;
        input.setCustomValidity("");

        dialog.showModal();
        input.focus();
        input.select();
    }

    input.addEventListener("input", () => {
        input.setCustomValidity("");
    });

    form.addEventListener("submit", event => {
        event.preventDefault();

        if (projectToRename === null) return;

        const success = renameProject(projectToRename, input.value);

        if (!success) {
            input.setCustomValidity("Project name is empty or already exists.");
            input.reportValidity();
            return;
        }

        projectToRename = null;
        dialog.close();
        form.reset();

        onProjectRenamed();
    });

    cancelButton.addEventListener("click", () => {
        projectToRename = null;
        form.reset();
        input.setCustomValidity("");
        dialog.close();
    });

    return { dialog, open };
}

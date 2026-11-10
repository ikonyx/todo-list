import "./styles.css";
import { displayDialog, addTodosToDom } from "./components/dom-manipulation.js";
import { addSidebarContent } from "./components/sidebar.js";
import { loadTodos } from "./components/todos.js";
import { loadProjects } from "./components/projects.js";
import { populateProjectDropdown } from "./components/dom-manipulation.js";

loadTodos();
displayDialog();
addTodosToDom();
loadProjects();
populateProjectDropdown();
addSidebarContent();

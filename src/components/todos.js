import { isBefore,  isSameMonth,  isSameWeek,  isToday, parseISO, startOfToday } from "date-fns";


let myTodos = [];

class Todo {
    constructor(title, description, dueDate, project, priority) {
        if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
        }

        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.project = project;
        this.priority = priority;
        this.id = self.crypto.randomUUID();
    }
}

export function createTodo(title, description, dueDate, project, priority) {
    const newTodo = new Todo(title, description, dueDate, project, priority);
    myTodos.push(newTodo);

    saveTodos();

    return newTodo;
}

export function getTodos() { 
    return [...myTodos];
}

export function editTodo(id, editedTodo) {
    const todo = myTodos.find(todo => todo.id === id);

    if (!todo) return false;

    Object.assign(todo, editedTodo);

    saveTodos();

    return true;
}

export function setTodoCompletion(id, isCompleted) {
    const todo = myTodos.find(todo => todo.id === id);

    if (!todo) return false;

    todo.isCompleted = isCompleted;

    console.log("Updated Todo:", todo);

    saveTodos();

    return true;
}

export function deleteTodo(id) {
    const index = myTodos.findIndex(todo => todo.id === id);

    if (index === -1) return false;

    myTodos.splice(index, 1);

    console.log(getTodos());

    saveTodos();

    return true;
}

export function getTodosByProject(projectName) {
    return myTodos.filter(todo => todo.project === projectName);
}

export function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(myTodos));
}

export function loadTodos() {
    const savedTodos = localStorage.getItem("todos");

    if (!savedTodos) return;

    myTodos = JSON.parse(savedTodos).map(savedTodo => {
        const todo = new Todo(
            savedTodo.title,
            savedTodo.description,
            savedTodo.dueDate,
            savedTodo.project,
            savedTodo.priority
        );

        todo.id = savedTodo.id;

        if (savedTodo.isCompleted !== undefined) {
            todo.isCompleted = savedTodo.isCompleted;
        } else {
            todo.isCompleted = false;
        }

        return todo;
    });
}


export function getTodosByDate(filter) {
    const today = startOfToday();

    return myTodos.filter(todo => {
        if (todo.isCompleted) return false;
        
        const dueDate = parseISO(todo.dueDate);

        switch (filter) {
            case "Overdue":
                return isBefore(dueDate, today);

            case "Today":
                return isToday(dueDate);
            
            case "This Week":
                return isSameWeek(dueDate, today);

            case "This Month":
                return isSameMonth(dueDate, today);

            default:
                return false;
        }
    });
}

export function renameTodosProject(oldName, newName) {
    let hasChanges = false;

    myTodos.forEach(todo => {
        if (todo.project === oldName) {
            todo.project = newName;
            hasChanges = true;
        }
    });

    if (hasChanges) {
        saveTodos();
    }
}

export function deleteTodosByProject(projectName) {
    const remainingTodos = myTodos.filter(
        todo => todo.project !== projectName
    );

    if (remainingTodos.length === myTodos.length) {
        return false;
    }

    myTodos = remainingTodos;
    saveTodos();

    return true;
}
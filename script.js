// -------------------- CONSTANTS --------------------
const todoPage = document.querySelector("#to-do-page");
const calendarPage = document.querySelector("#calendar-page");
const todoTab = document.querySelector("#to-do-tab");
const calendarTab = document.querySelector("#calendar-tab");
const main = document.querySelector("main");

const todoList = document.querySelector("#to-do-list");
const newToDoItem = document.querySelector("#new-to-do");
const addToListButton = document.querySelector(".add-to-do");
const addToCalendarButton = document.querySelector(".add-to-calendar");
const inputLi = todoList.querySelector("li.input-to-do"); // Select the input li

// Track which years have been loaded
const loadedHolidayYears = new Set();
const calendarEl = document.querySelector("#calendar");
const dateInput = document.querySelector("#date-input");
const confirmDateButton = document.querySelector(".confirm-date");
const cancelButton = document.querySelector(".cancel");
const dateError = document.querySelector("#date-error");
const todosCount = document.querySelector("#count");

const todos = [];
let totalTodos;
let goodFridayPrinted = false; // track Good Friday since API has it duplicated
let dateConfirmed = false;

// -------------------- EVENT LISTENERS --------------------
// loads calendar from FullCalendar Library in node modules and fetches
// holiday information from the holiday API when page finishes loading
document.addEventListener("DOMContentLoaded", () => {
    // render the calendar
    window.calendar = new FullCalendar.Calendar(calendarEl, {
        initialView: "dayGridMonth",
        datesSet: (info) => {
            const year = info.view.currentStart.getFullYear();
            fetchHolidayAPI(year);
        },
    });
    window.calendar.render();
});

// fetch holiday data from Nager.Data Public Holiday API and add it to the calendar
function fetchHolidayAPI(year) {
    if (loadedHolidayYears.has(year)) return; // Prevent duplicate loading
    loadedHolidayYears.add(year);
    goodFridayPrinted = false;
    fetch(`https://date.nager.at/api/v3/PublicHolidays/${year}/US`)
        .then((response) => response.json())
        .then((holidays) => {
            holidays.forEach((holiday) => {
                // dont print Good Friday more than once (fixing an error in the API itself)
                if (
                    !(goodFridayPrinted && holiday.localName == "Good Friday")
                ) {
                    window.calendar.addEvent({
                        title: holiday.localName,
                        start: holiday.date,
                        color: "#dc9d93",
                    });
                }
                if (holiday.localName == "Good Friday") {
                    goodFridayPrinted = true;
                }
            });
        })
        .catch((error) => {
            console.error("Error fetching holidays:", error);
            alert(
                "Error: Holiday date resources not responding. Try again later."
            );
        });
}

// handle page switching
todoTab.addEventListener("click", () => {
    todoPage.classList.remove("hidden");
    calendarPage.classList.add("hidden");
    main.style.backgroundColor = "var(--to-do-background)";
});

calendarTab.addEventListener("click", () => {
    calendarPage.classList.remove("hidden");
    todoPage.classList.add("hidden");
    main.style.backgroundColor = "var(--calendar-background)";
    window.calendar.render(); // Re-render when showing calendar
});

// handle to-do list input
addToListButton.addEventListener("click", () => {
    // check to make sure new to-do item is not blank
    if (newToDoItem && newToDoItem.value.trim() !== "") {
        // create new list item with user's input
        const li = document.createElement("li");
        li.className = "to-do";

        // Create a span for the to-do text so that todo and date are siblings
        const span = document.createElement("span");
        span.textContent = newToDoItem.value;
        li.appendChild(span);

        // add to do to calendar events if date is provided
        if (dateConfirmed && dateInput.value) {
            const date = new Date(dateInput.value);
            console.log(date);
            window.calendar.addEvent({
                title: newToDoItem.value,
                start: date,
                allDay: true,
                color: "#97acc4",
            });
            const p = document.createElement("p");
            p.textContent = date.toLocaleDateString();
            li.appendChild(p);
            todos.push([newToDoItem.value, date]);
            dateInput.value = null;
            addToCalendarButton.innerHTML = "add date";
        } else {
            todos.push([newToDoItem.value, null]);
        }

        // Insert before the input li
        todoList.insertBefore(li, inputLi);

        // Insert hr before the input li
        todoList.insertBefore(document.createElement("hr"), inputLi);

        // clear user input
        newToDoItem.value = "";
        addToListButton.disabled = true;

        // update todo count
        totalTodos = todos.reduce((count) => count + 1, 0);
        todosCount.innerHTML = `To-Do Count: ${totalTodos}`;
        console.log("Total to-dos:", totalTodos);
    }
});

newToDoItem.addEventListener("input", () => {
    // check to make sure new to-do item is not blank
    if (newToDoItem.value.trim() == "") {
        addToListButton.disabled = true;
    } else {
        addToListButton.disabled = false;
    }
});

addToCalendarButton.addEventListener("click", () => {
    dateInput.classList.toggle("hidden");
    addToCalendarButton.classList.toggle("hidden");
    addToListButton.classList.toggle("hidden");
    confirmDateButton.classList.toggle("hidden");
    cancelButton.classList.toggle("hidden");
});

cancelButton.addEventListener("click", () => {
    dateInput.classList.toggle("hidden");
    addToCalendarButton.classList.toggle("hidden");
    addToListButton.classList.toggle("hidden");
    confirmDateButton.classList.toggle("hidden");
    cancelButton.classList.toggle("hidden");
    dateInput.value = null;
    dateConfirmed = false;
    addToCalendarButton.innerHTML = "add date";
});

confirmDateButton.addEventListener("click", () => {
    dateInput.classList.toggle("hidden");
    addToCalendarButton.classList.toggle("hidden");
    addToListButton.classList.toggle("hidden");
    confirmDateButton.classList.toggle("hidden");
    cancelButton.classList.toggle("hidden");
    dateConfirmed = true;
    addToCalendarButton.innerHTML = "change date";
});

dateInput.addEventListener("input", () => {
    if (dateInput.value) {
        confirmDateButton.disabled = false;
        dateError.classList.add("hidden");
    } else {
        confirmDateButton.disabled = true;
        dateError.classList.remove("hidden");
    }
});

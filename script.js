let events = [
    {
        name: "Web Development Workshop",
        date: "2026-07-15",
        description: "Learn HTML, CSS and JavaScript."
    },

    {
        name: "Tech Conference",
        date: "2026-06-01",
        description: "Annual technology conference."
    },

    {
        name: "Programming Contest",
        date: "2026-08-10",
        description: "Coding competition for students."
    }
];

const eventList = document.getElementById("eventList");
const addBtn = document.getElementById("addBtn");
const warning = document.getElementById("warning");
const searchInput = document.getElementById("searchInput");

function displayEvents(filteredEvents = events) {

    eventList.innerHTML = "";

    filteredEvents.forEach((event, index) => {

        let card = document.createElement("div");
        card.classList.add("event-card");

        let today = new Date();
        let eventDate = new Date(event.date);

        if (eventDate < today) {
            card.classList.add("past");
        }

        card.innerHTML = `
            <h3>${event.name}</h3>
            <p><strong>Date:</strong> ${event.date}</p>
            <p>${event.description}</p>
            <button class="delete-btn" onclick="deleteEvent(${index})">
                Delete
            </button>
        `;

        eventList.appendChild(card);
    });
}

function deleteEvent(index) {
    events.splice(index, 1);
    displayEvents();
}

addBtn.addEventListener("click", function () {

    let name = document.getElementById("eventName").value;
    let date = document.getElementById("eventDate").value;
    let description = document.getElementById("eventDescription").value;

    if (name === "" || date === "" || description === "") {

        warning.innerText = "Please fill all fields!";
        return;
    }

    warning.innerText = "";

    events.push({
        name: name,
        date: date,
        description: description
    });

    events.sort((a, b) => new Date(a.date) - new Date(b.date));

    displayEvents();

    document.getElementById("eventName").value = "";
    document.getElementById("eventDate").value = "";
    document.getElementById("eventDescription").value = "";
});

searchInput.addEventListener("keyup", function () {

    let value = searchInput.value.toLowerCase();

    let filtered = events.filter(event =>
        event.name.toLowerCase().includes(value) ||
        event.date.includes(value)
    );

    displayEvents(filtered);
});

displayEvents();
const form = document.getElementById("registrationForm");
const message = document.getElementById("message");
const participantList = document.getElementById("participantList");
const participantCount = document.getElementById("participantCount");

let participants = [];

function validateForm(name, email, age, technology, terms) {

    if (name.trim() === "") {
        return "Full name is required.";
    }

    if (!email.includes("@")) {
        return "Email is invalid.";
    }

    if (age <= 0) {
        return "Age must be greater than 0.";
    }

    if (age < 18) {
        return "Age must be at least 18.";
    }

    if (technology === "") {
        return "Please select a technology.";
    }

    if (!terms) {
        return "You must accept the terms.";
    }

    return "";
}

function renderParticipants() {

    participantList.innerHTML = "";

    participants.forEach(participant => {

        const li = document.createElement("li");

        li.textContent =
            `${participant.name} | ${participant.email} | ${participant.age} | ${participant.technology}`;

        participantList.appendChild(li);
    });

    participantCount.textContent = participants.length;
}

function clearForm() {
    form.reset();
}

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("fullName").value;
    const email = document.getElementById("email").value;
    const age = Number(document.getElementById("age").value);
    const technology = document.getElementById("technology").value;
    const terms = document.getElementById("terms").checked;

    const error = validateForm(
        name,
        email,
        age,
        technology,
        terms
    );

    if (error !== "") {

        message.className = "error";
        message.textContent = error;
        return;
    }

    const participant = {
        name,
        email,
        age,
        technology
    };

    participants.push(participant);

    message.className = "success";
    message.innerHTML =
        `${name} has been registered for the event.<br>
        Technology: ${technology}<br>
        Age: ${age}`;

    renderParticipants();

    clearForm();
});
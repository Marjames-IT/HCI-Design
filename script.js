
// COURSE BUTTON FUNCTION
function continueCourse(courseName) {
    alert("Welcome to " + courseName + "!\nYour course is ready. Happy learning!");
}

// NOTIFICATION BUTTON
document.querySelector(".notification").addEventListener("click", function() {
    alert("You have 3 notifications:\n\n1. New HCI activity\n2. Programming Quiz coming soon\n3. Database assignment reminder");
});

// NAVIGATION ACTIVE STATE
const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(link => {
    link.addEventListener("click", function() {
        navLinks.forEach(item => item.classList.remove("active"));
        this.classList.add("active");
    });
});

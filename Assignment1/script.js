/**
 * Prajwal S Huchchanagoudra - Personal Portfolio Scripts
 */

function welcomeMessage() {
    alert(
        "Welcome to Prajwal S Huchchanagoudra's Portfolio!\n\n" +
        "• City: Hubballi, Karnataka, India\n" +
        "• Education: B.E. Computer Science & Engineering (7.6 CGPA)\n" +
        "• Key Projects: Air Gesture Auth, Job/Internship Assistant Chatbot\n" +
        "• Hobbies: Video Editing, Coding, Gaming\n\n" +
        "Navigate through the Resume and Bio-data pages for full details!"
    );
}

document.addEventListener("DOMContentLoaded", () => {
    const page = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === page || (page === "" && link.getAttribute("href") === "index.html"));
    });
});

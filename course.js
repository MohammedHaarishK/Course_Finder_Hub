// Get selected course from localStorage
const course = JSON.parse(localStorage.getItem("cfh_selected_course"));

if (!course) {
    document.getElementById("courseTitle").innerHTML = "No Course Selected";
    document.getElementById("courseDescription").innerHTML =
        "Please go back and choose a course.";
} else {

    document.getElementById("courseTitle").textContent = course.title;

    document.getElementById("courseCategory").textContent =
        course.category;

    document.getElementById("courseInstructor").textContent =
        course.instructor;

    document.getElementById("courseRating").textContent =
        course.rating + " ⭐";

    document.getElementById("coursePrice").textContent =
        course.price === 0 ? "Free" : "$" + course.price;

    document.getElementById("courseLevel").textContent =
        course.level;

    document.getElementById("courseIcon").textContent =
        course.title
        .split(" ")
        .map(word => word[0])
        .slice(0,2)
        .join("")
        .toUpperCase();

    document.getElementById("courseDescription").textContent =
        "This course helps you learn " +
        course.title +
        ". It is suitable for " +
        course.level +
        " learners. Enroll now to improve your skills and complete hands-on projects.";
}

// Register Button
document.getElementById("registerBtn").addEventListener("click", () => {

    if (!course) return;

    alert(
        "Successfully Registered for:\n\n" +
        course.title
    );

});

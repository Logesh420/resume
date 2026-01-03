function showPage(pageId) {
    let pages = document.querySelectorAll(".page");
    pages.forEach(page => page.classList.remove("active"));
    document.getElementById(pageId).classList.add("active");
}
function createResume(event) {
    event.preventDefault();
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
     let about = document.getElementById("aboutYou").value;
     let profile = document.getElementById("profile").value;
    let skills = document.getElementById("skills").value;
    let projects = document.getElementById("projects").value;
    let contact = document.getElementById("contact").value;
    document.getElementById("output").innerHTML = `
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Skills:</b> ${about}</p>
        <p><b>Profile:</b> ${profile}</p>
        <p><b>About:</b> ${skills}</p>
        <p><b>Projects:</b> ${projects}</p>
        <p><b>Contact Us:</b> ${contact}</p>
    `;
}
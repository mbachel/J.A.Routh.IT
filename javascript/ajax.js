document.addEventListener('DOMContentLoaded', () => {
    let paragraph = "One of J.A. Routh IT's most recent works is building a streaming setup for a local content creator. This content creator would like to remain private, but has provided some images for our use.";
    let doc = document.getElementById("ajax");
    let xhr = new XMLHttpRequest();
    xhr.addEventListener("load", function() {
        doc.innerHTML = paragraph;
    });
    xhr.open("POST", "/previous-works.html");
    xhr.send();
});
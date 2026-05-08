function openForm(jobTitle) {
    document.getElementById("jobTitle").textContent = jobTitle;
    let modal = document.getElementById("applyModal");
    modal.style.display = "flex";
    setTimeout(() => modal.classList.add("active"), 10);
}

function closeForm() {
    let modal = document.getElementById("applyModal");
    modal.classList.remove("active");
    setTimeout(() => modal.style.display = "none", 300);
}

function submitForm(e) {
    e.preventDefault();
    alert("✅ Application submitted successfully! We will contact you soon.");
    closeForm();
    e.target.reset();
}

// Close modal when clicking outside
window.addEventListener("click", function(e) {
    let modal = document.getElementById("applyModal");
    if (e.target === modal) {
        closeForm();
    }
});

// Close modal with Escape key
window.addEventListener("keydown", function(e) {
    if (e.key === "Escape") {
        closeForm();
    }
});
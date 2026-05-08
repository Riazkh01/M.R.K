let form = document.getElementById("appointmentForm");

form.addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(name === "" || email === "" || message === ""){
        alert("Please sab fields fill karein!");
    }
    else if(!email.match(emailPattern)){
        alert("Valid email likhein!");
    }
    else{
        alert("✅ Appointment booked successfully!");

        form.reset();
    }
});
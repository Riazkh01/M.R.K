let form = document.querySelector("form");

form.addEventListener("submit", function(e){
    e.preventDefault(); 

    let inputs = document.querySelectorAll("input");

    let rating = inputs[0].value.trim();
    let comments = inputs[1].value.trim();

    if(rating === "" || comments === ""){
        alert("Please dono fields fill karein!");
    }
    else{
        alert("Thank you! Aapka feedback submit ho gaya ");

        form.reset();
    }
});




let forme = document.querySelector(".about-q form");

forme.addEventListener("submit", function(e){
    e.preventDefault(); // page reload stop

    let inputs = forme.querySelectorAll("input");
    let name = inputs[0].value.trim();
    let email = inputs[1].value.trim();
    let category = forme.querySelector("select").value;
    let message = forme.querySelector("textarea").value.trim();

    // Email pattern check
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(name === "" || email === "" || message === ""){
        alert("Please sab fields fill karein!");
    }
    else if(!email.match(emailPattern)){
        alert("Please valid email likhein!");
    }
    else{
        alert("Aapki query successfully submit ho gayi!\nHam jald contact kareinge.");

        forme.reset(); // form clear
    }
});
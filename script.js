// BOTON HERO

function showMessage(){

    alert(
        "Environmental problems in Ocaña require immediate attention from citizens and authorities."
    );

}

// CAMBIO DE TEMA

function changeTheme(){

    document.body.classList.toggle("dark-mode");

}

// INFORMACION RIOS

function riverInfo(){

    alert(
        "River pollution is caused mainly by garbage disposal and lack of environmental culture."
    );

}

// INFORMACION AIRE

function airInfo(){

    alert(
        "Air pollution affects respiratory health and increases environmental damage."
    );

}

// INFORMACION DEFORESTACION

function forestInfo(){

    alert(
        "Deforestation reduces biodiversity and increases climate change effects."
    );

}

// APOYO CAMPAÑA

function supportCampaign(){

    alert(
        "Thank you for supporting environmental awareness in Ocaña!"
    );

}

// FORMULARIO

document
    .getElementById("contactForm")
    .addEventListener("submit", function(event){

        event.preventDefault();

        alert(
            "Message sent successfully!"
        );

    });
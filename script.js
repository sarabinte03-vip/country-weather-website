
function searchCountry() {

    var name = document.getElementById("countryName").value;

    var web = "https://restcountries.com/v3.1/name/" + name;

    fetch(web)

    .then(response => response.json())

    .then(data => moreSteps(data));

}

function moreSteps(data) {

    var countryContainer =
    document.getElementById("showCountries");

    countryContainer.innerHTML = "";

    for (var a = 0; a < 5 && a < data.length; a++) {

        var newDiv = document.createElement("div");

        newDiv.classList.add("format");
        
        
        newDiv.innerHTML =

    "<div><b>Country Name: </b>" +
    data[a].name.common +
    "</div>" +

    "<div><img src='" +
    data[a].flags.png + "'></div>";
    
    countryContainer.appendChild(newDiv);

    }

}

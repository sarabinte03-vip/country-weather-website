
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

    if (data.status == 404) {
        countryContainer.innerHTML = "No Country Found";
        return;
    }

    for (var a = 0; a < 5 && a < data.length; a++) {

        var newDiv = document.createElement("div");

        newDiv.classList.add("format");

        var capital = data[a].capital ?
        data[a].capital[0] : "Not Available";

        var population = data[a].population;

        var area = data[a].area;

        var languages = data[a].languages ?
        Object.values(data[a].languages).join(", ") :
        "Not Available";

        var currency = data[a].currencies ?
        Object.values(data[a].currencies)
        .map(item => item.name).join(", ") :
        "Not Available";

        var timezones = data[a].timezones ?
        data[a].timezones.join(", ") :
        "Not Available";


        newDiv.innerHTML =

        "<h2>" + data[a].name.common + "</h2>" +

        "<img src='" + data[a].flags.png + "'>" +

        "<p><b>Capital:</b> " + capital + "</p>" +

        "<p><b>Population:</b> " +
        population.toLocaleString() + "</p>" +

        "<p><b>Region:</b> " + data[a].region + "</p>" +

        "<p><b>Area:</b> " +
        area.toLocaleString() + " km²</p>" +

        "<button class='details'>More Details</button>" +

        "<div class='extraInfo' style='display:none;'>" +

        "<p><b>Official Name:</b> " +
        data[a].name.official + "</p>" +

        "<p><b>Languages:</b> " +
        languages + "</p>" +

        "<p><b>Currency:</b> " +
        currency + "</p>" +

        "<p><b>Time Zones:</b> " +
        timezones + "</p>" +

        "<div class='weather'></div>" +

        "</div>";


        countryContainer.appendChild(newDiv);

        addDetailsButton(newDiv, capital);

    }

}


// MORE DETAILS BUTTON

function addDetailsButton(card, capital) {

    var button = card.querySelector(".details");

    var extra = card.querySelector(".extraInfo");

    var weatherBox = card.querySelector(".weather");

    button.onclick = function() {

        if (extra.style.display == "none") {

            extra.style.display = "block";

            button.innerHTML = "Hide Details";

            if (weatherBox.innerHTML == "") {

                getWeather(capital, weatherBox);

            }

        }

        else {

            extra.style.display = "none";

            button.innerHTML = "More Details";

        }

    };

}

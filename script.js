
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

function getWeather(capital, weatherBox) {

    if (capital == "Not Available") {

        weatherBox.innerHTML = "Capital not available";

        return;

    }

    var web =
    "https://geocoding-api.open-meteo.com/v1/search?name="
    + encodeURIComponent(capital)
    + "&count=1&language=en&format=json";


    fetch(web)

    .then(response => response.json())

    .then(data => {

        if (!data.results || data.results.length == 0) {

            throw new Error("Location not found");

        }

        var latitude = data.results[0].latitude;

        var longitude = data.results[0].longitude;


        var weatherAPI =
        "https://api.open-meteo.com/v1/forecast?latitude="
        + latitude
        + "&longitude=" + longitude
        + "&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code";


        fetch(weatherAPI)

        .then(response => response.json())

        .then(weatherData => {

            showWeather(weatherData, capital, weatherBox);

        })

        .catch(error => {

            weatherBox.innerHTML = "Weather data not available";

        });

    })

    .catch(error => {

        weatherBox.innerHTML = "Weather information not found";

    });

}

function showWeather(data, capital, weatherBox) {

    var current = data.current;

    var weatherCode = current.weather_code;

    var description = "Unknown";

    if (weatherCode == 0) {
        description = "Clear Sky";
    }

    else if (weatherCode <= 3) {
        description = "Cloudy";
    }

    else if (weatherCode <= 48) {
        description = "Foggy";
    }

    else if (weatherCode <= 67) {
        description = "Rainy";
    }

    else if (weatherCode <= 77) {
        description = "Snowy";
    }

    else if (weatherCode <= 82) {
        description = "Rain Showers";
    }

    else if (weatherCode >= 95) {
        description = "Thunderstorm";
    }


    weatherBox.innerHTML =

    "<h3>Weather Information - " + capital + "</h3>" +

    "<p><b>Weather:</b> " + description + "</p>" +

    "<p><b>Temperature:</b> " +
    current.temperature_2m + " °C</p>" +

    "<p><b>Feels Like:</b> " +
    current.apparent_temperature + " °C</p>" +

    "<p><b>Humidity:</b> " +
    current.relative_humidity_2m + "%</p>" +

    "<p><b>Wind Speed:</b> " +
    current.wind_speed_10m + " km/h</p>";

}

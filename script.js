function searchCountry() {

    var name = document.getElementById("countryName").value;

    var web = "https://countriesnow.space/api/v0.1/countries/info?returns=capital,region,currency,flag,iso2,iso3";

    fetch(web)

    .then(response => response.json())

    .then(data => {

        console.log(data);

        if (data.error == true) {
            alert("Unable to get country data");
            return;
        }

        var countries = data.data;

        var found = countries.filter(country =>
            country.name.toLowerCase() == name.toLowerCase()
        );

        if (found.length == 0) {
            alert("Country not found");
            return;
        }

        moreSteps(found);

    })

    .catch(error => {

        console.log("Error:", error);

        alert("Unable to fetch country information");

    });

}
function moreSteps(data) {

    var countryContainer =
    document.getElementById("showCountries");

    countryContainer.innerHTML = "";

    for (var a = 0; a < data.length; a++) {

        var newDiv = document.createElement("div");

        newDiv.classList.add("format");

        newDiv.innerHTML =

        "<h2>" + data[a].name + "</h2>" +

        "<img src='" + data[a].flag + "'>" +

        "<p><b>Capital:</b> " +
        data[a].capital + "</p>" +

        "<p><b>Region:</b> " +
        data[a].subregion || "Not Available"+ "</p>" +

        "<p><b>Currency:</b> " +
        data[a].currency + "</p>";

        countryContainer.appendChild(newDiv);

    }

}
function getExtraData(countryName, card) {

    var web = "https://restcountries.com/v3.1/name/"
    + encodeURIComponent(countryName);

    fetch(web)

    .then(response => response.json())

    .then(data => {

        var country = data[0];

        var extra = document.createElement("div");

        extra.innerHTML =

        "<p><b>Population:</b> " +
        country.population.toLocaleString() + "</p>" +

        "<p><b>Area:</b> " +
        country.area.toLocaleString() + " km²</p>";

        card.appendChild(extra);

    })

    .catch(error => {

        console.log("Additional country data unavailable");

    });

}

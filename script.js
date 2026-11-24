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

    var country = data[0];

    var newDiv = document.createElement("div");

    newDiv.classList.add("format");

    newDiv.innerHTML =

    "<h2>" + country.name + "</h2>" +

    "<img src='" + country.flag + "'>" +

    "<p><b>Capital:</b> " +
    country.capital + "</p>" +

    "<p><b>Currency:</b> " +
    country.currency + "</p>" +

    "<p><b>Region:</b> <span id='region'>Loading...</span></p>" +

    "<p><b>Population:</b> <span id='population'>Loading...</span></p>" +

    "<p><b>Area:</b> <span id='area'>Loading...</span></p>";

    countryContainer.appendChild(newDiv);

    var code = country.iso2;

    var regionURL =
    "https://api.worldbank.org/v2/country/" +
    code + "?format=json";

    var populationURL =
    "https://api.worldbank.org/v2/country/" +
    code + "/indicator/SP.POP.TOTL?format=json&per_page=100";

    var areaURL =
    "https://api.worldbank.org/v2/country/" +
    code + "/indicator/AG.LND.TOTL.K2?format=json&per_page=100";

    Promise.all([
        fetch(regionURL).then(response => response.json()),
        fetch(populationURL).then(response => response.json()),
        fetch(areaURL).then(response => response.json())
    ])

    .then(results => {

        var regionData = results[0];
        var populationData = results[1];
        var areaData = results[2];

        if (regionData[1] && regionData[1][0]) {

            document.getElementById("region").innerText =
            regionData[1][0].region.value;

        }

        if (populationData[1]) {

            var population = populationData[1].find(
                item => item.value !== null
            );

            if (population) {

                document.getElementById("population").innerText =
                population.value.toLocaleString();

            }

        }

        if (areaData[1]) {

            var area = areaData[1].find(
                item => item.value !== null
            );

            if (area) {

                document.getElementById("area").innerText =
                area.value.toLocaleString() + " km²";

            }

        }

    })

    .catch(error => {

        console.log("Extra country data error:", error);

    });

}
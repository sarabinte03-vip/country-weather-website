
function searchCountry() {

    var name = document.getElementById("countryName").value;

    var web = "https://restcountries.com/v3.1/name/" + name;

    fetch(web)

    .then(response => response.json())

    .then(data => moreSteps(data));

}

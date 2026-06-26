async function getCat() {
    let response = await fetch(
        "https://api.thecatapi.com/v1/images/search"
    );

    let data = await response.json();

    document.getElementById("cat").src = data[0].url;
}


async function getDog() {
    let response = await fetch(
        "https://dog.ceo/api/breeds/image/random"
    );

    let data = await response.json();

    document.getElementById("dog").src = data.message;
}

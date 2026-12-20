function addMovie() {
    var titleInput = document.getElementById("inputTitle");
    var yearInput = document.getElementById("inputYear");
    var actorsInput = document.getElementById("inputActors");

    var movieTitle = titleInput.value.trim();
    var movieYear = yearInput.value.trim();
    var movieActors = actorsInput.value.trim();

    if (movieTitle === "") {
        alert("Movie title cannot be empty");
        return;
    }
    if (movieYear === "") {
        alert("Movie year cannot be empty");
        return;
    }
    if (movieActors === "") {
        alert("Movie actors cannot be empty");
        return;
    }

    var li = document.createElement("li");
    li.innerHTML = "<input type='checkbox'> ";
    // Tekst od użytkownika dodajemy jako zwykły tekst, żeby nie był interpretowany jako HTML
    li.appendChild(document.createTextNode(movieTitle + ", " + movieYear + ", " + movieActors));
    document.getElementById("moviesList").appendChild(li);

    titleInput.value = "";
    yearInput.value = "";
    actorsInput.value = "";
}

function deleteSelected() {
    var moviesList = document.getElementById("moviesList");
    var checkedBoxes = document.querySelectorAll("#moviesList input[type='checkbox']:checked");

    for (var i = 0; i < checkedBoxes.length; i++) {
        moviesList.removeChild(checkedBoxes[i].parentNode);
    }
}

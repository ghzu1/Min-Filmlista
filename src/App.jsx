import { useState } from "react";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);

  function addMovie(e) {
    e.preventDefault();

    const title = e.target.title.value;
    const grade = e.target.grade.value;

    if (title === "" || grade === "") {
      alert("Du måste fylla i både titel och betyg.");
      return;
    }

    const newMovie = {
      title: title,
      grade: Number(grade)
    };

    setMovies([...movies, newMovie]);

    e.target.reset();
  }

  function deleteMovie(index) {
    const newMovies = [...movies];
    newMovies.splice(index, 1);
    setMovies(newMovies);
  }

  function orderAlphabetic() {
    const newMovies = [...movies];

    newMovies.sort(function (a, b) {
      return a.title.localeCompare(b.title);
    });

    setMovies(newMovies);
  }

  function orderGrade() {
    const newMovies = [...movies];

    newMovies.sort(function (a, b) {
      return b.grade - a.grade;
    });

    setMovies(newMovies);
  }

  function getStars(grade) {
    let stars = [];

    for (let i = 0; i < grade; i++) {
      stars.push(
        <img key={i} src="/images/star.png" alt="Star" />
      );
    }

    return stars;
  }

  return (
    <div className="container">
      <h1>Min filmlista</h1>

      <form onSubmit={addMovie}>
        <fieldset>
          <legend>Lägg till en film</legend>

          <label htmlFor="title">Titel:</label>
          <input type="text" id="title" name="title" className="form-control" />

          <label htmlFor="grade">Betyg:</label>
          <select id="grade" name="grade" className="form-control">
            <option value="">Välj betyg här...</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </select>

          <button className="btn btn-success mt-3">Spara film</button>
        </fieldset>
      </form>

      <hr />

      <h2>Mina filmer</h2>

      <ul id="movie-list">
        {movies.map(function (movie, index) {
          return (
            <li key={index}>
              {movie.title}

              <img
                src="/images/delete.png"
                alt="Delete movie"
                className="delete-movie"
                onClick={() => deleteMovie(index)}
              />

              {getStars(movie.grade)}
            </li>
          );
        })}
      </ul>

      <button className="btn btn-primary" onClick={orderAlphabetic}>
        Alfabetisk ordning
      </button>

      <button className="btn btn-primary ms-2" onClick={orderGrade}>
        Betygsordning
      </button>
    </div>
  );
}

export default App;
import { useState } from "react";
import AddMovieForm from "./components/AddMovieForm";
import MovieList from "./components/MovieList";
import OrderByAlphaButton from "./components/OrderByAlphaButton";
import OrderByGradeButton from "./components/OrderByGradeButton";

function App() {
  const [movies, setMovies] = useState([]);

  function addMovie(movie) {
    setMovies([...movies, movie]);
  }

  function deleteMovie(index) {
    const newMovies = [...movies];
    newMovies.splice(index, 1);
    setMovies(newMovies);
  }

  function orderAlphabetic() {
    const newMovies = [...movies];
    newMovies.sort((a, b) => a.title.localeCompare(b.title));
    setMovies(newMovies);
  }

  function orderGrade() {
    const newMovies = [...movies];
    newMovies.sort((a, b) => b.grade - a.grade);
    setMovies(newMovies);
  }

  return (
    <div className="container">
      <h1>Min filmlista</h1>

      <AddMovieForm onAddMovie={addMovie} />

      <hr />

      <h2>Mina filmer</h2>

      <MovieList movies={movies} onDeleteMovie={deleteMovie} />

      <OrderByAlphaButton onOrder={orderAlphabetic} />
      <OrderByGradeButton onOrder={orderGrade} />
    </div>
  );
}

export default App;
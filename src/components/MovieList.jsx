import Movie from "./Movie";

function MovieList({ movies, onDeleteMovie }) {
  return (
    <ul id="movie-list">
      {movies.map((movie, index) => (
        <Movie key={index} movie={movie} onDelete={() => onDeleteMovie(index)} />
      ))}
    </ul>
  );
}

export default MovieList;

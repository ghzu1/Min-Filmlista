function Movie({ movie, onDelete }) {
  function getStars(grade) {
    const stars = [];
    for (let i = 0; i < grade; i++) {
      stars.push(<img key={i} src="/images/star.png" alt="Star" />);
    }
    return stars;
  }

  return (
    <li>
      {movie.title}
      <img
        src="/images/delete.png"
        alt="Delete movie"
        className="delete-movie"
        onClick={onDelete}
      />
      {getStars(movie.grade)}
    </li>
  );
}

export default Movie;

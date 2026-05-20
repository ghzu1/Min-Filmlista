function AddMovieForm({ onAddMovie }) {
  function handleSubmit(e) {
    e.preventDefault();

    const title = e.target.title.value;
    const grade = e.target.grade.value;

    if (title === "" || grade === "") {
      alert("Du måste fylla i både titel och betyg.");
      return;
    }

    onAddMovie({ title, grade: Number(grade) });
    e.target.reset();
  }

  return (
    <form onSubmit={handleSubmit}>
      <fieldset>
        <legend>Lägg till en film</legend>

        <label htmlFor="title">Titel:</label>
        <input type="text" id="title" name="title" className="form-control" />

        <label htmlFor="grade">Betyg:</label>
        <select id="grade" name="grade" className="form-select">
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
  );
}

export default AddMovieForm;

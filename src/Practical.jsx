function Practical({ person, next, previous, setPerson }) {
  function handleSubmit(e) {
    e.preventDefault();

    const companyName = e.target.companyName.value;
    const positionTitle = e.target.positionTitle.value;
    const responsibilities = e.target.responsibilities.value;
    const dateFrom = e.target.dateFrom.value;
    const dateUntil = e.target.dateUntil.value;

    setPerson((prev) => ({
      ...prev,
      companyName,
      positionTitle,
      responsibilities,
      dateFrom,
      dateUntil,
    }));

    next();
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>Practical Experience</h2>

      <label htmlFor="companyName">Company Name</label>
      <input
        type="text"
        id="companyName"
        name="companyName"
        defaultValue={person.companyName || ""}
        required
      />

      <label htmlFor="positionTitle">Position Title</label>
      <input
        type="text"
        id="positionTitle"
        name="positionTitle"
        defaultValue={person.positionTitle || ""}
        required
      />

      <label htmlFor="responsibilities">Main Responsibilities</label>
      <textarea
        id="responsibilities"
        name="responsibilities"
        rows="4"
        defaultValue={person.responsibilities || ""}
        required
      />

      <label htmlFor="dateFrom">From</label>
      <input
        type="date"
        id="dateFrom"
        name="dateFrom"
        defaultValue={person.dateFrom || ""}
        required
      />

      <label htmlFor="dateUntil">Until</label>
      <input
        type="date"
        id="dateUntil"
        name="dateUntil"
        defaultValue={person.dateUntil || ""}
        required
      />

      <div className="form-navigation">
        <button type="button" onClick={previous}>Previous</button>
        <button type="submit">Next</button>
      </div>
    </form>
  );
}

export default Practical;

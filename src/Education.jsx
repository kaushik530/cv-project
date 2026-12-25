function Education({ person, next, previous, setPerson }) {
  function handleSubmit(e) {
    e.preventDefault();

    const schoolName = e.target.schoolName.value;
    const studyTitle = e.target.studyTitle.value;
    const studyDate = e.target.studyDate.value;

    setPerson((prev) => ({
      ...prev,
      schoolName,
      studyTitle,
      studyDate,
    }));

    next();
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>Education</h2>

      <label htmlFor="schoolName">School Name</label>
      <input
        type="text"
        id="schoolName"
        name="schoolName"
        defaultValue={person.schoolName || ""}
        required
      />

      <label htmlFor="studyTitle">Title of Study</label>
      <input
        type="text"
        id="studyTitle"
        name="studyTitle"
        defaultValue={person.studyTitle || ""}
        required
      />

      <label htmlFor="studyDate">Date of Study</label>
      <input
        type="date"
        id="studyDate"
        name="studyDate"
        defaultValue={person.studyDate || ""}
        required
      />

      <div className="form-navigation">
        <button type="button" onClick={previous}>Previous</button>
        <button type="submit">Next</button>
      </div>
    </form>
  );
}

export default Education;

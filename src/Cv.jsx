function Cv({ person, setPerson, setPage }) {
  function handleEdit() {
    setPerson({
      fullName: "",
      email: "",
      phone: "",
      companyName: "",
      positionTitle: "",
      responsibilities: "",
      dateFrom: "",
      dateUntil: "",
      schoolName: "",
      studyTitle: "",
      studyDate: "",
    });

    setPage(0);
  }

  return (
    <div className="cv">
      <header>
        <h1>{person.fullName}</h1>
        <p>
          {person.email} | {person.phone}
        </p>
      </header>

      <hr />

      <section>
        <h2>Practical Experience</h2>
        <h3>{person.positionTitle}</h3>
        <p>{person.companyName}</p>
        <p>{person.responsibilities}</p>
        <p>
          {person.dateFrom} - {person.dateUntil}
        </p>
      </section>

      <hr />

      <section>
        <h2>Education</h2>
        <h3>{person.schoolName}</h3>
        <p>{person.studyTitle}</p>
        <p>{person.studyDate}</p>
      </section>

      <div className="form-navigation">
        <button type="button" onClick={() => setPage(2)}>
          Previous
        </button>
        <button type="button" onClick={handleEdit}>
          Start Over
        </button>
      </div>
    </div>
  );
}

export default Cv;

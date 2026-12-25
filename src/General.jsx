function General({ person, next, setPerson }) {
  function handleSubmit(e) {
    e.preventDefault();

    const fullName = e.target.fullName.value;
    const email = e.target.email.value;
    const phone = e.target.phone.value;

    setPerson((prev) => ({ ...prev, fullName, email, phone }));
    next();
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>General Information</h2>

      <label htmlFor="fullName">Full Name</label>
      <input
        type="text"
        id="fullName"
        name="fullName"
        defaultValue={person.fullName || ""}
        required
      />

      <label htmlFor="email">Email</label>
      <input
        type="email"
        id="email"
        name="email"
        defaultValue={person.email || ""}
        required
      />

      <label htmlFor="phone">Phone Number</label>
      <input
        type="tel"
        id="phone"
        name="phone"
        defaultValue={person.phone || ""}
        required
      />

      <button type="submit">Next</button>
    </form>
  );
}

export default General;

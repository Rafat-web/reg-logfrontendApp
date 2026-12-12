export default function Register({ onRegistered, onGoToLogin }) {
  function handleSubmit(event) {
    event.preventDefault();
    onRegistered();
  }

  return (
    <main className="page">
      <section className="card">
        <h1>Create your account</h1>
        <p>Enter your details to get started.</p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="fullName">Full name</label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            minLength="5"
            maxLength="100"
            required
          />

          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" required />

          <label htmlFor="mobile">Mobile number</label>
          <input
            id="mobile"
            name="mobile"
            type="tel"
            inputMode="numeric"
            pattern="[0-9]{10}"
            maxLength="10"
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            minLength="8"
            required
          />

          <label htmlFor="confirmPassword">Confirm password</label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            required
          />

          <button type="submit">Create account</button>
        </form>

        <p>
          Already have an account?{" "}
          <button className="text-button" type="button" onClick={onGoToLogin}>
            Sign in
          </button>
        </p>
      </section>
    </main>
  );
}
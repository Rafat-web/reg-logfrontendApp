export default function Login({ message, onGoToRegister }) {
  function handleSubmit(event) {
    event.preventDefault();
    alert("Login form submitted");
  }

  return (
    <main className="page">
      <section className="card">
        <h1>Welcome back</h1>
        <p>Sign in to continue.</p>

        {message && <p role="status">{message}</p>}

        <form onSubmit={handleSubmit}>
          <label htmlFor="identifier">Email or mobile number</label>
          <input
            id="identifier"
            name="identifier"
            type="text"
            autoComplete="username"
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
          />

          <button type="submit">Sign in</button>
        </form>

        <p>
          Don’t have an account?{" "}
          <button
            className="text-button"
            type="button"
            onClick={onGoToRegister}
          >
            Create one
          </button>
        </p>
      </section>
    </main>
  );
}
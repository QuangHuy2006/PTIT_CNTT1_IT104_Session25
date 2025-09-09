const LoginPage = () => {
  return (
    <>
      <main className="container">
        <div className="login-container">
          <h2>Login account</h2>
          <form>
            <div className="form-group">
              <label htmlFor="username">Your email</label>
              <input type="text" id="username" placeholder="name@company.com" />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input type="password" id="password" placeholder="******" />
            </div>
            <div>
              <button type="submit">Login an account</button>
            </div>
          </form>
        </div>
      </main>
    </>
  );
};

export default LoginPage;

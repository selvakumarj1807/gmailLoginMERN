function Login() {

  const googleLogin = () => {
    window.open("http://localhost:5000/auth/google", "_self");
  };

  return (
    <div>
      <h1>Login Page</h1>

      <button onClick={googleLogin}>
        Login with Gmail
      </button>
    </div>
  );
}

export default Login;
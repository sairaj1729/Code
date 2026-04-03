import loginImg from "../assets/Images/login.jpg";
import Template from "../components/core/Auth/Template";

function Login() {
  return (
    <Template
      title="Welcome Back, Champ!"
      description1="Push your limits and track your fitness journey."
      description2="Sign in to access personalized workout plans and progress stats."
      image={loginImg}
      formType="login"
    />
  );
}

export default Login;

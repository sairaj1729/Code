import signupImg from "../assets/Images/signup.avif";
import Template from "../components/core/Auth/Template";

function Signup() {
  return (
    <Template
      title="Join the FitNation and transform your body"
      description1="Train with expert coaches, personalized plans, and real results."
      description2="Your fitness journey starts here — let’s crush those goals together!"
      image={signupImg}
      formType="signup"
    />
  );
}

export default Signup;

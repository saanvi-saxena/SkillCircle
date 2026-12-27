import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Sparkles, ArrowRight, Eye, EyeOff } from "lucide-react";
import { loginUser, registerUser } from "../services/authService";
import "./Auth.css";

function Auth() {
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      let response;

      if (isLogin) {
        response = await loginUser({
          email: formData.email,
          password: formData.password,
        });
      } else {
        response = await registerUser(formData);

        // Automatically log in after successful registration
        response = await loginUser({
          email: formData.email,
          password: formData.password,
        });
      }

      localStorage.setItem("skillcircle_token", response.token);
      localStorage.setItem(
        "skillcircle_user",
        JSON.stringify(response.user)
      );

      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <Link to="/" className="auth-brand">
        <span className="brand-icon"><Sparkles size={19} /></span>
        SkillCircle<span className="brand-dot">.</span>
      </Link>

      <div className="auth-container">
        <div className="auth-info">
          <span className="section-kicker">YOUR COMMUNITY AWAITS</span>

          <h1>
            Great things
            <br />
            happen in
            <br />
            <span>good company.</span>
          </h1>

          <p>
            Meet learners, share your strengths and find
            opportunities to grow together.
          </p>

          <div className="auth-info-note">
            <Sparkles size={18} />
            Learn. Teach. Collaborate. Grow.
          </div>
        </div>

        <div className="auth-card">
          <div className="auth-tabs">
            <button
              className={isLogin ? "active" : ""}
              onClick={() => {
                setIsLogin(true);
                setError("");
              }}
              type="button"
            >
              Login
            </button>

            <button
              className={!isLogin ? "active" : ""}
              onClick={() => {
                setIsLogin(false);
                setError("");
              }}
              type="button"
            >
              Register
            </button>
          </div>

          <div className="auth-heading">
            <h2>{isLogin ? "Welcome back!" : "Join SkillCircle"}</h2>
            <p>
              {isLogin
                ? "Enter your details to continue learning."
                : "Create your account and find your circle."}
            </p>
          </div>

          {error && <div className="auth-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            {!isLogin && (
              <div className="form-group">
                <label htmlFor="name">Full name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
            )}

            <div className="form-group">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>

              <div className="password-wrapper">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >
              {loading
                ? "Please wait..."
                : isLogin
                  ? "Login to SkillCircle"
                  : "Create account"}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <p className="auth-switch">
            {isLogin ? "New to SkillCircle?" : "Already have an account?"}
            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setError("");
              }}
            >
              {isLogin ? "Create account" : "Login"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Auth;
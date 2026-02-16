
import { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import logo from "/src/assets/logo.png";
import "./Login.css"; 


const BannerSlider = () => {
  const slides = [
    { title: "Trade with Trust ✅", subtitle: "Jahan har sauda deliver hota hai" },
    { title: "Real Trade, Real Delivery", subtitle: "Har sauda poora bharose ke sath" },
    { title: "Har Sauda Bharose Ke Saath", subtitle: "Transparency aur reliability" },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="banner-slider">
      {slides.map((slide, idx) => (
        <div
          key={idx}
          className={`banner-slide ${idx === currentSlide ? "active" : ""}`}
        >
          <h1>{slide.title}</h1>
          <p>{slide.subtitle}</p>
        </div>
      ))}
      <div className="slider-dots">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`dot ${idx === currentSlide ? "active" : ""}`}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default function LoginPage() {
  const navigate = useNavigate();
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);
  const [userRole, setUserRole] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [otpMessage, setOtpMessage] = useState("");
  const [resendTimer, setResendTimer] = useState(0);
  const otpRef = useRef(null);

  const credentials = {
    "1111111111": { role: "admin", otp: "1111" },
    "2222222222": { role: "broker", otp: "2222" },
    "3333333333": { role: "cm", otp: "3333" },
    "9667373669": { role: "admin", otp: "1234" },
  };

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    const role = localStorage.getItem("role");
    if (isLoggedIn && role) {
      if (role === "admin") navigate("/admin");
      if (role === "broker") navigate("/broker");
      if (role === "cm") navigate("/cm");
    }
  }, [navigate]); 

  useEffect(() => {
    let timer;
    if (resendTimer > 0) {
      timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [resendTimer]);

  const handleSendOtp = (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!/^\d{10}$/.test(mobile)) {
      setErrorMessage("Please enter a valid 10-digit mobile number");
      return;
    }

    if (!credentials[mobile]) {
      setStep(3);
      return;
    }

    setUserRole(credentials[mobile].role);
    setOtpMessage(`OTP sent to ${mobile}`);
    setStep(2);
    setResendTimer(30);
    setTimeout(() => otpRef.current?.focus(), 100);
  };

  const handleResendOtp = () => {
    setOtpMessage(`OTP resent to ${mobile}`);
    setResendTimer(30);
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    setErrorMessage("");
    if (otp !== credentials[mobile].otp) {
      setErrorMessage("Invalid OTP");
      return;
    }
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("role", userRole);
    if (userRole === "admin") navigate("/admin");
    if (userRole === "broker") navigate("/broker");
    if (userRole === "cm") navigate("/cm");
  };

  const handleBack = () => {
    setStep(1);
    setOtp("");
    setOtpMessage("");
    setErrorMessage("");
    setResendTimer(0);
  };

  return (
    <div className="login-page">
      <BannerSlider />
      <div className="login-card">
        <img src={logo} alt="Company Logo" className="logo" />

        {step === 1 && (
          <form onSubmit={handleSendOtp} className="form">
            <h2>Welcome Back!</h2>
            <p>Enter your mobile number to login</p>
            <input
              type="tel"
              maxLength={10}
              placeholder="Mobile Number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
            />
            {errorMessage && <p className="error">{errorMessage}</p>}
            <button type="submit">Send OTP</button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleVerifyOtp} className="form">
            
            <h2>Enter OTP</h2>
            {otpMessage && <p className="success">{otpMessage}</p>}
            {errorMessage && <p className="error">{errorMessage}</p>}
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              ref={otpRef}
            />
            <button type="submit">Verify OTP</button>
            <div className="resend">
              {resendTimer > 0 ? (
                <span>Resend OTP in {resendTimer}s</span>
              ) : (
                <button type="button" onClick={handleResendOtp}>
                  Resend OTP
                </button>
              )}
            </div>
          </form>
        )}

        {step === 3 && (
          <div className="form">
            <h2>Number Not Registered</h2>
            <p>
              The mobile number <strong>{mobile}</strong> is not registered.
            </p>
            <Link to={`/register?mobile=${mobile}`} className="register-btn">
              Register Now
            </Link>
            <button type="button" onClick={() => setStep(1)} className="back-btn">
              Back
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

import React, { useState, useEffect, useRef } from "react";
import "./Register.css";

const BannerSlider = () => {
  const slides = [
    {
      title: "Trade with Trust ✅",
      subtitle: "Jahan har sauda deliver hota hai",
    },
    {
      title: "Real Trade, Real Delivery",
      subtitle: "Har sauda poora bharose ke sath",
    },
    {
      title: "Har Sauda Bharose Ke Saath",
      subtitle: "Transparency aur reliability",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const sliderRef = useRef(null);
  const startX = useRef(0);
  const isDragging = useRef(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);

  const handleMouseDown = (e) => {
    isDragging.current = true;
    startX.current = e.clientX;
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    const diff = e.clientX - startX.current;
    if (diff > 50) {
      prevSlide();
      isDragging.current = false;
    } else if (diff < -50) {
      nextSlide();
      isDragging.current = false;
    }
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  return (
    <div className="custom-banner-slider">
      <div
        className="custom-banner"
        ref={sliderRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <h2 className="custom-banner-title">{slides[currentIndex].title}</h2>
        <p className="custom-banner-subtitle">
          {slides[currentIndex].subtitle}
        </p>
      </div>

      <div className="custom-dots-container">
        {slides.map((_, idx) => (
          <span
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`custom-dot ${idx === currentIndex ? "custom-active-dot" : ""}`}
          ></span>
        ))}
      </div>
    </div>
  );
};

const RegisterForm = () => {
  const [formData, setFormData] = useState({
    constitution: "",
    name: "",
    mobile: "",
    terms: false,
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Registration data:", formData);
    setSubmitted(true);
  };

  return (
    <div className="custom-form-wrapper">
      <div className="custom-register-form">
        <h2 className="custom-form-title">Registration Form</h2>
        <form onSubmit={handleSubmit} className="custom-form-content">
          <div className="custom-form-row">
            <div className="custom-form-field">
              <label>Constitution*</label>
              <select
                name="constitution"
                value={formData.constitution}
                onChange={handleChange}
                required
                className="custom-input-field"
              >
                <option value="">Select Constitution</option>
                <option value="individual">Individual</option>
                <option value="company">Company</option>
                <option value="partnership">Partnership</option>
              </select>
            </div>

            <div className="custom-form-field">
              <label>Name*</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter Your Name"
                className="custom-input-field"
              />
            </div>

            <div className="custom-form-field">
              <label>Mobile No*</label>
              <input
                type="tel"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                required
                placeholder="Enter Mobile Number"
                className="custom-input-field"
                pattern="[0-9]{10}" 
                maxLength={10} 
                title="Mobile number must be exactly 10 digits" 
              />
            </div>
          </div>

          <div className="custom-form-terms">
            <input
              type="checkbox"
              name="terms"
              checked={formData.terms}
              onChange={handleChange}
              required
            />
            <label>
              I accept the{" "}
              <a href="/terms" className="custom-terms-link">
                Terms & Conditions
              </a>
            </label>
          </div>

          <button type="submit" className="custom-submit-btn">
            Register
          </button>
        </form>

        {submitted && (
          <p className="custom-success-msg">Form submitted successfully!</p>
        )}
      </div>
    </div>
  );
};

const RegisterPage = () => {
  return (
    <div className="custom-register-page">
      <BannerSlider />
      <RegisterForm />
    </div>
  );
};

export default RegisterPage;

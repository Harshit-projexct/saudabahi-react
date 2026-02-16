
// import React, { useState, useRef, useEffect } from "react";
// import { Link } from "react-router-dom";
// import "./Navbar.css"; 

// const Navbar = () => {
//   const [showSubNav, setShowSubNav] = useState(false);
//   const [mobileOpen, setMobileOpen] = useState(false);

//   const commodities = [
//     "BARLEY",
//     "Black Mustard",
//     "Maize",
//     "Groundnut Sikai",
//     "Groundnut Mill",
//     "Groundnut Grading",
//     "Groundnut General",
//     "Groundnut Chugga",
//   ];

//   const toggleCommodity = () => setShowSubNav((prev) => !prev);
//   const toggleMobile = () => {
//     setMobileOpen((prev) => !prev);
//     setShowSubNav(false);
//   };

//   return (
//     <nav className="navbar">
//       <div className="navbar-container">
//         <Link to="/" className="navbar-logo">
//           Saudabahi
//         </Link>

//         <div className="navbar-links-desktop">
//           <Link to="/">Home</Link>
//           <Link to="/membership">Membership</Link>
//           <button onClick={toggleCommodity}>Commodity</button>
//           <Link to="/circulars">Circulars</Link>
//           <Link to="/team">Team</Link>
//           <Link to="/contact">Contact Us</Link>
//         </div>

//         <div className="auth-buttons">
//           <Link to="/login" className="login-btn">
//             Login
//           </Link>
//           <Link to="/register" className="register-btn">
//             Register
//           </Link>
//         </div>

//         <button className="mobile-menu-btn" onClick={toggleMobile}>
//           ☰
//         </button>
//       </div>

//       {mobileOpen && (
//         <div className="mobile-menu">
//           <Link to="/" onClick={() => setMobileOpen(false)}>Home</Link>
//           <Link to="/membership" onClick={() => setMobileOpen(false)}>Membership</Link>
//           <Link to="/circulars" onClick={() => setMobileOpen(false)}>Circulars</Link>
//           <Link to="/team" onClick={() => setMobileOpen(false)}>Team</Link>
//           <Link to="/contact" onClick={() => setMobileOpen(false)}>Contact</Link>

//           <button onClick={toggleCommodity} className="commodity-btn">
//             Commodity
//           </button>
//           {showSubNav && (
//             <div className="subnav-mobile">
//               {commodities.map((item, idx) => (
//                 <Link
//                   key={idx}
//                   to={`/commodity/${item.toLowerCase().replace(/\s/g, "-")}`}
//                   onClick={() => {
//                     setMobileOpen(false);
//                     setShowSubNav(false);
//                   }}
//                 >
//                   {item}
//                 </Link>
//               ))}
//             </div>
//           )}

//           <div className="auth-buttons-mobile">
//             <Link to="/login" className="login-btn w-full text-center">
//               Login
//             </Link>
//             <Link to="/register" className="register-btn w-full text-center">
//               Register
//             </Link>
//           </div>
//         </div>
//       )}

//       {showSubNav && !mobileOpen && (
//         <div className="subnav-desktop">
//           {commodities.map((item, idx) => (
//             <Link
//               key={idx}
//               to={`/commodity/${item.toLowerCase().replace(/\s/g, "-")}`}
//               onClick={() => setShowSubNav(false)}
//             >
//               {item}
//             </Link>
//           ))}
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;
import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [showSubNav, setShowSubNav] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navbarRef = useRef(null);

  const commodities = [
    "BARLEY",
    "Black Mustard",
    "Maize",
    "Groundnut Sikai",
    "Groundnut Mill",
    "Groundnut Grading",
    "Groundnut General",
    "Groundnut Chugga",
  ];

  const toggleCommodity = () => {
    setShowSubNav((prev) => !prev);
  };

  const toggleMobile = () => {
    setMobileOpen((prev) => !prev);
    setShowSubNav(false);
  };

  // 🔥 OUTSIDE CLICK CLOSE
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target)) {
        setMobileOpen(false);
        setShowSubNav(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <nav className="navbar" ref={navbarRef}>
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          Saudabahi
        </Link>

        <div className="navbar-links-desktop">
          <Link to="/">Home</Link>
          <Link to="/membership">Membership</Link>
          <button onClick={toggleCommodity}>Commodity</button>
          <Link to="/circulars">Circulars</Link>
          <Link to="/team">Team</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        <div className="auth-buttons">
          <Link to="/login" className="login-btn">
            Login
          </Link>
          <Link to="/register" className="register-btn">
            Register
          </Link>
        </div>

        <button className="mobile-menu-btn" onClick={toggleMobile}>
          ☰
        </button>
      </div>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="mobile-menu">
          <Link to="/" onClick={() => setMobileOpen(false)}>Home</Link>
          <Link to="/membership" onClick={() => setMobileOpen(false)}>Membership</Link>
          <Link to="/circulars" onClick={() => setMobileOpen(false)}>Circulars</Link>
          <Link to="/team" onClick={() => setMobileOpen(false)}>Team</Link>
          <Link to="/contact" onClick={() => setMobileOpen(false)}>Contact</Link>

          <button onClick={toggleCommodity} className="commodity-btn">
            Commodity
          </button>

          {showSubNav && (
            <div className="subnav-mobile">
              {commodities.map((item, idx) => (
                <Link
                  key={idx}
                  to={`/commodity/${item.toLowerCase().replace(/\s/g, "-")}`}
                  onClick={() => {
                    setMobileOpen(false);
                    setShowSubNav(false);
                  }}
                >
                  {item}
                </Link>
              ))}
            </div>
          )}

          <div className="auth-buttons-mobile">
            <Link to="/login" className="login-btn w-full text-center">
              Login
            </Link>
            <Link to="/register" className="register-btn w-full text-center">
              Register
            </Link>
          </div>
        </div>
      )}

      {/* DESKTOP SUBNAV */}
      {showSubNav && !mobileOpen && (
        <div className="subnav-desktop">
          {commodities.map((item, idx) => (
            <Link
              key={idx}
              to={`/commodity/${item.toLowerCase().replace(/\s/g, "-")}`}
              onClick={() => setShowSubNav(false)}
            >
              {item}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;

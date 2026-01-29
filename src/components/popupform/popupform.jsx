// import React, { useEffect, useState, useRef } from "react";
// import emailjs from "@emailjs/browser";
// import "./PopupForm.css";

// const PopupForm = () => {
//   const form = useRef();
//   const [showPopup, setShowPopup] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [formStatus, setFormStatus] = useState('');
//   const [formData, setFormData] = useState({
//     name: "",
//     mobile: "",
//     email: "",
//     concern: "",
//   });

//   useEffect(() => {
//     const show = () => {
//       if (window.scroll > 350 &&  !sessionStorage.getItem('popupShown')) {
//         setShowPopup(!showPopup);
//         sessionStorage.setItem('popupShown', 'true')
//       }
//     };
//     window.addEventListener("scroll", show);
//     return () => window.removeEventListener("scroll", show);
//   }, [] );

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const sendEmail = (e) => {
//     e.preventDefault();

//     emailjs
//       .send(
//         "YOUR_SERVICE_ID",
//         "YOUR_TEMPLATE_ID",
//         formData,
//         "YOUR_PUBLIC_KEY"
//       )
//       .then(
//         () => {
//           alert("Your enquiry has been submitted!");
//           setShowPopup(false);
//         },
//         (error) => {
//           console.log("FAILED...", error);
//         }
//       );
//   };

//   const closePopup = () => setShowPopup(false);

//   return (
//     <>
//       {showPopup && (
//         <div className="dark-popup-overlay">
//           <div className="dark-popup-box">
//             <button className="dark-close-btn" onClick={closePopup}>×</button>

//             <h2>Enquire Now</h2>

//             <form onSubmit={sendEmail}>
//               <label>Name</label>
//               <input type="text" name="name" onChange={handleChange} required />

//               <label>Mobile Number</label>
//               <input type="text" name="mobile" onChange={handleChange} required />

//               <label>Email Address</label>
//               <input type="email" name="email" onChange={handleChange} required />

//               <label>Concern</label>
//               <textarea
//                 name="concern"
//                 rows="4"
//                 onChange={handleChange}
//                 required
//               ></textarea>

//               <button type="submit" className="theme-btn">
//                 Submit Enquiry
//               </button>
//             </form>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default PopupForm;
import React, { useEffect, useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import "./PopupForm.css";

const PopupForm = () => {
  const form = useRef();
  const [showPopup, setShowPopup] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    concern: "",
  });

  useEffect(() => {
    const handleScroll = () => {
      // Show popup after scrolling down 350px
      if (window.scrollY > 350 && !sessionStorage.getItem("popupShown")) {
        setShowPopup(true);
        sessionStorage.setItem("popupShown", "true");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const sendEmail = async (e) => {
    e.preventDefault();

    // Validate all fields
    if (!formData.name || !formData.mobile || !formData.email || !formData.concern) {
      setFormStatus("validation");
      setTimeout(() => setFormStatus(""), 5000);
      return;
    }

    setIsSubmitting(true);
    setFormStatus("");

    try {
      const result = await emailjs.sendForm(
        "YOUR_SERVICE_ID",   // Replace with your EmailJS Service ID
        "YOUR_TEMPLATE_ID",  // Replace with your Template ID
        form.current,
        "YOUR_PUBLIC_KEY"    // Replace with your Public Key
      );

      if (result.text === "OK") {
        setFormStatus("success");
        setFormData({ name: "", mobile: "", email: "", concern: "" });

        // Close popup after 2 seconds
        setTimeout(() => setShowPopup(false), 2000);
      }
    } catch (error) {
      console.error("Email send error:", error);
      setFormStatus("error");
    } finally {
      setIsSubmitting(false);

      // Clear status after 5 seconds
      setTimeout(() => setFormStatus(""), 5000);
    }
  };

  const closePopup = () => setShowPopup(false);

  return (
    <>
      {showPopup && (
        <div className="dark-popup-overlay" onClick={closePopup}>
          <div className="dark-popup-box" role="dialog" aria-modal="true">
            <button className="dark-close-btn" onClick={closePopup}>×</button>

            <h2>Enquire Now</h2>

            <form ref={form} onSubmit={sendEmail}>
              <label>Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <label>Mobile Number</label>
              <input
                type="text"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                required
              />

              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <label>Concern</label>
              <textarea
                name="concern"
                rows="4"
                value={formData.concern}
                onChange={handleChange}
                required
              ></textarea>

              <button type="submit" className="theme-btn" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Submit Enquiry"}
              </button>

              {formStatus === "success" && (
                <div className="status-message success">
                  Your enquiry has been submitted successfully!
                </div>
              )}
              {formStatus === "error" && (
                <div className="status-message error">
                  Failed to send enquiry. Please try again.
                </div>
              )}
              {formStatus === "validation" && (
                <div className="status-message error">
                  Please fill in all required fields.
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default PopupForm;

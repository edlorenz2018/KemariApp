import Header from "./Header.jsx";
import "./ContactUs.css";

const ContactUs = () => {
  return (
    <>
      <Header />

      <section className="contact-section" id="contact">
        <div className="contactbox">
        <h2 className="contact-title">Contact Us</h2>

        <div className="contact-cards">
          <div className="contact-card">
            <div className="icon">📍</div>
            <p>
              3rd Floor Legaspi Commercial<br />
              Bldg, Tungahan Minglanilla Cebu
            </p>
          </div>

          <div className="contact-card">
            <div className="icon">✉️</div>
            <p>kemari.hr@gmail.com</p>
          </div>

          <div className="contact-card">
            <div className="icon">📞</div>
            <p>(032) - 384 - 3804</p>
          </div>
        </div>
        </div>
      </section>
    </>
  );
};

export default ContactUs;
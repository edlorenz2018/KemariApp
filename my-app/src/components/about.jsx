import "./about.css";

const About = () => {
  return (
    <div className="about-page">
      {/* HERO SECTION */}
      <section className="about-hero">
        <h1>
          Your trusted partner in auxiliary <br />
          and security solutions
        </h1>

        <p>
          We are a professional auxiliary services company specializing in the
          design, installation, and maintenance of security and communication
          systems. We provide solutions such as CCTV systems, PABX systems,
          structured data and voice cabling, paging systems, and other home and
          building security technologies tailored to our clients’ specific needs.
        </p>
      </section>

      {/* SERVICE CARDS */}
      <section className="about-cards">
        <div className="about-card"></div>
        <div className="about-card"></div>
        <div className="about-card"></div>
      </section>

    
      <section className="about-info">
        <h2>General Information</h2>

        <div className="info-list">
          <p><strong>Name of Firm:</strong> KEMARI TECHNOLOGY & SERVICES / KEMARI TECHNOLOGY OPC</p>
          <p><strong>Name of Owner:</strong> LOREK VILLARAZA BURGOS</p>
          <p><strong>Contact Number:</strong> (032) 3843804 or 09281810377 or 09173837990</p>
          <p>
            <strong>Business Address:</strong> 3rd Floor Legazpi Bldg., beside Shell Station,
            Tunghaan, Minglanilla, Cebu
          </p>
          <p><strong>Primary Purpose:</strong> Auxiliary / Electronics related works</p>
          <p><strong>Legal Status of Firm:</strong> Corporation</p>
          <p><strong>Bank:</strong> BDO UNIBANK</p>
          <p><strong>Email Address:</strong> kemaritechnology@yahoo.com</p>
          <p><strong>TIN:</strong> 2303 Number: 648-172-622-000</p>
        </div>
      </section>

    
      <section className="about-services">
        <h2>Auxiliary Services</h2>

        <ul>
          <li>Design & Costing for Auxiliary Works</li>
          <li>CCTV System</li>
          <li>Structured Cabling – Data & Voice</li>
          <li>CATV System</li>
          <li>PABX System</li>
          <li>BGM / PA / Paging System and other Home & Building Security Systems</li>
        </ul>
      </section>
    </div>
  );
};

export default About;

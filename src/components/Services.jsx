import { Link } from "react-router-dom";

function Services() {

  const services = [
    {
      icon: "bi-tools",
      title: "Laptop Repair",
      description: "Professional laptop repair by experienced technicians."
    },
    {
      icon: "bi-pc-display",
      title: "Computer Repair",
      description: "Complete desktop diagnosis and hardware repair."
    },
    {
      icon: "bi-shield-check",
      title: "Virus Removal",
      description: "Secure your computer from viruses and malware."
    },
    {
      icon: "bi-arrow-up-circle",
      title: "Hardware Upgrade",
      description: "Upgrade RAM, SSD, graphics cards and more."
    }
  ];

  return (
    <section className="services-section">

      <div className="container">

        <div className="section-heading text-center">

          <span className="section-label">
            OUR SERVICES
          </span>

          <h2>
            Complete <span>Computer Solutions</span>
          </h2>

          <p>
            From buying technology to professional repair,
            we provide everything you need.
          </p>

        </div>

        <div className="row g-4 mt-4">

          {services.map((service, index) => (

            <div className="col-md-6 col-lg-3" key={index}>

              <div className="service-card">

                <div className="service-icon">
                  <i className={`bi ${service.icon}`}></i>
                </div>

                <h5>{service.title}</h5>

                <p>{service.description}</p>

                <Link to="/repair">
                  Learn More
                  <i className="bi bi-arrow-right ms-2"></i>
                </Link>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Services;
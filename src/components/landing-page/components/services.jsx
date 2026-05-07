export default function Services() {
  const services = [
    {
      icon: "bi-mic",
      title: "Virtual Concert",
      desc: "Experience immersive live performances in photorealistic digital realms.",
    },
    {
      icon: "bi-cpu",
      title: "AI Music Production",
      desc: "Co-create the next big hit with advanced generative AI tools.",
    },
    {
      icon: "bi-megaphone",
      title: "Digital Artist Branding",
      desc: "Crafting futuristic identities for the next generation of stars.",
    },
    {
      icon: "bi-people",
      title: "Fan Community",
      desc: "Connect and unlock exclusive content in our Web3 space.",
    },
  ];

  return (
    <section id="services" className="py-5">
      <div className="container py-lg-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold display-5">
            Our <span className="text-gradient">Universe</span>
          </h2>
          <p className="opacity-75 mx-auto" style={{ maxWidth: "600px" }}>
            Innovative services designed to bridge the gap between technology
            and musical emotion.
          </p>
        </div>
        <div className="row g-4">
          {services.map((s, i) => (
            <div className="col-md-6 col-lg-3" key={i}>
              <div className="glass-card p-4 h-100 text-center border-0 shadow-sm">
                <div className="fs-1 text-gradient mb-3">
                  <i className={`bi ${s.icon}`}></i>
                </div>
                <h5 className="fw-bold mb-3">{s.title}</h5>
                <p className="small opacity-75 mb-0">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

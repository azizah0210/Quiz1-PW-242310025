export default function Hero() {
  return (
    <section id="home" className="min-vh-100 d-flex align-items-center pt-5">
      <div className="container">
        <div className="row align-items-center py-5">
          <div className="col-lg-6 text-center text-lg-start">
            <h1 className="display-3 fw-bold mb-3">
              Experience <br />
              <span className="text-gradient">The Future of Music</span>
            </h1>
            <p className="lead opacity-75 mb-4">
              Virtual concerts and AI-powered creativity for the next
              generation.
            </p>
            <div className="d-flex gap-3 justify-content-center justify-content-lg-start">
              <button className="btn btn-vb-gradient btn-lg px-4 rounded-pill">
                Explore Now
              </button>
            </div>
          </div>
          <div className="col-lg-6 mt-5 mt-lg-0 text-center">
            <img
              src="/17403.jpg"
              alt="Hero"
              className="img-fluid floating-anim"
              style={{
                maxWidth: "90%",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

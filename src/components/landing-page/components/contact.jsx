export default function Contact() {
  return (
    <section id="contact" className="py-5">
      <div className="container py-lg-5">
        <div className="row g-5 align-items-center">
          <div className="col-lg-5">
            <h2 className="fw-bold display-5 mb-4">
              Let's <span className="text-gradient">Talk</span>
            </h2>
            <p className="opacity-87 mb-4 ">
              Ready to start your journey into the future of music? Reach out to
              us.
            </p>
            <div className="d-flex align-items-center mb-3">
              <i className="bi bi-envelope text-gradient fs-4 me-3"></i>
              <span className="opacity-80">hello@velvetbeat.gmail</span>
            </div>
            <div className="d-flex align-items-center">
              <i className="bi bi-geo-alt text-gradient fs-4 me-3"></i>
              <span className="opacity-80">Bogor City, South Bogor</span>
            </div>
          </div>
          <div className="col-lg-7">
            <div className="glass-card p-4 p-md-5">
              <form>
                <div className="row g-3">
                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control custom-input p-3"
                      placeholder="Name"
                    />
                  </div>
                  <div className="col-md-6">
                    <input
                      type="email"
                      className="form-control custom-input p-3"
                      placeholder="Email"
                    />
                  </div>
                  <div className="col-12">
                    <textarea
                      className="form-control custom-input p-3"
                      rows="4"
                      placeholder="Your Message"
                    ></textarea>
                  </div>
                  <div className="col-12">
                    <button className="btn btn-vb-gradient w-100 py-3 rounded-pill mt-2">
                      Send Message
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

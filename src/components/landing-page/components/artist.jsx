export default function Artists() {
  const artists = [
    {
      name: "NYX",
      genre: "CyberPop",
      img: "https://images.unsplash.com/photo-1526394931762-90052e97b376?w=600&auto=format&fit=crop&q=60",
    },
    {
      name: "Vector",
      genre: "Synthwave",
      img: "https://images.unsplash.com/photo-1619983081563-430f63602796?w=600&auto=format&fit=crop&q=60",
    },
    {
      name: "Aethra",
      genre: "Ambient AI",
      img: "https://images.unsplash.com/photo-1619961602105-16fa2a5465c2?w=600&auto=format&fit=crop&q=60",
    },
    {
      name: "Kairos",
      genre: "HyperBeat",
      img: "https://images.unsplash.com/photo-1565145368739-29e5a81be478?w=600&auto=format&fit=crop&q=60",
    },
  ];

  return (
    <section id="artists" className="py-5">
      <div className="container py-lg-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold display-5 text-white">
            Featured <span className="text-gradient">Artists</span>
          </h2>
        </div>
        <div className="row g-4">
          {artists.map((a, i) => (
            <div className="col-6 col-lg-3" key={i}>
              <div className="position-relative overflow-hidden rounded-4 group shadow-lg">
                <img
                  src={a.img}
                  alt={a.name}
                  className="img-fluid transition-scale"
                  style={{ height: "400px", objectFit: "cover", width: "100%" }}
                />
                <div className="position-absolute bottom-0 start-0 w-100 p-3 bg-gradient-dark">
                  <h6 className="fw-bold m-0 text-white">{a.name}</h6>
                  <small className="text-white opacity-75">{a.genre}</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Portfolio() {
  const images = [
    "/img/portfolio/cabin.png",
    "/img/portfolio/cake.png",
    "/img/portfolio/circus.png",
    "/img/portfolio/cabin.png",
    "/img/portfolio/cake.png",
    "/img/portfolio/circus.png",
  ];

  return (
    <section className="py-5">
      <div className="container text-center">
        <h2 className="fw-bold mb-4">PORTFOLIO</h2>

        <div className="row g-4">
          {images.map((img, index) => (
            <div key={index} className="col-md-4">
              <div className="portfolio-item">
                <img src={img} alt="portfolio item" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

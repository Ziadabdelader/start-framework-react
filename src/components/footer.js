export default function Footer() {
  return (
    <>
      {/* FOOTER TOP */}
      <footer className="bg-dark text-white py-5">
        <div className="container">
          <div className="row text-center">

            {/* LOCATION */}
            <div className="col-md-4 mb-4">
              <h4 className="fw-bold">LOCATION</h4>
              <p className="mb-0">2215 John Daniel Drive</p>
              <p>Clark, MO 65243</p>
            </div>

            {/* AROUND THE WEB */}
            <div className="col-md-4 mb-4">
              <h4 className="fw-bold">AROUND THE WEB</h4>
              <div className="d-flex justify-content-center gap-3 mt-3">
                <i className="fab fa-facebook-f border rounded-circle p-3"></i>
                <i className="fab fa-twitter border rounded-circle p-3"></i>
                <i className="fab fa-linkedin-in border rounded-circle p-3"></i>
                <i className="fas fa-globe border rounded-circle p-3"></i>
              </div>
            </div>

            {/* ABOUT FREELANCER */}
            <div className="col-md-4 mb-4">
              <h4 className="fw-bold">ABOUT FREELANCER</h4>
              <p>
                Freelance is a free to use, licensed Bootstrap theme
                created by Route
              </p>
            </div>

          </div>
        </div>
      </footer>

      {/* FOOTER BOTTOM */}
      <div className="bg-black text-white text-center py-3">
        <p className="mb-0">Copyright © Your Website 2021</p>
      </div>
    </>
  );
}

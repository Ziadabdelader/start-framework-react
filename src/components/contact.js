export default function Contact() {
  return (
    <section className="py-5">
      <div className="container">
        <h2 className="fw-bold text-center mb-4">CONTACT</h2>

        <form className="w-50 mx-auto">
          <input className="form-control mb-3" placeholder="userName" />
          <input className="form-control mb-3" placeholder="userAge" />
          <input className="form-control mb-3" placeholder="userEmail" />
          <input className="form-control mb-3" placeholder="userPassword" />

          <button className="btn btn-success">send Message</button>
        </form>
      </div>
    </section>
  );
}

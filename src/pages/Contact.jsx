export default function Contact() {
  function handleSubmit(event) {
    event.preventDefault();
  }

  return (
    <main>
      <section className="contact">
        <div className="container">
          <h1>CONTACT US</h1>

          <div className="contact-details">
            <p>
              <strong>Address:</strong>Brgy.Tiguma
            </p>

            <p>
              <strong>Phone:</strong>63+++++++
            </p>

            <p>
              <strong>Email:</strong>NoakRestaurant@Gmail.com
            </p>
          </div>

          <form
            action="#"
            method="post"
            className="contact-form"
            onSubmit={handleSubmit}
          >
            <label htmlFor="name">Name: </label>

            <input
              type="text"
              name="name"
              id="name"
              placeholder="Enter your name"
            />

            <br />

            <label htmlFor="email">Email: </label>

            <input
              type="email"
              name="email"
              id="email"
              placeholder="Enter your email"
            />

            <br />

            <label htmlFor="message">Message: </label>

            <input
              type="text"
              name="message"
              id="message"
              placeholder="Enter your message"
            />

            <br />

            <button type="submit">
              Send Message
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
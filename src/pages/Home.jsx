const testimonials = [
  {
    quote: '"Anak nako ang tagiya!"',
    name: "Juvy-len Gozum",
  },
  {
    quote: 'Amazing food and excellent service."',
    name: "Meshel Andrea",
  },
  {
    quote: "The ambiance is so cozy and intimate.",
    name: "Bruno Mars",
  },
  {
    quote: '"The staff are friendly and attentive."',
    name: "TheWeeknd",
  },
  {
    quote:
      "i love the variety of the dishes they offer and especially the owner.",
    name: "AJ",
  },
  {
    quote: "Ang sarap 100% dili nako balikan.",
    name: "joben",
  },
  {
    quote: "MIA UY!.",
    name: "GWAPALYKA",
  },
  {
    quote: "Gamay lagi sa personal dako sa picture.",
    name: "jp",
  },
  {
    quote: "ANGA! MIA GID UYYY!.",
    name: "Jaijai",
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="container">
          <h1>WELCOME TO NOAK RESTAURANT</h1>

          <p>
            Experience the best cuisine in the city.
            Enjoy our signature dishes and cozy ambiance.
          </p>
        </div>
      </section>

      <section className="testimonials">
        <div className="container">
          <h2>Customer testimonials</h2>

          {testimonials.map((testimonial, index) => (
            <div
              className="testimonial"
              key={`${testimonial.name}-${index}`}
            >
              <p>{testimonial.quote}</p>

              <span>
                - {testimonial.name}
              </span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
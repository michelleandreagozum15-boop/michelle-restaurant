
import { useEffect, useState } from "react";
import { api } from "../lib/api";

function Home() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    api.getTestimonials()
      .then((result) => {
        if (active) setTestimonials(result.testimonials);
      })
      .catch(() => {
        if (active) setError("Unable to load customer testimonials.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <main style={{ width: "100%" }}>

      {/* HOME HERO */}
      <section
        style={{
          position: "relative",
          minHeight: "400px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "70px 20px",
          overflow: "hidden",
          color: "#000000ef",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "url('/img/logo.png')",
            backgroundPosition: "center",
            backgroundSize: "cover",
            filter: "blur(10px)",
            transform: "scale(1.05)",
            zIndex: -1,
          }}
        />

        <div style={{ position: "relative" }}>
          <h1 style={{
            fontSize: "clamp(2rem, 5vw, 3rem)",
            fontWeight: "bold",
            marginBottom: "15px"
          }}>
            WELCOME TO NOAK RESTAURANT
          </h1>

          <p style={{
            fontSize: "clamp(1rem, 3vw, 1.6rem)",
            margin: 0
          }}>
            Experience the best cuisine in the city.
            Enjoy our signature dishes and cozy ambiance.
          </p>
        </div>
      </section>

      {/* CUSTOMER TESTIMONIALS */}
      <section style={{
        background: "#f8f8f8",
        padding: "50px 20px 70px",
        width: "100%",
        boxSizing: "border-box"
      }}>

        <div style={{
          maxWidth: "1200px",
          width: "100%",
          margin: "0 auto"
        }}>

          <h2 style={{
            textAlign: "center",
            color: "darkred",
            fontSize: "26px",
            fontWeight: "bold",
            marginBottom: "12px"
          }}>
            Customer Testimonials
          </h2>

          <p style={{
            textAlign: "center",
            color: "#888",
            maxWidth: "650px",
            margin: "0 auto 30px",
            lineHeight: "1.7"
          }}>
            Your satisfaction is our priority. See what our customers say
            about their dining experience at Meshel Restaurant.
          </p>

          {loading ? (
            <p style={{ textAlign: "center" }}>
              Loading testimonials...
            </p>
          ) : error ? (
            <p role="alert" style={{
              textAlign: "center",
              color: "red"
            }}>
              {error}
            </p>
          ) : testimonials.length === 0 ? (
            <p style={{ textAlign: "center" }}>
              No testimonials available yet.
            </p>
          ) : (

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "22px",
              alignItems: "stretch"
            }}>

              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  style={{
                    background: "white",
                    padding: "22px",
                    borderLeft: "4px solid #5e5252",
                    borderRadius: "8px",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.10)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    minHeight: "140px",
                    boxSizing: "border-box"
                  }}
                >

                  <p style={{
                    color: "#333",
                    fontStyle: "italic",
                    lineHeight: "1.7",
                    overflowWrap: "anywhere",
                    margin: 0
                  }}>
                    {testimonial.message}
                  </p>

                  <span style={{
                    display: "block",
                    textAlign: "right",
                    fontWeight: "bold",
                    color: "#444",
                    marginTop: "18px"
                  }}>
                    ~{testimonial.name}
                  </span>

                </div>
              ))}

            </div>
          )}

        </div>
      </section>

    </main>
  );
}

export default Home;

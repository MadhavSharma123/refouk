// ...existing code...
import React, { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Work() {
  // simple images array used in the component (replace URLs with your own assets as needed)


  useEffect(() => {
    // simple heading animation
    gsap.from("#workdone h1", {
      y: 80,
      opacity: 0,
      duration: 1,
      ease: "power3.out"
    });

    // stagger the images
    gsap.from("#hh img", {
      scale: 0.8,
      opacity: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: "back.out(1.1)"
    });

    // simple ScrollTrigger example
    ScrollTrigger.create({
      trigger: "#workdone",
      start: "top center",
      toggleActions: "play none none reverse"
    });

    // cleanup on unmount
    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div>
      <section id="workdone" style={{ padding: "3rem 1rem" }}>
        <h1 style={{ margin: 0, fontSize: "2rem" }}>My Work</h1>

        <div
          id="hh"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "1rem",
            marginTop: "1.25rem"
          }}
        >
          {images.map((img, i) => (
            <img
              key={i}
              src={img.src}
              alt={img.alt}
              style={{ width: "100%", height: "auto", display: "block", borderRadius: 8 }}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Work;
// ...existing code...
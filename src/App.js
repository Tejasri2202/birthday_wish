import "./App.css";
import { useState } from "react";

function App() {
  const [showImages, setShowImages] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = [
    "/img2.jpg",
    "/img3.jpg",
    "/img4.jpg",
    "/img5.jpg",
    "/img6.jpg",
    "/img7.jpg",
    "/img9.jpg",
    "/img10.jpg",
    "/img11.jpg",
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  return (
    <div className="container">
      <h1>🎂 Happy Birthday Bangaram 💖</h1>

      <div className="balloons">🎈 🎈 🎈 🎈 🎈</div>
      <div className="party-effects">
  🎉 💖 🎊 💕 🎈 💫 🎂
</div>

      <button onClick={() => setShowImages(true)}>
        Wanna see your throwback pictures??? <br />
        Click this with your beautiful hand!! 📸
      </button>

      {showImages && (
        <div className="slideshow">
          <button className="nav-btn" onClick={prevSlide}>⟨</button>

          <img
            src={images[currentIndex]}
            alt="memory"
            className="slide-image"
          />

          <button className="nav-btn" onClick={nextSlide}>⟩</button>
        </div>
      )}

      <p className="birthday-message">
        Happy Birthday, my little chelli 🎂💖  
        You may be younger than me, but you’ve always filled my life with so much
        love, laughter, and happiness. Watching you grow has been one of the most
        beautiful parts of my life. You’re not just my sister — you’re my baby,
        my best friend, and my forever support.  

        May your days be as bright as your smile, your dreams as big as your heart,
        and your life filled with endless joy and success.  
        Love you more than words can say 💕
      </p>

      <div className="cake-row">🍰 🎂 🧁 🎂 🍰</div>

      <div className="special-section">
        <h2>🌟 My Recent Favourite Picture 💕</h2>
        <img src="/img8.jpg" alt="Favourite memory" />
        <p>
          This picture is very special to me because it captures you exactly the
          way I love you — happy, beautiful, and full of life 💖
        </p>
      </div>
      <footer className="end-note">
  <p>
    This little page is just a small way of telling you how special you are to me 💖  
    No matter how big you grow, you’ll always be my little chelli.
  </p>
  <p className="signature">
    — With all my love, always💕
  </p>
</footer>
    </div>
  );
}

export default App;
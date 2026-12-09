import { useEffect, useState } from 'react';
import './DashboardSlideshow.css';

const images = [
  '/images/araku.jpg',
  '/images/vizag.jpg',
  '/images/tirupati.jpg',
  '/images/dam.jpg',
];

export default function DashboardSlideshow() {
  const [activeImage, setActiveImage] = useState(0);
  const [loadedImages, setLoadedImages] = useState([]);

  useEffect(() => {
    images.forEach((src, index) => {
      const img = new Image();

      img.onload = () => {
        setLoadedImages((prev) => [...prev, index]);
      };

      img.onerror = () => {
        console.error('Image failed to load:', src);
      };

      img.src = src;
    });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveImage((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="dashboard-slideshow">
      {images.map((image, index) => (
        <div
          key={image}
          className={`slide-image ${activeImage === index ? 'active' : ''}`}
          style={{
            backgroundImage: `url("${image}")`,
          }}
        />
      ))}

      <div className="slide-overlay">
        <div className="slide-content">
          <span className="slide-tag">ANDHRA PRADESH</span>

          <h1>Our State. Our Voice. Our Future.</h1>

          <p>Every Voice Matters. Every Citizen Counts.</p>
        </div>
      </div>

      <div className="slide-indicators">
        {images.map((_, index) => (
          <button
            key={index}
            type="button"
            className={activeImage === index ? 'active' : ''}
            onClick={() => setActiveImage(index)}
            aria-label={`Show image ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

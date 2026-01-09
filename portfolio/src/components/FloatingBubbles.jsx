import styled from 'styled-components';
import { motion } from 'framer-motion';

const BubblesContainer = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  overflow: hidden;
  z-index: 1;
`;

const Bubble = styled(motion.div)`
  position: absolute;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  box-shadow: 0 0 20px rgba(255, 255, 255, 0.2);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 50%;
    transition: transform 0.3s ease;
  }

  &:hover img {
    transform: scale(1.1);
  }
`;

const FloatingBubbles = ({ images }) => {
  const bubbles = [
    { size: 150, x: 20, y: 80, duration: 15 },
    { size: 120, x: 70, y: 60, duration: 18 },
    { size: 100, x: 40, y: 40, duration: 12 },
    { size: 80, x: 80, y: 20, duration: 14 },
    { size: 60, x: 30, y: 70, duration: 16 },
  ];

  const handleImageError = (e, index) => {
    console.error(`Error loading image ${index + 1}:`, e.target.src);
    // Try to load a fallback image
    e.target.src = `/images/profile${index + 1}.jpg`;
    e.target.onerror = null; // Remove the error handler to prevent infinite loop
  };

  return (
    <BubblesContainer>
      {bubbles.map((bubble, index) => (
        <Bubble
          key={index}
          style={{
            width: bubble.size,
            height: bubble.size,
            left: `${bubble.x}%`,
            top: `${bubble.y}%`,
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, 20, 0],
            scale: [1, 1.1, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: bubble.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 2,
          }}
        >
          <img 
            src={images[index]} 
            alt={`Profile ${index + 1}`}
            onError={(e) => handleImageError(e, index)}
          />
        </Bubble>
      ))}
    </BubblesContainer>
  );
};

export default FloatingBubbles; 
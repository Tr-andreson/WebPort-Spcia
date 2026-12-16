import { motion, AnimatePresence } from 'framer-motion';
import React, { useEffect, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { Logo } from "./Logo"

const SPACIA_QUOTES = [
  'Crafting digital spaces that move people.',
  'Bold ideas. Sharp execution. Zero noise.',
  'Where strategy meets motion.',
  'Designing experiences built to stand out.',
];

const pulseGlow = keyframes`
  0%, 100% {
    transform: translate(-50%, -50%) scale(0.95);
    opacity: 0.25;
  }
  50% {
    transform: translate(-50%, -50%) scale(1.12);
    opacity: 0.45;
  }
`;

const Container = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  touch-action: none;
  overflow: hidden;
  width: 100vw;
  height: 100vh;
  z-index: 99999;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 0 1.5rem;
  background: radial-gradient(circle at 50% 42%, #6358f5 0%, #5044e5 65%, #3d32c9 100%);

  @media (max-width: 48em) {
    svg {
      width: 64px;
      height: 64px;
    }
  }

  svg {
    position: relative;
    z-index: 2;
    width: 80px;
    height: 80px;
    overflow: visible;
    stroke-linejoin: round;
    stroke-linecap: round;
    g {
      path {
        stroke: #fbcfe8;
        stroke-width: 1.5;
        filter: drop-shadow(0 0 10px rgba(251, 207, 232, 0.45));
      }
    }
  }
`;

const AmbientGlow = styled.div`
  position: absolute;
  top: 44%;
  left: 50%;
  width: 180px;
  height: 180px;
  border-radius: 9999px;
  background: rgba(251, 207, 232, 0.28);
  filter: blur(42px);
  pointer-events: none;
  z-index: 1;
  animation: ${pulseGlow} 2.4s ease-in-out infinite;
`;

const BrandLabel = styled(motion.span)`
  position: relative;
  z-index: 2;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.35em;
  text-transform: uppercase;
  color: rgba(240, 226, 241, 0.75);
  margin-bottom: 1.25rem;
`;

const pathVariants = {
  hidden: {
    opacity: 0,
    pathLength: 0,
    rotate: -20,
  },
  visible: {
    opacity: 1,
    pathLength: 1,
    rotate: 0,
    transition: {
      pathLength: { duration: 1.35, ease: [0.22, 1, 0.36, 1] },
      opacity: { duration: 0.3 },
      rotate: { duration: 1.35, ease: [0.22, 1, 0.36, 1] },
    },
  },
};

const textVariants = {
  hidden: {
    opacity: 0,
    y: 10,
  },
  visible: {
    opacity: [0.45, 1, 0.75],
    y: 0,
    transition: {
      opacity: {
        duration: 1.6,
        repeat: Infinity,
        repeatType: 'mirror',
        ease: 'easeInOut',
      },
      y: {
        duration: 0.7,
        delay: 0.2,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  },
};

const Text = styled(motion.span)`
  position: relative;
  z-index: 2;
  font-size: 1.25rem;
  color: #f0e2f1;
  font-family: 'Title', sans-serif;
  padding-top: 1.1rem;
  letter-spacing: 0.05em;
  text-align: center;

  @media (max-width: 48em) {
    font-size: 1rem;
    padding-top: 0.85rem;
  }
  @media screen and (max-width: 396px) {
    font-size: 0.875rem;
  }
`;

const QuoteBox = styled.div`
  position: relative;
  z-index: 2;
  min-height: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 0.65rem;
  max-width: 28rem;
`;

const QuoteText = styled(motion.p)`
  margin: 0;
  font-size: 0.9rem;
  font-style: italic;
  color: rgba(240, 226, 241, 0.82);
  text-align: center;

  @media (max-width: 48em) {
    font-size: 0.82rem;
  }
`;

const ProgressTrack = styled.div`
  position: relative;
  z-index: 2;
  width: 11rem;
  height: 2px;
  margin-top: 1.5rem;
  border-radius: 9999px;
  overflow: hidden;
  background: rgba(251, 207, 232, 0.22);
`;

const ProgressFill = styled(motion.div)`
  height: 100%;
  width: 100%;
  background: #fbcfe8;
`;

const Loader = () => {
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % SPACIA_QUOTES.length);
    }, 950);

    return () => clearInterval(interval);
  }, []);

  return (
    <Container
      initial={{ y: 0, opacity: 1 }}
      exit={{ y: '100%', opacity: 0 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <AmbientGlow />

			<Logo />

      <svg
        xmlns="http://www.w3.org/2000/svg"
        enableBackground="new 0 0 24 24"
        height="48px"
        viewBox="0 0 24 24"
        width="48px"
        fill="none"
      >
        <g>
          <motion.path
            variants={pathVariants}
            initial="hidden"
            animate="visible"
            d="M12,17.27L18.18,21l-1.64-7.03L22,9.24l-7.19-0.61L12,2L9.19,8.63L2,9.24l5.46,4.73L5.82,21L12,17.27z"
          />
        </g>
      </svg>

      <Text variants={textVariants} initial="hidden" animate="visible">
        Вітаю | Hello | Cześć | Guten tag
      </Text>

      <QuoteBox>
        <AnimatePresence mode="wait">
          <QuoteText
            key={SPACIA_QUOTES[quoteIndex]}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 0.85, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            “{SPACIA_QUOTES[quoteIndex]}”
          </QuoteText>
        </AnimatePresence>
      </QuoteBox>

      <ProgressTrack>
        <ProgressFill
          initial={{ x: '-100%' }}
          animate={{ x: '0%' }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />
      </ProgressTrack>
    </Container>
  );
};

export default Loader;

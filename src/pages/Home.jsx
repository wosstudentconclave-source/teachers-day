import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero = styled.section`
  min-height: 72vh;
  display: flex; flex-direction: column; justify-content: center; align-items: center;
  background: linear-gradient(120deg, #00A0E3 0%, #C4D600 100%);
  color: #fff;
  text-shadow: 0 1px 12px #0007, 0 2px 8px #00A0E340;
  text-align: center;
  padding: 7rem 2rem 3rem 2rem;
`;

const Title = styled(motion.h1)`
  font-size: 3.5rem;
  font-weight: 800;
  margin-bottom: 1rem;
  letter-spacing: -1.2px;
  @media (max-width: 600px) { font-size: 2.1rem; }
`;

const Sub = styled(motion.p)`
  font-size: 1.3rem;
  font-weight: 400;
  margin-bottom: 2.2rem;
  @media (max-width: 600px) { font-size: 1.05rem; }
`;

const CTA = styled(Link)`
  display: inline-block;
  padding: 1.1rem 2.9rem;
  border-radius: 40px;
  background: #fff;
  color: #00A0E3;
  font-weight: 700;
  letter-spacing: 0.03em;
  font-size: 1.1rem;
  box-shadow: 0 4px 18px #00A0E350;
  transition: all 0.23s cubic-bezier(.4,1.6,.5,1);
  &:hover {
    background: #C4D600;
    color: #23243a;
    transform: scale(1.07) translateY(-3px);
    box-shadow: 0 8px 28px #C4D60088;
  }
`;

const Section = styled.section`
  max-width: 1000px; margin: 0 auto 3.5rem auto; padding: 2rem 1rem;
  h2 { color: #00A0E3; font-size: 2.3rem; margin-bottom: 1.7rem;}
  p { color: #fff; font-size: 1.13rem; margin-bottom: 0.7rem; }
  background: #23243a;
  border-radius: 12px;
  box-shadow: 0 2px 16px #00A0E330;
`;

export default function Home() {
  return (
    <>
      <Hero>
        <Title
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: "spring", stiffness: 120 }}
        >
          Teachers Day Celebration 2025
        </Title>
        <Sub
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          Honoring those who shape our future. Join us in celebrating our amazing teachers with special events, videos, and more!
        </Sub>
        <CTA to="/videos">Watch Videos</CTA>
      </Hero>
      <Section as={motion.section}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.7 }}
      >
        <h2>Why We Celebrate Teachers' Day</h2>
        <p>Teachers' Day is a heartfelt tribute to our mentors for their dedication, inspiration, and guidance. It's a day to recognize the vital role educators play in shaping bright minds and building a better future.</p>
        <p>Explore our celebration events, heartfelt performances, and messages of gratitude in our special Teachers' Day video collection.</p>
      </Section>
    </>
  );
}
import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import VideoPlayer from '../components/VideoPlayer';
import VideoGrid from '../components/VideoGrid';

import video1thumb from '../assets/images/video1-thumb.jpg';
import video2thumb from '../assets/images/video2-thumb.jpg';
import video3thumb from '../assets/images/video3-thumb.jpg';

import video1 from '../assets/videos/mov_bbb1.mp4';
import video2 from '../assets/videos/mov_bbb2.mp4';
import video3 from '../assets/videos/mov_bbb3.mp4';

const PageWrap = styled(motion.div)`
  max-width: 1200px;
  margin: 0 auto;
  padding: 110px 2.5vw 3rem 2.5vw;
`;

const Title = styled(motion.h1)`
  font-size: 2.6rem;
  color: #00A0E3;
  letter-spacing: -1px;
  font-weight: 800;
  margin-bottom: 2.2rem;
  text-shadow: 0 1px 8px #0005;
`;

const videoData = [
  {
    id: 1,
    title: "Teachers Day Morning Assembly",
    description: "Special morning gathering with performances.",
    thumbnail: video1thumb,
    videoUrl: video1,
    duration: "05:30",
  },
  {
    id: 2,
    title: "Cultural Program Highlights",
    description: "Students showcase their talents with music, dance, and drama.",
    thumbnail: video2thumb,
    videoUrl: video2,
    duration: "04:45",
  },
  {
    id: 3,
    title: "Teachers Day Celebrations",
    description: "The main celebration event with special messages and awards.",
    thumbnail: video3thumb,
    videoUrl: video3,
    duration: "06:15",
  }
];

export default function Videos() {
  const [selectedVideo, setSelectedVideo] = useState(videoData[0]);
  return (
    <PageWrap
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -80 }}
      transition={{ duration: 0.6, type: "spring", stiffness: 120 }}
    >
      <Title
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        Teachers Day Videos
      </Title>
      <VideoPlayer video={selectedVideo} />
      <VideoGrid
        videos={videoData}
        onVideoSelect={setSelectedVideo}
        activeId={selectedVideo.id}
      />
    </PageWrap>
  );
}
import React, { useState } from 'react';
import { Music, Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';

const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  // Note: Most browsers block auto-play audio. This is a simulation or placeholder.
  // In a real deployment, you would add an <audio> tag with a src.
  
  return (
    <motion.button
      onClick={() => setIsPlaying(!isPlaying)}
      className="fixed top-4 right-4 z-50 p-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg text-pink-600 hover:bg-pink-100 transition-colors"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      {isPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
    </motion.button>
  );
};

export default MusicPlayer;
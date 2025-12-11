import React, { useEffect, useState } from 'react';
import { generateLovePoem } from '../services/geminiService';
import { HERO_NAME } from '../constants';
import { Sparkles, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const AiPoemCard: React.FC = () => {
  const [poem, setPoem] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const fetchPoem = async () => {
      const result = await generateLovePoem(HERO_NAME);
      if (mounted) {
        setPoem(result);
        setLoading(false);
      }
    };
    fetchPoem();
    return () => { mounted = false; };
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="max-w-md mx-auto mt-8 p-6 bg-white/90 backdrop-blur-md rounded-xl shadow-xl border border-pink-100"
    >
      <div className="flex items-center justify-center gap-2 mb-4 text-pink-500">
        <Sparkles size={20} />
        <h3 className="text-lg font-bold">专属为你写的诗</h3>
        <Sparkles size={20} />
      </div>
      
      {loading ? (
        <div className="flex justify-center py-4">
          <Loader2 className="animate-spin text-pink-400" size={32} />
        </div>
      ) : (
        <div className="text-center whitespace-pre-line leading-loose text-gray-700 font-chinese-art text-xl">
          {poem}
        </div>
      )}
    </motion.div>
  );
};

export default AiPoemCard;
import React from 'react';
import { motion, useScroll } from 'framer-motion';

export default function ScrollIndicator() {
  const { scrollYProgress } = useScroll(); 

  return (
    <motion.div
      style={{
        scaleX: scrollYProgress, 
        position: 'fixed',
        top: 0, 
        left: 0, 
        right: 0,
        height: '4px', 
        backgroundColor: '#10b981', 
        originX: 0, 
        zIndex: 10001 
      }}
    />
  );
}
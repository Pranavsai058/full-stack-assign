import React, { useRef } from 'react';
import { useAudioVisualizer } from '../hooks/useAudioVisualizer';

export const AudioCircle: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Activate the hook logic
  useAudioVisualizer(canvasRef);

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      height: '100vh',
      background: 'radial-gradient(circle, #222 0%, #000 100%)'
    }}>
      <h1 style={{ marginBottom: '20px', fontFamily: 'monospace', color: '#00f2ff' }}>
        LIVE FREQUENCY VISUALIZER
      </h1>
      <canvas 
        ref={canvasRef} 
        width={600} 
        height={600} 
      />
    </div>
  );
};
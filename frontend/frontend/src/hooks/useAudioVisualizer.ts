import { useEffect, useRef } from 'react';

export const useAudioVisualizer = (canvasRef: React.RefObject<HTMLCanvasElement>) => {
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const requestRef = useRef<number>();

  useEffect(() => {
    const initAudio = async () => {
      try {
        // 1. Access Microphone
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        
        // 2. Create Audio Context
        audioContextRef.current = new AudioContext();
        analyserRef.current = audioContextRef.current.createAnalyser();
        
        // 3. Connect Stream
        const source = audioContextRef.current.createMediaStreamSource(stream);
        source.connect(analyserRef.current);
        
        // 4. Configure FFT (Resolution)
        analyserRef.current.fftSize = 256; 
        
        // 5. Start Animation Loop
        animate();
      } catch (err) {
        console.error("Error accessing microphone:", err);
        alert("Please allow microphone access to see the visualizer.");
      }
    };

    const animate = () => {
      if (!canvasRef.current || !analyserRef.current) return;
      
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const bufferLength = analyserRef.current.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);
      analyserRef.current.getByteFrequencyData(dataArray);

      // Clear Canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const radius = 120; // Radius of the base circle

      ctx.beginPath();
      
      // Draw Circular Wave
      for (let i = 0; i < bufferLength; i++) {
        const barHeight = dataArray[i] * 0.8; // Scale height
        const angle = (i / bufferLength) * Math.PI * 2; // Map index to 360 degrees

        // Convert Polar to Cartesian coordinates
        const x = centerX + (radius + barHeight) * Math.cos(angle);
        const y = centerY + (radius + barHeight) * Math.sin(angle);

        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      
      // Close circle and style
      ctx.closePath();
      ctx.strokeStyle = '#00f2ff'; // Neon Cyan
      ctx.lineWidth = 3;
      ctx.stroke();
      
      // Add Glow
      ctx.shadowBlur = 20;
      ctx.shadowColor = '#00f2ff';

      requestRef.current = requestAnimationFrame(animate);
    };

    initAudio();

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      audioContextRef.current?.close();
    };
  }, []);
};
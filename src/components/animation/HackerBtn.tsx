"use client"
import { useEffect, useRef } from 'react';
import { Download } from 'lucide-react';
import { Button } from '../ui/button';

const charset = "abcdefghijklmnopqrstuvwxyz";

const createRandomPool = (size: number) => {
  let pool = "";
  for (let i = 0; i < size; i++) {
    pool += charset[Math.floor(Math.random() * charset.length)];
  }
  return pool;
};

const RANDOM_POOL = createRandomPool(1024);

const randomChars = (length: number) => {
  if (length <= 0) return "";
  if (length > RANDOM_POOL.length) {
    let result = "";
    for (let i = 0; i < length; i++) {
      result += charset[Math.floor(Math.random() * charset.length)];
    }
    return result;
  }
  const start = Math.floor(Math.random() * (RANDOM_POOL.length - length));
  return RANDOM_POOL.substring(start, start + length);
};

const HackerBtn = ({ label }: { label: string }) => {
  // Optimization: Use a ref to directly mutate the DOM's textContent instead of
  // triggering a React re-render (via useState) for every frame of the animation.
  // This significantly reduces main-thread work and prevents layout thrashing
  // during the high-frequency requestAnimationFrame loop.
  const textRef = useRef<HTMLSpanElement>(null);
  const animationRef = useRef<number>();

  const scramble = (input: string) => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }

    let startTime: number | null = null;
    let pos = 0;

    const animate = (time: number) => {
      if (startTime === null) startTime = time;
      const elapsed = time - startTime;
      const currentPos = Math.floor(elapsed / 50);

      if (currentPos > input.length) {
        if (textRef.current) {
          textRef.current.textContent = input;
        }
        animationRef.current = undefined;
        return;
      }

      if (currentPos > pos) {
        pos = currentPos;
        const prefix = input.substring(0, pos);
        if (textRef.current) {
          textRef.current.textContent = prefix + randomChars(input.length - pos);
        }
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
  };

  const startScrambling = () => {
    scramble(label);
  };

  useEffect(() => {
    if (textRef.current) {
      textRef.current.textContent = label;
    }
  }, [label]);

  useEffect(() => {
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <Button size={'lg'} className='text-base px-5 py-6' onMouseEnter={startScrambling}
    >   <Download className="mx-1" />
      <span ref={textRef}>{label}</span>
    </Button>
  );
};

export default HackerBtn;

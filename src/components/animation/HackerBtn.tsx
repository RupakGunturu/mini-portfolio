"use client"
import { useEffect, useRef } from 'react';
import { Download } from 'lucide-react';
import { Button } from '../ui/button';

const charset = "abcdefghijklmnopqrstuvwxyz";

const createRandomPool = (size: number) => {
  const pool = new Array(size);
  const len = charset.length;
  for (let i = 0; i < size; i++) {
    pool[i] = charset[Math.floor(Math.random() * len)];
  }
  return pool.join("");
};

const RANDOM_POOL = createRandomPool(4096);

const randomChars = (length: number) => {
  if (length <= 0) return "";
  if (length > RANDOM_POOL.length) {
    const pool = new Array(length);
    const len = charset.length;
    for (let i = 0; i < length; i++) {
      pool[i] = charset[Math.floor(Math.random() * len)];
    }
    return pool.join("");
  }
  const start = Math.floor(Math.random() * (RANDOM_POOL.length - length));
  return RANDOM_POOL.substring(start, start + length);
};

const HackerBtn = ({ label }: { label: string }) => {
  // Optimization: Use a ref to directly mutate the DOM's textContent for the scramble animation,
  // bypassing the React render cycle (useState) and preventing layout thrashing.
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

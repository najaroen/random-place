'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { countries } from '@/lib/countries';

interface Country {
  name: string;
  imageUrl: string;
}

export default function Home() {
  const [country, setCountry] = useState<Country | null>(() => {
    const randomIndex = Math.floor(Math.random() * countries.length);
    return countries[randomIndex];
  });
  const [isSpinning, setIsSpinning] = useState(true);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const spin = useCallback(() => {
    const randomIndex = Math.floor(Math.random() * countries.length);
    setCountry(countries[randomIndex]);
  }, []);

  useEffect(() => {
    if (isSpinning) {
      intervalRef.current = setInterval(spin, 100);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isSpinning, spin]);

  const handleToggleSpin = () => {
    setIsSpinning((prev) => !prev);
  };

  return (
    <div className='flex min-h-screen flex-col items-center justify-center bg-gray-100 dark:bg-gray-900'>
      <main className='flex flex-col items-center justify-center rounded-2xl bg-white p-8 shadow-2xl dark:bg-gray-800'>
        <h1 className='mb-4 text-6xl font-bold tracking-tight text-gray-900 dark:text-white'>
          Travel
        </h1>
        <div
          className='relative mb-8 flex h-48 w-80 items-center justify-center rounded-lg bg-gray-200 p-4 shadow-inner dark:bg-gray-700'
          style={country ? { backgroundImage: `url(${country.imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}
        >
          <div className="absolute inset-0 bg-black opacity-50 rounded-lg"></div>
          <p className='relative z-10 text-4xl font-semibold text-white'>
            {country?.name}
          </p>
        </div>
        <button
          onClick={handleToggleSpin}
          className='rounded-full bg-blue-600 px-8 py-4 text-2xl font-bold text-white shadow-lg transition-all hover:bg-blue-700 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-800'
        >
          {isSpinning ? 'Stop' : 'Start'}
        </button>
      </main>
    </div>
  );
}

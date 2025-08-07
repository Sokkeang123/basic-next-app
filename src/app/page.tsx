'use client';
import {useState} from "react";

export default function Home() {
    const [count, setCount] = useState(0);
  return (
    <>
        <button className='bg-blue-400 text-white p-4 ' onClick={() => setCount(count+1)}>Incresement</button>
        <p className='text-2xl mt-5'>
            Count: {count}
        </p>

    </>
  );
}

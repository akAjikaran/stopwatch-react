import './App.css';
import { useEffect, useState } from 'react';

function App() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (running) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 10);
      }, 10);
    } else if (!running) {
      clearInterval(interval)
    }
    return () => clearInterval(interval);
  }, [running]);

  return (
    <section className='flex justify-center items-center h-screen' >
      <div className='text-center bg-blue-900 p-8 rounded-2xl h-auto md:h-[250px] md:w-[340px]   '>
        <h1 className='text-4xl font-bold text-blue-300 uppercase'>Stopwatch</h1>
        <div className=' mt-5 rounded-md'>
        <div className='text-3xl font-bold text-white' >
          <span className=''>{("0" + Math.floor((time / 6000) % 60)).slice(-2)}:</span>
          <span className=''>{("0" + Math.floor((time / 1000) % 60)).slice(-2)}:</span>
          <span>{("0" + ((time / 10) % 100)).slice(-2)}</span>
        </div>
      </div>
      <div className='mt-6 flex items-center justify-center gap-4'>
        {running ? (
          <button 
          className='px-8 py-2 bg-red-400 text-lg font-semibold rounded-full hover:bg-red-600 uppercase'
          onClick={() => { setRunning(false) }}>Stop</button>
        ) : (
          <button 
          className='px-8 py-2 bg-green-400 text-lg font-semibold rounded-full hover:bg-green-600 uppercase'
          onClick={() => { setRunning(true) }}>Start</button>
        )
        }
        <button
          onClick={() => { setTime(0) }}
          className='px-8 py-2 bg-yellow-400 text-lg font-semibold rounded-full hover:bg-yellow-600 uppercase'>Reset</button>
      </div>
    </div>
    </section >
  );
}

export default App;

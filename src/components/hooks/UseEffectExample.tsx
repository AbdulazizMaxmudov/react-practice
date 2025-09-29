import { useState, useEffect } from 'react';

// Basic Effect
function BasicEffect() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Count: ${count}`;
  });

  return (
    <div>
      <p>Count: {count} (check page title)</p>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
}

// Mount Effect
function MountEffect() {
  const [data, setData] = useState('Loading...');

  useEffect(() => {
    setTimeout(() => {
      setData('Data loaded!');
    }, 2000);
  }, []);

  return (
    <div>
      <p>{data}</p>
    </div>
  );
}

// Dependency Effect
function DependencyEffect() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (name) {
      setMessage(`Hello ${name}!`);
    } else {
      setMessage('');
    }
  }, [name]);

  return (
    <div>
      <input 
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter name"
      />
      <p>{message}</p>
    </div>
  );
}

// Cleanup Effect
function TimerEffect() {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
  let interval: number | undefined;

  if (isActive) {
    interval = window.setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);
  }

  return () => {
    if (interval !== undefined) clearInterval(interval);
  };
}, [isActive]);


  return (
    <div>
      <p>Timer: {seconds}s</p>
      <button onClick={() => setIsActive(!isActive)}>
        {isActive ? 'Stop' : 'Start'}
      </button>
      <button onClick={() => setSeconds(0)}>Reset</button>
    </div>
  );
}

export default function UseEffectExamples() {
  return (
    <div>
      <h3>Basic Effect (runs every render)</h3>
      <BasicEffect />
      
      <h3>Mount Effect (runs once)</h3>
      <MountEffect />
      
      <h3>Dependency Effect</h3>
      <DependencyEffect />
      
      <h3>Cleanup Effect (Timer)</h3>
      <TimerEffect />
    </div>
  );
}
import { useState } from 'react';

// 1. Basic Counter
function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h3>Counter: {count}</h3>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

// 2. Input State
function NameInput() {
  const [name, setName] = useState('');

  return (
    <div>
      <input 
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your name"
      />
      <p>Hello {name}!</p>
    </div>
  );
}

// 3. Object State
function UserForm() {
  const [user, setUser] = useState({ name: '', age: 0 });

  const updateUser = (field :string, value : string | number) => {
    setUser({ ...user, [field]: value });
  };

  return (
    <div>
      <input 
        placeholder="Name"
        onChange={(e) => updateUser('name', e.target.value)}
      />
      <input 
        type="number"
        placeholder="Age"
        onChange={(e) => updateUser('age', e.target.value)}
      />
      <p>Name: {user.name}, Age: {user.age}</p>
    </div>
  );
}

// 4. Previous State Pattern
function PrevStateDemo() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(prev => prev + 1); // To'g'ri usul
  };

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>Increment</button>
    </div>
  );
}

export default function UseStateExamples() {
  return (
    <div>
      <h1>useState Examples</h1>
      <Counter />
      <NameInput />
      <UserForm />
      <PrevStateDemo />
    </div>
  );
}
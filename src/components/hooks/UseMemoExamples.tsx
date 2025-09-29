import { useState, useMemo } from 'react';

// Expensive calculation
function ExpensiveCalculation() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');

  const expensiveValue = useMemo(() => {
    console.log('Calculating expensive value...');
    let result = 0;
    for (let i = 0; i < 1000000; i++) {
      result += count;
    }
    return result;
  }, [count]); 

  return (
    <div>
      <input 
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Type here (won't trigger calculation)"
      />
      <p>Count: {count}</p>
      <p>Expensive Value: {expensiveValue}</p>
      <button onClick={() => setCount(count + 1)}>Increment Count</button>
    </div>
  );
}

// Filtered list
function FilteredList() {
  const [filter, setFilter] = useState('');
  const [counter, setCounter] = useState(0);

  const items = ['apple', 'banana', 'cherry', 'date', 'elderberry'];

  const filteredItems = useMemo(() => {
    console.log('Filtering items...');
    return items.filter(item => 
      item.toLowerCase().includes(filter.toLowerCase())
    );
  }, [filter]); // Only filters when filter changes

  return (
    <div>
      <input 
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        placeholder="Filter items"
      />
      <p>Counter: {counter}</p>
      <button onClick={() => setCounter(counter + 1)}>
        Increment (won't re-filter)
      </button>
      <ul>
        {filteredItems.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default function UseMemoExamples() {
  return (
    <div>
      <h3>Expensive Calculation</h3>
      <ExpensiveCalculation />
      
      <h3>Filtered List</h3>
      <FilteredList />
    </div>
  );
}
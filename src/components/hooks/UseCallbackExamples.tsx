import { useState, useCallback, memo } from 'react';

// Props type for Button
type ButtonProps = {
  onClick: () => void;
  children: React.ReactNode;
};

// Child component with memo
const Button = memo(({ onClick, children }: ButtonProps) => {
  console.log(`${children} button rendered`);
  return <button onClick={onClick}>{children}</button>;
});

function CallbackDemo() {
  const [count, setCount] = useState<number>(0);
  const [name, setName] = useState<string>('');

  // Without useCallback - new function every render
  const incrementWithoutCallback = () => {
    setCount(prev => prev + 1);
  };

  // With useCallback - same function reference
  const incrementWithCallback = useCallback(() => {
    setCount(prev => prev + 1);
  }, []);

  const resetCount = useCallback(() => {
    setCount(0);
  }, []);

  return (
    <div>
      <input 
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Type here to cause re-render"
      />
      <p>Count: {count}</p>
      
      <Button onClick={incrementWithoutCallback}>
        Without useCallback
      </Button>
      
      <Button onClick={incrementWithCallback}>
        With useCallback
      </Button>
      
      <Button onClick={resetCount}>
        Reset
      </Button>
    </div>
  );
}

// -----------------------------

// Props type for SearchResults
type SearchResultsProps = {
  onSearch: (term: string) => void;
};

// Search component
const SearchResults = memo(({ onSearch }: SearchResultsProps) => {
  console.log('SearchResults rendered');
  return (
    <div>
      <p>Search component (check console for renders)</p>
      <button onClick={() => onSearch('test')}>
        Search Test
      </button>
    </div>
  );
});

function SearchDemo() {
  const [query, setQuery] = useState<string>('');
  const [results, setResults] = useState<string[]>([]);

  const handleSearch = useCallback((searchTerm: string) => {
    console.log('Searching for:', searchTerm);
    setResults([`Result for ${searchTerm}`]);
  }, []);

  return (
    <div>
      <input 
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Type to see re-renders"
      />
      <SearchResults onSearch={handleSearch} />
      <div>
        {results.map((result, index) => (
          <p key={index}>{result}</p>
        ))}
      </div>
    </div>
  );
}

export default function UseCallbackExamples() {
  return (
    <div>
      <h3>Callback Demo</h3>
      <CallbackDemo />
      
      <h3>Search Demo</h3>
      <SearchDemo />
    </div>
  );
}

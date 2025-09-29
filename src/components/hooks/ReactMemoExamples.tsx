import { useState, memo } from "react";

// 1) RegularChild Props
interface RegularChildProps {
  name: string;
}

// Component without memo
function RegularChild({ name }: RegularChildProps) {
  console.log("RegularChild rendered");
  return <p>Regular: Hello {name}!</p>;
}

// 2) MemoizedChild Props
interface MemoizedChildProps {
  name: string;
}

// Component with memo
const MemoizedChild = memo(function MemoizedChild({ name }: MemoizedChildProps) {
  console.log("MemoizedChild rendered");
  return <p>Memoized: Hello {name}!</p>;
});

// 3) CustomMemoChild Props
interface User {
  name: string;
  age: number;
}

interface CustomMemoChildProps {
  user: User;
}

// Component with memo and custom comparison
const CustomMemoChild = memo(
  function CustomMemoChild({ user }: CustomMemoChildProps) {
    console.log("CustomMemoChild rendered");
    return (
      <p>
        Custom: {user.name} ({user.age})
      </p>
    );
  },
  (prevProps, nextProps) => {
    return prevProps.user.name === nextProps.user.name;
  }
);

function MemoDemo() {
  const [name, setName] = useState("John");
  const [count, setCount] = useState(0);
  const [user, setUser] = useState<User>({ name: "Alice", age: 25 });

  return (
    <div>
      <h3>React.memo Demo</h3>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Change name"
      />

      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment Count (check console)
      </button>

      <RegularChild name={name} />
      <MemoizedChild name={name} />

      <div>
        <button onClick={() => setUser({ ...user, age: user.age + 1 })}>
          Increase Age (won't re-render CustomMemoChild)
        </button>
        <button onClick={() => setUser({ ...user, name: user.name + "!" })}>
          Change Name (will re-render CustomMemoChild)
        </button>
        <CustomMemoChild user={user} />
      </div>
    </div>
  );
}

// 4) ExpensiveComponent Props
interface ExpensiveComponentProps {
  data: number[];
}

// Expensive component
const ExpensiveComponent = memo(function ExpensiveComponent({
  data,
}: ExpensiveComponentProps) {
  console.log("ExpensiveComponent rendered");

  // Simulate expensive calculation
  const expensiveValue = data.reduce((sum, item) => sum + item, 0);

  return (
    <div>
      <p>Expensive calculation result: {expensiveValue}</p>
    </div>
  );
});

function ExpensiveDemo() {
  const [data] = useState<number[]>([1, 2, 3, 4, 5]);
  const [otherValue, setOtherValue] = useState(0);

  return (
    <div>
      <h3>Expensive Component Demo</h3>
      <p>Other value: {otherValue}</p>
      <button onClick={() => setOtherValue(otherValue + 1)}>
        Change Other Value (ExpensiveComponent won't re-render)
      </button>
      <ExpensiveComponent data={data} />
    </div>
  );
}

export default function ReactMemoExamples() {
  return (
    <div>
      <MemoDemo />
      <ExpensiveDemo />
    </div>
  );
}

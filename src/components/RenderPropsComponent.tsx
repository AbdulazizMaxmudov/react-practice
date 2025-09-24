import React, { useState, type ReactNode } from "react";

type CounterProps = {
  render: (count: number, inc: () => void) => ReactNode;
};

const Counter = ({ render }: CounterProps) => {
  const [count, setCount] = useState(0);
  return render(count, () => setCount(count + 1));
};

export const RenderPropsComponent = () => {
  return (
    <Counter
      render={(count, inc) => (
        <div>
          <p>Render Props count: {count}</p>
          <button onClick={inc}>Increment</button>
        </div>
      )}
    />
  );
};

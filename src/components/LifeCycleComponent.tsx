import React, { useEffect, useState } from "react";

export const LifeCycleComponent = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("✅ Mounted");

    return () => {
      console.log("❌ Unmounted");
    };
  }, []);

  useEffect(() => {
    console.log("🔄 Updated:", count);
  }, [count]);

  return (
    <div>
      <p>Lifecycle count: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>+1</button>
    </div>
  );
};

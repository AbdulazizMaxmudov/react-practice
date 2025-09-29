import { useReducer } from "react";

// ✅ Counter Reducer Types
type CounterState = { count: number };

type CounterAction =
  | { type: "increment" }
  | { type: "decrement" }
  | { type: "reset" };

const counterReducer = (state: CounterState, action: CounterAction): CounterState => {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    case "reset":
      return { count: 0 };
    default:
      return state;
  }
};

function CounterWithReducer() {
  const [state, dispatch] = useReducer(counterReducer, { count: 0 });

  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: "increment" })}>+</button>
      <button onClick={() => dispatch({ type: "decrement" })}>-</button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </div>
  );
}

// ✅ Todo Reducer Types
type Todo = {
  id: number;
  text: string;
  done: boolean;
};

type TodoAction =
  | { type: "add"; text: string }
  | { type: "toggle"; id: number }
  | { type: "delete"; id: number };

const todoReducer = (state: Todo[], action: TodoAction): Todo[] => {
  switch (action.type) {
    case "add":
      return [...state, { id: Date.now(), text: action.text, done: false }];
    case "toggle":
      return state.map((todo) =>
        todo.id === action.id ? { ...todo, done: !todo.done } : todo
      );
    case "delete":
      return state.filter((todo) => todo.id !== action.id);
    default:
      return state;
  }
};

function TodoWithReducer() {
  const [todos, dispatch] = useReducer(todoReducer, []);

  const addTodo = (text: string) => {
    dispatch({ type: "add", text });
  };

  return (
    <div>
      <button onClick={() => addTodo("New Todo")}>Add Todo</button>
      {todos.map((todo) => (
        <div key={todo.id}>
          <span
            style={{ textDecoration: todo.done ? "line-through" : "none" }}
          >
            {todo.text}
          </span>
          <button onClick={() => dispatch({ type: "toggle", id: todo.id })}>
            Toggle
          </button>
          <button onClick={() => dispatch({ type: "delete", id: todo.id })}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default function UseReducerExamples() {
  return (
    <div>
      <h3>Counter with Reducer</h3>
      <CounterWithReducer />

      <h3>Todo with Reducer</h3>
      <TodoWithReducer />
    </div>
  );
}

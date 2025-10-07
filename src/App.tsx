// src/App.tsx
import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { type RootState } from './store/store';
import { addTodo, deleteTodo, checkTodo, editTodo } from './store/slices/todoSlice/todoSlice';

function App() {
  const [input, setInput] = useState('');
  const [editId, setEditId] = useState<number | null>(null);
  const [editText, setEditText] = useState('');

  const todos = useSelector((state: RootState) => state.todos.items);
  const dispatch = useDispatch();

  // Add Todo
  const handleAdd = () => {
    if (input.trim()) {
      dispatch(addTodo(input));
      setInput('');
    }
  };

  // Delete Todo
  const handleDelete = (id: number) => {
    dispatch(deleteTodo(id));
  };

  // Check Todo
  const handleCheck = (id: number) => {
    dispatch(checkTodo(id));
  };

  // Edit Todo - Start
  const startEdit = (id: number, text: string) => {
    setEditId(id);
    setEditText(text);
  };

  // Edit Todo - Save
  const saveEdit = () => {
    if (editId !== null && editText.trim()) {
      dispatch(editTodo({ id: editId, text: editText }));
      setEditId(null);
      setEditText('');
    }
  };

  // Edit Todo - Cancel
  const cancelEdit = () => {
    setEditId(null);
    setEditText('');
  };

  return (
    <div style={{ padding: '40px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Todo App (Redux Toolkit)</h1>

      {/* Add Todo */}
      <div style={{ marginBottom: '30px' }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
          placeholder="Add new todo..."
          style={{ padding: '10px', width: '400px', marginRight: '10px' }}
        />
        <button onClick={handleAdd} style={{ padding: '10px 20px' }}>
          Add
        </button>
      </div>

      {/* Todo List */}
      <div>
        {todos.length === 0 ? (
          <p style={{ color: '#999' }}>No todos yet. Add one above!</p>
        ) : (
          todos.map((todo) => (
            <div
              key={todo.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '15px',
                marginBottom: '10px',
                border: '1px solid #ddd',
                borderRadius: '5px',
                backgroundColor: todo.isChecked ? '#f0f0f0' : 'white'
              }}
            >
              {/* Checkbox */}
              <input
                type="checkbox"
                checked={todo.isChecked}
                onChange={() => handleCheck(todo.id)}
                style={{ marginRight: '15px', width: '20px', height: '20px' }}
              />

              {/* Text or Edit Input */}
              {editId === todo.id ? (
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  style={{ flex: 1, padding: '5px', marginRight: '10px' }}
                  autoFocus
                />
              ) : (
                <span
                  style={{
                    flex: 1,
                    textDecoration: todo.isChecked ? 'line-through' : 'none',
                    color: todo.isChecked ? '#999' : 'black'
                  }}
                >
                  {todo.text}
                </span>
              )}

              {/* Action Buttons */}
              {editId === todo.id ? (
                <div>
                  <button
                    onClick={saveEdit}
                    style={{
                      padding: '5px 15px',
                      marginRight: '5px',
                      backgroundColor: '#28a745',
                      color: 'white',
                      border: 'none',
                      borderRadius: '3px'
                    }}
                  >
                    Save
                  </button>
                  <button
                    onClick={cancelEdit}
                    style={{
                      padding: '5px 15px',
                      backgroundColor: '#6c757d',
                      color: 'white',
                      border: 'none',
                      borderRadius: '3px'
                    }}
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <div>
                  <button
                    onClick={() => startEdit(todo.id, todo.text)}
                    style={{
                      padding: '5px 15px',
                      marginRight: '5px',
                      backgroundColor: '#007bff',
                      color: 'white',
                      border: 'none',
                      borderRadius: '3px'
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(todo.id)}
                    style={{
                      padding: '5px 15px',
                      backgroundColor: '#dc3545',
                      color: 'white',
                      border: 'none',
                      borderRadius: '3px'
                    }}
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Stats */}
      {todos.length > 0 && (
        <div style={{ marginTop: '30px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '5px' }}>
          <p>
            <strong>Total:</strong> {todos.length} |{' '}
            <strong>Completed:</strong> {todos.filter(t => t.isChecked).length} |{' '}
            <strong>Active:</strong> {todos.filter(t => !t.isChecked).length}
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
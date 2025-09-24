import { useState } from 'react';

interface Item {
  id: number;
  name: string;
}

const ListAndKeys: React.FC = () => {
  const [items, setItems] = useState<Item[]>([
    { id: 1, name: 'Apple' },
    { id: 2, name: 'Banana' },
    { id: 3, name: 'Orange' }
  ]);

  const addItem = () => {
    const newItem: Item = {
      id: Date.now(),
      name: `Item ${items.length + 1}`
    };
    setItems([...items, newItem]);
  };

  const removeItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div style={{ border: '1px solid green', padding: '10px', margin: '10px' }}>
      <button onClick={addItem}>Add Item</button>
      <ul>
        {items.map(item => (
          <li key={item.id}> {/* Key muhim! */}
            {item.name}
            <button onClick={() => removeItem(item.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ListAndKeys;
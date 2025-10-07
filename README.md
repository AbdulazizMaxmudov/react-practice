# Redux Toolkit - O'quv Qo'llanma

Redux Toolkit nima va qanday ishlaydi.

## 📚 Redux Toolkit nima?

Redux Toolkit (RTK) - bu Redux'ning rasmiy, zamonaviy va soddalashtirilgan versiyasi. Global state management uchun ishlatiladi.

## 🎯 Asosiy Tushunchalar

### 1. Store
**Store** - barcha state saqlanadigan joy. Application'da faqat **bitta store** bo'ladi.

```typescript
const store = configureStore({
  reducer: {
    todos: todoReducer
  }
});
```

**Store nima qiladi:**
- Barcha state'ni saqlaydi
- State'ni o'zgartirish uchun action dispatch qilish imkonini beradi
- Subscribe bo'lish mumkin (state o'zgarganda notify)

### 2. Slice
**Slice** - Redux'da bitta feature uchun reducer va action'lar.

```typescript
const todoSlice = createSlice({
  name: 'todos',           // Slice nomi
  initialState: { ... },   // Boshlang'ich state
  reducers: { ... }        // Action'lar
});
```

**Slice beradi:**
- Reducer function
- Action creators
- Action types

### 3. Reducer
**Reducer** - state'ni qanday o'zgartirishni bildiruvchi function.

```typescript
reducers: {
  addTodo: (state, action) => {
    state.items.push(action.payload); // Immer.js bilan immutable
  }
}
```

**Reducer qoidalari:**
- Pure function bo'lishi kerak
- State'ni mutate qilmaydi (RTK da Immer.js ishlatadi)
- Har doim yangi state qaytaradi

### 4. Action
**Action** - nima bo'lganini bildiruvchi object.

```typescript
// Action object
{
  type: 'todos/addTodo',
  payload: 'Learn Redux'
}

// Action creator (avtomatik yaratiladi)
dispatch(addTodo('Learn Redux'));
```

**Action tarkibi:**
- `type` - action turi (string)
- `payload` - qo'shimcha data

### 5. Dispatch
**Dispatch** - action'ni store'ga yuborish.

```typescript
const dispatch = useDispatch();
dispatch(addTodo('New todo'));
```

### 6. Selector
**Selector** - state'dan data olish funksiyasi.

```typescript
const todos = useSelector((state: RootState) => state.todos.items);
```

## 🔄 Redux Data Flow

```
Component → dispatch(action) → Reducer → Store → Component (re-render)
```

**Qadam-qadam:**
1. User biror action qiladi (click, input)
2. Component `dispatch(action)` chaqiradi
3. Reducer action'ni qabul qilib, state'ni yangilaydi
4. Store yangi state'ni saqlaydi
5. Component yangi state bilan re-render bo'ladi

## 📦 configureStore

Store yaratish uchun ishlatiladi. Redux Toolkit'ning asosiy funksiyasi.

```typescript
export const store = configureStore({
  reducer: {
    todos: todoReducer,
    user: userReducer
  }
});
```

**Avtomatik qo'shiladi:**
- Redux DevTools
- Redux Thunk middleware
- Development mode'da state serialization check

## 🔧 createSlice

Slice yaratish uchun. Bu Redux Toolkit'ning eng muhim qismi.

```typescript
const todoSlice = createSlice({
  name: 'todos',
  initialState: { items: [] },
  reducers: {
    addTodo: (state, action: PayloadAction<string>) => {
      const newTodo = {
        id: Date.now(),
        text: action.payload,
        isChecked: false
      };
      state.items.push(newTodo);
    }
  }
});

export const { addTodo } = todoSlice.actions;
export default todoSlice.reducer;
```

## 💡 Immer.js

Redux Toolkit ichida Immer.js library mavjud. Bu state'ni oddiy mutate qilish imkonini beradi, lekin aslida immutable qiladi.

```typescript
// ❌ Oddiy Redux'da (noto'g'ri):
state.items.push(newTodo); // Bu mutate qiladi!

// ✅ Redux Toolkit'da (to'g'ri):
state.items.push(newTodo); // Immer.js avtomatik immutable qiladi!
```

## 📝 PayloadAction

TypeScript uchun action payload'ini type qilish.

```typescript
// String payload
addTodo: (state, action: PayloadAction<string>) => { }

// Number payload
deleteTodo: (state, action: PayloadAction<number>) => { }

// Object payload
editTodo: (state, action: PayloadAction<{ id: number; text: string }>) => { }
```

## 🎣 React-Redux Hooks

### useSelector
State'dan data olish:

```typescript
const todos = useSelector((state: RootState) => state.todos.items);
```

### useDispatch
Action dispatch qilish:

```typescript
const dispatch = useDispatch();
dispatch(addTodo('New todo'));
```

## 📊 State Structure

```typescript
// Store
{
  todos: {
    items: [
      { id: 1, text: 'Learn Redux', isChecked: false },
      { id: 2, text: 'Build App', isChecked: true }
    ]
  }
}
```

## ✅ Redux Toolkit Afzalliklari

1. **Kam kod** - Classic Redux'ga nisbatan 3x kam
2. **Immer.js** - State mutate qilish oddiy
3. **TypeScript** - To'liq type safety
4. **DevTools** - Avtomatik o'rnatilgan
5. **Best practices** - Redux jamoasi tomonidan tavsiya etilgan

## 🆚 Classic Redux vs Redux Toolkit

### Classic Redux:
```javascript
// Action Types
const ADD_TODO = 'ADD_TODO';

// Action Creator
function addTodo(text) {
  return { type: ADD_TODO, payload: text };
}

// Reducer
function todoReducer(state = [], action) {
  switch (action.type) {
    case ADD_TODO:
      return [...state, { id: Date.now(), text: action.payload }];
    default:
      return state;
  }
}
```

### Redux Toolkit:
```typescript
const todoSlice = createSlice({
  name: 'todos',
  initialState: [],
  reducers: {
    addTodo: (state, action) => {
      state.push({ id: Date.now(), text: action.payload });
    }
  }
});
```

## 🔍 Redux DevTools

Browser extension orqali:
- **Action History** - Barcha action'lar tarixi
- **State Diff** - State o'zgarishlari
- **Time Travel** - Oldinga/orqaga debugging
- **Action Replay** - Action'larni qayta ishlash

## 🎓 Qachon Redux ishlatish kerak?

### Redux kerak:
✅ Ko'p component'lar bir xil state'ga muhtoj
✅ State tez-tez o'zgaradi
✅ State logic murakkab
✅ Katta jamoada ishlash

### Redux kerak emas:
❌ Kichik loyiha
❌ State kam o'zgaradi
❌ Faqat 2-3 component state'ga muhtoj
❌ Local state (useState) yetarli

## 📚 Terminologiya

- **Store** - State container
- **Slice** - Feature reducer + actions
- **Reducer** - State o'zgartiruvchi function
- **Action** - Nima bo'lganini bildiradi
- **Dispatch** - Action yuborish
- **Selector** - State'dan data olish
- **Payload** - Action bilan kelajotgan data
- **Immer** - State mutate qilish library

---

**Redux Toolkit Documentation:** https://redux-toolkit.js.org/
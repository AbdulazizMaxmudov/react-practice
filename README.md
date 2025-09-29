# React Hooks - Step 4

Bu loyihada React Hook'larning barcha asosiy turlari va ularning amaliy misollari mavjud.

## 📚 O'rganilgan Hook'lar

### 1. **useState** 
- Component state'ini boshqarish
- Primitive va complex data type'lar bilan ishlash
- Previous state pattern

### 2. **useEffect**
- Side effect'larni boshqarish
- Component lifecycle (mount, update, unmount)
- Dependency array
- Cleanup function'lar

### 3. **useContext**
- Global state management
- Props drilling muammosini hal qilish
- Theme va User context misollari

### 4. **useReducer**
- Murakkab state logic'ni boshqarish
- Redux pattern'iga o'xshash
- Action'lar orqali state o'zgarishi

### 5. **useMemo**
- Performance optimization
- Qimmat hisob-kitoblarni cache qilish
- Dependency-based memoization

### 6. **useCallback**
- Function'larni memoize qilish
- Child component re-render'ini oldini olish
- React.memo bilan birgalikda ishlatish

### 7. **useRef**
- DOM element'larga direct access
- Mutable value'larni saqlash
- Timer reference'larini boshqarish

### 8. **React.memo**
- Component'larni memoize qilish
- Props comparison
- Performance optimization

### 9. **Custom Hooks**
- Logic'ni qayta ishlatish
- Code reusability
- 5 xil custom hook misoli

## 🗂️ Fayl Strukturasi

```
src/
├── components/
│   └── hooks/
│       ├── UseStateExamples.jsx
│       ├── UseEffectExamples.jsx
│       ├── UseContextExamples.jsx
│       ├── UseReducerExamples.jsx
│       ├── UseMemoExamples.jsx
│       ├── UseCallbackExamples.jsx
│       ├── UseRefExamples.jsx
│       ├── ReactMemoExamples.jsx
│       └── CustomHooksExamples.jsx
├── App.jsx
└── README.md
```

## 🚀 Ishga Tushirish

```bash
npm install
npm run dev
```

## 📝 Har Bir Hook'ning Asosiy Qoidalari

### Hook'lar Qoidalari:
- Faqat React function component yoki custom hook ichida chaqiring
- Hook'larni har doim component'ning yuqori qismida chaqiring
- Conditional yoki loop ichida chaqirmang

### Performance Hook'lari:
- **useMemo**: Qiymat expensive bo'lganda ishlatish
- **useCallback**: Child component'da re-render muammosi bo'lganda
- **React.memo**: Props tez-tez o'zgarmaydigan component'lar uchun

### State Management:
- **useState**: Oddiy state uchun
- **useReducer**: Murakkab state logic uchun
- **useContext**: Global state uchun

## 🔧 Custom Hook'lar

Loyihada 5 ta custom hook mavjud:

1. **useCounter** - Counter logic'ni qayta ishlatish uchun
2. **useLocalStorage** - localStorage bilan ishlash uchun
3. **useFetch** - API call'larni soddalashtirish uchun
4. **useToggle** - Boolean state'ni toggle qilish uchun
5. **useInput** - Form input'larini boshqarish uchun

## 📖 Qo'shimcha Ma'lumot

- Har bir component'da console.log'lar mavjud - browser console'ini oching
- localStorage misollarini sinab ko'rish uchun browser DevTools'dan foydalaning
- Network tab'da API call'larni kuzating

## 🎯 Keyingi Qadamlar

1. Hook'lar Best Practices'ni o'rganish
2. Performance optimization texnikalarini chuqurroq o'rganish
3. Custom Hook'larni o'z loyihalaringizda ishlatish

---

**Eslatma**: Barcha hook'lar real loyihalarda qo'llaniladigan pattern'larga asoslangan.
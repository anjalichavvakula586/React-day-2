# React JS – Day 2: Lists & Keys

## 1. What are Lists in React?

Lists are used to display multiple items dynamically in a React application.

Instead of manually creating individual elements for every item, we can use JavaScript array methods to render data dynamically.

**Example:** Displaying a list of students, employees, products or users.

## 2. JavaScript map() Method

The `map()` method iterates through every element in an array and returns a new array containing the results of the callback function.

### JavaScript Example

```javascript
const numbers = [1, 2, 3, 4];

const result = numbers.map((num) => num * 2);

console.log(result);
```

**Output:**

```javascript
[2, 4, 6, 8]
```

### Important Points

- `map()` iterates through every array element.
- It executes a callback function for each element.
- It returns a new array.
- It does not modify the original array.

## 3. Rendering Lists Using map() in React

We can use the `map()` method inside JSX to display multiple elements dynamically.

### Example

```jsx
function App() {
  const names = ["Anjali", "Esther", "Floyd", "Jacob"];

  return (
    <div>
      {names.map((name) => (
        <h2>{name}</h2>
      ))}
    </div>
  );
}

export default App;
```

Here, `map()` iterates through the names array and renders an `<h2>` element for every name.

## 4. Rendering Arrays of Objects

In real-world applications, data is commonly stored as an array of objects.

We can use `map()` to access object properties and display them dynamically.

### Example

```jsx
function App() {
  const students = [
    { id: 1, name: "Anjali", branch: "CSE" },
    { id: 2, name: "Esther", branch: "ECE" },
    { id: 3, name: "Floyd", branch: "IT" }
  ];

  return (
    <div>
      {students.map((student) => (
        <h2 key={student.id}>
          {student.name} - {student.branch}
        </h2>
      ))}
    </div>
  );
}

export default App;
```

## 5. Keys in React

Keys are special attributes used to uniquely identify elements in a list.

They help React identify which items have been added, removed or changed when a list updates.

### Example

```jsx
{students.map((student) => (
  <h2 key={student.id}>
    {student.name}
  </h2>
))}
```

### Why are Keys Important?

- Help React identify individual list items.
- Help React track changes in lists.
- Support efficient UI reconciliation.
- Help React preserve component identity when list items change.

### Rules for Keys

1. Keys should be unique among sibling elements.
2. Prefer stable IDs instead of array indexes.
3. Avoid generating random keys during rendering.
4. The `key` attribute is used internally by React.
5. `key` is not available as `props.key` inside a component.

## 6. Why Should We Avoid Array Indexes as Keys?

Array indexes can change when items are added, deleted or reordered.

For example:

**Before deleting an item:**

| Index | Employee |
|---|---|
| 0 | Esther |
| 1 | Floyd |
| 2 | Jacob |

**After deleting Esther:**

| Index | Employee |
|---|---|
| 0 | Floyd |
| 1 | Jacob |

The indexes change when the list changes.

This can cause React to associate component state with the wrong item.

Therefore, stable and unique IDs are preferred as keys.

## 7. Implicit Return vs Explicit Return

Both approaches can be used inside the `map()` method.

### Implicit Return

```jsx
users.map((user) => (
  <h2>{user.name}</h2>
))
```

Parentheses allow JSX to be returned automatically.

### Explicit Return

```jsx
users.map((user) => {
  return (
    <h2>{user.name}</h2>
  );
})
```

Curly braces require an explicit `return` statement.

Both snippets produce the same result.

## 8. Combining Components, Props, Lists and Keys

We can combine reusable components, props, arrays and keys to display dynamic data.

### User.jsx

```jsx
function User(props) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>{props.role}</p>
    </div>
  );
}

export default User;
```

### App.jsx

```jsx
import User from "./components/User";

function App() {
  const users = [
    { id: 101, name: "Esther Howard", role: "Software Developer" },
    { id: 102, name: "Floyd Miles", role: "ML Engineer" },
    { id: 103, name: "Jacob Jones", role: "Data Analyst" },
    { id: 104, name: "Devon Lane", role: "DevOps Engineer" }
  ];

  return (
    <div>
      {users.map((user) => (
        <User
          key={user.id}
          name={user.name}
          role={user.role}
        />
      ))}
    </div>
  );
}

export default App;
```

### Explanation

- `users` – Array of user objects.
- `map()` – Iterates through every user.
- `User` – Reusable component.
- `key={user.id}` – Uniquely identifies each user.
- `name` and `role` – Data passed through props.

## 9. Practical Tasks Completed

- [x] Display a list of student names using `map()`.
- [x] Display student details using an array of objects.
- [x] Create a reusable User component.
- [x] Display multiple users dynamically.
- [x] Use unique keys for list items.
- [x] Create a dynamic Banner list.
- [x] Build an Employee Directory with name, role, department and salary.

## 10. Interview Questions

1. What are Lists in React?
2. What is the purpose of the `map()` method?
3. What does the `map()` method return?
4. Why do we use `map()` in React?
5. What are Keys in React?
6. Why are Keys important?
7. Why should we avoid using array indexes as keys?
8. Can we pass an array of objects as props to a component?
9. What is the difference between implicit and explicit return?
10. Can we use the same key for multiple sibling elements?
11. Is the `key` attribute available inside component props?
12. How do Components, Props, Lists and Keys work together?

---

## Day 2 – Learning Summary

Today I learned how to render dynamic data in React using arrays and objects.

**Concepts covered:**
- JavaScript `map()` method
- Rendering Lists in React
- Rendering Arrays of Objects
- Keys and Unique IDs
- Implicit and Explicit Return
- Combining Components, Props, Lists and Keys

**Status:** Day 2 – Lists & Keys Completed ✅

*Next learning session: Conditional Rendering and Class Components.*
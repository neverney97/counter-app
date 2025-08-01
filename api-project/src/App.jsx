import React from 'react'
import { useEffect, useState } from 'react'


const App = () => {

  // This initializes a state variable called "count" with a value of 0
  const [count, setCount] = useState(0);

  // This function increments the count by 1 when called
  const addNum = () => {
    setCount(count + 1);
  }

  return (
    <div>
      <h1>Counter App</h1>
      <p>Count: {count}</p>
      <button onClick={addNum}>Add 1</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  )
}

export default App
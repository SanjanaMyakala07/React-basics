import React, { useState, useMemo } from 'react';

const Memo = () => {
  const [count, setCount] = useState(0);
  const [number, setNumber] = useState(6);
  const Factorial = useMemo(() => fact(number), [number]);

  return (
    <div>
      <h2>Factorial of {number}: {Factorial}</h2>
      <h2>Count: {count}</h2>
      
      <button onClick={() => setCount(count + 1)}>Increment Count</button><br /><br />
      <button onClick={() => setNumber(number + 1)}>Increment Number</button>
    </div>
  );
};


const fact = (n) => {
  let answer = 1;
  for (let i = n; i >= 1; i--) {
    answer *= i;
  }
  console.log('Factorial function is running...');
  return answer;
};

export default Memo;

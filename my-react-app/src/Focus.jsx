import React, { useRef } from 'react';
 function Focus(){

    const inputRef = useRef(null);
    const handleFocus = () => {
    inputRef.current.focus();
  };
  return (
    <div>
      <input ref={inputRef} type="text" placeholder="Type here" />
      <button onClick={handleFocus}>Focus Input</button>
    </div>
  );
}
export default Focus;
import React,{useState, useRef} from 'react';
const Hook1 = () => {
    const [time, setTime] = useState(0);
    let timerRef = useRef(null);

    function startTime(){
      timerRef.current =  setInterval(() => {
            setTime(time=>time+1);
        }, 1000);
    }

    function stopTime(){
        clearInterval(timerRef.current);
        timerRef.current = null;
    }

    function resetTime(){
        stopTime();
        setTime(0);
    }
  return (
    <div>
      <h1>StopWatch:{time}s</h1>
      <button onClick={(startTime)}>Start</button> <br /><br />
      <button onClick={(stopTime)}>Stop</button> <br /><br />
      <button onClick={(resetTime)}>Reset</button><br /><br />
    </div>
  )
}

export default Hook1

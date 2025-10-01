import React, { useState } from 'react';

export default function App() {
  const [time, setTime] = useState(90);
  const [running, setRunning] = useState(false);
  const [left, setLeft] = useState(0);
  const [video, setVideo] = useState(null);

  function start(sec) {
    setLeft(sec);
    setRunning(true);
    const interval = setInterval(() => {
      setLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }

  const exercises = [
    { name: "Bench Press", sets: "4x6-8", video: "https://www.youtube.com/embed/gRVjAtPip0Y" },
    { name: "Squat", sets: "4x6-8", video: "https://www.youtube.com/embed/ultWZbUMPL8" },
    { name: "Deadlift", sets: "4x5-6", video: "https://www.youtube.com/embed/op9kVnSso6Q" }
  ];

  return (
    <div style={{padding:'2rem', fontFamily:'sans-serif'}}>
      <h1>Workout Planner</h1>

      <h2>Timer</h2>
      <div>
        <button onClick={() => start(60)}>60s</button>
        <button onClick={() => start(90)}>90s</button>
        <button onClick={() => start(120)}>120s</button>
      </div>
      <div style={{fontSize:'2rem', margin:'1rem 0'}}>{left}s</div>

      <h2>Exercises</h2>
      <table border="1" cellPadding="5" style={{background:'#fff', color:'#000'}}>
        <thead>
          <tr><th>Name</th><th>Sets×Reps</th><th>Video</th></tr>
        </thead>
        <tbody>
          {exercises.map((ex,i)=>(
            <tr key={i}>
              <td>{ex.name}</td>
              <td>{ex.sets}</td>
              <td><button onClick={()=>setVideo(ex.video)}>Play</button></td>
            </tr>
          ))}
        </tbody>
      </table>

      {video && (
        <div style={{marginTop:'1rem'}}>
          <iframe width="560" height="315" src={video} title="Exercise video" allowFullScreen></iframe>
        </div>
      )}
    </div>
  );
}

import {useState, useEffect } from 'react';
import './App.css';
import { Calendar } from './components/Calendar';

function App() {
   const [currentDate, setCurrentDate] = useState(new Date());
    useEffect(() => {
    const timer = setInterval(() => setCurrentDate(new Date()), 1000 * 60);
    return () => clearInterval(timer);
  }, []);
  return (
    <div style={{ padding: 20 }}>
     <div className="App-header">
      <Calendar date={new Date(2022, 9, 3)} /> 
      </div>
     <div className="App-header">
      <Calendar date={new Date(2020, 2, 23)} /> 
    </div>
        <div className="App-header">
    <Calendar date={currentDate} />
    </div>
    </div>
  );
}

export default App;

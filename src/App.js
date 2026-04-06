import './App.css';
import "./index.css";
import React, { useState } from 'react';

function App() {
  // we are making userstate here

  const [weight, setWeight] = useState(0);
  const [height, setheight] = useState(0);
  const [Bmi, setBmi] = useState('');
  const [massage, setmassage] = useState('');

  let calcBmi = (event) => {
    //making bmi calcukator formula
    event.preventDefault();
    if (weight === 0 || height === 0) {
      alert('please enter a valid weight and height');
    } else {
      let Bmi = (weight / (height * height)) * 703;
      setBmi(Bmi.toFixed(1));
    }

    // logic for massage

    if (Bmi< 25) {
      setmassage('you are under weight');
    } else if (Bmi >= 25 && Bmi < 30) {
      setmassage('you are healthy person');
    } else {
      setmassage('you are over weight ');
    }

   
  }
   let reload = () => {
      window.location.reload()
    }
  return (
    <div className="app">
      <div className="container">
        <h2 className="center">BMI calclator</h2>
        <form on onSubmit={calcBmi}>
          <div>
            <label> weight</label>
            <input
              type="text"
              placeholder=" Enter weight"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}></input>
          </div>
          <div>
            <label> height</label>
            <input
              type="text"
              placeholder=" Enter height"
              value={height}
              onChange={(event) => setheight(event.target.value)}></input>
          </div>
          <div>
            <button className="btn" type="submit">
              submit
            </button>
            <button className="btn btn-outclick" onClick={reload} type="button">
              Reload
            </button>
          </div>
        </form>
        <div className="center">
          <h3>your BMI is :{Bmi}</h3>
          <p>{massage}</p>
        </div>
      </div>
    </div>
  );
}

export default App;

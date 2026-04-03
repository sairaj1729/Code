import React, { useState } from "react";
import data from './data.js';
import Tours from './Component/Tours';

const App = () => {

  const [tours , setTour] = useState(data);

  function removeTour(id) {
    const newTours = tours.filter(tour =>tour.id !== id);
    setTour(newTours);
  }

  
  if (tours.length === 0) {
    return (
        <div className="refresh">
            <h4>No Tours Left</h4>
            <button className="btnWhite" onClick={()=>setTour(data)}>
                Refresh
            </button>
        </div>
    );
}

  return (
    <div className="app">
      <Tours tours={tours} removeTour={removeTour}></Tours>
    </div>
  )

};

export default App;

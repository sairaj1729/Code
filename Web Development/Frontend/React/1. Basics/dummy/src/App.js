import {useState ,useEffect} from 'react';
import './App.css';

function App() {
  const [text,setText]=useState('');
  const [name,setName]=useState('Sairaj');

  // // variation 1-> Every Render
  // useEffect(()=>{
  //   console.log("UI Rendering Done");
  // });
  
  // // variation 2-> First Render
  // useEffect(()=>{
  //   console.log("UI Rendering Done");
  // },[]);
  
  // // variation 3-> First Render + whenever dependancy changes
  // useEffect(()=>{
  //   console.log("UI Rendering Done");
  // },[name]);
  
  // variation 3-> to handle unmounting of component
  useEffect(()=>{
    console.log("listener added");
    
    return ()=>{
      console.log("listener removed");
    }
  },[text]);

  function changeHandler(event){
    console.log(text);
    setText(event.target.value);
  }
  return (
    <div className="App">
      <input type="text" onChange={changeHandler}></input>
    </div>
  );
}

export default App;

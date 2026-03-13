// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import ToDo from './Todo'
import Actor from './Actor';
import Singer from './singer';

function App() {

  const actors = ['bappa raj', 'omar sunny', 'salman shah', 'josim', 'Anwar', 'Mofiz', 'Rajjak'];

  const singers = [
    { id: 1, name: 'Dr. Mahfuz', age: 68 },
    { id: 2, name: 'Tahsan', age: 45 },
    { id: 1, name: 'shuvro Deb', age: 57 }
  ]

  // const time = 50;
  // const [count, setCount] = useState(0)

  return (
    <>      
      <h1>React Core concepts</h1>

      {
        singers.map(singer => <Singer key={singer.id} singer={singer}></Singer>)
      }


      {/* {
        actors.map(actor => <Actor actor={actor}></Actor>)
      } */}



      {/* <ToDo 
        task="Learn React" 
        isDone={true} 
        time={time}></ToDo>
      <ToDo 
      task="Revise JS" 
      isDone={false}></ToDo>
      <ToDo task="Take a shower" isDone={true} time="100"></ToDo> */}

      {/* <Student></Student>
      <Student></Student>
      <Person></Person>
      <Developer name="Mozumder" tech="JS"></Developer>
      <Developer name="Rajon" tech="Python"></Developer>
      <Developer name="Sab ana" tech="Java"></Developer>
      <br />
      <Device name="Laptop" com="Apple"></Device>
      <Device name="Mobile" com="Samsung"></Device>
      <Device name="Tablat" com="TacHno"></Device>
      <Player name="Tamim" runs="5000"></Player>
      <Player name="Mushi" runs="5000"></Player> */}
    </>
  )
}

const {name, runs} = {name: 'Tamim', runs: '5000'}

function Player({name, runs}){
  return(
    <div className='student'>
      <h3>Name: {name}</h3>
      <p>Runs: {runs}</p>
    </div>
  )
}

function Device(propiter){
  return(
    <div style={{
      border: '3px solid green',
      borderRadius: '20px',
    }}>
      <h3>Device: {propiter.name}</h3>
      <p>Compani: {propiter.com}</p>
    </div>
  )
}

// const {name, tech} = {name: 'Mozumder', tech: 'JS'}

function Developer(props){
  console.log(props);
  return(
    <div style={{
      border: '2px solid green',
      borderRadius: '20px',
    }}>
      <h3>Developer: {props.name}</h3>
      <p>Technology: {props.tech}</p>
    </div>
  )
}


function Person(){
  const age = 17;
  const name = 'Hab-lul';
  
  const personStyle = {
    color: 'red',
    textAlign: 'right'
  }

  return (
    <p id='' title='tooltip' style={personStyle}>I am a person {name} {age}</p>
  )
}

function Student(){
  return(
    <div className='student'>
      <p>Name: </p>
      <p>Dept: </p>
    </div>
  )
}

function Pet(){
  return(
    <p>Cat</p>      
  )
}

function Sports(){
  return(
    <div>
      <h3>Cricket</h3>
      <ul>
        <li>Banana</li>
        <li>Orange</li>
      </ul>
      <p>Plying and losing</p>
    </div>
  )
}

export default App

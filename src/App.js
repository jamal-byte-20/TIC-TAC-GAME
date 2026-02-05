import { useEffect, useState } from 'react';
import './App.css';


function Square({setNextP,nextP,place,setStatus,status,gameover,value}){
  const [clicked,setClicked] = useState(true)
  return <button onClick={(e)=>{
    clicked ? setClicked(false) : setClicked(true);
    if(clicked){
      e.target.innerText = nextP;
      let n_s = [...status]
      n_s[place] = nextP;
      setStatus(n_s)
    }else{
      e.target.innerText = "";
      let n_s = [...status]
      n_s[place] = null;
      setStatus(n_s)
    }
    nextP == "X" ? setNextP("O") : setNextP("X");


  }} disabled={gameover} id='b-game'></button>
}

function App() {
  const [nextP,setNextP] = useState('X');
  const [status,setStatus] = useState([
    null,null,null,
    null,null,null,
    null,null,null
  ])
  const [gameover,setGameover] = useState(null)
  const [winner,setwinner] = useState("");

  useEffect(()=>{
    calculateWin(status)
  },[nextP])

  function restart(){
    setNextP('X')
    setStatus([
    null,null,null,
    null,null,null,
    null,null,null
  ])
    setGameover(null)
    setwinner("")
    window.location.reload()

  }

  function calculateWin(status){

    const winnerStates = [
      [8,7,6],
      [5,4,3],
      [2,1,0],
      [8,5,2],
      [7,4,1],
      [6,3,0],
      [6,4,2],
      [8,4,0]
    ]
    for(let combination of winnerStates){
      const [a,b,c] = combination;
      if(status[a] && status[a] == status[b] && status[a] == status[c]){
        setGameover(true)
        setwinner(status[a])
      }

    }

    if(status.every(place => place != null)){
      setGameover(true)


    }

  }

  return (<>

  {
    gameover ? (!winner ? <h2>Draw</h2> : <h2>the winner is {winner}</h2>) 
    :
    <h2>Turn of player : <b>{nextP}</b></h2>
  }
    <div className='game'>
    {
       status.map((el,i)=> {
        return <Square  value={el} key={i} setNextP={setNextP} nextP={nextP} place ={i} setStatus = {setStatus} status={status} gameover = {gameover}/>
    } )
    }
    </div>
    <button className='restart' onClick={restart}>Restart Game</button>
    </>
  );
}

export default App;

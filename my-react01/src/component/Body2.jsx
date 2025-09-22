import { useState } from 'react';
import './Body.css';

function Body2(props){
  const[count, setCount] = useState(0);

  const onIncrement = () => {
    setCount(count + 1);
  }

  function handleOnClick(e1){
    console.log(e1.target.name);
  }

  function handleOnClick2(e){
    console.log(e.target.value);
  }

  // console.log(props);

  return(
    <div className="body">
      <input type="text" onChange={handleOnClick2}></input>
      <h2>{props.name}은 {props.location}에서 왔습니다.</h2>
      <h2>{count}</h2>
      <button onClick={() => setCount(count + 1)}>카운트 증가</button>
      <button onClick={handleOnClick} name="A버튼">클릭</button>
    </div>
  );
}

export default Body2;
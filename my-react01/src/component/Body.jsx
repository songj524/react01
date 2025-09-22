import './Body.css';

function Body(props){
        const{name, location} = props; //비구조화 할당 또는 destructuring 또는 구조 분해 할당
        console.log(props);
    const numA = 1;
    const numB = 2;
    const strA = "안녕";
    const strB = "리액트";
    const objA = {a: 1, b:2};

  return(
    <div className="body">
      <h2>{name}은 {location}에서 왔습니다.</h2>
      <h3>{numA + numB}</h3>
      <h3>{strA + strB}</h3>
      <h3>{objA.a}{objA.b}</h3>
    </div>
  );
}

export default Body;
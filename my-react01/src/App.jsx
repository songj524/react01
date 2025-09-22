import Header1  from "./component/Header1.jsx";
import Body from "./component/Body.jsx";
import Body2 from "./component/Body2.jsx";
import Footer from "./component/Footer.jsx";

const Header2 = () => {
  return(
    <header>
      <h1>header2</h1>
    </header>
  );
}
function App() {
  const name = "홍길동";
  const BodyProps = {name: "왜길동", location: "창신"};

  return (
    <div>
      <Header1 />
      <Body name={name} location={"성남시"}/>
      <Body2 {...BodyProps} />
      <Footer />
    </div>    
  )
}

export default App
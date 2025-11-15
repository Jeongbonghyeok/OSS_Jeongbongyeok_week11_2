import logo from './logo.svg';
import './App.css';
/**  index.html에 bootstrap link에 추가하여 col 사용*/
function App() {
  return (
    <div className="App">
      <header className="App-header">
       <div className="row mt-5">
        <img  src={logo} className="App-logo col-3" alt="logo"/>
        <h1 className="col-7">My First React</h1>
        <p className="col-2">22100670정봉혁</p>
       </div>
       <div className="row mt-5">
        <p style={{fontFamily : 'Arial, sans-serif', fontSize: '20px'}}>매번 감사합니다 교수님. 늘 그랬듯 앞으로도 열심히 하겠습니다!</p>
       </div>
       <button className="btn btn-primary mt-3" onClick={showAlert}>My Button</button>
    
      </header>
    </div>
  );
}

function showAlert() {
  alert("아무 일도 일어나지 않았습니다!");
}

export default App;

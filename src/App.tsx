import myPhoto from "./assets/me.jpg"; // place your picture in src/assets/

function App() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Toji Fushiguro</h1>
      <img src={myPhoto} alt="Me" width={200} style={{ borderRadius: "50%" }} />
      <p>WELCOME 🎉</p>
    </div>
  );
}

export default App;

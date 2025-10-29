import "./App.css";
import UserInfo from "./components/UserInfo";

function App() {
  return (
    <div className="app-container">
      <h1>User Cards</h1>
      <div className="cards">
        <UserInfo name="Ali" city="Tehran" age={12} />
        <UserInfo name="Sara" city="Isfahan" age={54} />
        <UserInfo name="Reza" city="Ghazvin" age={34} />
      </div>
    </div>
  );
}

export default App;

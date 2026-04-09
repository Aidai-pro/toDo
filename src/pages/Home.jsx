import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="home-content">
        <h1 className="home-title">Todo App</h1>
        <p className="home-subtitle">Управляй своими задачами легко и быстро</p>
        <button className="home-button" onClick={() => navigate("/todos")}>
          Начать
        </button>
      </div>
    </div>
  );
};

export default Home;
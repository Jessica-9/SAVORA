import {useNavigate} from "react-router-dom";

function Home(){
    const navigate = useNavigate();

    const handleExploreClick = () => {
        navigate("/menu");
    };

    return(
       <div className="home">
        <h2 className="home-title">Welcome to SAVORA.</h2>
        <p className="home-description">Experience delicious food</p>
        <button className="explore-btn" onClick={handleExploreClick}>
            Explore Menu
        </button>
        </div>
    );
}
export default Home;
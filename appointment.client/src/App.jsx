import { useEffect, useState } from "react";
import "./App.css";

function App() {
    const [menus, setMenus] = useState([]);

    const [itemsToShow, setItemsToShow] = useState(3);

    const fetchData = async () => {
        fetch("https://free-food-menus-api-two.vercel.app/burgers")
            .then((r) => r.json())
            .then(setMenus)
            .catch(console.error);
    };

    useEffect(() => {
        fetchData()
    }, [])

    const showMore = () => setItemsToShow((n) => Math.min(n + 3, menus.length));


    const showLess = () => {
        setItemsToShow(3)
    }

    return (
        <div>
            <div className="name">
                <h1>Rosie</h1>
                <p>A restaurant with booking and online delivery</p>
            </div>

            <div>
                
                <h2>Food Menus</h2>
                <ul className="container">
                    {menus.slice(0, itemsToShow).map((item, idx) => (
                        <li key={idx} className="card">
                            <img src={item.img} alt={item.name} width="100%" />
                            {item.name} - ${item.price} ⭐{item.rate}
                        </li>

                    ))}
                   
                </ul>
                {menus.length > 3 && (
                    itemsToShow === 3
                        ? <button onClick={showMore}>Show More</button>
                        : <button onClick={showLess}>Show Less</button>
                )}
            </div>
        </div>
    );
}

export default App;

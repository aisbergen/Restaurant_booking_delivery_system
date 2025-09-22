import { useEffect, useState } from "react";
import "./App.css";

function MenuCard({ item }) {
    const [validImg, setValidImg] = useState(true);
    if (!validImg) return null;

    return (
        <li className="card">
            <img
                src={item.img}
                alt={item.name}
                width="100%"
                onError={() => setValidImg(false)}
            />
            {item.name} - ${item.price} ⭐{item.rate}
            <button className="basketBtn">To Basket</button>
        </li>
    );
}

function App() {
    const [menus, setMenus] = useState([]);
    const [itemsToShow, setItemsToShow] = useState(3);

    useEffect(() => {
        fetch("https://free-food-menus-api-two.vercel.app/burgers")
            .then((r) => r.json())
            .then(setMenus)
            .catch(console.error);
    }, []);

    const showMore = () =>
        setItemsToShow((n) => Math.min(n + 3, menus.length));
    const showLess = () => setItemsToShow(3);

    return (
        <div>
            <div className="name">
                <h1>Rosie</h1>
                <p>A restaurant with booking and online delivery</p>
            </div>

            <h2>Food Menus</h2>
            <ul className="container">
                {menus.slice(0, itemsToShow).map((item, idx) => (
                    <MenuCard key={idx} item={item} />
                ))}
            </ul>

            <div className="buttons">
                {itemsToShow < menus.length && (
                    <button onClick={showMore}>Show More</button>
                )}
                {itemsToShow > 3 && (
                    <button onClick={showLess}>Show Less</button>
                )}
            </div>
        </div>
    );
}

export default App;

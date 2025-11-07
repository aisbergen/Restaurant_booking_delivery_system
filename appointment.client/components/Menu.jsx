import { useEffect, useState } from "react";
import "../src/App.css";
import MenuCard from "./MenuCard";
import AuthButton from "./AuthButton";

export default function Menu() {
    const [menus, setMenus] = useState([]);
    const [itemsToShow, setItemsToShow] = useState(3);

    useEffect(() => {
        fetch("https://free-food-menus-api-two.vercel.app/burgers")
            .then((r) => r.json())
            .then(setMenus)
            .catch(console.error);
    }, []);

    const showMore = () => setItemsToShow((n) => Math.min(n + 3, menus.length));
    const showLess = () => setItemsToShow((n) => Math.max(n - 3, 3));

    return (
        <div>
            <div className="name">
                <h1>Rosie</h1>
                <p>A restaurant with booking and online delivery</p>
            </div>

            <AuthButton />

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

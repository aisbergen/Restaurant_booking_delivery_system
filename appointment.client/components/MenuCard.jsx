import { useState } from "react";
import "../src/App.css";

export default function MenuCard({ item }) {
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
import React from "react";
import ReactDom from "react-dom/client";
import Proscuitto from "./pizzas/prosciutto.jpg";
import fungi from "./pizzas/funghi.jpg";
import Focaccia from "./pizzas/focaccia.jpg";
import Magheritta from "./pizzas/margherita.jpg";
import Spinaci from "./pizzas/spinaci.jpg";
import Salamino from "./pizzas/salamino.jpg";

import "./index.css";

const pizzaData = [
  {
    name: "Focaccia",
    ingredients: "Bread with italian olive oil and rosemary",
    price: 6,
    photoName: "pizzas/focaccia.jpg",
    pName: Focaccia,
    soldOut: false,
  },
  {
    name: "Pizza Margherita",
    ingredients: "Tomato and mozarella",
    price: 10,
    photoName: "pizzas/margherita.jpg",
    pName: Magheritta,
    soldOut: false,
  },
  {
    name: "Pizza Spinaci",
    ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
    price: 12,
    photoName: "pizzas/spinaci.jpg",
    pName: Spinaci,
    soldOut: false,
  },
  {
    name: "Pizza Funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12,
    photoName: "pizzas/funghi.jpg",
    pName: fungi,
    soldOut: false,
  },
  {
    name: "Pizza Salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15,
    photoName: "pizzas/salamino.jpg",
    pName: Salamino,
    soldOut: true,
  },
  {
    name: "Pizza Prosciutto",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18,
    photoName: "pizzas/prosciutto.jpg",
    pName: Proscuitto,
    soldOut: false,
  },
];

function App() {
  return (
    <div className="container">
      <Header />
      <Menu />
      <Footer />
    </div>
  );
}

function Header() {
  // const style = {color: 'red', fontSize:'48px', textTransform:'uppercase'}
  const style = {};

  return (
    <header className="header">
      <h1 style={style}> Fast React Pizza Co. </h1>
    </header>
  );
}

function Menu() {
  const pizzas = pizzaData;
  // const pizzas= []
  const pizzaNum = pizzas.length;

  return (
    <main className="menu">
      <h2>Our Menu</h2>


      {pizzaNum > 0 ? (
        <> 
      <p>
        Authentic italian cuisine. 6 creative dishes to choose from. All from our
        stone oven, all organic, all delicious.
      </p>
          <ul className="pizzas">
            {pizzaData.map((pizza) => (
              <Pizza pizzaObj={pizza} key={pizza.name} />
            ))}
          </ul>
        </>
      ) : (
        <p>we're still working on our menu</p>
      )}

      {/* <Pizza
        name="Pizza Proscuitto"
        ingredients="Tomato, mozarella, ham, aragula, and burrata cheese"
         price={12}
        photoName={Proscuitto}
      />
      <Pizza
        name="Pizza Fungi"
        ingredients="Tomato, mozarella, mushrooms, and onion"
         price={32 }
        photoName={fungi}
      /> */}
    </main>
  );
}

function Footer() {
  const hour = new Date().getHours();
  const openHour = 2;
  const closeHour = 22;
  const isOpen = hour >= openHour && hour <= closeHour;
  console.log(isOpen);

  // if (hour>= openHour && hour <= closeHour) alert("We're currently open !!"); else alert("We're currently closed")

  return (
    <footer className="footer">
      {isOpen ? (
        <Order openHour={openHour} closeHour={closeHour} />
      ) : (
        <p>
          Sorry, we're closed at the moment we open at {openHour}:00 and close
          at {closeHour}:00
        </p>
      )}
    </footer>
  );
}

function Order({ openHour ,closeHour  }) {
  return (
    <div className="order">
      <p>
        We're Open from {openHour}:00 till {closeHour}:00. Come visit us online.
      </p>
      <button className="btn">Order now</button>
    </div>
  );
}

function Pizza({ pizzaObj }) {
  // if (pizzaObj.soldOut) return <p>SOLD OUT</p>;
  return (
    <li className= {`pizza ${pizzaObj.soldOut? 'sold-out':""}`}>
      <img src={pizzaObj.pName} alt={pizzaObj.name} />
      <div> 
        <h3>{pizzaObj.name}</h3>
        <p> {pizzaObj.ingredients}</p>
        <span>{pizzaObj.soldOut? 'SOLD OUT':pizzaObj.price}</span>
      </div>
    </li>
  );
}

const root = ReactDom.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

//React before 18
//React.render(<App/>);

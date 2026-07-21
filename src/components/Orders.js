import React from "react";
import helpers from "../helpers";
import {TransitionGroup, CSSTransition} from 'react-transition-group';
function Orders({ orders, fishes ,removefishs}) {
  // Ensure `fishes` is an array
  fishes = Array.isArray(fishes)
    ? fishes
    : Object.entries(fishes).map(([key, fish]) => ({ ...fish, key }));
  // Convert orders object into an array of key-value pairs
  const orderEntries = Object.entries(orders);
  // Calculate the total price of all available orders
  const total = orderEntries.reduce((prevTotal, [key, count]) => {
    const fish = fishes.find((fish) => fish.key === key);
    if (fish && fish.status === "available") {
      return prevTotal + fish.price * count;
    }
    return prevTotal;
  }, 0);
  const removefish=(key)=>{
    removefishs(key)
  }
  return (
    <div className="orders">
      <h1>Order Fishes</h1>
      <TransitionGroup component={"ul"} className="order">
        {orderEntries.map(([key, count]) => {
          const fish = fishes.find((fish) => fish.key === key);
          if (!fish) {
            return (
              <CSSTransition key={key} timeout={{enter:5000,exit:5000}} classNames="order">
              <li key={key}>
                The dish of <strong>{key}</strong> is not found
              </li>
              </CSSTransition>
            );
          }
//sparkling-handsome-oases
          return (
            <CSSTransition
            timeout={{ enter: 500, exit: 500 }}
            classNames="order"
            unmountOnExit
            onEnter={() => console.log("Enter started at:", Date.now())}
            onEntered={() => console.log("Enter completed at:", Date.now())}
            onExit={() => console.log("Exit started at:", Date.now())}
            onExited={() => console.log("Exit completed at:", Date.now())}
            key={key}
          >
            <li key={key}>
              <p>{fish.key}</p>
              <span>{fish.name}</span>
              <span>{helpers.formatPrice(fish.price)}</span>
            <TransitionGroup component={"span"} className="count">
              <CSSTransition key={count} classNames="count" timeout={{enter:500,exit:500}}>
            <span > {count}</span>
              </CSSTransition>
            </TransitionGroup>
            
              <button onClick={()=>removefish(key)}>x</button>
            </li>
            </CSSTransition>
          );
        })}
      </TransitionGroup>
      <h2>Total: {helpers.formatPrice(total)}</h2>
      <h3>sssssssssssssssssss</h3>

    </div>
  );
}

export default Orders;

import React from "react";
import helpers from "../helpers";
import {TransitionGroup, CSSTransition} from 'react-transition-group';
import PropTypes from "prop-types";
const Orders2 = ({ orders, fishes }) => {
  // Convert orders object into entries for iteration
  const ordersEntries = Object.entries(orders);
  // Calculate the total price of the order
  const total = ordersEntries.reduce((prevTotal, [key, counter]) => {
    const fish = fishes.find((fish) => fish.key === key);
    if (fish && fish.status === "available") {
      return prevTotal + fish.price * counter;
    }
    return prevTotal;
  }, 0);
  return (
    <div>
      <h2>Order</h2>
      <TransitionGroup component={"ul"} className="order">
        {ordersEntries.map(([key, counter]) => {
          const fish = fishes.find((fish) => fish.key === key);
          if (!fish) {
            return (
              <CSSTransition key={key} timeout={{enter:500,exit:500}} classNames="fade">
              <li key={key}>
                {counter} lbs Fish not found : Unavailable
              </li>
              </CSSTransition>
            );
          }
          const isAvailable = fish.status === "available";
          return (
            <CSSTransition key={key} timeout={{enter:500,exit:500}} classNames="fade">
            <li key={key}>
              {counter} lbs {fish.name} :{" "}
              {isAvailable
                ? helpers.formatPrice(fish.price * counter)
                : "Unavailable"}
                {/* <button onClick={}>&times;</button> */}
            </li>
            </CSSTransition>
          );
        })}

      </TransitionGroup>
      <h2>Total: {helpers.formatPrice(total)}</h2>
    </div>
  );
};

Orders2.propTypes = {
  orders: PropTypes.object,
  fishes: PropTypes.object,
};

export default Orders2;

import React from "react";
import PropTypes from "prop-types";
import helpers from "../helpers";
function Fish({details,addtoorders,index}) {
const handleClick = () => {
  addtoorders(index);
}
const isAvailable = details.status === "available";
return (
    <li className="menu-fish">
      <img src={details.image} alt={details.name} />
      <h1>{details.key}</h1> 
      <h3 className="fish-name">{details.name}
     <span className="fish-price">{helpers.formatPrice(details.price)}</span></h3>
     <p className="fish-desc">{details.desc}</p>
     <button disabled={!isAvailable} onClick={handleClick}>{isAvailable ? "Add to Cart" : "Sold Out"}</button>
    </li>
  );
}
Fish.propTypes = {
  details:PropTypes.shape({
    name:PropTypes.string.isRequired,
    price:PropTypes.number.isRequired,
    image:PropTypes.string.isRequired,
    desc:PropTypes.string.isRequired,
    status:PropTypes.string.isRequired
  }),
  addtoorders:PropTypes.func.isRequired,
  index:PropTypes.string.isRequired
}
export default Fish;
// const { image, name, price, desc, status } = props.details; // Destructure the details object
// const isAvailable = status === "available";

// const handleClick = () => {
//   props.addToOrder(props.index); // Add to order using the index key
// };

{/* <img src={image} alt={name} /> <h3 className="fish-name">
  {name}
  <span>{helpers.formatPrice(price)}</span>
</h3>
<p>{desc}</p>
<button disabled={!isAvailable} onClick={handleClick}>
  {isAvailable ? "Add to Cart" : "Sold Out"}
</button> */}

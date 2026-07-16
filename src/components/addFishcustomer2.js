import React, { useRef } from "react";
import PropTypes from "prop-types";
const AddFishForm = ({ addFish }) => {
  const nameRef = useRef(null);
  const priceRef = useRef(null);
  const statusRef = useRef(null);
  const descRef = useRef(null);
  const imageRef = useRef(null);

  const createFish = (e) => {
    e.preventDefault();
    const fish = {
      name: nameRef.current.value,
      price: parseFloat(priceRef.current.value),
      status: statusRef.current.value,
      desc: descRef.current.value,
      image: imageRef.current.value,
    };
    addFish(fish);
    e.currentTarget.reset(); // Clear the form after submission
  };

  return (
    <form className="fish-edit" onSubmit={createFish}>
      <input name="name" type="text" ref={nameRef} placeholder="Name" />
      <input name="price" type="number" ref={priceRef} placeholder="Price" />
      <select name="status" ref={statusRef}>
        <option value="available">Fresh!</option>
        <option value="unavailable">Sold Out!</option>
      </select>
      <textarea name="desc" ref={descRef} placeholder="Description" />
      <input name="image" type="text" ref={imageRef} placeholder="Image URL" />
      <button type="submit">+ Add Fish</button>
    </form>
  );
};

AddFishForm.propTypes = {
  addFish: PropTypes.func.isRequired,
};

export default AddFishForm;

import React, { useState, useRef,useEffect } from "react";
import helpers from '../helpers';  // Assuming this is the correct path to the helpers module
import { useNavigate } from "react-router-dom";  
import PropTypes from "prop-types";
function Stockpeid(props) {
        // Set up state for the store name
    const [storeName, setStoreName] = useState(helpers.getFunName());
    // Set up a ref to access the input field
    const foxRef = useRef(null);
    // Handle the click event to trigger an alert
    const handleClick = () => {
        alert('heyyyyyyyy');
    };
    // const navigate = useNavigate();
    useEffect(() => {
        // Focus the input field when the component mounts
        const intervalId = setInterval(() => {
            console.log("hellos");
          }, 1000);
          return () => clearInterval(intervalId);
                // Cleanup function to clear the interval when the component unmounts
    }, []);
    const gotostore = (event) => {
        event.preventDefault();  // Prevent form from submitting and reloading the page
        // Get the store name from the input field using the ref
        // const inputStoreName = foxRef.current.focus()
        const inputvalueName=foxRef.current.value;
        props.history.push(`/store/${inputvalueName}`);
        console.log(inputvalueName);
    };
   
    return (
        <form className="store-selector" onSubmit={gotostore}>
            <h2>Please Enter A Store</h2>

            {/* Button to trigger the alert */}
            <button type="button" onClick={handleClick}>click me</button>

            {/* Input field for store name, controlled by React state */}
            <input
                type="text"
                required
                value={storeName} // Controlled input with React state
                onChange={(e) => setStoreName(e.target.value)} // Update state on user input
                ref={foxRef} // Use ref to access the DOM element directly
            />

            {/* Submit button to trigger the form submission */}
            <button type="submit">visit me</button>
        </form>
    );
}
Stockpeid.propTypes = {
    history: PropTypes.object.isRequired,
  };

export default Stockpeid;

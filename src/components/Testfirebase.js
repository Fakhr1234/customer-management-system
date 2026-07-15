import React, { useState, useEffect } from "react";
import firebase from "firebase/app";
import "firebase/database";

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyCT6t17KSTkAO7ycXHCGOwqvVcbJsU2saU",
  authDomain: "catch-of-the-days254.firebaseapp.com",
  databaseURL: "https://catch-of-the-days254-default-rtdb.firebaseio.com",
};

// Initialize Firebase (if not already initialized)
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

function App() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const db = firebase.database();
    const itemsRef = db.ref("items");

    // Fetch items on initial load and listen for changes
    const handleValueChange = (snapshot) => {
      const data = snapshot.val();
      setItems(data ? Object.values(data) : []);
    };

    itemsRef.on("value", handleValueChange);

    // Cleanup listener on component unmount
    return () => itemsRef.off("value", handleValueChange);
  }, []);

  // Add an item to the database
  const addItem = async () => {
    try {
      const db = firebase.database();
      const newItem = `Item ${items.length + 1}`;
      await db.ref("items").push(newItem); // Push to the database
    } catch (error) {
      console.error("Error adding item:", error);
    }
  };

  return (
    <div>
      <h1>Firebase & React Example</h1>
      <button onClick={addItem}>Add Item</button>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
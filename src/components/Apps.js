import React, { useState, useEffect, useRef } from "react";
import Header from "./Header";
import Inventory from "./Inventory";
import Orders2 from "./Orders2";
import samplesFishes from "../sample-fishes";
import Fish from "./Fish";
import Checkfirebase from "./Checkfirebase";
import Orders from "./Orders";
import {database, writeData,readData,subscribeToData} from "../base";
import propTypes from "prop-types";
// import { ref, onValue, set } from "firebase/database";
function App({ match }) {
  const [fishes, setFishes] = useState({});
  const [orders, setOrders] = useState({});
  const { stored  } = match.params;
  const path = `${stored }/fishes`;
  useEffect(() => {
    const storedOrders = localStorage.getItem(stored);
    if (storedOrders) {
      setOrders(JSON.parse(storedOrders));
    }
  }, [stored]);

  // Save orders to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(stored, JSON.stringify(orders));
  }, [orders, stored]);
//   useEffect(() => {
//     // Destructure storeId from match.params for cleaner code
//     const fetchdata=async () => {
//       try {
//         const data = await readData(path);
//         setFishes(data || {});
//         console.log("Data fetched successfully:", data);
//       }catch(err){
//         console.log(err);
//     }
//   }
//     fetchdata();
//  } , [path]);  

useEffect(() => {
  if(!path) return;
  const unsubscribe=subscribeToData(path,(data)=>{
    setFishes(data||{});
    console.log("Data fetched successfully:", data);
  });
  return ()=> unsubscribe();
},[path]);
  useEffect(() => {
    // console.log("Store ID:", stored );
    // writeData(path, fishes);
  //   // Construct the reference path for the store's inventory
  //   writeData(storeId/fishes,fishes)
  const saveDates = async () => {
    try {
      await writeData(path, fishes);
      console.log("Data saved successfully!" ,fishes);
    } catch (error) {
      console.error("Error saving data:", error);
    }
  }  
  if(Object.keys(fishes).length>0){
    saveDates();
  }
   }, [fishes, match.params]);
 

  const addFish = (fish) => {
    const fishesKey = `fish${Date.now()}`;
    setFishes((prevFishes) => ({
      ...prevFishes,
      [fishesKey]: fish,
    }));
  };
  const loadFish = () => {
    setFishes((prevFishes) => ({
      ...prevFishes,
      ...samplesFishes,
    }));
  };
  // Function: Load Sample Fishes
const addtoorders=(key)=>{
setOrders((prevOrders) => ({
  ...prevOrders,
  [key]: (prevOrders[key] || 0) + 1,
}));
}
const removeFromOrders2=(key)=>{
  const updatedOrders = Object.fromEntries(
    Object.entries(orders).filter(([ordersKey, value]) => ordersKey !== key)
  );
  setOrders(updatedOrders);
}

const removeFromOrders = (key) => {
  const updatedFishes = Object.fromEntries(
    Object.entries(fishes).filter(([fishKey, value]) => fishKey !== key)
  );
  setFishes(updatedFishes);
};

  // const updatedFishes = [...fishes]
  // updatedFishes.filter((fish) => fish.key !== key);
  // setFishes(updatedFishes);
const updatedfish=(key,updatedfish)=>{
  const updatedfishes={...fishes};
  updatedfishes[key]=updatedfish;
  setFishes(updatedfishes);
}
  return (
    <div className="catch-of-the-day">
      <div className="menu">
        <Checkfirebase></Checkfirebase>
        <Header tagline="Fish and Dishes by Captiel" />
        <ul className="fishes">
       {/* <Fish></Fish> */}
       {Object.entries(fishes).map(([key, value]) => (
        <Fish key={key} index={key} details={value}  addtoorders={addtoorders}/>
       ))}
       {/* {Object.keys(fishes).map((key) => (
         <p>{key}</p>
       ))} */}
      </ul>
      </div>
      <Orders orders={orders} fishes={fishes} removefishs={removeFromOrders2}></Orders>
      {/* <Orders2 orders={orders} fishes={fishes} /> */}
      <Inventory storeId={stored} removefish={removeFromOrders} fishes={fishes} addFish={addFish} onloadfish={loadFish} newupdatedfish={updatedfish} />
    </div>
  );
}
App.propTypes = {
  match: propTypes.object.isRequired,
}
//beautiful-uptight-crises
//angry-glamorous-potatoes
export default App;


      {/* <ul className="fishes">
        {Object.keys(fishes).map((key) => (
          <Fish
            key={key}
            details={fishes[key]}
            index={key}
            addToOrder={addToOrder}
          />
        ))}
      </ul> */}


        // Function: Add Fish to Order
  // const addToOrder = (key) => {
  //   setOrders((prevOrders) => ({
  //     ...prevOrders,
  //     [key]: (prevOrders[key] || 0) + 1,
  //   }));
  //   console.log(`Added fish to order: ${key}`);
  // }



  
  // const 
  //  = () => {
  //   console.log("Loading sample fish data...");
  //   const uniqueFishes = Object.entries(samplesFishes).reduce((acc, [key, fish]) => {
  //     acc[`fish-${Date.now()}-${key}`] = fish;
  //     return acc;
  //   }, {});
  //   setFishes((prevFishes) => ({ ...prevFishes, ...uniqueFishes }));
  // };





  


  // useEffect(() => {
  //   // Destructure storeId from match.params for cleaner code
  //   const { storeId } = match.params;

  //   // Construct the reference path for the store's fishes
  //   const fishesRef = ref(database, `store/${storeId}/fishes`);

  //   // Listen for real-time updates
  //   const unsubscribe = onValue(fishesRef, (snapshot) => {
  //     const data = snapshot.val() || {}; // Get the snapshot value or default to an empty object
  //     setFishes(data); // Update state with the new data
  //   });

  //   // Cleanup: unsubscribe from updates when the component unmounts
  //   return () => unsubscribe();
  // }, [match.params.storeId, database]); 
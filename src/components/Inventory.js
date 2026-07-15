import React, { useState ,useEffect } from "react";
import Addfishform from "./AddFishform";
import Editfishcomponent from "./Editfishcomponent";
import PropTypes from "prop-types";
import Login from "./login";
import { signInWithPopup, GoogleAuthProvider, GithubAuthProvider } from "firebase/auth";
import { auth } from "../base";
import {authHandler} from "../base";
const Inventory = (props) => {
  const [provider, setProvider] = useState(null);
  const [user, setUser] = useState(null);
  const [owner, setOwner] = useState(null);

  // ✅ Authentication Function
  const authentication = async (providerType) => {
    try {
      if (!providerType) throw new Error("No provider type specified");

      let providerInstance;
      const providerTypeLower = providerType.toLowerCase();

      switch (providerTypeLower) {
        case "google":
          providerInstance = new GoogleAuthProvider();
          break;
        case "github":
          providerInstance = new GithubAuthProvider();
          break;
        default:
          throw new Error(`Unsupported provider: ${providerType}`);
      }

      setProvider(providerInstance);
      const userCredential = await signInWithPopup(auth, providerInstance);
      const userData = userCredential.user; // ✅ Correct user retrieval

      console.log("✅ Authenticated User:", userData.uid);
      await handleUserAuth(userData); // ✅ Calls `authHandler` after login

    } catch (error) {
      console.error("❌ Authentication error:", error.message);
    }
  };


  // ✅ Handle Firebase Auth & Assign Ownership
  const handleUserAuth = async (userData) => { 
    try { 
        const store = await authHandler(props.storeId); // ✅ Calls `authHandler` from base.js

        if (!store) {  // ✅ Check if store is null
            console.error("⚠️ Store is null! Cannot set owner.");
            return;  // ✅ Prevents accessing 'owner' on null
        }
        setUser(userData.uid);
        setOwner(store.owner || userData.uid);
        console.log("✅ Updated State:", { user: userData.uid, owner: userData.uid }); 
    } catch (error) { 
        console.error("❌ Error in handleUserAuth:", error); 
    } 
};
useEffect(() => {
  const unsubscribe = auth.onAuthStateChanged((user) => {
    if (user) {
      console.log("User is signed in:", user.uid);
      handleUserAuth(user);
    }
  });

  // Cleanup function should be returned here, not inside onAuthStateChanged
  return () => unsubscribe();
}, []); 
const logouts=async()=>{
console.log("logout");
 await auth.signOut();
 setUser(null);
 setOwner(null);
}
const logout = <button onClick={logouts}>Logout</button>;
if (!user) {
return(
  <Login authentication={authentication} />
)
}
if(user !== owner){
  return(
    <div className="inventory">
      {logout}
      <p>Sorry, you are not the owner of this store.</p>
    </div>
  )
}
else{
  return (
    <div className="inventory">
      {logout}  
      <h2>Inventory!!!</h2>
      {Object.keys(props.fishes).map((key) => (
        <Editfishcomponent
          removefish={props.removefish}
          key={key}
          index={key}
          fish={props.fishes[key]}
          newupdatedfish={props.newupdatedfish}
        />
      ))}
      <Addfishform addFish={props.addFish} />
      <button onClick={props.onloadfish}>onloadfish</button>
    </div>
  );
};
}
Inventory.propTypes = {
  fishes: PropTypes.object.isRequired,
  addFish: PropTypes.func.isRequired,
  removefish: PropTypes.func.isRequired,
  newupdatedfish: PropTypes.func.isRequired,
  onloadfish: PropTypes.func.isRequired,
  storeId: PropTypes.string.isRequired,
};

export default Inventory;

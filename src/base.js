import { initializeApp } from "firebase/app";
import { getDatabase, ref, set, get, update, remove, push, onValue, off  } from "firebase/database";
import { getAuth } from "firebase/auth";
// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCT6t17KSTkAO7ycXHCGOwqvVcbJsU2saU",
  authDomain: "catch-of-the-days254.firebaseapp.com",
  databaseURL: "https://catch-of-the-days254-default-rtdb.firebaseio.com",
};

// Initialize Firebase app
const firebaseApp = initializeApp(firebaseConfig);

// Initialize Realtime Database
const database = getDatabase(firebaseApp);

// Firebase utility functions for CRUD operations
const auth=getAuth(firebaseApp);
// Write data to a specific path
const writeData = async (path, data) => {
  try {
    await set(ref(database, path), data);
    console.log("Data written successfully!");
  } catch (error) {
    console.error("Error writing data:", error);
  }
};

// Read data from a specific path
const readData = async (path) => {
  try {
    const snapshot = await get(ref(database, path));
    if (snapshot.exists()) {
      console.log("Data fetched successfully:", snapshot.val());
      return snapshot.val();
    } else {
      console.log("No data available at this path");
      return null;
    }
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
};

// Update data at a specific path
const updateData = async (path, updates) => {
  try {
    await update(ref(database, path), updates);
    console.log("Data updated successfully!");
  } catch (error) {
    console.error("Error updating data:", error);
  }
};

// Delete data at a specific path
const deleteData = async (path) => {
  try {
    await remove(ref(database, path));
    console.log("Data deleted successfully!");
  } catch (error) {
    console.error("Error deleting data:", error);
  }
};

// Push data to a list (automatically creates a unique key)
const pushData = async (path, data) => {
  try {
    const newRef = await push(ref(database, path), data);
    console.log("Data pushed successfully! Key:", newRef.key);
    return newRef.key;
  } catch (error) {
    console.error("Error pushing data:", error);
    return null;
  }
};
const subscribeToData =(path,callback)=>{
  const dbRef = ref(database, path);
  const listener=onValue(dbRef, (snapshot) => {
    if(snapshot.exists()){
      callback(snapshot.val());
    }
    else{
      callback(null);
    }
  });
  console.log("Listening for changes at path:", path);

  return()=>{
    off(dbRef,"value",listener);
    console.log("Stopped listening for changes at path:", path);
  }
}


const authHandler = async (storeId) => {
  if (!storeId) {
    console.error("❌ Store ID is required");
    throw new Error("Store ID is required");
  }

  try {
    console.log(`🔍 Checking for store with ID: ${storeId}`);
    const storeRef = ref(database, storeId);
    const storeSnapshot = await get(storeRef);
    
    if (!storeSnapshot.exists()) {
      console.log(`🛠️ Creating new store '${storeId}'...`);
      
      // Create the basic store structure
      const newStore = {
        createdAt: Date.now(),
        owner: auth.currentUser?.uid || null,
        fishes: {} // Empty fishes node
      };
      console.log(auth)
      // Set the new store in database
      await set(storeRef, newStore);
      console.log("✅ New store created successfully");
      return newStore;
    }

    const store = storeSnapshot.val();
    console.log("✅ Store found:", store);

    // If no owner and user is authenticated, assign ownership
    if (!store.owner && auth.currentUser?.uid) {
      console.log("🔄 Assigning ownership to current user...");
      const ownerRef = ref(database, `${storeId}/owner`);
      await set(ownerRef, auth.currentUser.uid);
      
      // Update the store object to include the new owner
      const updatedStore = { 
        ...store, 
        owner: auth.currentUser.uid,
        // Ensure fishes exists even if it wasn't in original store
        fishes: store.fishes || {} 
      };
      
      console.log("✅ Ownership assigned to:", auth.currentUser.uid);
      return updatedStore;
    }
    
    // Ensure store has fishes node even if it wasn't created before
    return { 
      ...store,
      fishes: store.fishes || {} 
    };
  } catch (error) {
    console.error("❌ Error in authHandler:", error.message);
    throw error;
  }
};
export { firebaseApp,database,auth,authHandler, writeData,readData,updateData,deleteData,pushData,subscribeToData };
// import { getDatabase, ref, get, set } from "firebase/database";

// const authHandler = async (authData) => {
//     const db = getDatabase(); // Initialize Firebase Realtime Database

//     // 1. Look up the current store in the Firebase database
//     const storeRef = ref(db, `stores/${this.props.storeId}`);
//     const storeSnapshot = await get(storeRef);

//     if (storeSnapshot.exists()) {
//         const store = storeSnapshot.val();
//         console.log(store);

//         // 2. Claim it if there is no owner
//         if (!store.owner) {
//             // Save it as our own
//             await set(ref(db, `stores/${this.props.storeId}/owner`), authData.uid);
//         }
//     } else {
//         console.log("Store not found!");
//     }
// };
import React, { useEffect, useState } from "react";
import { getDatabase, ref, set, get, child } from "firebase/database";

const ConnectCheck = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  useEffect(() => {
    const testConnection = async () => {
      try {
        const database = getDatabase(); // Initialize the Realtime Database instance
        const testData = { status: "connected" };

        // Write test data to Firebase under the 'check' path
        const checkRef = ref(database, "check");
        await set(checkRef, testData);

        // Read data back from Firebase to confirm the connection
        const snapshot = await get(child(ref(database), "check"));

        if (snapshot.exists()) {
          const fetchedData = snapshot.val();
          if (fetchedData.status === "connected") {
            setIsConnected(true);
            setData(fetchedData);
          } else {
            throw new Error("Data mismatch or incorrect data found");
          }
        } else {
          throw new Error("No data found at the 'check' path");
        }
      } catch (err) {
        if (err.code === "PERMISSION_DENIED") {
          setError("Permission denied. Check your Firebase database rules.");
        } else {
          setError(err.message || "Unknown error occurred");
        }
        console.error(err);
      }
    };
    testConnection();
  }, []);
  return (
    <div>
      {isConnected ? (
        <p>Firebase is connected successfully! ✅ Data: {JSON.stringify(data)}</p>
      ) : error ? (
        <p>Error: {error} ❌</p>
      ) : (
        <p>Connecting to Firebase... ⏳</p>
      )}
    </div>
  );
};
export default ConnectCheck;

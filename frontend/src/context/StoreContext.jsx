import React, { createContext, useState, useEffect } from "react";
import axios from "axios";


export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {


    const [cartItems, setCartItems] = useState({});
    const url= "http://localhost:4000";
    const [token, setToken] = useState("");
    const [food_list,setMedList]=useState([]); // Change to medicine_list when you update assets.js


    const addToCart = (itemId) => {
        if (!cartItems[itemId]) {
            setCartItems((prev) => ({ ...prev, [itemId]: 1 }));
        } else {
            setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
        }
    };

    const removeFromCart = (itemId) => {
        setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
    };

   const getTotalCartAmount =() =>{
    let totalAmount = 0;
    for(const item in cartItems){
        let itemInfo = food_list.find((product) => product._id === item);
        if(itemInfo){
            totalAmount += itemInfo.price * cartItems[item];
        }
    }
    return totalAmount;
   }

   const fetchMedicines = async () => {
    const response = await axios.get(url + "/api/med/list");
    setMedList(response.data.data);
   }

    useEffect(() => {
        
        async function loadData() {
            await fetchMedicines();
            if(localStorage.getItem("token")){
            setToken(localStorage.getItem("token"));
         }
        }
        loadData();
    }, []);

    const contextValue = {
        food_list, // Change to medicine_list when you update assets.js
        cartItems,
        setCartItems,
        addToCart,
        removeFromCart,
        getTotalCartAmount,
        url,
        token,
        setToken
    };

    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    );
};

export default StoreContextProvider;
// filepath: c:\Users\D S YADAV\Desktop\Med-Del\frontend\src\context\StoreContext.jsx
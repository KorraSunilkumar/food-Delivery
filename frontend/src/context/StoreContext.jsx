import { createContext, useState, useEffect } from "react";
import { food_list as initialFoodList } from "../assets/assets";

export const StoreContext = createContext(null);

const StoreContextProvider = ({ children }) => {
  const [food_list] = useState(initialFoodList);
  const [cartItems, setCartItems] = useState({});
  const [searchQuery, setSearchQuery] = useState('');

  const addToCart = (itemId) => {
    if (!cartItems[itemId]) {
      setCartItems((prev) => ({ ...prev, [itemId]: 1 }));
    } else {
      setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
    }
  };

  const removeFromCart = (itemId) => {
    setCartItems((prev) => {
      const newCart = { ...prev };
      if (newCart[itemId] > 1) {
        newCart[itemId] -= 1;
      } else {
        delete newCart[itemId];
      }
      return newCart;
    });
  };

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        let itemInfo = food_list.find((product) => product._id === item);
        totalAmount += itemInfo.price * cartItems[item];
      }
    }
    return totalAmount;
  };

  const getCartCount = () => {
    return Object.values(cartItems).reduce((sum, qty) => sum + qty, 0);
  };

  const [showLogin, setShowLogin] = useState(false);
  const [user, setUser] = useState(null);
  const [registeredAccounts, setRegisteredAccounts] = useState([]);

  // Load registered accounts from localStorage
  useEffect(() => {
    const savedAccounts = localStorage.getItem('registeredAccounts');
    if (savedAccounts) {
      setRegisteredAccounts(JSON.parse(savedAccounts));
    }
  }, []);

  // Save to localStorage when accounts change
  const saveAccounts = (accounts) => {
    setRegisteredAccounts(accounts);
    localStorage.setItem('registeredAccounts', JSON.stringify(accounts));
  };

  const loginUser = (username, email, password, agreedToTerms) => {
    if (!agreedToTerms) {
      alert("Please agree to the terms and conditions");
      return false;
    }
    // Check if account exists
    const existingAccount = registeredAccounts.find(acc => acc.email === email);
    if (!existingAccount) {
      alert("You don't have an account. Please create an account first.");
      return false;
    }
    // Verify password (simple check)
    if (existingAccount.password !== password) {
      alert("Invalid password!");
      return false;
    }
    // Simulate login
    console.log("Login:", { username, email, password });
    setUser({ name: existingAccount.username || "User", email });
    setShowLogin(false);
    alert("Login successful!");
    return true;
  };

  const registerUser = (username, email, password) => {
    // Check if account already exists
    if (registeredAccounts.find(acc => acc.email === email)) {
      alert("Account with this email already exists!");
      return false;
    }
    // Simulate register
    console.log("Register:", { username, email, password });
    const newAccount = { username, email, password };
    const updatedAccounts = [...registeredAccounts, newAccount];
    saveAccounts(updatedAccounts);
    setUser({ name: username, email });
    setShowLogin(false);
    alert("Account created successfully!");
    return true;
  };

  const logoutUser = () => {
    setUser(null);
    alert("Logged out successfully!");
  };

  const contextValue = {
    food_list,
    searchQuery,
    setSearchQuery,
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    getCartCount,
    showLogin,
    setShowLogin,
    user,
    loginUser,
    registerUser,
    logoutUser,
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;

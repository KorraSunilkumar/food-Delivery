import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import LoginPopup from '../LoginPopup/LoginPopup.jsx';
import SearchNotFound from '../SearchNotFound/SearchNotFound.jsx';
import './Navbar.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../context/StoreContext'

const Navbar = () => {
  const navigate = useNavigate()
  const { setSearchQuery, food_list, showLogin, setShowLogin, user, logoutUser, getCartCount } = useContext(StoreContext);
  const cartCount = getCartCount();
  const [showSearchNotFound, setShowSearchNotFound] = useState(false);
  const [notFoundQuery, setNotFoundQuery] = useState('');

    const [Menu,Setmenu] = useState("Menu");
    const [showSearchInput, setShowSearchInput] = useState(false);

  return (
    <div className='navbar'>
      <img src={assets.logo} alt="Logo" className='logo' onClick={() => navigate('/')} style={{cursor: 'pointer'}}/>
      <ul className="navbar-Menu">
        <li onClick={()=>Setmenu("Home")} className={Menu==="Home"?"active":""}>Home</li>
        <li onClick={()=>{Setmenu("Menu");document.getElementById('explore-menu').scrollIntoView({ behavior: 'smooth' });}} className={Menu==="Menu"?"active":""}>Menu</li>
        <li onClick={()=>{Setmenu("Mobile-app");document.getElementById('app-download').scrollIntoView({ behavior: 'smooth' });}} className={Menu==="Mobile-app"?"active":""}>Mobile-app</li>
        <li onClick={()=>{Setmenu("Contact-us");document.getElementById('footer').scrollIntoView({ behavior: 'smooth' });}} className={Menu==="Contact-us"?"active":""}>Contact us</li>
      </ul>
      <div className='navbar-right'>
        <img 
          src={assets.search_icon} 
          alt="Search" 
          onClick={() => setShowSearchInput(!showSearchInput)}
          className="search-icon"
        />
        {showSearchInput && (
          <input 
            type="text" 
            placeholder="Search food items..." 
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                const query = e.target.value.trim();
                if (query) {
                  const q = query.toLowerCase();
                  const match = food_list.find(item => item.name.toLowerCase().includes(q));
                  if (match) {
                    // Scroll to explore menu first
                    document.getElementById('explore-menu')?.scrollIntoView({ behavior: 'smooth' });
                    // Then to specific item after short delay
                    setTimeout(() => {
                      const itemEl = document.getElementById(`food-item-${match._id}`);
                      itemEl?.scrollIntoView({ behavior: 'smooth' });
                      itemEl?.scrollIntoView({ block: 'center' });
                    }, 600);
                  } else {
                    setNotFoundQuery(query);
                    setShowSearchNotFound(true);
                  }
                  setSearchQuery('');
                  setShowSearchInput(false);
                  e.target.value = '';
                }
              }
            }}
            className="search-input"
            autoFocus
          />
        )}
        <div className='navbar-search-icon' onClick={() => navigate('/cart')}>
          <img src={assets.basket_icon} alt=''/>
          {cartCount > 0 && <div className='dot'>{cartCount}</div>}
        </div>
        <div className='auth-section'>
          {user ? (
            <div className='profile-section'>
              <img src={assets.profile_icon} alt='Profile' className='profile-icon'/>
              <span className='user-name'>{user.name}</span>
              <button onClick={logoutUser} className='logout-btn'>Logout</button>
            </div>
          ) : (
            <button onClick={() => setShowLogin(true)} className='login-btn'>Login</button>
          )}
        </div>
        {showLogin && (
          <LoginPopup 
            show={showLogin} 
            onClose={() => setShowLogin(false)} 
          />
        )}
        {showSearchNotFound && (
          <SearchNotFound 
            show={showSearchNotFound} 
            onClose={() => setShowSearchNotFound(false)}
            query={notFoundQuery}
          />
        )}
      </div>
    </div>
  )
}

export default Navbar

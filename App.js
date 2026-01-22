import React from "react";
import ReactDOM from "react-dom/client";

/*
Create a Header Component from scratch using Functional Components with JSX
○ Add a Logo on left
○ Add a search bar in middle
○ Add User icon on right
○ Add CSS to make it look nice
*/

const Logo = () =>(
  <div className="logo">
    <img src="https://upload.wikimedia.org/wikipedia/commons/a/ab/Android_O_Preview_Logo.png" alt="Logo" width="40px"/>
  </div>  
);

const Searchbar = ()=>{
    return(
    <div className="search-bar">
      <input type="text" placeholder="Search here..." />
    </div>
)};

const User = ()=>(
  <div className="user-icon">
    <img src="https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png" alt="User Icon" width="40px"/>
  </div>
);

const Header = ()=>(
    <div className="header">
    <Logo></Logo>
    <Searchbar></Searchbar>
    <User></User>
    </div>
);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Header/>);

import React, { useContext } from "react";
import { themeContext } from "../../Context";
import "./Experience.css";
const Experience = () => {
  const theme = useContext(themeContext);
  const darkMode = theme.state.darkMode;

  return (
    <div className="experience" id='experience'>
      <div className="achievement">
        <div className="circle" style={{color: darkMode?'var(--orange)':''}}>3</div>
        <span  style={{color: darkMode?'white':''}}>Apps Live </span>
        <span>on the Stores</span>
      </div>
      <div className="achievement">
        <div className="circle" style={{color: darkMode?'var(--orange)':''}}>2023</div>
        <span  style={{color: darkMode?'white':''}}>React Native</span>
        <span>Building Since</span>
      </div>
      <div className="achievement">
        <div className="circle" style={{color: darkMode?'var(--orange)':''}}>~20K</div>
        <span  style={{color: darkMode?'white':''}}>UK Users of the App </span>
        <span>I'm Rebuilding</span>
      </div>
      <div className="achievement">
        <div className="circle" style={{color: darkMode?'var(--orange)':''}}>750+</div>
        <span  style={{color: darkMode?'white':''}}>DSA Problems </span>
        <span>Solved</span>
      </div>
    </div>
  );
};

export default Experience;

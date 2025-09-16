import { Link, NavLink } from "react-router-dom";
import pages from "../constants/pagesList";
import DownChevron from "../assets/images/icons/chevron-down-solid-full.svg?react";
import { useState } from "react";
import languagesList from "../constants/languagesList";

const Header = () => {
  const [lngMenuIsOpen, setLngMenuIsOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState(languagesList[0]);

  return (
    <header className="header">
      <div className="topBar">
        <div className="container">
          <div className="row">
            <p className="title">
              Summer Sale For All Swim suits and free express delivery - OFF 50%
              !<Link to={"./shop"}>Shop Now</Link>
            </p>
            <ul className="lngMenu">
              <li
                className="lngMenuItem"
                onClick={(e) => {
                  e.stopPropagation();
                  setLngMenuIsOpen(!lngMenuIsOpen);
                }}
              >
                {selectedLanguage.title} <DownChevron />
                <ul className={'lngList ${lngMenuIsOpen ? "active" : "" }'}>
                  {languagesList
                    .filter((lng) => lng.is_visible)
                    .map((item) => (
                      <li
                        className="lng mainHover"
                        key={item.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          setLngMenuIsOpen(false);
                          setSelectedLanguage(item);
                        }}
                      >
                        {item.title}
                      </li>
                    ))}
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="row">
          <div className="logo">
            <Link to={"/"}>Exclusive</Link>
          </div>
          <nav className="navBar">
            <ul className="navList">
              {pages
                .filter((page) => page.is_visible)
                .map((item) => (
                  <li className="navItem">
                    <NavLink to={item.path} key={item.id}>
                      {item.name}
                    </NavLink>
                  </li>
                ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;

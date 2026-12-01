import style from "./page.module.css";
import logo from "./../../public/logo.svg";
import coffee from "./../../public/coffee.png";
import { FaBars } from "react-icons/fa";

const Page = () => {
  const MenuBarList = ["Shop", "About", "Blog", "Locations", "Contact"];

  return (
    <div className={style.Page}>
      <div className={style.Header}>
        <img src={logo.src} alt="" className={style.Logo} />
        <div className={style.LeftSection}>
          {MenuBarList.map((v, k) => (
            <p key={k} className={style.MenuItem}>
              {v}
            </p>
          ))}
          <button className={style.Button}>Order Online</button>
        </div>
        <FaBars className={style.Hamburger} />
      </div>
      <div className={style.MainSection}>
        <img src={coffee.src} alt="" className={style.CoffeeImage} />
        <div className={style.TextSection}>
          <p className={style.MainText}>
            Brewed To Perfection, Served With Love
          </p>
          <p className={style.SubText}>
            Indulge in handcrafted coffee, freshly baked pastries, and a
            welcoming atmosphere designed to inspire and unwind.
          </p>
          <div className={style.ButtonsParent}>
            <button className={style.Button}>Order online</button>
            <button className={style.SecondButton}>Find a Location</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;

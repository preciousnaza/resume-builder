import icon from "../assets/icon.svg";
import "../index.css";

const Navbar = () => {
  return (
    <>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <img src={icon} alt="Icon" className="w-10 h-10" />
          <p className="btn btn-ghost px-1 mt-2 text-xl">VitaForge</p>
        </div>
        <div className="navbar-end">
          <p className="text-sm xs:hidden ">Build your professional resume</p>
        </div>
      </div>
    </>
  );
};

export default Navbar;

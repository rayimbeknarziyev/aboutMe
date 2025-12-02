import { GiHamburgerMenu } from "react-icons/gi";
import { FaGithub } from "react-icons/fa";
import Link from "next/link";

function Header() {
  return (
    <div className="main-header">
      <div className="left">
        <GiHamburgerMenu className="icon" />
        <Link href={"/home"} className="logo_name">
          <p className="logo-name">
            RAYIMBEK<span className="logo-title">.UZ</span>
          </p>
        </Link>
      </div>
      <div className="right">
        <ul>
          <Link href={"/home"} className="home_menu">
            <li>Bosh sahifa</li>
          </Link>
          <Link href={"/aboutme"} className="home_menu">
            <li>Haqida</li>
          </Link>
          <Link href={"/projects"} className="home_menu">
            <li>Loyihalar</li>
          </Link>
          <Link href={"/connect"} className="home_menu">
            <li>Bog’lanish</li>
          </Link>
          <li>
            <FaGithub />
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Header;
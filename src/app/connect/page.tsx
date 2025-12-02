import { MdOutlineEmail } from "react-icons/md";
import { FaTelegramPlane } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";

export default function HomePage() {
  return (
    <div className="home_section">
      <div className="connect">
        <h1>Bog’lanish</h1>
        <div className="line"></div>
        <div className="connect_with">
          <div className="e_pochta">
            <div className="logo">{<MdOutlineEmail />}</div>
            <p className="email_title">E-pochta</p>
            <p className="email">rayimbeknarziyev@gmail.com</p>
          </div>
          <div className="e_pochta">
            <div className="logo_telegram">{<FaTelegramPlane />}</div>
            <p className="email_title">Telegram</p>
            <p className="email">t.me/rayimbek_narziyev</p>
          </div>
          <div className="e_pochta">
            <div className="logo_phone">{<FaPhoneAlt />}</div>
            <p className="email_title">Telefon raqam</p>
            <p className="email">+998 (93) 478-77-62</p>
          </div>
        </div>
      </div>
    </div>
  );
}

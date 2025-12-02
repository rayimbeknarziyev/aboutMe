import { MdOutlineMail } from "react-icons/md";
import { FaInstagram } from "react-icons/fa";
import { FaTelegramPlane } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
import Image from "next/image";

export default function SideBar() {
  return (
    <div className="sidebar-home">
      <div className="img_wrapper">
        <div className="img">
          {/* <Image alt="" src="/myImg.jpg" width={260} height={260}></Image> */}
        </div>
        <div className="information">
          <p>Rayimbek N.</p>
        </div>
        <div className="wrapper_information">
          <p className="all_information">Veb dasturchi</p>
          <p className="all_information">Odam</p>
          <p className="all_information">Dizayner</p>
          <p className="all_information">Junior</p>
        </div>
      </div>
      <div className="account_information">
        <div className="acount">
          <div className="acaunt_logo">
            <MdOutlineMail />
          </div>
          <div className="acount_information">
            <h3>E-pochta</h3>
            <p className="email_text">rayimbeknarziyev2@gmail.com</p>
          </div>
        </div>
        <div className="acount1">
          <div className="acaunt_logo1">
            <FaInstagram />
          </div>
          <div className="acount_information">
            <h3>Instagram</h3>
            <p className="email_text">23.sanjarovich</p>
          </div>
        </div>
        <div className="acount1">
          <div className="acaunt_logo2">
            <FaTelegramPlane />
          </div>
          <div className="acount_information">
            <h3>Telegram</h3>
            <p className="email_text">t.me/rayimbek_narziyev</p>
          </div>
        </div>
        <div className="acount1">
          <div className="acaunt_logo3">
            <FaPhoneAlt />
          </div>
          <div className="acount_information">
            <h3>Telefon raqam</h3>
            <p className="email_text">+998 (93) 478-77-62</p>
          </div>
        </div>
      </div>
    </div>
  );
}

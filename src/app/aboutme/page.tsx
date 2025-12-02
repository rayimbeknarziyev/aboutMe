import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaFigma } from "react-icons/fa";
import { SiTailwindcss, SiSass, SiNextdotjs } from "react-icons/si";
import { MdOutlineDesignServices } from "react-icons/md";
import { RiSpeedFill } from "react-icons/ri";
import { AiOutlineSafetyCertificate } from "react-icons/ai";
import { TbSeo } from "react-icons/tb";
import Link from "next/link";

export default function AboutMePage() {
  return (
    <div className="about_section">
      <div className="malumotlar">
        <h1>Men haqimda</h1>
        <div className="line"></div>
        <p className="full_information">
          Men Narziyev Rayimbekbek veb dasturchisiman. Yoshim 16 da, Buxoro
          viloyati Buxoro shaharida tugilganman. Qiziqarli, ko’p funksionallika
          ega bo’lgan va kuchli dizaynga ega bo’lgan dasturlar yaratishga
          qiziqaman.
          <br />
          <br />
          Mening vazifam veb saytni foydalanuvchilarga qulay, sayt dizayni
          foydalanuvchilarga jalb qiluvchi lekin ayni paytda tezkor bolishini
          taminlashdir va saytni moslashuvchan kodlar bilan yaratishdir! Mening
          maqsadim veb sayt foydalanuvchilariga barcha qismlarini intuitiv va
          qulay bolishga harakat qilishga qaratilgan.
        </p>
        <Link href={"/connect"} className="home_about_button">Bog‘lanish</Link>
      </div>

      <div className="tools_section">
        <h2>Asbob-uskuna</h2>
        <div className="tools_wrapper">
          <div className="tool_card">
            <FaHtml5 className="icon_tool html" />
          </div>
          <div className="tool_card">
            <FaCss3Alt className="icon_tool css" />
          </div>
          <div className="tool_card">
            <FaJs className="icon_tool js" />
          </div>
          <div className="tool_card">
            <FaFigma className="icon_tool figma" />
          </div>
          <div className="tool_card">
            <FaReact className="icon_tool react" />
          </div>
          <div className="tool_card">
            <SiTailwindcss className="icon_tool tailwind" />
          </div>
          <div className="tool_card">
            <SiSass className="icon_tool sass" />
          </div>
          <div className="tool_card">
            <SiNextdotjs className="icon_tool nextjs" />
          </div>
        </div>
      </div>

      <div className="skills_section">
        <h2>Men nimalar qila olaman</h2>
        <div className="skills_wrapper">
          <div className="skill_card">
            <TbSeo className="skill_icon seo" />
            <div className="someting">
              <h3>SEO</h3>
              <p>Qidiruv tizimida sayt reytingini yaxshilash</p>
            </div>
          </div>

          <div className="skill_card">
            <MdOutlineDesignServices className="skill_icon dizayn" />
            <div className="someting">
              <h3>Dizayn</h3>
              <p>Kuchli dizayn va detallarga e’tibor berish</p>
            </div>
          </div>

          <div className="skill_card">
            <AiOutlineSafetyCertificate className="skill_icon sifat" />
            <div className="someting">
              <h3>Sifat</h3>
              <p>Saytlarni yuqori sifat bilan ishlab chiqish</p>
            </div>
          </div>

          <div className="skill_card">
            <RiSpeedFill className="skill_icon tezkorlik" />
            <div className="someting">
              <h3>Tezkorlik</h3>
              <p>Qisqa muddatda samarali sayt ishlab chiqish</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

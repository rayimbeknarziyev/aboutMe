import Link from "next/link";

export default function HomePage() {
  return (
    <div className="home_section">
      <div className="about_wrapper">
        <h1 className="home_title">
          Assalomu alaykum, Men 
           <span className="home_name"> Narziyev Rayimbek</span>man
        </h1>
        <p className="home_about">
          Veb dasturchi va dizayner sifatida natijaga yonaltirilgan ishchi.
          Veb-saytlar va veb-ilovalarni yaratish va boshqarish orqali umumiy
          mahsulot muvaffaqiyatiga erishish maqsadimdir.
        </p>
        <Link href={"/aboutme"} className="home_about_button">Koproq bilish...</Link>
      </div>
    </div>
  );
}

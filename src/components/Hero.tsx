import { ArrowRight } from "lucide-react";

const info = [
  { title: "شحن سريع", subtitle: "يوصل للباب بأمان وسرعة" },
  { title: "منتجات أصلية", subtitle: "جميعها مختارة بعناية" },
  { title: "دعم فني 24/7", subtitle: "مستعدين نساعدك في أي وقت" },
];

export default function Hero() {
  return (
    <div className="max-w-7xl cursor-default bg-primary-700 relative overflow-hidden px-4 md:px-8 py-4 min-h-screen grid md:grid-cols-[1fr_1fr] items-center">
      <div className="absolute bg-white/5 -left-20 -top-20 w-80 h-80 rounded-full"></div>
      <div className="absolute bg-yellow-200/5 z-0 -right-20 -bottom-20 w-80 h-80 rounded-full"></div>
      <div className="flex z-10 items-center md:order-2 select-none overflow-hidden h-fit">
        <img
          src="Banner.png"
          alt=""
          className="w-full object-contain h-52 md:h-125 animate-pulse"
        />
      </div>
      <div className="md:order-1 z-10 flex items-center">
        <div>
          <div className="bg-white/10 w-fit mx-auto px-3 py-1 rounded-full mb-3">
            <p className="bg-linear-to-r from-yellow-500 to-yellow-300 font-bold bg-clip-text text-transparent">
              رفيقك المثالي في كل رحلة
            </p>
          </div>
          <div>
            <h1 className="text-5xl tajawal-extrabold text-primary-50">
              الحق رحلتك واطلب دلوقتي
            </h1>
            <h2 className="text-1xl text-primary-50 mt-3 relative t">
              كل حاجة لرحلتك هتلاقيها في مكان واحد وبأفضل سعر
            </h2>
          </div>
          <div className="mt-2 flex gap-2 justify-center p-3">
            <button className="flex items-center gap-2 rounded-md px-4 py-2.5 text-primary-700 bg-amber-400 font-medium capitalize hover:-translate-y-0.5 transition-transform duration-300 cursor-pointer">
              <ArrowRight size={12} />
              تسوق الان
            </button>
            <button className="rounded-md px-3 py-1 text-primary-700 bg-primary-50 font-medium capitalize hover:-translate-y-0.5 transition-transform duration-300 cursor-pointer">
              اكتشف خدماتنا
            </button>
          </div>
          <div className="">
            <ul className="grid grid-cols-3 gap-3 mt-4">
              {info.map((e, i) => (
                <li
                  key={i}
                  className="px-3 py-4 bg-white/10 text-primary-50 hover:bg-white/20 hover:-translate-y-0.5 transition-transform cursor-context-menu text-center border border-white/20 rounded-2xl w-full"
                >
                  <h1 className="text-[14px] font-bold">{e.title}</h1>
                  <p className="text-[11px] text-white/70">{e.subtitle}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

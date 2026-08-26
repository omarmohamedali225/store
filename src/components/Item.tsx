import { Star } from "lucide-react";

export default function Item() {
  return (
    <div className="shadow-md rounded-md border border-black/10 group hover:border-primary-700/20">
      <div className="h-36 bg-primary-50 rounded-md p-2.5 overflow-hidden">
        <img
          src="b.png"
          alt=""
          className="object-contain w-full h-full group-hover:scale-110 transition-transform"
        />
      </div>
      <div className="my-2 px-3">
        <h1 className="text-[17px] font-medium line-clamp-2">
          حقيبة ظهر للسفر مقاومة للماء 40 لتر مع منفذ USB
        </h1>
        <div className="flex justify-between items-center my-1">
          <div className="flex">
            {Array(5)
              .fill("")
              .map((_, i) => (
                <Star key={i} size={14} className="text-yellow-500" />
              ))}
          </div>
          <h2 className="font-bold hover:-translate-y-0.5 transition-transform cursor-default">
            1250.00 <span className="text-sm font-normal">جنيه</span>
          </h2>
        </div>
        <button className="bg-primary-700 w-full mt-2 rounded-full px-3 py-1 text-primary-50 font-medium text-[16px] capitalize border-2 hover:-translate-y-0.5 hover:bg-primary-700/95 transition-transform duration-300 cursor-pointer">
          عرض المنتج
        </button>
      </div>
    </div>
  );
}

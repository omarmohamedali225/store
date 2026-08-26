import CatName from "@/components/CatName";
import Item from "@/components/Item";

const data = Array(4).fill(null);

export default function Items({ cat = "التصنيف ليس معرف" }: { cat: string }) {
  return (
    <>
      <CatName name={cat} />
      <div className="flex justify-between max-w-7xl mx-auto px-4 md:px-8 mb-5">
        <p className="text-md font-medium">عرض 4 من اصل 15</p>
        <button className="bg-primary-700 hover:bg-primary-700/95 rounded-md px-3 py-1 text-primary-50 font-medium text-[16px] capitalize border-2 hover:-translate-y-0.5 transition-transform duration-300 cursor-pointer">
          عرض الكل
        </button>
      </div>
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {data.map((_, i) => (
          <Item key={i} />
        ))}
      </div>
    </>
  );
}

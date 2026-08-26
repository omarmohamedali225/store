import Cart from "@/components/Cart";
import MenuMobile from "@/components/MenuMobile";
import { Bot, Menu, ShoppingCart } from "lucide-react";
import { useState, type AnchorHTMLAttributes } from "react";

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(false);
  const [openCart, setOpenCart] = useState(false);
  return (
    <header className="sticky top-0 z-50 shadow">
      <div className="bg-primary-50 max-w-7xl lg:px-8 px-4 flex justify-between items-center h-16">
        <button className="md:hidden">
          <button
            onClick={() => {
              setOpenMenu(true);
            }}  
            className="px-2 py-2 text-primary-700 bg-gray-200 rounded-full hover:scale-105 hover:bg-blue-600/15 duration-300 cursor-pointer"
          >
            {" "}
            <Menu size={20} strokeWidth={3} />
          </button>
          <MenuMobile open={openMenu} setOpen={setOpenMenu} />
        </button>
        <h1 className="font-bold text-primary-700">Traveler Store</h1>
        <nav className="md:flex gap-4 hidden">
          <Link href="/products" name="الرئيسية" active />
          <Link href="/products" name="المنتجات" />
          <Link href="/services" name="الخدمات" />
          <Link href="/contact" name="تواصل معنا" />
        </nav>
        <div className="flex gap-1">
          <button
            onClick={() => {
              setOpenCart(true);
            }}
            className="px-2 py-2 text-primary-700 bg-gray-200 rounded-full hover:scale-105 hover:bg-blue-600/15 duration-300 cursor-pointer"
          >
            {" "}
            <ShoppingCart size={20} strokeWidth={3} />
            <Cart
              open={openCart}
              setOpen={() => {
                setOpenCart(true);
              }}
            />
          </button>
          <button className="hidden lg:block px-2 py-2 text-primary-700 bg-gray-200 rounded-full hover:scale-105 hover:bg-blue-600/15 duration-300 cursor-pointer">
            {" "}
            <Bot size={20} strokeWidth={3} />
          </button>
          <button className="hidden md:block rounded-md px-3 py-1 text-primary-700 font-medium text-[16px] capitalize border-2 hover:-translate-y-0.5 transition-transform duration-300 cursor-pointer">
            تسجيل الدخول
          </button>
          <button className="hidden lg:block bg-primary-700 rounded-md px-3 py-1 text-primary-50 font-medium text-[16px] capitalize border-2 hover:-translate-y-0.5 transition-transform duration-300 cursor-pointer">
            حساب جديد
          </button>
        </div>
      </div>
    </header>
  );
}

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  name: string;
  active?: boolean;
}

function Link({ name, active, ...arg }: LinkProps) {
  return (
    <a
      {...arg}
      className={`text-primary-700 rounded-md font-medium relative before:absolute before:scale-x-0  px-3 py-2 hover:before:scale-x-100 before:transition-transform before:duration-300 before:left-3 before:bottom-0 before:right-3 before:h-0.5 before:bg-primary-700 hover:-translate-y-0.5 transition-transform duration-300 ${active ? "bg-black/5 before:scale-x-100" : ""}`}
    >
      {name}
    </a>
  );
}

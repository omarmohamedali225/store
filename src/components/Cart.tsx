import type { Dispatch, SetStateAction } from "react";
import { motion, AnimatePresence } from "motion/react";
interface Menu {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
}

export default function Cart({ open, setOpen }: Menu) {
  console.log(open, setOpen);
  return (
    <AnimatePresence>
      {true && (
        <>
          <div
          // className="fixed inset-0 bg-black/40 z-10"
          // onClick={() => {
          //   setOpen(false);
          // }}
          ></div>
          <motion.div
            // initial={{ x: "100%" }}
            // animate={{ x: 0 }}
            // exit={{ x: "100%" }}
            // transition={{
            //   type: "tween",
            //   duration: 0.2,
            //   ease: "easeInOut",
            // }}
            className="fixed bg-primary-700 w-3xs h-full top-0 shadow-2xl z-100"
          >
            <h1 className="text-2xl font-bold text-primary-50">Cart issue</h1>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

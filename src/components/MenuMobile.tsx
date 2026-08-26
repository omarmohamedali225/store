import type { Dispatch, SetStateAction } from "react";
import { motion, AnimatePresence } from "motion/react";
interface Menu {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
}

export default function MenuMobile({ open, setOpen }: Menu) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-10"
            onClick={() => {
              setOpen(false);
            }}
          ></motion.div>
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{
              type: "tween",
              duration: .2,
              ease:"easeInOut"
            }}
            className="fixed bg-primary-700 w-3xs h-full top-0 right-0 shadow-2xl z-20"
          >
            <h1 className="text-2xl font-bold text-primary-50">عنواني</h1>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

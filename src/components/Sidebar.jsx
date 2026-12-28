import { useState } from "react";

const sidebaritems = [
  {
    icon: "Dashboard",
    btnname: "Overview",
  },
  {
    icon: "checklist",
    btnname: "task board",
  },
  {
    icon: "palette",
    btnname: "Style guides",
  },
  {
    icon: "bar_chart",
    btnname: "Statistics",
  },
];
/**
 * Sidebar component that renders a navigation sidebar for the Luxury Todo application
 * Features a header with application title and a navigation menu with various items
 */
const Sidebar = ({ onNavigate, showClose = false, onClose }) => {
  const [activeside, SetActiveSide] = useState("Overview");

  return (
    <div className="h-full  md:min-h-[86vh] w-full bg-surface-container-high border-e-2 border-outline-variant flex flex-col gap-5 p-[16px] overflow-y-auto">
      <div className="w-full h-auto  px-3 py-2  capitalize font-headline text-on-surface flex items-start justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold ">Luxury todo</h2>
          <span>React Edition</span>
        </div>
        {showClose && (
          <button
            type="button"
            className="md:hidden text-on-surface cursor-pointer shrink-0"
            aria-label="Close menu"
            onClick={onClose}
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        )}
      </div>
      <div className="flex  flex-col w-full h-full justify-between gap-2  ">
        <nav className="w-full flex  flex-col  gap-1.5 ">
          {sidebaritems.map((item) => {
            return (
              <button
                type="button"
                className={` sidelink
                  w-full  px-2.5 py-2.5 gap-3 flex items-center rounded-md hover:bg-surface-bright text-lg text-outline cursor-pointer capitalize   transition-all duration-150  ${activeside === item.btnname ? "active" : ""}`}
                onClick={() => {
                  SetActiveSide(item.btnname);
                  if (onNavigate) onNavigate();
                }}
                key={item.btnname}
              >
                <span className="material-symbols-outlined">{item.icon}</span>
                <span className="font-label font-semibold">{item.btnname}</span>
              </button>
            );
          })}
        </nav>
        <div className=" flex flex-col  ">
          <button
            type="button"
            className="py-2.5  w-full font-bold text-on-background bg-primary-container rounded-md outline-1 outline-outline hover:bg-secondary-container transition-all duration-150 active:scale-[0.5]  cursor-pointer"
          >
            Clear All Task
          </button>
          <hr className="mt-3 text-outline" />
          <nav className=" w-full flex  flex-col mt-4  items-center gap-4 *:w-full *:transition-all *:duration-150 *:active:scale-[0.5] [&>button]:cursor-pointer">
            <button type="button" className=" flex items-center gap-3 px-5 text-on-surface">
              <span className="material-symbols-outlined ">Settings</span>
              <span>Settings</span>
            </button>
            <button type="button" className=" flex items-center gap-3 px-5 text-on-surface">
              <span className="material-symbols-outlined ">help</span>
              <span>help</span>
            </button>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

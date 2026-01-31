
import React from 'react';

const BottomNav: React.FC = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 md:hidden z-50 flex items-center justify-around py-2 px-1 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
      <button className="flex flex-col items-center gap-1 text-red-600">
        <i className="fa-solid fa-house text-lg"></i>
        <span className="text-[10px] font-bold">होम</span>
      </button>
      <button className="flex flex-col items-center gap-1 text-gray-500">
        <i className="fa-solid fa-play text-lg"></i>
        <span className="text-[10px]">वीडियो</span>
      </button>
      <button className="relative -top-4 w-12 h-12 bg-red-600 rounded-full border-4 border-white flex items-center justify-center text-white shadow-lg">
        <span className="text-lg font-bold">आ</span>
      </button>
      <button className="flex flex-col items-center gap-1 text-gray-500">
        <i className="fa-solid fa-camera text-lg"></i>
        <span className="text-[10px]">फोटो</span>
      </button>
      <button className="flex flex-col items-center gap-1 text-gray-500">
        <i className="fa-solid fa-newspaper text-lg"></i>
        <span className="text-[10px]">ई-पेपर</span>
      </button>
    </div>
  );
};

export default BottomNav;

import React from "react";

export default function Logo() {
  return (
    <div className="flex flex-col items-start leading-none select-none">
      <div className="text-2xl font-black tracking-tight text-slate-900">
        flock<span className="text-[#e74728]">n</span>go
      </div>
      <span className="text-[7px] font-semibold tracking-[0.22em] text-slate-400 mt-1 uppercase">
        Experience Together
      </span>
    </div>
  );
}

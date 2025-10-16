import React from "react";

const Header = () => {
  return (
    <>
      <div className="flex flex-row w-full justify-center items-center bg-header h-3/20">
        <img src="../../public/gear.jpg" alt="gear" className="logo mr-4" />
        <h1 className="text-3xl text-[#562D20] cursor-default" color="562D20">
          ระบบการจองใช้ห้องเรียนสาขาวิศวกรรมซอฟต์แวร์ LPRU
        </h1>

        <div className="absolute right-0 top-0 mr-10 content-center h-3/20">
          <h2 className="text-xl text-[#7C3636]">คุณ คุณาวุฒิ xxxxxx</h2>
        </div>
      </div>
    </>
  );
};

export default Header;

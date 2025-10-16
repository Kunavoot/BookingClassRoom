import React from "react";
import Header from "../components/Header";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
      <div className="h-screen">
        <Header />
        <div className="flex-col w-[40%] h-100 shadow-2xl/50 m-auto mt-40 justify-center item-center text-center">
          <h2 className="text-4xl font-bold text-[#8C522C] text-center py-5">
            Login
          </h2>
          <div className="flex-col w-[70%] justify-center item-center m-auto mb-5">
            <h3 className="text-xl text-left my-1">รหัสผู้ใช้งาน</h3>
            <input type="text" className="input w-full" />
          </div>
          <div className="flex-col w-[70%] justify-center item-center m-auto my-5">
            <h3 className="text-xl text-left my-1">รหัสผ่าน</h3>
            <input type="password" className="input w-full" />
          </div>
          <Link
            to="/admin"
            className="btn bg-[#EF9C66] m-auto mt-5 item-center text-2xl font-bold h-[15%] w-[40%] rounded-xl border-none"
          >
            ดำเนินการ
          </Link>
        </div>
      </div>
    </>
  );
};

export default Home;

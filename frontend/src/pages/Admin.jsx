import React, { useState } from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar_admin";
import Room_manage from "../components/Room_manage";
import Schedule_manage from "../components/Schedule_manage";
import ManageSubject from "../components/manageSubject";
import Report from "../components/Report";
import Roomuse from "../components/Roomuse";
import Booking from "../components/Booking";

function Admin() {
  const [page, setPage] = useState("room_manage");

  return (
    <>
      <div className="h-screen">
        <Header />
        <div className="flex w-full h-17/20">
          <div className="w-[15%]">
            <Sidebar setPage={setPage} />
          </div>
          <div className="w-[85%] text-center item-center">
            {page === "room_manage" && <Room_manage />}
            {page === "subject_manage" && <ManageSubject />}
            {page === "schedule_manage" && <Schedule_manage />}
            {page === "room_use" && <Roomuse />}
            {page === "booking" && <Booking />}
            {page === "report" && <Report />}
          </div>
        </div>
      </div>
    </>
  );
}

export default Admin;

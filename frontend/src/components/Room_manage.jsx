import React from "react";

function Room_manage() {
  return (
    <>
      <div className="flex w-[90%] h-[10%] bg-[#EF9C66] m-auto mt-[2%] justify-between item-center content-center align-middle rounded-xl">
        <h1 className="w-[50%] m-auto ml-5 item-left text-3xl text-left">
          จัดการห้องเรียน
        </h1>
        <button
          className="btn m-auto mr-3 h-[80%] bg-[#02A302] text-[#FFFFFF] border-none rounded-xl text-2xl font-normal"
          onClick={() => document.getElementById("room_manage_form").showModal()}
        >
          เพิ่มห้องเรียน
        </button>
      </div>

      <div className="w-[90%] h-[70%] mt-[2%] m-auto overflow-x-auto rounded-box">
        <table className="table">
          {/* head */}
          <thead className="bg-[#EF9C66] text-xl text-center">
            <tr>
              <th>รหัสห้องเรียน</th>
              <th>ชื่อห้องเรียน</th>
              <th>จัดการ</th>
            </tr>
          </thead>
          
          {/* body */}
          <tbody className="bg-[#EAEAEA] text-xl text-center">
            {/* row 1 */}
            <tr>
              <td>001</td>
              <td>ห้องเรียน อ่องออ 1</td>
              <td className="flex justify-around">
                <button className="btn bg-[#FFBC2C] text-[#FFFFFF] rounded-full w-[40%]">
                  แก้ไข
                </button>
                <button className="btn bg-[#FF332C] text-[#FFFFFF] rounded-full w-[40%]">
                  ลบ
                </button>
              </td>
            </tr>
            {/* row 2 */}
            <tr>
              <td>002</td>
              <td>ห้องเรียน อ่องออ 2</td>
              <td className="flex justify-around">
                <button className="btn bg-[#FFBC2C] text-[#FFFFFF] rounded-full w-[40%]">
                  แก้ไข
                </button>
                <button className="btn bg-[#FF332C] text-[#FFFFFF] rounded-full w-[40%] ">
                  ลบ
                </button>
              </td>
            </tr>
            {/* row 3 */}
            <tr>
              <td>003</td>
              <td>ห้องเรียน อ่องออ 3</td>
              <td className="flex justify-around">
                <button className="btn bg-[#FFBC2C] text-[#FFFFFF] rounded-full w-[40%]">
                  แก้ไข
                </button>
                <button className="btn bg-[#FF332C] text-[#FFFFFF] rounded-full w-[40%] ">
                  ลบ
                </button>
              </td>
            </tr>
            {/* row 4 */}
            <tr>
              <td>004</td>
              <td>ห้องเรียน อ่องออ 4</td>
              <td className="flex justify-around">
                <button className="btn bg-[#FFBC2C] text-[#FFFFFF] rounded-full w-[40%]">
                  แก้ไข
                </button>
                <button className="btn bg-[#FF332C] text-[#FFFFFF] rounded-full w-[40%] ">
                  ลบ
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <dialog id="room_manage_form" className="modal">
        <div className="modal-box h-6/10 rounded-none p-0">
          <form method="dialog">
            {/* if there is a button in form, it will close the modal */}
            <div className="w-[100%] h-[100%] py-3 bg-[#EF9C66]">
              <h1 className="text-2xl text-[#562D20] text-left pl-5">
                เพิ่มห้องเรียน
              </h1>
              <button className="btn btn-xl bg-transparent border-none absolute right-2 top-0">
                ✕
              </button>
            </div>

            <div className="h-[100%]">
              <div className="text-left pl-5 py-10">
                <h2 className="text-xl text-[#562D20] mb-1">รหัสห้องเรียน</h2>
                <input type="text" className="input rounded-xl"/>
              </div>

              <div className="text-left pl-5 pb-10">
                <h2 className="text-xl text-[#562D20] mb-1">ชื่อห้องเรียน</h2>
                <input type="text" className="input rounded-xl"/>
              </div>
            </div>

            <div className="flex absolute right-10 bottom-5 w-[60%] text-right gap-4">
              <button className="btn btn-lg w-[50%] bg-[#02A302] text-[#FFFFFF] text-xl font-normal rounded-xl">เพิ่ม</button>
              <button className="btn btn-lg w-[50%] bg-[#FF332C] text-[#FFFFFF] text-xl font-normal rounded-xl">ลบ</button>
            </div>
          </form>
        </div>
      </dialog>
    </>
  );
}

export default Room_manage;

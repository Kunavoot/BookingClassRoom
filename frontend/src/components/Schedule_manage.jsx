import React from "react";

function Schedule_manage() {
  return (
    <>
      <div className="flex w-[90%] h-[10%] bg-[#EF9C66] m-auto mt-[2%] justify-between item-center content-center align-middle rounded-t-xl">
        <h1 className="w-[50%] m-auto ml-5 item-left text-3xl text-left">
          จัดการตารางสอน
        </h1>
        <button
          className="btn m-auto mr-3 h-[80%] bg-[#02A302] text-[#FFFFFF] border-none rounded-xl text-2xl font-normal"
          onClick={() =>
            document.getElementById("schedule_manage_form").showModal()
          }
        >
          เพิ่มวิชาสอน
        </button>
      </div>

      <div className="flex w-[90%] h-[15%] bg-[#CECECE] rounded-b-xl m-auto align-middle content-center gap-4">
        <fieldset className="fieldset">
          <legend className="fieldset-legend ml-8 float-left text-lg font-normal">
            เทอม
          </legend>
          <select defaultValue="-" className="select w-3xs ml-8">
            <option disabled={true}>-</option>
            <option>1/2567</option>
            <option>2/2567</option>
            <option>1/2568</option>
            <option>2/2568</option>
          </select>
        </fieldset>

        <fieldset className="fieldset">
          <legend className="fieldset-legend float-left text-lg font-normal">
            วัน
          </legend>
          <select defaultValue="-" className="select w-3xs">
            <option disabled={true}>-</option>
            <option>จันทร์</option>
            <option>อังคาร</option>
            <option>พุธ</option>
            <option>พฤหัสบดี</option>
            <option>ศุกร์</option>
          </select>
        </fieldset>

        <fieldset className="fieldset">
          <legend className="fieldset-legend float-left text-lg font-normal">
            ห้อง
          </legend>
          <select defaultValue="-" className="select w-3xs">
            <option disabled={true}>-</option>
            <option>อ่องออ 1</option>
            <option>อ่องออ 2</option>
            <option>อ่องออ 3</option>
            <option>อ่องออ 4</option>
          </select>
        </fieldset>

        <button className="btn btn-lg w-[10%] my-auto bg-[#02A302] text-[#FFFFFF] text-xl font-normal border-none rounded-2xl">
          ค้น
        </button>
        <button className="btn btn-lg w-[10%] my-auto bg-[#FF332C] text-[#FFFFFF] text-xl font-normal border-none rounded-2xl">
          ล้าง
        </button>
      </div>

      <div className="w-[90%] h-[60%] mt-[2%] m-auto overflow-x-auto rounded-box">
        <table className="table">
          {/* head */}
          <thead className="bg-[#EF9C66] text-xl text-[#000000] text-center">
            <tr>
              <th className="font-normal">เทอม</th>
              <th className="font-normal">ชื่อวิชาวิชา</th>
              <th className="font-normal">อาจารย์ที่สอน</th>
              <th className="font-normal">ห้องเรียน</th>
              <th className="font-normal">คาบเรียน</th>
              <th className="font-normal">วันที่สอน</th>
              <th className="font-normal">ดำเนินการ</th>
            </tr>
          </thead>

          {/* body */}
          <tbody className="bg-[#EAEAEA] text-xl text-center">
            {/* row 1 */}
            <tr>
              <td>2/2567</td>
              <td>ระบบฐานข้อมูลสำหรับการพัฒนาซอฟต์แวร์</td>
              <td>อ.ณิชา นภาพร จงกะสิกิจ</td>
              <td>อ่องออ 4</td>
              <td>1-4</td>
              <td>จันทร์</td>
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
              <td>2/2567</td>
              <td>ผู้ประกอบการซอฟต์แวร์</td>
              <td>ผศ.นพนันท์ สุขสมบูรณ์</td>
              <td>อ่องออ 1</td>
              <td>1-2</td>
              <td>อังคาร</td>
              <td className="flex justify-around">
                <button className="btn bg-[#FFBC2C] text-[#FFFFFF] rounded-full w-[40%]">
                  แก้ไข
                </button>
                <button className="btn bg-[#FF332C] text-[#FFFFFF] rounded-full w-[40%]">
                  ลบ
                </button>
              </td>
            </tr>
            {/* row 3 */}
            <tr>
              <td>2/2567</td>
              <td>โครงงานวิศวกรรมซอฟต์แวร์</td>
              <td>ผศ.ไพจิตร สุขสมบูรณ์</td>
              <td>อ่องออ 2</td>
              <td>6-9</td>
              <td>พฤหัสบดี</td>
              <td className="flex justify-around">
                <button className="btn bg-[#FFBC2C] text-[#FFFFFF] rounded-full w-[40%]">
                  แก้ไข
                </button>
                <button className="btn bg-[#FF332C] text-[#FFFFFF] rounded-full w-[40%]">
                  ลบ
                </button>
              </td>
            </tr>
            {/* row 4 */}
            <tr>
              <td>2/2567</td>
              <td>จัดการโครงแบบซอฟต์แวร์</td>
              <td>อ.ณิชา นภาพร จงกะสิกิจ</td>
              <td>อ่องออ 1</td>
              <td>6-7</td>
              <td>ศุกร์</td>
              <td className="flex justify-around">
                <button className="btn bg-[#FFBC2C] text-[#FFFFFF] rounded-full w-[40%]">
                  แก้ไข
                </button>
                <button className="btn bg-[#FF332C] text-[#FFFFFF] rounded-full w-[40%]">
                  ลบ
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <dialog id="schedule_manage_form" className="modal">
        <div className="modal-box h-9/10 rounded-none p-0">
          <form method="dialog">
            <div className="w-[100%] h-[1000] py-3 bg-[#EF9C66]">
              <h1 className="text-2xl text-[#562D20] text-left pl-5">
                เพิ่มตารางสอน
              </h1>
              <button className="btn btn-xl bg-transparent border-none absolute right-2 top-0">
                ✕
              </button>
            </div>

            <div className="h-[100%]">
              <div className="text-left pl-5 py-10">
                <h2 className="text-xl text-[#562D20] mb-1">เทอม</h2>
                <input type="text" className="input rounded-xl" />
              </div>

              <div className="text-left pl-5 pb-10">
                <h2 className="text-xl text-[#562D20] mb-1">ชื่อวิชา</h2>
                <select defaultValue="-" className="select w-xs">
                  <option disabled={true}>-</option>
                  <option>ระบบฐานข้อมูลสำหรับการพัฒนาซอฟต์แวร์</option>
                  <option>ผู้ประกอบการซอฟต์แวร์</option>
                  <option>โครงงานวิศวกรรมซอฟต์แวร์</option>
                  <option>จัดการโครงแบบซอฟต์แวร์</option>
                </select>
              </div>

              <div className="text-left pl-5 pb-10">
                <h2 className="text-xl text-[#562D20] mb-1">อาจารย์ที่สอน</h2>
                <select defaultValue="-" className="select w-xs">
                  <option disabled={true}>-</option>
                  <option>อ.ณิชา นภาพร จงกะสิกิจ</option>
                  <option>ผศ.นพนันท์ สุขสมบูรณ์</option>
                  <option>ผศ.ไพจิตร สุขสมบูรณ์</option>
                </select>
              </div>

              <div className="text-left pl-5 pb-10">
                <h2 className="text-xl text-[#562D20] mb-1">ห้องเรียน</h2>
                <select defaultValue="-" className="select w-xs">
                  <option disabled={true}>-</option>
                  <option>อ่องออ 1</option>
                  <option>อ่องออ 2</option>
                  <option>อ่องออ 3</option>
                  <option>อ่องออ 4</option>
                </select>
              </div>

              <div className="text-left pl-5 pb-10">
                <h2 className="text-xl text-[#562D20] mb-1">คาบเรียน</h2>
                <input type="text" className="input rounded-xl" />
              </div>
              
              <div className="text-left pl-5 pb-10">
                <h2 className="text-xl text-[#562D20] mb-1">วันที่สอน</h2>
                <select defaultValue="-" className="select w-xs">
                  <option disabled={true}>-</option>
                  <option>จันทร์</option>
                  <option>อังคาร</option>
                  <option>พุธ</option>
                  <option>พฤหัสบดี</option>
                  <option>ศุกร์</option>
                </select>
              </div>
            </div>

            <div className="flex absolute right-10 bottom-5 w-[60%] text-right gap-4">
              <button className="btn btn-lg w-[50%] bg-[#02A302] text-[#FFFFFF] text-xl font-normal rounded-xl">
                เพิ่ม
              </button>
              <button className="btn btn-lg w-[50%] bg-[#FF332C] text-[#FFFFFF] text-xl font-normal rounded-xl">
                ลบ
              </button>
            </div>
          </form>
        </div>
      </dialog>
    </>
  );
}

export default Schedule_manage;

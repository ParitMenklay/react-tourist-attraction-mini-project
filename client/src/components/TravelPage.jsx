import { useState } from "react";
import TravelList from "./TravelList";

function TravelPage() {
  // State สำหรับเก็บคำค้นหา
  const [searchInput, setSearchInput] = useState("");

  // ฟังก์ชันจัดการเมื่อคลิก Tag เพื่อเพิ่มคำค้นหาใน Input
  const handleTagClick = (tag) => {
    const currentKeywords = searchInput
      .trim()
      .split(/\s+/)
      .filter((k) => k !== "");
    if (!currentKeywords.includes(tag)) {
      const newSearch =
        searchInput.trim() === "" ? tag : `${searchInput.trim()} ${tag}`;
      setSearchInput(newSearch);
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans pb-20">
      {/* ส่วนหัวข้อและช่องค้นหา */}
      <div className="max-w-4xl mx-auto pt-16 pb-8 text-center">
        <h1 className="text-5xl font-semibold text-sky-500 mb-12">
          เที่ยวไหนดี
        </h1>
        <div className="max-w-2xl mx-auto px-4">
          <label className="block text-left text-gray-700 text-sm mb-2 ml-1">
            ค้นหาที่เที่ยว
          </label>
          <input
            type="text"
            placeholder="หาที่เที่ยวแล้วไปกัน ..."
            className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-sky-500 text-center text-gray-500 italic"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
        </div>
      </div>

      {/* เรียกใช้ Component แสดงรายการ */}
      <TravelList searchInput={searchInput} onTagClick={handleTagClick} />
    </div>
  );
}

export default TravelPage;

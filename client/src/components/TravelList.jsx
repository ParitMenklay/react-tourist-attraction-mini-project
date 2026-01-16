import { useState, useEffect } from "react";
import axios from "axios";
import { CheckCircle } from "lucide-react";
import TravelCard from "./TravelCard";

function TravelList({ searchInput, onTagClick }) {
  const [getTravelData, setGetTravelData] = useState([]); // เก็บข้อมูลที่เที่ยว
  const [isInitialLoading, setIsInitialLoading] = useState(true); // สถานะโหลดครั้งแรก
  const [showToast, setShowToast] = useState(false); // สถานะเปิด/ปิดแจ้งเตือน

  // ดึงข้อมูลใหม่ทุกครั้งที่คำค้นหาเปลี่ยน (searchInput)
  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const response = await axios.get(
          `http://localhost:4001/trips?keywords=${searchInput}`
        );
        setGetTravelData(response.data.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setIsInitialLoading(false); // ปิด Loading เมื่อโหลดเสร็จ (กันหน้าจอกระพริบ)
      }
    };
    fetchTrips();
  }, [searchInput]);

  // ฟังก์ชันคัดลอกลิงก์และแสดง Toast
  const handleCopyLink = (url) => {
    navigator.clipboard.writeText(url);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  return (
    <>
      {/* ส่วนแจ้งเตือนเมื่อคัดลอกสำเร็จ */}
      <div
        className={`fixed top-10 right-10 z-50 transition-all duration-500 ${
          showToast
            ? "translate-y-0 opacity-100"
            : "-translate-y-10 opacity-0 pointer-events-none"
        }`}
      >
        <div className="bg-white border-l-4 border-sky-500 shadow-2xl rounded-lg p-4 flex items-center gap-3">
          <CheckCircle className="text-sky-500 w-6 h-6" />
          <p className="font-bold text-gray-800">คัดลอกสำเร็จ!</p>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-6 mt-10">
        {/* แสดง Loading เฉพาะตอนเปิดหน้าแรก ถ้าพิมพ์ค้นหาให้ใช้ข้อมูลเดิมรอข้อมูลใหม่ */}
        {isInitialLoading && getTravelData.length === 0 ? (
          <p className="text-center text-sky-500">กำลังโหลด...</p>
        ) : (
          getTravelData.map((item) => (
            <TravelCard
              key={item.eid}
              item={item}
              onTagClick={onTagClick}
              onCopy={handleCopyLink}
            />
          ))
        )}
      </main>
    </>
  );
}

export default TravelList;

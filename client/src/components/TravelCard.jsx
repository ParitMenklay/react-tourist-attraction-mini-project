import { LinkIcon } from "lucide-react";

const TravelCard = ({ item, onTagClick, onCopy }) => {
  // Logic สำหรับตัดคำอธิบายให้สั้นลง
  const descriptionText =
    item.description.length > 100
      ? item.description.substring(0, 100) + "..."
      : item.description;

  return (
    <div className="flex flex-col md:flex-row gap-8 mb-16 group items-start">
      {/* รูปภาพหลักด้านซ้าย */}
      <div className="w-full md:w-[35%] shrink-0">
        <img
          src={item.photos[0]}
          alt={item.title}
          className="w-full h-[250px] object-cover rounded-[35px] shadow-sm"
        />
      </div>

      {/* เนื้อหารายละเอียดด้านขวา */}
      <div className="flex-1 flex flex-col relative">
        <h2 className="text-2xl font-bold text-black mb-2">
          <a
            href={item.url}
            target="_blank"
            rel="noreferrer"
            className="hover:text-sky-500"
          >
            {item.title}
          </a>
        </h2>

        <p className="text-gray-500 text-base mb-2">{descriptionText}</p>

        <a
          href={item.url}
          target="_blank"
          rel="noreferrer"
          className="text-sky-400 underline text-sm mb-3"
        >
          อ่านต่อ
        </a>

        {/* ส่วนแสดง Tag หมวดหมู่ */}
        <div className="flex flex-wrap gap-1 text-gray-500 text-sm mb-4">
          <span className="mr-1">หมวด</span>
          {item.tags.map((tag, idx) => (
            <span key={tag}>
              <button
                onClick={() => onTagClick(tag)}
                className="underline decoration-gray-300 hover:text-sky-500"
              >
                {tag}
              </button>
              {idx !== item.tags.length - 1 && ", "}
            </span>
          ))}
        </div>

        {/* รูปภาพประกอบขนาดเล็กและปุ่มคัดลอกลิงก์ */}
        <div className="flex items-end justify-between w-full">
          <div className="flex gap-4">
            {item.photos.slice(1).map((img, idx) => (
              <img
                key={idx}
                src={img}
                className="w-20 h-20 object-cover rounded-2xl"
                alt="sub"
              />
            ))}
          </div>
          <button
            onClick={() => onCopy(item.url)}
            className="w-12 h-12 rounded-full border-2 border-sky-400 flex items-center justify-center hover:bg-sky-50 active:scale-90 transition-transform"
          >
            <LinkIcon className="text-sky-400 w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TravelCard;

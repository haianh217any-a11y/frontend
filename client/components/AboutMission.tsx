import React from "react";

const missionItems = [
  {
    number: "1",
    title: "Đổi mới không ngừng",
    description: "Liên tục nghiên cứu, áp dụng công nghệ tiên tiến (AI, IoT, tự động hóa) để tối ưu hoá hiệu suất và giảm chi phí cho khách hàng."
  },
  {
    number: "2", 
    title: "Kết nối giá trị",
    description: "Hợp tác chặt chẽ với đối tác chiến lược và khách hàng để xây dựng hệ sinh thái số liền mạch, an toàn và đáng tin cậy."
  },
  {
    number: "3",
    title: "Đ��o tạo & chuyển giao", 
    description: "Cung cấp tài liệu, chương trình đào tạo chuyên sâu giúp doanh nghiệp tự chủ vận hành và phát triển bền vững."
  },
  {
    number: "4",
    title: "Chất lượng & cam kết",
    description: "Tuân thủ các tiêu chuẩn quốc tế, đảm bảo dịch vụ đúng tiến độ, có độ ổn định cao và hỗ trợ 24/7, mang lại trải nghiệm tối ưu cho khách hàng."
  }
];

export default function AboutMission() {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://api.builder.io/api/v1/image/assets/TEMP/6526a73b6548d420e233ffe35f517fbbf3154fb0?width=3446')`,
          borderRadius: '50% 50% 0 0 / 60% 60% 0 0',
        }}
      />
      
      {/* Blue Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/90 to-blue-800/95" style={{ borderRadius: '50% 50% 0 0 / 60% 60% 0 0' }} />
      
      <div className="relative z-10 container mx-auto px-4">
        {/* Mission Title */}
        <div className="text-center mb-16 flex flex-col">
          <h2 className="text-8xl lg:text-9xl font-black text-white text-shadow-lg mb-8">
            SỨ MỆNH
          </h2>
        </div>

        {/* Mission Items */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {missionItems.map((item, index) => (
            <div key={index} className={`${index % 2 === 1 ? 'lg:mt-16' : ''}`}>
              <div className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-3xl p-8 text-white flex flex-col justify-start items-start">
                {/* Number Icon */}
                <div className="flex items-center mb-6">
                  <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center mr-6">
                    <span className="text-3xl font-black text-blue-900">{item.number}</span>
                  </div>
                  <h3 className="text-3xl lg:text-4xl font-black">{item.title}</h3>
                </div>
                
                {/* Description */}
                <p className="text-2xl lg:text-3xl font-light leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="text-center mt-20">
          {/* Logo */}
          <div className="mb-8">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/09995ff139fe006157a847e4b6b327f0c933c99b?width=356"
              alt="NECIMATECH GROUP Logo"
              className="w-32 h-32 lg:w-40 lg:h-40 mx-auto"
            />
          </div>
          
          {/* Bottom Text */}
          <p className="text-2xl lg:text-3xl font-medium text-black max-w-6xl mx-auto leading-relaxed">
            Với tầm nhìn và sứ mệnh rõ ràng, NECIMATECH GROUP không chỉ dừng lại ở việc cung cấp công nghệ 
            mà còn đồng hành cùng doanh nghiệp trên hành trình chuyển đổi số, nâng tầm hiệu quả và bứt phá tăng trưởng.
          </p>
        </div>
      </div>
    </section>
  );
}

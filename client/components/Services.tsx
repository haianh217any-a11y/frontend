import React from "react";

const services = [
  {
    id: 1,
    title: "Giải pháp công nghệ số & chuyển đổi số",
    description:
      "Phát triển nền tảng, ứng dụng giúp tối ưu hoá quy trình vận hành, liên kết dữ liệu và khai thác hiệu quả thông tin.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" fill="white"/>
        <path d="M12 7C14.7614 7 17 9.23858 17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 9.23858 9.23858 7 12 7Z" fill="white"/>
      </svg>
    ),
  },
  {
    id: 2,
    title: "Phát triển phần mềm & tự động hóa",
    description:
      "Xây dựng Website, hệ thống ERP/CRM, ứng dụng di động, tích hợp IoT/PLC để gia tăng tự động hoá và độ chính xác sản xuất.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M13.5 2C13.5 2 15.5 4.5 15.5 7.5C15.5 10.5 13.5 13 13.5 13" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <path d="M9.5 5C9.5 5 7.5 7.5 7.5 10.5C7.5 13.5 9.5 16 9.5 16" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <rect x="3" y="18" width="18" height="3" rx="1" fill="white"/>
      </svg>
    ),
  },
  {
    id: 3,
    title: "Truyền thông, quảng cáo & giải pháp Marketing",
    description:
      "Thiết kế chiến dịch sáng tạo, quản trị thương hiệu & tối ưu hoá hiệu quả tiếp cận khách hàng.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="white" strokeWidth="2"/>
        <path d="M8 12L11 15L16 9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: 4,
    title: "Nghiên cứu và ứng dụng công nghệ AI trong doanh nghiệp",
    description:
      "Áp dụng trí tuệ nhân tạo để phân tích dữ liệu, tự động hoá quyết định và nâng cao năng lực cạnh tranh.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 3V21M9 9L12 12L15 9M9 15L12 12L15 15" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="12" cy="12" r="3" stroke="white" strokeWidth="2"/>
      </svg>
    ),
  },
  {
    id: 5,
    title: "Tài nguyên số & cung cấp tài liệu chuyển đổi số",
    description:
      "Tài nguyên công nghệ nền tảng số, ứng dụng trí tuệ nhân tạo các hoạt động giúp nâng cao năng lực cạnh tranh.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14 2V8H20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section className="py-10 md:py-20 bg-gray-50 min-h-screen flex items-center justify-center overflow-x-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-4 md:mb-6 leading-tight">
            HỆ SINH THÁI DỊCH VỤ & GIẢI PHÁP
            <br />
            TOÀN DIỆN CHO MỌI KHÁCH HÀNG
          </h2>
          <p className="text-base sm:text-lg text-black max-w-3xl mx-auto leading-relaxed mb-6 md:mb-8 px-2">
            NECIMATECH GROUP xây dựng một hệ sinh thái dịch vụ và giải pháp toàn
            diện mang lại hiệu quả tối ưu, trải nghiệm vượt trội và giá trị bền
            vững. Đồng hành cùng khách hàng trong hành trình tăng trưởng.
          </p>
          <button className="bg-blue-600 text-white text-base sm:text-xl font-semibold px-6 py-3 sm:px-8 sm:py-4 rounded-2xl hover:bg-blue-700 transition-colors">
            TÌM HIỂU THÊM
          </button>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-5 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group border border-gray-100"
              style={index === 0 ? { marginRight: '-5px' } : {}}
            >
              <div className="flex flex-col h-full">
                {/* Icon Container */}
                <div className="bg-blue-600 rounded-2xl w-16 h-16 flex items-center justify-center mb-6 group-hover:bg-blue-700 transition-colors">
                  {service.icon}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 leading-tight">
                    {service.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed mb-8 text-sm">
                    {service.description}
                  </p>
                </div>

                {/* CTA Button */}
                <button className="bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors duration-300 text-sm font-medium w-full group-hover:shadow-md">
                  Chi tiết
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

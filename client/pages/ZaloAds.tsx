import React, { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

// Hero Section Component
const ZaloHero = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-blue-100 via-blue-50 to-white overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-center opacity-20"
        style={{
          backgroundImage: `url('https://api.builder.io/api/v1/image/assets/TEMP/8bd99282a31825a66d1d8a1bd17e923a23cc990b?width=3604')`,
        }}
      />

      <div className="relative z-10 container mx-auto px-4 py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-gray-900">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight text-blue-900">
              DỊCH VỤ QUẢNG CÁO
              <br />
              <span className="text-blue-900">ZALO ADS</span>
            </h1>

            <div className="mb-8">
              <p className="text-base font-semibold mb-6 text-blue-900">
                Zalo Ads giúp doanh nghiệp tiếp cận khách hàng mục tiêu nhanh
                chóng, tối ưu chi phí và dễ dàng quản lý chiến dịch. Từ quảng
                cáo Zalo OA, Zalo News, đến Zalo Banner…, tất cả đều hỗ trợ
                doanh nghiệp tăng nhận diện thương hiệu và thúc đẩy doanh thu
                hiệu quả.
              </p>
            </div>

            <button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105">
              Nhận tư vấn
            </button>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-200/50 to-cyan-200/50 backdrop-blur-sm rounded-2xl p-8 border border-blue-200/20">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/a7de0ca184703cb264a4de50d01c9f8db7c6d6b9?width=734"
                alt="Zalo Ads Dashboard"
                className="w-full h-auto rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Problems Section
const ProblemsSection = () => {
  const problems = [
    {
      icon: (
        <svg
          width="55"
          height="55"
          viewBox="0 0 55 55"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6.24439 48.125C5.82425 48.125 5.44231 48.0204 5.09856 47.811C4.75481 47.6017 4.48745 47.3244 4.29648 46.9792C4.1055 46.6339 4.00085 46.2611 3.98252 45.8608C3.96419 45.4606 4.06884 45.0694 4.29648 44.6875L25.4944 8.02083C25.7236 7.63889 26.0199 7.35243 26.3836 7.16146C26.7472 6.97049 27.1192 6.875 27.4996 6.875C27.88 6.875 28.2528 6.97049 28.6179 7.16146C28.9831 7.35243 29.2787 7.63889 29.5048 8.02083L50.7027 44.6875C50.9319 45.0694 51.0373 45.4613 51.019 45.8631C51.0006 46.2649 50.8952 46.6369 50.7027 46.9792C50.5102 47.3214 50.2429 47.5987 49.9006 47.811C49.5584 48.0234 49.1765 48.1281 48.7548 48.125H6.24439ZM10.1975 43.5417H44.8017L27.4996 13.75L10.1975 43.5417ZM27.4996 41.25C28.1489 41.25 28.6936 41.03 29.1336 40.59C29.5736 40.15 29.7928 39.6061 29.7913 38.9583C29.7897 38.3106 29.5697 37.7667 29.1313 37.3267C28.6928 36.8867 28.1489 36.6667 27.4996 36.6667C26.8503 36.6667 26.3064 36.8867 25.8679 37.3267C25.4295 37.7667 25.2095 38.3106 25.2079 38.9583C25.2064 39.6061 25.4264 40.1508 25.8679 40.5923C26.3095 41.0338 26.8534 41.2531 27.4996 41.25ZM27.4996 34.375C28.1489 34.375 28.6936 34.155 29.1336 33.715C29.5736 33.275 29.7928 32.7311 29.7913 32.0833V25.2083C29.7913 24.559 29.5713 24.0151 29.1313 23.5767C28.6913 23.1382 28.1474 22.9182 27.4996 22.9167C26.8518 22.9151 26.3079 23.1351 25.8679 23.5767C25.4279 24.0182 25.2079 24.5621 25.2079 25.2083V32.0833C25.2079 32.7326 25.4279 33.2773 25.8679 33.7173C26.3079 34.1573 26.8518 34.3765 27.4996 34.375Z"
            fill="#FB2C36"
          />
        </svg>
      ),
      title:
        "Thiếu chiến lược, không biết định hướng nội dung, hay cách tăng lượt theo dõi",
    },
    {
      icon: (
        <svg
          width="55"
          height="55"
          viewBox="0 0 55 55"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M29.7913 22.9167V6.875L11.458 32.0833H25.208V48.125L43.5413 22.9167H29.7913Z"
            stroke="#FB2C36"
            strokeWidth="3.4375"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
      title: "Nội dung kém hấp dẫn, ít tương tác",
    },
    {
      icon: (
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M44 44H4"
            stroke="#FB2C36"
            strokeWidth="3.4375"
            strokeLinecap="round"
          />
          <path
            d="M42 44V29C42 28.2044 41.6839 27.4413 41.1213 26.8787C40.5587 26.3161 39.7956 26 39 26H33C32.2044 26 31.4413 26.3161 30.8787 26.8787C30.3161 27.4413 30 28.2044 30 29V44V10C30 7.172 30 5.758 29.12 4.88C28.244 4 26.83 4 24 4C21.17 4 19.758 4 18.88 4.88C18 5.756 18 7.17 18 10V44V19C18 18.2044 17.6839 17.4413 17.1213 16.8787C16.5587 16.3161 15.7956 16 15 16H9C8.20435 16 7.44129 16.3161 6.87868 16.8787C6.31607 17.4413 6 18.2044 6 19V44"
            stroke="#FB2C36"
            strokeWidth="3.4375"
          />
        </svg>
      ),
      title:
        "Thiếu công cụ theo dõi, không biết chiến dịch nào mang lại kết quả tốt",
    },
    {
      icon: (
        <svg
          width="55"
          height="55"
          viewBox="0 0 55 55"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M27.4997 4.58331C40.1566 4.58331 50.4163 14.8431 50.4163 27.5C50.4163 40.1569 40.1566 50.4166 27.4997 50.4166C14.8428 50.4166 4.58301 40.1569 4.58301 27.5C4.58301 14.8431 14.8428 4.58331 27.4997 4.58331ZM27.4997 9.16665C22.6374 9.16665 17.9742 11.0982 14.5361 14.5364C11.0979 17.9745 9.16634 22.6377 9.16634 27.5C9.16634 32.3623 11.0979 37.0254 14.5361 40.4636C17.9742 43.9018 22.6374 45.8333 27.4997 45.8333C32.362 45.8333 37.0251 43.9018 40.4633 40.4636C43.9015 37.0254 45.833 32.3623 45.833 27.5C45.833 22.6377 43.9015 17.9745 40.4633 14.5364C37.0251 11.0982 32.362 9.16665 27.4997 9.16665ZM27.4997 13.75C28.061 13.7501 28.6027 13.9561 29.0222 14.3291C29.4417 14.7021 29.7096 15.2161 29.7753 15.7735L29.7913 16.0416V26.5512L35.9949 32.7548C36.4059 33.1672 36.6445 33.7206 36.6623 34.3025C36.6801 34.8845 36.4756 35.4514 36.0906 35.8881C35.7055 36.3248 35.1686 36.5986 34.589 36.6538C34.0094 36.709 33.4305 36.5415 32.9699 36.1854L32.7545 35.9952L25.8795 29.1202C25.5233 28.7637 25.2945 28.2998 25.2286 27.8002L25.208 27.5V16.0416C25.208 15.4339 25.4495 14.851 25.8792 14.4212C26.309 13.9914 26.8919 13.75 27.4997 13.75Z"
            fill="#FB2C36"
          />
        </svg>
      ),
      title: "Không đủ thời gian quản lý và nhân sự hạn chế",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl lg:text-4xl font-bold text-center text-black mb-16">
          DOANH NGHIỆP CỦA BẠN ĐANG GẶP KHÓ KHĂN
          <br />
          KHI QUẢN LÝ ZALO OA?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto mb-12">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-6 shadow-lg text-center"
            >
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-14 h-14">{problem.icon}</div>
              </div>
              <div className="text-2xl mb-4">❌</div>
              <h3 className="text-sm font-bold text-black leading-tight">
                {problem.title}
              </h3>
            </div>
          ))}
        </div>

        <div className="text-center mb-8">
          <p className="text-2xl lg:text-3xl text-black mb-8 max-w-4xl mx-auto">
            Liên hệ ngay NECIAM để được tư vấn Zalo OA và bứt phá doanh thu với
            Zalo Ads
          </p>
          <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold px-12 py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-3 mx-auto">
            LIÊN HỆ NGAY
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/474038ab1e12795a3bc31b62aa9ae1c7f5920efd?width=60"
              alt="Contact icon"
              className="w-7 h-7"
            />
          </button>
        </div>
      </div>
    </section>
  );
};

// Partner Services Section
const PartnerServicesSection = () => {
  const services = [
    {
      number: 1,
      title: "Xây dựng và tối ưu Zalo OA",
      description:
        "Từ thiết kế giao diện, cấu trúc menu, đến tối ưu trải nghiệm người dùng.",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/696904614ffb8a82b4ee1bbcf71f71e1ef46f6ed?width=1050",
      align: "left",
    },
    {
      number: 2,
      title: "Quản lý nội dung & chăm sóc khách hàng",
      description:
        "Lên kế hoạch đăng bài, tạo nội dung hấp dẫn, quản lý tin nhắn và phản hồi tự động để tăng tương tác với khách hàng.",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/4a90312a511103a6c7c19f37f5475c6f59254dce?width=1050",
      align: "right",
    },
    {
      number: 3,
      title: "Tối ưu chiến dịch quảng cáo Zalo Ads",
      description:
        "Xây dựng và triển khai quảng cáo nhắm đúng mục tiêu, tối ưu ngân sách và hiệu quả chuyển đổi.",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/170e91f1a5c0902d647582553bd7e1f617192710?width=1050",
      align: "left",
    },
    {
      number: 4,
      title: "Phân tích & báo cáo hiệu quả",
      description:
        "Cung cấp các báo cáo chi tiết về tương tác, chiến dịch quảng cáo và hành vi người dùng để điều chỉnh kịp thời.",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/7a9868fa95d87c409157f9ad3773ffceb69804a8?width=1050",
      align: "right",
    },
    {
      number: 5,
      title: "Tư vấn chiến lược marketing Zalo hiệu quả",
      description:
        "Xây dựng và triển khai quảng cáo nhắm đúng mục tiêu, tối ưu ngân sách và hiệu quả chuyển đổi.",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/c17d00c700c741ec93ca03b16167e9dee34d229d?width=1050",
      align: "left",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl lg:text-5xl font-bold text-center text-black mb-4">
          <span className="text-5xl">NECIAM</span>
        </h2>
        <p className="text-2xl lg:text-3xl text-center text-black mb-16 max-w-5xl mx-auto">
          Đối tác cấp cao của Zalo Ads cung cấp dịch vụ xây dựng và chăm sóc
          Zalo OA chuyên nghiệp, giúp khách hàng:
        </p>

        <div className="space-y-20 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${service.align === "right" ? "lg:grid-cols-2" : ""}`}
            >
              {/* Content */}
              <div
                className={`${service.align === "right" ? "lg:order-2" : ""}`}
              >
                <div className="relative">
                  <div className="text-8xl lg:text-9xl font-bold text-blue-200 opacity-60 absolute -top-8 -left-4">
                    {service.number}
                  </div>
                  <div className="relative z-10 pt-16">
                    <h3 className="text-3xl lg:text-4xl font-medium text-black mb-6 leading-tight">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 text-xl leading-relaxed mb-8">
                      {service.description}
                    </p>
                    <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-8 py-3 rounded-full transition-colors">
                      TÌM HIỂU THÊM
                    </button>
                  </div>
                </div>
              </div>

              {/* Image */}
              <div
                className={`${service.align === "right" ? "lg:order-1" : ""}`}
              >
                <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-[64px] p-8">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-auto rounded-[64px] shadow-lg"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Benefits Section
const BenefitsSection = () => {
  const benefits = [
    {
      title: "Tăng uy tín cho doanh nghiệp",
      description:
        "Giao diện chuyên nghiệp, thông tin đầy đủ giúp khách hàng tin tưởng thương hiệu.",
      icon: (
        <svg
          width="56"
          height="57"
          viewBox="0 0 57 57"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M45.9693 16.5799C47.5282 16.5799 49.0232 15.9607 50.1255 14.8584C51.2279 13.756 51.8471 12.261 51.8471 10.7021C51.8471 9.14318 51.2279 7.64812 50.1255 6.54581C49.0232 5.44349 47.5282 4.82422 45.9693 4.82422C44.4104 4.82422 42.9153 5.44349 41.813 6.54581C40.7107 7.64812 40.0914 9.14318 40.0914 10.7021M45.9693 16.5799C44.4104 16.5799 42.9153 15.9607 41.813 14.8584C40.7107 13.756 40.0914 12.261 40.0914 10.7021M45.9693 16.5799V40.0914M40.0914 10.7021H16.5799M16.5799 45.9693C16.5799 47.5282 15.9607 49.0232 14.8584 50.1255C13.756 51.2279 12.261 51.8471 10.7021 51.8471C9.14318 51.8471 7.64812 51.2279 6.54581 50.1255C5.44349 49.0232 4.82422 47.5282 4.82422 45.9693C4.82422 44.4104 5.44349 42.9153 6.54581 41.813C7.64812 40.7107 9.14318 40.0914 10.7021 40.0914M16.5799 45.9693C16.5799 44.4104 15.9607 42.9153 14.8584 41.813C13.756 40.7107 12.261 40.0914 10.7021 40.0914M16.5799 45.9693H40.0914M10.7021 40.0914V16.5799M16.5799 4.82422H4.82422V16.5799H16.5799V4.82422ZM51.8471 40.0914H40.0914V51.8471H51.8471V40.0914Z"
            stroke="white"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      title: "Tăng tương tác cho bài viết",
      description:
        "Hệ thống tin nhắn tự động, mini game, bài đăng hấp dẫn giúp k��t nối khách hàng hiệu quả.",
      metrics: [
        { icon: "❤️", value: "25k+" },
        { icon: "💬", value: "10k+" },
        { icon: "📤", value: "5k+" },
      ],
    },
    {
      title: "Tối ưu doanh thu cho doanh nghiệp",
      description:
        "Triển khai chiến dịch quảng cáo nhắm đúng khách hàng tiềm năng, tăng tỷ lệ chuyển đổi.",
      budgetInfo: "$3.200",
    },
    {
      title: "Tiết kiệm thời gian quản lý",
      description:
        "Tích hợp quản lý nội dung, tin nhắn và báo cáo thống kê trong một nền tảng duy nhất.",
      timeReduction: "↓ 40%",
    },
    {
      title: "Tiết kiệm chi phí",
      description:
        "Phù hợp cho mọi quy mô doanh nghiệp, tránh lãng phí ngân sách.",
      costFeatures: [
        "Tối ưu cho doanh nghiệp nhỏ & vừa",
        "Giảm chi phí – Tăng hiệu quả",
        "Tự động hóa & kiểm soát chi tiêu",
      ],
    },
    {
      title: "Tiếp cận dễ dàng",
      description:
        "Với 78 triệu người dùng Zalo, khách hàng có thể tìm thấy và kết nối với doanh nghiệp ngay trên Zalo hằng ngày.",
      icon: (
        <svg
          width="56"
          height="56"
          viewBox="0 0 57 57"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M28.3359 4.82422V14.2288"
            stroke="white"
            strokeWidth="4.70229"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M25.9844 25.9844L49.4958 30.6867L42.4424 35.389L49.4958 42.4424L42.4424 49.4958L35.389 42.4424L30.6867 49.4958L25.9844 25.9844Z"
            fill="#555555"
            stroke="white"
            strokeWidth="4.70229"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M44.9606 11.7109L38.3104 18.3612M11.7107 44.9608L18.3609 38.3106M4.82422 28.3359H14.2288M11.7107 11.7109L18.3609 18.3612"
            stroke="white"
            strokeWidth="4.70229"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-blue-100 to-blue-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl lg:text-5xl font-bold text-center text-black mb-16">
          NECIAM GIÚP BẠN KHAI THÁC TỐI ĐA LỢI ÍCH
          <br />
          KHI SỞ HỮU 1 ZALO OA CHUYÊN NGHIỆP
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-6 shadow-lg border-4 border-blue-200 relative overflow-hidden"
            >
              {/* Gradient Background */}
              <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-br from-blue-400 to-blue-100 rounded-t-lg"></div>

              {/* Content */}
              <div className="relative z-10">
                {/* Icon or Metrics */}
                <div className="h-48 flex items-center justify-center mb-4">
                  {benefit.icon && (
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center">
                      {benefit.icon}
                    </div>
                  )}

                  {benefit.metrics && (
                    <div className="space-y-3">
                      {benefit.metrics.map((metric, idx) => (
                        <div
                          key={idx}
                          className="bg-white rounded-lg px-4 py-2 shadow-lg flex items-center gap-2"
                        >
                          <span className="text-2xl">{metric.icon}</span>
                          <span className="font-bold text-xl">
                            {metric.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {benefit.budgetInfo && (
                    <div className="bg-white rounded-2xl p-4 shadow-lg">
                      <div className="text-sm text-gray-500 mb-1">
                        Chi phí quảng cáo
                      </div>
                      <div className="text-2xl font-bold">
                        {benefit.budgetInfo}
                      </div>
                      <div className="text-xs mt-2 bg-white rounded p-2 shadow">
                        Tối ưu ngân sách
                        <br />
                        Tăng 35% hiệu quả chuyển đổi
                      </div>
                    </div>
                  )}

                  {benefit.timeReduction && (
                    <div className="bg-white rounded-2xl p-4 shadow-lg">
                      <div className="text-sm text-gray-500 mb-1">
                        Thời gian quản lý
                      </div>
                      <div className="text-2xl font-bold flex items-center gap-2">
                        <span className="text-blue-600 text-3xl">🕐</span>
                        {benefit.timeReduction}
                      </div>
                    </div>
                  )}

                  {benefit.costFeatures && (
                    <div className="space-y-2">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-white text-3xl">💰</span>
                      </div>
                      {benefit.costFeatures.map((feature, idx) => (
                        <div
                          key={idx}
                          className="bg-white rounded p-2 shadow text-xs"
                        >
                          {feature}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <h3 className="text-xl font-bold text-black mb-3 text-center">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 text-sm text-center mb-4">
                  {benefit.description}
                </p>
                <button className="text-blue-600 font-bold text-sm">
                  Chi tiết
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// What Businesses Get Section
const BusinessBenefitsSection = () => {
  const benefits = [
    {
      number: 1,
      title: "Thiết kế và tối ưu hóa tài khoản chuyên nghiệp",
      description:
        "NECIAM tạo dựng Zalo OA chuẩn từ giao diện đến nội dung, đảm bảo tính đồng bộ với nhận diện thương hiệu của doanh nghiệp. Một tài khoản chuyên nghiệp không chỉ thu hút sự chú ý của khách hàng ngay từ lần đầu tiên mà còn nâng cao uy tín và tạo cảm giác tin cậy lâu dài.",
    },
    {
      number: 2,
      title: "Quản lý nội dung & chăm sóc khách hàng",
      description:
        "NECIAM giúp doanh nghiệp lên kế hoạch bài đăng định kỳ, quản lý tin nhắn và cài đặt phản hồi tự động, đảm bảo luôn giữ kết nối với khách hàng. Khách hàng nhận được thông tin kịp thời, trải nghiệm mượt mà, từ đó tăng sự hài lòng và trung thành với thương hiệu.",
    },
    {
      number: 3,
      title: "Triển khai chiến dịch quảng cáo hiệu quả",
      description:
        "NECIAM tư vấn và triển khai quảng cáo nhắm đúng khách hàng mục tiêu, tối ưu ngân sách và nội dung để đạt tỷ lệ chuyển đổi cao nhất.",
    },
    {
      number: 4,
      title: "Phân tích và báo cáo chi tiết",
      description:
        "NECIAM cung cấp báo cáo đầy đủ về hành vi người dùng, hiệu quả các chiến dịch, số liệu tương tác và mức độ quan tâm của khách hàng. Từ đó, doanh nghiệp có thể điều chỉnh chiến lược kịp thời, nâng cao hiệu quả truyền thông và kinh doanh.",
    },
    {
      number: 5,
      title: "Tăng tương tác & uy tín thương hiệu",
      description:
        "NECIAM thiết kế mini game, thông báo tự động, chương trình chăm sóc khách hàng để tạo sự tương tác thường xuyên và tích cực.",
    },
    {
      number: 6,
      title: "Đồng hành và hỗ trợ tận tâm",
      description:
        "NECIAM luôn hỗ trợ tư vấn, xử lý sự cố nhanh chóng, đảm bảo Zalo OA vận hành trơn tru và hiệu quả, giúp doanh nghiệp tập trung vào phát triển kinh doanh mà không lo lắng về mặt kỹ thuật.",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-900 via-blue-700 to-cyan-500 relative overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url('https://api.builder.io/api/v1/image/assets/TEMP/a0d8019e6db23f9e1ea5700c1d69029c5df19b5d?width=3446')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-4xl lg:text-6xl font-bold text-center text-white mb-16 leading-tight">
          DOANH NGHIỆP NHẬN ĐƯỢC GÌ KHI SỬ DỤNG
          <br />
          DỊCH VỤ ZALO OA CỦA NECIAM
        </h2>

        <div className="space-y-8 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-gradient-to-r from-blue-900/80 to-blue-700/80 rounded-3xl p-8"
            >
              <div className="flex items-start gap-6">
                <div className="w-20 h-20 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl font-bold text-black">
                    {benefit.number}
                  </span>
                </div>
                <div>
                  <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                    {benefit.title}
                  </h3>
                  <p className="text-white text-lg leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Why Choose Us Section
const WhyChooseUsSection = () => {
  const reasons = [
    {
      title: "Chuyên môn cao và kinh nghiệm dày dặn",
      description:
        "Đối tác cấp cao của Zalo Ads, triển khai thành công hàng trăm OA cho nhiều ngành nghề khác nhau",
      icon: (
        <svg
          width="51"
          height="51"
          viewBox="0 0 51 51"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M25.5 6.375L2.125 19.125L10.625 23.7575V36.5075L25.5 44.625L40.375 36.5075V23.7575L44.625 21.4412V36.125H48.875V19.125L25.5 6.375ZM39.9925 19.125L25.5 27.03L11.0075 19.125L25.5 11.22L39.9925 19.125ZM36.125 34L25.5 39.78L14.875 34V26.0738L25.5 31.875L36.125 26.0738V34Z"
            fill="#1E1E1E"
          />
        </svg>
      ),
    },
    {
      title: "Chiến lược toàn diện & tối ưu",
      description:
        "Từ thiết kế, nội dung đến quảng cáo và phân tích dữ liệu, đảm bảo hiệu quả lâu dài",
      icon: (
        <svg
          width="51"
          height="51"
          viewBox="0 0 51 51"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M32.9375 27.625C30.965 27.625 29.0732 28.4086 27.6784 29.8034C26.2836 31.1982 25.5 33.09 25.5 35.0625M25.5 35.0625V37.1875M25.5 35.0625C25.5 33.09 24.7164 31.1982 23.3216 29.8034C21.9268 28.4086 20.035 27.625 18.0625 27.625M25.5 37.1875C25.5 39.16 26.2836 41.0518 27.6784 42.4466C29.0732 43.8414 30.965 44.625 32.9375 44.625C34.91 44.625 36.8018 43.8414 38.1966 42.4466C39.5914 41.0518 40.375 39.16 40.375 37.1875V33.3625M25.5 37.1875C25.5 39.16 24.7164 41.0518 23.3216 42.4466C21.9268 43.8414 20.035 44.625 18.0625 44.625C16.09 44.625 14.1982 43.8414 12.8034 42.4466C11.4086 41.0518 10.625 39.16 10.625 37.1875V33.3625"
            stroke="#1E1E1E"
            strokeWidth="4.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      title: "Hỗ trợ tận tâm & nhanh chóng",
      description:
        "Đồng hành 24/7, tư vấn giải pháp kịp thời, giúp doanh nghiệp vận hành OA mượt mà và hiệu quả",
      icon: (
        <svg
          width="51"
          height="51"
          viewBox="0 0 51 51"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10.6359 19.1314C11.1995 19.1314 11.74 19.3553 12.1385 19.7538C12.537 20.1523 12.7609 20.6928 12.7609 21.2564C16.0996 21.2515 19.342 22.3747 21.9622 24.4439H26.5734C29.4039 24.4439 31.9475 25.6743 33.6985 27.6272L40.3859 27.6314C42.3946 27.6309 44.3623 28.1997 46.0608 29.272C47.7593 30.3443 49.1191 31.8761 49.9824 33.6898C44.9568 40.3198 36.8202 44.6314 27.6359 44.6314C21.7072 44.6314 16.6922 43.3479 12.6313 41.1082C12.4821 41.5181 12.2104 41.8721 11.853 42.1223C11.4957 42.3724 11.07 42.5065 10.6338 42.5064H4.25879C3.6952 42.5064 3.1547 42.2825 2.75619 41.884C2.35767 41.4855 2.13379 40.945 2.13379 40.3814V21.2564C2.13379 20.6928 2.35767 20.1523 2.75619 19.7538C3.1547 19.3553 3.6952 19.1314 4.25879 19.1314H10.6359Z"
            fill="#1E1E1E"
          />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-r from-blue-900 via-blue-700 to-cyan-500">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl lg:text-5xl font-bold text-center text-white mb-16">
          Tại sao chọn NECIAM để hợp tác
          <br />
          xây dựng, phát triển OA Zalo cho bạn?
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-blue-200/20 to-blue-600/20 backdrop-blur-sm rounded-3xl p-8 border border-white/10"
            >
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-8 text-white">
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-6">
                  <div className="w-12 h-12">{reason.icon}</div>
                </div>
                <h3 className="text-xl font-bold text-center mb-4">
                  {reason.title}
                </h3>
                <p className="text-center">{reason.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Process Section
const ProcessSection = () => {
  const [activeStep] = useState(0);

  const steps = [
    "Tiếp nhận và tư vấn",
    "Xử lý brief và xây dựng chiến lược",
    "Thống nhất, ký hợp đồng và triển khai theo kế hoạch",
    "Giám sát và nghiệm thu",
    "Vận hành và hỗ trợ",
  ];

  return (
    <section className="py-20 bg-white relative overflow-hidden backdrop-blur-sm">
      {/* Background Image */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url('https://api.builder.io/api/v1/image/assets/TEMP/58ccb877d22a9a61742556e3e1f0beea7a1eab02?width=2874')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-2xl lg:text-3xl font-bold text-center text-black mb-4">
          QUY TRÌNH HỢP TÁC CHUYÊN NGHIỆP, TỐI ƯU, HIỆU QUẢ
        </h2>
        <p className="text-center text-black mb-16 max-w-4xl mx-auto">
          Chuyên nghiệp - Tối ưu - Hiệu quả, NECIMATECH đảm bảo mỗi dự án đều
          được triển khai mạch lạc, tiết kiệm thời gian và mang lại giá trị tối
          đa, giúp khách hàng an tâm tập trung vào mục tiêu và đồng hành cùng
          doanh nghiệp bạn trong hành trình phát triển.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Steps Sidebar */}
          <div className="space-y-4">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg cursor-pointer transition-all ${
                  index === activeStep
                    ? "text-black font-semibold border-l-4 border-blue-500 bg-blue-50"
                    : "text-gray-500"
                }`}
              >
                {step}
              </div>
            ))}
          </div>

          {/* Content */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-xl">
            <h3 className="text-3xl font-bold text-black mb-6">
              {steps[activeStep]}
            </h3>
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/ed58fa70abf6732033fd06743e46b051b693043d?width=1193"
              alt="Process illustration"
              className="w-full h-60 object-cover rounded-2xl mb-6"
            />
            <p className="text-xl text-black leading-relaxed">
              Tiếp nhận yêu cầu từ khách hàng đã ký hợp đồng qua các kênh chính
              thức.
              <br />
              Tư vấn giải pháp, định hướng phương án thực hiện phù hợp mục tiêu
              và ngân sách của khách hàng.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

// Contact Form Section
const ContactFormSection = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-cyan-400 via-blue-600 to-blue-900 relative">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            NHẬN TƯ VẤN NGAY
          </h2>
          <p className="text-xl lg:text-2xl text-white max-w-3xl mx-auto">
            NECIMATECH GROUP sẵn sàng cung cấp giải pháp phù hợp nhất theo nhu
            cầu của bạn.
          </p>
        </div>

        {/* Contact Form */}
        <div className="max-w-4xl mx-auto bg-white rounded-2xl p-8 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Name */}
            <div>
              <label className="block text-2xl font-medium text-black mb-2">
                Họ và tên
              </label>
              <input
                type="text"
                placeholder="Họ và tên của bạn"
                className="w-full p-4 border border-gray-300 rounded-lg bg-gray-50 text-black placeholder-gray-500"
              />
            </div>

            {/* Company */}
            <div>
              <label className="block text-2xl font-medium text-black mb-2">
                Đơn vị
              </label>
              <input
                type="text"
                placeholder="Đơn vị"
                className="w-full p-4 border border-gray-300 rounded-lg bg-gray-50 text-black placeholder-gray-500"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-2xl font-medium text-black mb-2">
                Số điện thoại
              </label>
              <input
                type="tel"
                placeholder="Số điện thoại của bạn"
                className="w-full p-4 border border-gray-300 rounded-lg bg-gray-50 text-black placeholder-gray-500"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-2xl font-medium text-black mb-2">
                Email
              </label>
              <input
                type="email"
                placeholder="Email c���a bạn"
                className="w-full p-4 border border-gray-300 rounded-lg bg-gray-50 text-black placeholder-gray-500"
              />
            </div>
          </div>

          {/* Message */}
          <div className="mb-8">
            <label className="block text-2xl font-medium text-black mb-2">
              Yêu cầu khác
            </label>
            <textarea
              rows={6}
              placeholder="Yêu cầu"
              className="w-full p-4 border border-gray-300 rounded-lg bg-gray-50 text-black placeholder-gray-500 resize-none"
            />
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-12 py-4 rounded-lg text-2xl transition-colors">
              GỬI YÊU CẦU
            </button>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-16 bg-gradient-to-r from-cyan-400 via-blue-600 to-blue-900 py-12 rounded-2xl">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                  Đăng ký nhận bản tin của chúng tôi để nhận thông tin cập nhật,
                  tin tức, hiểu biết hoặc khuyến mãi.
                </h3>
              </div>

              <div className="space-y-4">
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full p-4 rounded-lg text-black placeholder-gray-500"
                />
                <button className="w-full bg-blue-800 hover:bg-blue-900 text-white font-medium py-4 rounded-lg text-xl transition-colors">
                  Sign up
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Main Component
export default function ZaloAds() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <ZaloHero />
      <ProblemsSection />
      <PartnerServicesSection />
      <BenefitsSection />
      <BusinessBenefitsSection />
      <WhyChooseUsSection />
      <ProcessSection />
      <ContactFormSection />
      <Footer />
    </div>
  );
}

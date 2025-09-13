import React, { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function FacebookAds() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-blue-500 via-cyan-400 to-blue-600 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/90 via-cyan-400/80 to-blue-600/90"></div>
        
        <div className="container mx-auto px-4 pt-20 pb-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-white">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                DỊCH VỤ QUẢNG CÁO{" "}
                <span className="block text-white">FACEBOOK ADS</span>
              </h1>
              
              <p className="text-lg lg:text-xl mb-8 leading-relaxed">
                Facebook Ads đã trở thành công cụ không thể thiếu đối với mỗi doanh nghiệp, 
                Facebook Ads là nền tảng xã hội hàng đầu, giúp doanh nghiệp tạo ra những chiến dịch 
                quảng cáo đầy sức sáng tạo và tinh tế.
              </p>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-blue-400 flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="font-semibold">Tiếp cận KHÁCH HÀNG tiềm năng của doanh nghiệp</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-blue-400 flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="font-semibold">Tăng trưởng DOANH SỐ nhanh chóng và vượt bậc</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-blue-400 flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="font-semibold">Quảng cáo chính xác, hấp dẫn và HIỆU QUẢ</span>
                </div>
              </div>

              <button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-105">
                Khám phá thêm
              </button>
            </div>

            {/* Right Content - Image */}
            <div className="relative">
              <div className="bg-gradient-to-br from-white/20 to-cyan-200/30 rounded-3xl p-8 backdrop-blur-sm">
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/cdf60a719cc0f740921947305dd737d9d99c7bc5?width=734"
                  alt="Facebook Ads Dashboard"
                  className="w-full h-auto rounded-2xl shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strategy Building Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              XÂY DỰNG CHIẾN LƯỢC{" "}
              <span className="block">CHUYÊN NGHIỆP & TỐI ƯU</span>
              <span className="block text-blue-600">TĂNG TỈ LỆ CHUYỂN ĐỔI - THÚC ĐẨY DOANH SỐ</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Step 1 */}
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">1</span>
                </div>
              </div>
              
              <h3 className="text-lg font-bold text-center text-gray-900 mb-4 leading-tight">
                KHÔNG CHỈ LÀ "QUẢNG CÁO", MÀ CÒN LÀ "CHIẾN LƯỢC THẤU HIỂU NỖI ĐAU KHÁCH HÀNG"
              </h3>
              
              <p className="text-gray-600 text-center text-sm leading-relaxed">
                Lắng nghe và phân tích nhu cầu thực tế để thấu hiểu thách thức doanh nghiệp.
                Đánh giá thị trường, hành vi khách hàng & đối thủ cạnh tranh.
                Xây dựng kế hoạch dài hạn, định hướng phát triển bền vững.
              </p>

              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/92ca3d9a5ca891568f357ce15c4fe653c2efcc04?width=629"
                alt="Strategy Analysis"
                className="w-full max-h-48 object-contain bg-white rounded-xl mt-6"
              />
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">2</span>
                </div>
              </div>
              
              <h3 className="text-lg font-bold text-center text-gray-900 mb-4 leading-tight">
                "CONTENT IS KING" - XÂY DỰNG NỘI DUNG ĐỘC ĐÁO VÀ CUỐN HÚT
              </h3>
              
              <p className="text-gray-600 text-center text-sm leading-relaxed">
                Phân tích Insight, thấu hiểu khách hàng
                Lên tuyến nội dung theo mô hình AIDA
                Xây dựng nội dung lôi cuốn, đa dạng, tạo điểm nhấn
              </p>

              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/8aaf1c0cf63dfe7e03831de2cb2323e572d689d8?width=629"
                alt="Content Creation"
                className="w-full max-h-48 object-contain bg-white rounded-xl mt-6"
              />
            </div>

            {/* Step 3 */}
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">3</span>
                </div>
              </div>
              
              <h3 className="text-lg font-bold text-center text-gray-900 mb-4 leading-tight">
                THIẾT LẬP CHIẾN DỊCH QUẢNG CÁO BÀI BẢN
              </h3>
              
              <p className="text-gray-600 text-center text-sm leading-relaxed">
                Phân tích đúng tệp khách hàng mục tiêu chính xác
                Lên kế hoạch ngân sách tối ưu cho từng giai đoạn quảng cáo
                Triển khai remarketing gia tăng hiệu quả CTA
              </p>

              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/893e24b1b2264bce168b4b1338899b0384d1015c?width=629"
                alt="Campaign Setup"
                className="w-full max-h-48 object-contain bg-white rounded-xl mt-6"
              />
            </div>

            {/* Step 4 */}
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">4</span>
                </div>
              </div>
              
              <h3 className="text-lg font-bold text-center text-gray-900 mb-4 leading-tight">
                ĐO LƯỜNG CHÍNH XÁC & TỐI ƯU LIÊN TỤC
              </h3>
              
              <p className="text-gray-600 text-center text-sm leading-relaxed">
                Theo dõi số liệu quảng cáo theo thời gian thực
                Phân tích hiệu quả từng nhóm đối tượng và nội dung
                Tối ưu chiến dịch liên tục: tạo luồng chatbot tự động, remarketing tăng doanh số nhưng chi phí 0đ
              </p>

              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/c3610f6fbb84849c8c07ea9e17c2bb4d1cf9e269?width=629"
                alt="Analytics & Optimization"
                className="w-full max-h-48 object-contain bg-white rounded-xl mt-6"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Agency Solution Comparison */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              <span className="text-white">GIẢI PHÁP TỐI ƯU CHO DOANH NGHIỆP AGENCY </span>
              <span className="text-cyan-400">QUẢNG CÁO CHUYÊN NGHIỆP</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Agency Solution */}
            <div className="relative">
              <div className="bg-white rounded-3xl p-8 shadow-xl">
                <div className="bg-blue-500 text-white px-6 py-3 rounded-2xl inline-block mb-6">
                  <img
                    src="https://api.builder.io/api/v1/image/assets/TEMP/84910c69634c6eac3489a04545db960c68b426dd?width=454"
                    alt="NECIMATECH GROUP"
                    className="h-6"
                  />
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
                      </svg>
                    </div>
                    <p className="text-blue-700 font-semibold">
                      Đội ngũ chuyên gia giàu kinh nghiệm từ quản lý đến vận hành, đảm bảo chiến d���ch Facebook Ads
                    </p>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
                      </svg>
                    </div>
                    <p className="text-blue-700 font-semibold">
                      Tiết kiệm thời gian triển khai, doanh nghiệp không cần lo lắng về quy trình
                    </p>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
                      </svg>
                    </div>
                    <p className="text-blue-700 font-semibold">
                      Tối ưu chi phí quảng cáo Facebook Ads, cam kết ngân sách được phân bổ hợp lý
                    </p>
                  </div>
                </div>
              </div>

              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/b4b043f674d197de532050c4de9e70cc73fc80a8?width=1200"
                alt="Professional Team"
                className="w-full max-h-72 object-contain bg-white rounded-2xl mt-6"
              />
            </div>

            {/* Self Implementation */}
            <div className="relative">
              <div className="bg-white rounded-3xl p-8 shadow-xl">
                <div className="bg-gray-400 text-black px-6 py-3 rounded-2xl inline-block mb-6">
                  <span className="font-bold text-lg">TỰ TRIỂN KHAI</span>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M18 9.5a1.5 1.5 0 11-3 0v-6a1.5 1.5 0 013 0v6zM14 9.667v-5.43a2 2 0 00-1.106-1.79l-.05-.025A4 4 0 0011.057 2H5.64a2 2 0 00-1.962 1.608l-1.2 6A2 2 0 004.44 12H8v4a2 2 0 002 2 1 1 0 001-1v-.667a4 4 0 01.8-2.4l1.4-1.866a4 4 0 00.8-2.4z" />
                      </svg>
                    </div>
                    <p className="text-black font-semibold">
                      Chỉ tuyển được vài nhân sự, không đủ đáp ứng được nhu cầu đa dạng
                    </p>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M18 9.5a1.5 1.5 0 11-3 0v-6a1.5 1.5 0 013 0v6zM14 9.667v-5.43a2 2 0 00-1.106-1.79l-.05-.025A4 4 0 0011.057 2H5.64a2 2 0 00-1.962 1.608l-1.2 6A2 2 0 004.44 12H8v4a2 2 0 002 2 1 1 0 001-1v-.667a4 4 0 01.8-2.4l1.4-1.866a4 4 0 00.8-2.4z" />
                      </svg>
                    </div>
                    <p className="text-black font-semibold">
                      Chuyên môn chưa tốt, dễ gặp sai sót trong việc phân tích và tối ưu chiến dịch
                    </p>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M18 9.5a1.5 1.5 0 11-3 0v-6a1.5 1.5 0 013 0v6zM14 9.667v-5.43a2 2 0 00-1.106-1.79l-.05-.025A4 4 0 0011.057 2H5.64a2 2 0 00-1.962 1.608l-1.2 6A2 2 0 004.44 12H8v4a2 2 0 002 2 1 1 0 001-1v-.667a4 4 0 01.8-2.4l1.4-1.866a4 4 0 00.8-2.4z" />
                      </svg>
                    </div>
                    <p className="text-black font-semibold">
                      Nhân sự không gắn bó làm ảnh hưởng hoạt động của doanh nghiệp
                    </p>
                  </div>
                </div>

                <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold mt-8 hover:bg-blue-700 transition-colors">
                  Đăng kí
                </button>
              </div>

              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/89ba492b1e0dda0af4fb7e2f892bf989d984b5c1?width=1200"
                alt="Self Implementation Challenges"
                className="w-full max-h-72 object-contain bg-white rounded-2xl mt-6"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Growth Statistics */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              TĂNG TRƯỞNG DOANH SỐ TRÊN{" "}
              <span className="block">NỀN TẢNG FACEBOOK ADS</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Cost Optimization */}
            <div className="bg-white rounded-3xl shadow-lg border-b-8 border-blue-600 overflow-hidden">
              <div className="p-8">
                <div className="flex items-center justify-center w-16 h-16 bg-blue-500 rounded-full mx-auto mb-6">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 text-center mb-6">
                  TỐI ƯU CHI PHÍ QUẢNG CÁO
                </h3>

                <ul className="space-y-3 text-gray-700">
                  <li>Phí dịch vụ chỉ từ 5% - 20%</li>
                  <li>Không phát sinh thêm thuế nền tảng</li>
                  <li>Giá thầu luôn thấp hơn so với tài khoản quảng cáo thông thường</li>
                </ul>
              </div>

              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/7fac87acf27d4aea8b27f4085ef1e16cbb1f6fab?width=1214"
                alt="Cost Optimization"
                className="w-full max-h-56 object-contain bg-white"
              />
            </div>

            {/* Transparent Reporting */}
            <div className="bg-white rounded-3xl shadow-lg border-b-8 border-blue-600 overflow-hidden">
              <div className="p-8">
                <div className="flex items-center justify-center w-16 h-16 bg-blue-500 rounded-full mx-auto mb-6">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                  </svg>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 text-center mb-6">
                  BÁO CÁO MINH BẠCH - SỐ LIỆU RÕ RÀNG
                </h3>

                <ul className="space-y-3 text-gray-700">
                  <li>Cập nhật báo cáo hiệu quả chiến dịch theo thời gian thực</li>
                  <li>Thống kê chi tiết chi phí, lượt tiếp cận, tương tác và chuyển đổi</li>
                  <li>Minh bạch số liệu, dễ dàng theo dõi & đánh giá hiệu quả đầu tư</li>
                </ul>
              </div>

              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/ab551ebaec29fa895a5aeb4b397ee6ac2812233f?width=1214"
                alt="Transparent Reporting"
                className="w-full max-h-56 object-contain bg-white"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Service Packages */}
      <section className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-cyan-800 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="w-72 h-72 bg-white rounded-full mx-auto flex items-center justify-center mb-8 border-8 border-cyan-300">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center leading-tight">
                DỊCH VỤ FACEBOOK TRỌN GÓI
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Content Creation */}
            <div className="bg-gradient-to-br from-blue-800 to-blue-900 rounded-3xl p-8 text-white">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 4a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1V8zm8 0a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1V8zm0 4a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1v-2z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold">XÂY DỰNG CONTENT</h3>
              </div>
              <p className="text-lg leading-relaxed">
                Tạo nội dung bài viết, hình ảnh, video độc đáo, phù hợp với doanh nghiệp và đúng insight khách hàng.
              </p>
            </div>

            {/* Engagement Seeding */}
            <div className="bg-gradient-to-br from-blue-800 to-blue-900 rounded-3xl p-8 text-white">
              <div className="flex items-center gap-4 mb-6 justify-end">
                <h3 className="text-2xl font-bold text-right">SEEDING TƯƠNG TÁC</h3>
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
              <p className="text-lg leading-relaxed text-right">
                Tạo nội dung bài viết, hình ảnh, video độc đáo, phù hợp với doanh nghiệp và đúng insight khách hàng.
              </p>
            </div>

            {/* Chatbot Creation */}
            <div className="bg-gradient-to-br from-blue-800 to-blue-900 rounded-3xl p-8 text-white">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold">TẠO BOTCHAT TỰ ĐỘNG</h3>
              </div>
              <p className="text-lg leading-relaxed">
                Tạo nội dung bài viết, hình ảnh, video độc đáo, phù hợp với doanh nghiệp và đúng insight khách hàng.
              </p>
            </div>

            {/* Data Collection */}
            <div className="bg-gradient-to-br from-blue-800 to-blue-900 rounded-3xl p-8 text-white">
              <div className="flex items-center gap-4 mb-6 justify-end">
                <h3 className="text-2xl font-bold text-right">QUÉT DATA SỐ ĐIỆN THOẠI</h3>
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 4a1 1 0 000 2h8.905l-.651.651a1 1 0 101.414 1.414l2.5-2.5a1 1 0 000-1.414l-2.5-2.5a1 1 0 10-1.414 1.414L11.905 4H3zM17 16a1 1 0 000-2H8.095l.651-.651a1 1 0 00-1.414-1.414l-2.5 2.5a1 1 0 000 1.414l2.5 2.5a1 1 0 001.414-1.414L8.095 16H17z" />
                  </svg>
                </div>
              </div>
              <p className="text-lg leading-relaxed text-right">
                Tạo nội dung bài viết, hình ảnh, video độc đáo, phù hợp với doanh nghiệp và đúng insight khách hàng.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gradient-to-br from-cyan-400 via-blue-500 to-blue-700 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/80 via-blue-500/80 to-blue-700/80"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              DỊCH VỤ FACEBOOK CHO THUÊ TÀI KHOẢN QUẢNG CÁO AGENCY
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Agency Package */}
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <div className="text-center mb-8">
                <div className="w-24 h-24 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                
                <h3 className="text-xl font-bold text-blue-700 mb-6 leading-tight">
                  Thuê tài khoản quảng cáo Agency từ NECIAM
                </h3>
              </div>

              <ul className="space-y-4 text-gray-700 mb-8">
                <li>Áp dụng được nhiều ngành hàng như: Spa, thẩm mỹ, nha khoa,...</li>
                <li>Sử dụng tài khoản quảng cáo chất lượng, có độ uy tín, hạn chế rủi ro bị khóa</li>
                <li>Hưởng mức giá thầu rẻ hơn so với tài khoản thông thư��ng</li>
                <li>Đội ngũ hỗ trợ kỹ thuật 24/7</li>
              </ul>
            </div>

            {/* Self Implementation */}
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <div className="text-center mb-8">
                <div className="w-24 h-24 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 2L3 7v11a1 1 0 001 1h3v-6h6v6h3a1 1 0 001-1V7l-7-5z" />
                  </svg>
                </div>
                
                <h3 className="text-xl font-bold text-blue-700 mb-6 leading-tight">
                  Tự quảng cáo bằng tài khoản cá nhân/ doanh nghiệp
                </h3>
              </div>

              <ul className="space-y-4 text-gray-700 mb-8">
                <li>Tài khoản quảng cáo vi phạm chính sách có thể bị gắn cờ, chết fanpage</li>
                <li>Mất thời gian gửi kháng nghị và tỷ lệ thành công thấp</li>
                <li>Ảnh hưởng tiến độ chiến dịch so với timeline ban đầu</li>
                <li>Doanh số sụt giảm làm chiến dịch bị gián đoạn</li>
              </ul>

              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Đăng kí
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Workflow Process */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              QUY TRÌNH HỢP TÁC
            </h2>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Sidebar Steps */}
              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-600">
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  <span className="font-semibold text-gray-900">Tiếp nhận yêu cầu từ khách hàng</span>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-lg">
                  <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                  <span className="text-gray-500">Xây dựng kế hoạch chi tiết</span>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-lg">
                  <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                  <span className="text-gray-500">Ký kết hợp đồng & thanh toán</span>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-lg">
                  <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                  <span className="text-gray-500">Triển khai chiến dịch</span>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-lg">
                  <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                  <span className="text-gray-500">Theo dõi & tối ưu</span>
                </div>
              </div>

              {/* Main Content */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-3xl shadow-xl p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">
                    Tiếp nhận yêu cầu từ khách hàng
                  </h3>
                  
                  <img
                    src="https://api.builder.io/api/v1/image/assets/TEMP/5b32410cbc11ccb658e6ca1400e99f1856c5599b?width=1193"
                    alt="Customer Requirements Process"
                    className="w-full max-h-64 object-contain bg-white rounded-xl mb-6"
                  />
                  
                  <p className="text-lg text-gray-700 leading-relaxed">
                    Tiếp nhận yêu cầu từ khách hàng đã ký hợp đồng qua các kênh chính thức.
                    Tư vấn giải pháp, định hướng phương án thực hiện phù hợp mục tiêu và ngân sách của khách hàng.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 bg-gradient-to-br from-cyan-400 via-blue-500 to-blue-700">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              NHẬN TƯ VẤN NGAY
            </h2>
            <p className="text-xl text-white/90">
              NECIMATECH GROUP sẵn sàng cung cấp giải pháp phù hợp nhất theo nhu cầu của bạn.
            </p>
          </div>

          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xl font-medium text-gray-900 mb-3">
                    Họ và tên
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Họ và tên của bạn"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xl font-medium text-gray-900 mb-3">
                    Đơn vị
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="Đơn vị"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-xl font-medium text-gray-900 mb-3">
                    Số điện thoại
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Số điện thoại của bạn"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xl font-medium text-gray-900 mb-3">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Email của bạn"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xl font-medium text-gray-900 mb-3">
                  Yêu cầu khác
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Yêu cầu"
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                ></textarea>
              </div>

              <div className="text-center">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-12 py-4 rounded-lg font-bold text-xl hover:bg-blue-700 transition-colors transform hover:scale-105"
                >
                  GỬI YÊU CẦU
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gradient-to-r from-cyan-400 via-blue-500 to-blue-700">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="text-white">
              <h3 className="text-2xl md:text-3xl font-bold leading-tight">
                Đăng ký nhận bản tin của chúng tôi để nhận thông tin cập nhật, tin tức, hiểu biết hoặc khuyến mãi.
              </h3>
            </div>

            <div className="space-y-4">
              <input
                type="email"
                placeholder="Email"
                className="w-full px-4 py-3 rounded-lg text-gray-600 focus:ring-2 focus:ring-blue-300"
              />
              <button className="w-full bg-blue-800 text-white py-3 rounded-lg font-medium hover:bg-blue-900 transition-colors">
                Sign up
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

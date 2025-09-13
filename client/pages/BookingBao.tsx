import React, { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function BookingBao() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    message: "",
  });

  const [newsletterEmail, setNewsletterEmail] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Newsletter signup:", newsletterEmail);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/b1ff1935aed61c4b59750cadefd5cfbc36984399?width=3604"
            alt="Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/80 via-cyan-400/70 to-blue-600/80"></div>
        </div>

        <div className="container mx-auto px-4 pt-20 pb-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content - Image */}
            <div className="order-2 lg:order-1">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/fb5543989af19e41c42dbb964880a530ffde3a4e?width=1166"
                alt="Newspaper Services"
                className="w-full h-auto rounded-lg shadow-2xl"
              />
            </div>

            {/* Right Content */}
            <div className="text-white order-1 lg:order-2">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6">
                CHUYÊN CUNG CẤP{" "}
                <span className="block">DỊCH VỤ BOOKING BÁO</span>
                <span className="block">CHẤT LƯỢNG CAO</span>
              </h1>
              
              <p className="text-lg lg:text-xl mb-8 leading-relaxed">
                Với kinh nghiệm triển khai hơn 500+ chiến dịch truyền thông, NECIAM giúp khách hàng:
              </p>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-blue-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="font-semibold">Tiếp cận khách hàng chính xác</span>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-blue-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="font-semibold">Tăng truy cập website nhanh chóng</span>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-blue-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="font-semibold">Thúc đẩy tăng trưởng hiệu quả</span>
                </div>
              </div>

              <button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-105">
                Nhận báo giá
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* What is Booking Bao Section */}
      <section className="py-20 relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/b22a58f341cfe7d2b3ecc43371b81b94be862faf?width=3654"
            alt="Background"
            className="w-full h-full object-cover opacity-20"
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-8">
              DỊCH VỤ BOOKING BÁO LÀ GÌ?
            </h2>
            
            <p className="text-xl lg:text-2xl text-gray-700 leading-relaxed max-w-6xl mx-auto mb-12">
              Dịch vụ booking báo hiểu đơn giản là doanh nghiệp hoặc cá nhân trả phí để được đăng tải bài viết, 
              quảng cáo hay các nội dung PR trên những trang báo, tạp chí điện tử có độ uy tín cao. Mục đích là 
              đưa thông điệp thương hiệu đến đúng nhóm khách hàng, đồng thời xây dựng niềm tin và gia tăng độ 
              phủ sóng trên thị trường.
            </p>
            
            <p className="text-xl lg:text-2xl text-gray-700 leading-relaxed max-w-6xl mx-auto mb-12">
              Hiện nay, booking báo có nhiều dạng như: đặt banner quảng cáo, bài PR, video, textlink...
            </p>

            <button className="bg-blue-600 text-white px-12 py-4 rounded-full font-semibold text-xl hover:bg-blue-700 transition-colors">
              Tìm hiểu thêm
            </button>
          </div>
        </div>
      </section>

      {/* Business & Individual Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              PHÙ HỢP VỚI DOANH NGHIỆP & CÁ NHÂN
            </h2>
            <p className="text-xl text-white/90 max-w-4xl mx-auto">
              Dịch vụ booking báo phù hợp với mọi đối tượng muốn xây dựng và phát triển thương hiệu
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Business Card */}
            <div className="bg-white rounded-3xl shadow-lg border-b-8 border-blue-600 overflow-hidden">
              <div className="p-8">
                <div className="flex items-center justify-center w-20 h-20 bg-blue-500 rounded-full mx-auto mb-6">
                  <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm3 1h6v4H7V5zm8 8v2a1 1 0 01-1 1H6a1 1 0 01-1-1v-2h10z" clipRule="evenodd" />
                  </svg>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 text-center mb-6">
                  DOANH NGHIỆP
                </h3>

                <ul className="space-y-3 text-gray-700">
                  <li>Giúp nâng tầm thương hiệu, tăng uy tín và lòng tin khách hàng, tăng nhận diện thương hiệu</li>
                  <li>Hỗ trợ chiến lược marketing hiệu quả</li>
                  <li>Tăng doanh thu bền vững</li>
                </ul>
              </div>

              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/7e36c9b002fe228c123ebba6d8008fa3adaae6a2?width=1214"
                alt="Business"
                className="w-full h-48 object-cover"
              />
            </div>

            {/* Individual Card */}
            <div className="bg-white rounded-3xl shadow-lg border-b-8 border-blue-600 overflow-hidden">
              <div className="p-8">
                <div className="flex items-center justify-center w-20 h-20 bg-blue-500 rounded-full mx-auto mb-6">
                  <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 text-center mb-6">
                  CÁ NHÂN
                </h3>

                <ul className="space-y-3 text-gray-700">
                  <li>Giúp xây dựng thương hiệu cá nhân</li>
                  <li>Khẳng định uy tín chuyên môn, tăng khả năng kết nối</li>
                  <li>Mở rộng mạng lưới, hỗ trợ phát triển sự nghiệp và tăng tương tác online</li>
                </ul>
              </div>

              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/2bd9631e27993dd6395f1f22135c085caf652e36?width=1214"
                alt="Individual"
                className="w-full h-48 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-cyan-800 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              LỢI ÍCH CỦA BOOKING BÁO
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* Benefit 1 */}
            <div className="bg-gradient-to-br from-blue-800 to-blue-900 rounded-3xl p-8 text-white">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Tăng uy tín thương hiệu</h3>
              <p className="text-white/90">
                Xuất hiện trên các trang báo uy tín giúp doanh nghiệp/cá nhân được đánh giá chuyên nghiệp và đáng tin cậy.
              </p>
            </div>

            {/* Benefit 2 */}
            <div className="bg-gradient-to-br from-blue-800 to-blue-900 rounded-3xl p-8 text-white">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v2.197A5.973 5.973 0 0110 16v-2a2 2 0 00-2-2 2 2 0 01-2-2 2 2 0 00-1.668-1.973z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Tăng traffic tự nhiên</h3>
              <p className="text-white/90">
                Bài viết trên báo được tối ưu SEO, giúp tăng lượng truy cập website và các kênh trực tuyến khác.
              </p>
            </div>

            {/* Benefit 3 */}
            <div className="bg-gradient-to-br from-blue-800 to-blue-900 rounded-3xl p-8 text-white">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Gia tăng nhận diện thương hiệu</h3>
              <p className="text-white/90">
                Thương hiệu xuất hiện rộng rãi trên các kênh báo chí, nâng cao khả năng nhận biết của khách hàng.
              </p>
            </div>

            {/* Benefit 4 */}
            <div className="bg-gradient-to-br from-blue-800 to-blue-900 rounded-3xl p-8 text-white">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 3a1 1 0 00-1.447-.894L8.763 6H5a3 3 0 000 6h.28l1.771 5.316A1 1 0 008 18h1a1 1 0 001-1v-4.382l6.553 3.276A1 1 0 0018 15V3z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Hỗ trợ chiến l��ợc marketing</h3>
              <p className="text-white/90">
                Kết hợp booking báo với các kênh quảng cáo khác giúp tối ưu hiệu quả truyền thông.
              </p>
            </div>

            {/* Benefit 5 */}
            <div className="bg-gradient-to-br from-blue-800 to-blue-900 rounded-3xl p-8 text-white md:col-span-2 lg:col-span-1">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Tăng cơ hội kinh doanh và hợp tác</h3>
              <p className="text-white/90">
                Thu hút khách hàng, đối tác, nhà đầu tư thông qua thông tin được truyền tải trên các báo uy tín.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/5ce9a94a2ce7814eca87e4d23ad0d2d9184da6a6?width=2742"
            alt="Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/80 to-cyan-500/80"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 text-shadow-lg">
            THÀNH CÔNG CỦA BẠN LÀ SỨ MỆNH CỦA CHÚNG TÔI
          </h2>
          
          <p className="text-xl text-white mb-8">
            Hãy để NECIMATECH GROUP đồng hành và tư vấn giải pháp tối ưu cho bạn.
          </p>

          <button className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 inline-flex items-center gap-3">
            LIÊN HỆ NGAY
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/5f9550a7a33870a465431a3315f37bcce2396672?width=60"
              alt="Contact Icon"
              className="w-6 h-6"
            />
          </button>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gradient-to-br from-cyan-400 via-blue-500 to-blue-700 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/80 via-blue-500/80 to-blue-700/80"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              BÁO GIÁ DỊCH VỤ{" "}
              <span className="text-cyan-300">BOOKING BÁO</span>
            </h2>
            <p className="text-xl text-white/90">
              NECIAM cung cấp 3 gói dịch vụ linh hoạt, phù hợp với mọi nhu cầu
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Basic Package */}
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
              <div className="bg-blue-100/50 p-6 text-center">
                <h3 className="text-xl font-bold text-blue-700 mb-4">GÓI CƠ BẢN</h3>
                <div className="text-4xl font-bold text-blue-900 mb-4">GIÁ</div>
              </div>
              
              <div className="p-6">
                <ul className="space-y-3 text-gray-700 mb-8">
                  <li>- Đăng tải bài PR trên báo điện tử uy tín</li>
                  <li>- Đăng bài truyền thông trên các trang báo uy tín theo mục tiêu thương hiệu.</li>
                </ul>
                
                <button className="w-full bg-blue-500 text-white py-3 rounded-2xl font-semibold hover:bg-blue-600 transition-colors">
                  Đăng kí
                </button>
              </div>
            </div>

            {/* Advanced Package */}
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
              <div className="bg-blue-100/50 p-6 text-center">
                <h3 className="text-xl font-bold text-blue-700 mb-4">GÓI NÂNG CAO</h3>
                <div className="text-4xl font-bold text-blue-900 mb-4">GIÁ</div>
              </div>
              
              <div className="p-6">
                <ul className="space-y-3 text-gray-700 mb-8">
                  <li>- Đăng bài truyền thông trên các trang báo uy tín theo mục tiêu thương hiệu.</li>
                  <li>- Viết bài PR theo chuẩn báo chí, nội dung đúng trọng tâm và định hướng thông điệp rõ ràng.</li>
                  <li>- Tối ưu tiêu đề & từ khóa chuẩn SEO</li>
                  <li>- Hỗ trợ đăng trên nhiều đầu báo đa dạng hơn</li>
                  <li>- Theo dõi, phân tích hiệu suất từng bài báo và tổng hợp báo cáo chiến dịch.</li>
                </ul>
                
                <button className="w-full bg-blue-500 text-white py-3 rounded-2xl font-semibold hover:bg-blue-600 transition-colors">
                  Đăng kí
                </button>
              </div>
            </div>

            {/* Comprehensive Package */}
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
              <div className="bg-blue-100/50 p-6 text-center">
                <h3 className="text-xl font-bold text-blue-700 mb-4">GÓI TOÀN DIỆN</h3>
                <div className="text-4xl font-bold text-blue-900 mb-4">GIÁ</div>
              </div>
              
              <div className="p-6">
                <ul className="space-y-3 text-gray-700 mb-8">
                  <li>- Đăng bài truyền thông trên các trang báo uy tín theo mục tiêu thương hiệu.</li>
                  <li>- Viết bài PR theo chuẩn báo chí, nội dung đúng trọng tâm và định hướng thông điệp rõ ràng.</li>
                  <li>- Tối ưu tiêu đề & từ khóa chuẩn SEO</li>
                  <li>- Hỗ trợ đăng trên nhiều đầu báo đa dạng hơn</li>
                  <li>- Soạn brief, duyệt nội dung và đảm bảo truyền tải đúng thông điệp</li>
                  <li>- Theo dõi, phân tích hiệu suất từng bài báo và tổng hợp báo cáo chiến dịch.</li>
                </ul>
                
                <button className="w-full bg-blue-500 text-white py-3 rounded-2xl font-semibold hover:bg-blue-600 transition-colors">
                  Đăng kí
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Workflow Process */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              QUY TRÌNH HỢP TÁC CHUYÊN NGHIỆP, TỐI ƯU, HIỆU QUẢ
            </h2>
            <p className="text-gray-600 max-w-4xl mx-auto">
              Chuyên nghiệp - Tối - Hiệu quả, NECIMATECH đảm bảo mỗi dự án đều được triển khai mạch lạc, 
              tiết kiệm thời gian và mang lại giá trị tối đa, giúp khách hàng an tâm tập trung vào mục tiêu 
              và đồng hành cùng doanh nghiệp bạn trong hành trình phát triển.
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Sidebar Steps */}
              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-600">
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  <span className="font-semibold text-gray-900">Tiếp nhận và tư vấn</span>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-lg">
                  <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                  <span className="text-gray-500">Xử lý brief và xây dựng chiến l��ợc</span>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-lg">
                  <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                  <span className="text-gray-500">Thống nhất, ký hợp đồng và triển khai theo kế hoạch</span>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-lg">
                  <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                  <span className="text-gray-500">Giám sát và nghiệm thu</span>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-lg">
                  <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                  <span className="text-gray-500">Vận hành và hỗ trợ</span>
                </div>
              </div>

              {/* Main Content */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-3xl shadow-xl p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">
                    Tiếp nhận và tư vấn
                  </h3>
                  
                  <img
                    src="https://api.builder.io/api/v1/image/assets/TEMP/5b32410cbc11ccb658e6ca1400e99f1856c5599b?width=1193"
                    alt="Consultation Process"
                    className="w-full h-48 object-cover rounded-xl mb-6"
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
                Đăng ký nhận bản tin của chúng tôi ��ể nhận thông tin cập nhật, tin tức, hiểu biết hoặc khuyến mãi.
              </h3>
            </div>

            <div className="space-y-4">
              <form onSubmit={handleNewsletterSubmit} className="space-y-4">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Email"
                  className="w-full px-4 py-3 rounded-lg text-gray-600 focus:ring-2 focus:ring-blue-300"
                  required
                />
                <button 
                  type="submit"
                  className="w-full bg-blue-800 text-white py-3 rounded-lg font-medium hover:bg-blue-900 transition-colors"
                >
                  Sign up
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

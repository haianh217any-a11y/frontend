import React, { useState } from "react";

const testimonials = [
  {
    id: 1,
    name: "Nguyễn Thị Hiền – TH.Helila",
    feedback:
      "NECIMATECH GROUP đã mang đến cho chúng tôi giải pháp chuyển đổi số hiệu quả vượt mong đợi. Quy trình làm việc chuyên nghiệp, đội ngũ hỗ trợ tận tâm và công nghệ hiện đại đã giúp thương hiệu của chúng tôi nâng cao năng lực quản lý, mở rộng thị trường và tiếp cận khách hàng nhanh chóng hơn.",
    rating: 5,
    image: "https://api.builder.io/api/v1/image/assets/TEMP/25c8beea0010535fb355f54177ffc8e1165af344?width=178",
  },
  {
    id: 2,
    name: "Vũ Thị Quỳnh – Quiny Store",
    feedback:
      "Dịch vụ của NECIMATECH GROUP thực sự đáng tin cậy. Giải pháp bán hàng và quản lý kho được tích hợp thông minh, giúp tôi tiết kiệm thời gian, giảm chi phí và kiểm soát hoạt động kinh doanh dễ dàng hơn. Đội ngũ tư vấn nhiệt tình, luôn sẵn sàng hỗ trợ.",
    rating: 5,
    image: "https://api.builder.io/api/v1/image/assets/TEMP/25c8beea0010535fb355f54177ffc8e1165af344?width=178",
  },
  {
    id: 3,
    name: "Nguyễn Thu Đượm – Nhà Hàng Thu Đượm",
    feedback:
      "Nhờ NECIMATECH GROUP, hệ thống quản lý của nhà hàng được tối ưu hóa rõ rệt. Từ khâu vận hành, đặt bàn đến marketing online, tất cả đều chuyên nghiệp và hiệu quả. Tôi đánh giá cao tinh thần trách nhiệm và sự đồng hành của đội ngũ trong suốt quá trình triển khai.",
    rating: 5,
    image: "https://api.builder.io/api/v1/image/assets/TEMP/25c8beea0010535fb355f54177ffc8e1165af344?width=178",
  },
];

export default function CustomerFeedback() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [touchStartX, setTouchStartX] = useState(0);
  const [touchEndX, setTouchEndX] = useState(0);

  const StarRating = ({ rating }: { rating: number }) => (
    <div className="flex justify-center gap-1 mb-4">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className="w-6 h-3"
          viewBox="0 0 12 10"
          fill={i < rating ? "#F6B700" : "#E5E7EB"}
        >
          <path d="M5.31223 0.0439453L6.77205 3.00187L10.0363 3.4762L7.67427 5.77862L8.23188 9.02969L5.31223 7.49474L2.39258 9.02969L2.95019 5.77862L0.588144 3.4762L3.85241 3.00187L5.31223 0.0439453Z" />
        </svg>
      ))}
    </div>
  );

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1,
    );
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    setTouchEndX(e.changedTouches[0].clientX);
    if (touchStartX - touchEndX > 50) {
      // Swiped left
      nextTestimonial();
    } else if (touchEndX - touchStartX > 50) {
      // Swiped right
      prevTestimonial();
    }
  };

  const getSideTestimonialIndex = (offset: number) => {
    const index = (activeTestimonial + offset + testimonials.length) % testimonials.length;
    return index;
  };

  return (
    <section className="relative py-10 md:py-20 bg-white overflow-hidden"> {/* Adjusted padding for mobile */}
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://api.builder.io/api/v1/image/assets/TEMP/c53b1b34bb8d8c4ab238078430bae97a836e171e?width=2880"
          alt="Background"
          className="w-full h-full object-fill"
        />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-16" style={{ marginTop: '2rem' }}> {/* Adjusted margin-bottom for mobile */}
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-4 md:mb-6"> {/* Adjusted font size for mobile */}
            HƠN 500 DỰ ÁN THÀNH CÔNG
          </h2>
          <p className="text-base sm:text-lg text-white max-w-3xl mx-auto leading-relaxed px-2"> {/* Adjusted font size and padding for mobile */}
            Với hơn 500 dự án đã triển khai thành công trên nhiều lĩnh vực,
            NECIMATECH GROUP khẳng định năng lực, uy tín và cam kết mang đến
            giải pháp tối ưu cho từng khách hàng. Mỗi dự án là một câu chuyện
            hợp tác, sáng tạo và bứt phá
          </p>
        </div>

        {/* Testimonials Slider */}
        <div className="relative max-w-6xl mx-auto flex items-center justify-center py-8">
          {/* Left Side Testimonial (Hidden on mobile) */}
          <div
            className="absolute left-0 transform -translate-x-1/2 z-0 opacity-60 hidden lg:block"
            style={{ width: "400px" }}
          >
            <div className="bg-white rounded-[35px] border-2 border-white p-6">
              <div className="text-center">
                <div className="text-blue-600 text-lg font-bold mb-4 tracking-wider">
                  PHẢN HỒI TỪ KHÁCH HÀNG
                </div>
                <img
                  src={testimonials[getSideTestimonialIndex(-1)].image}
                  alt="Customer Avatar"
                  className="max-w-full max-h-full rounded-full mx-auto mb-4 object-cover"
                />
                <h4 className="text-lg font-bold text-black mb-2">
                  {testimonials[getSideTestimonialIndex(-1)].name}
                </h4>
                <StarRating rating={testimonials[getSideTestimonialIndex(-1)].rating} />
                <div className="bg-gray-200/50 rounded-2xl p-4">
                  <p className="text-sm text-black leading-relaxed line-clamp-4">
                    "{testimonials[getSideTestimonialIndex(-1)].feedback}"
                  </p>
                </div>
              </div>
            </div>
            <button
              onClick={prevTestimonial}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30 w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow hidden lg:flex" /* Hidden on mobile */
            >
              <svg
                className="w-8 h-8 text-blue-600"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>

          {/* Main Testimonial */}
          <div
            className="bg-white rounded-[35px] border-2 border-white p-6 md:p-8 lg:p-12 max-w-full sm:max-w-md md:max-w-lg lg:max-w-4xl mx-auto mb-8 z-10 relative" /* Adjusted padding and max-width for mobile */
            style={{ minHeight: 'intrinsic' }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="text-center" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '30vh' }}>
              <div className="text-blue-600 text-xl sm:text-2xl font-bold mb-4 sm:mb-8 tracking-wider"> {/* Adjusted font size for mobile */}
                PHẢN HỒI TỪ KHÁCH HÀNG
              </div>

              <img
                src={testimonials[activeTestimonial].image}
                alt="Customer Avatar"
                className="max-w-full max-h-full rounded-full mx-auto mb-4 sm:mb-6 object-cover" /* Adjusted margin-bottom for mobile */
              />

              <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-black mb-2 sm:mb-4"> {/* Adjusted font size for mobile */}
                {testimonials[activeTestimonial].name}
              </h3>

              <StarRating rating={testimonials[activeTestimonial].rating} />

              <div className="bg-gray-200/50 rounded-2xl p-4 sm:p-6 lg:p-8"> {/* Adjusted padding for mobile */}
                <p className="text-sm sm:text-base lg:text-lg text-black leading-relaxed"> {/* Adjusted font size for mobile */}
                  "{testimonials[activeTestimonial].feedback}"
                </p>
              </div>
            </div>
          </div>

          {/* Right Side Testimonial (Hidden on mobile) */}
          <div
            className="absolute right-0 transform translate-x-1/2 z-0 opacity-60 hidden lg:block"
            style={{ width: "400px" }}
          >
            <div className="bg-white rounded-[35px] border-2 border-white p-6">
              <div className="text-center">
                <div className="text-blue-600 text-lg font-bold mb-4 tracking-wider">
                  PHẢN HỒI TỪ KHÁCH HÀNG
                </div>
                <img
                  src={testimonials[getSideTestimonialIndex(1)].image}
                  alt="Customer Avatar"
                  className="max-w-full max-h-full rounded-full mx-auto mb-4 object-cover"
                />
                <h4 className="text-lg font-bold text-black mb-2">
                  {testimonials[getSideTestimonialIndex(1)].name}
                </h4>
                <StarRating rating={testimonials[getSideTestimonialIndex(1)].rating} />
                <div className="bg-gray-200/50 rounded-2xl p-4">
                  <p className="text-sm text-black leading-relaxed line-clamp-4">
                    "{testimonials[getSideTestimonialIndex(1)].feedback}"
                  </p>
                </div>
              </div>
            </div>
            <button
              onClick={nextTestimonial}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30 w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow hidden lg:flex" /* Hidden on mobile */
            >
              <svg
                className="w-8 h-8 text-blue-600"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

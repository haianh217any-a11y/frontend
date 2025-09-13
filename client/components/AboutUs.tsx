import React from "react";

export default function AboutUs() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 text-center">
        {/* Section Title */}
        <h2 className="text-4xl lg:text-5xl font-bold text-black mb-8">
          About <span className="text-black">us</span>
        </h2>

        {/* Content */}
        <div className="max-w-4xl mx-auto">
          <p className="text-xl lg:text-2xl text-black leading-relaxed mb-12">
            NECIMATECH GROUP – Dẫn đầu công nghệ, kết nối toàn cầu
            <br />
            Chúng tôi tiên phong trong lĩnh vực chuyển đổi số, giải pháp
            marketing, phát triển phần mềm và xây dựng hệ thống đạt chuẩn quốc
            tế. Từ doanh nghiệp vừa và nhỏ (SMEs) đến các tập đoàn đa quốc gia,
            chúng tôi đồng hành để tạo nên những giải pháp tối ưu, bền vững và
            mang lại giá trị vượt trội.
          </p>

          {/* CTA Button */}
          <button className="bg-blue-600 text-white text-xl lg:text-2xl font-semibold px-8 py-4 rounded-full hover:bg-blue-700 transition-colors">
            Tìm hiểu thêm
          </button>
        </div>
      </div>
    </section>
  );
}

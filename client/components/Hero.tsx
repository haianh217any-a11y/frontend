import React from "react";

export default function Hero() {
  return (
    <section className="relative min-h-screen">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://cdn.builder.io/api/v1/image/assets%2F64148ec4deeb42e1aa5252728ca558c9%2F08e7fe5d11464a3c935e2134df6dde67?format=webp&width=800"
          alt="Hero Background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center text-white px-4">
        {/* Main Logo/Icon */}
        <div className="mb-8">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/25c8beea0010535fb355f54177ffc8e1165af344?width=178"
            alt="Tool PM Dev Logo"
            className="w-20 h-20 border-2 border-white rounded-full overflow-hidden"
          />
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-6 max-w-full sm:max-w-4xl md:max-w-5xl lg:max-w-6xl px-2">
          Giải Pháp Marketing – Chuyển Đổi Số Toàn Diện
          <br />
          Nâng Tầm Doanh Nghiệp
        </h1>

        {/* Subtitle */}
        <p className="text-lg lg:text-xl xl:text-2xl font-semibold mb-8 max-w-full sm:max-w-2xl md:max-w-3xl lg:max-w-4xl leading-relaxed px-2">
          Công nghệ tiên phong với tầm nhìn toàn cầu. Chúng tôi cung cấp giải
          pháp chuyển đổi số, phát triển phần mềm và hệ thống theo tiêu chuẩn
          quốc tế, đáp ứng nhu cầu đa dạng của doanh nghiệp.
        </p>

        {/* CTA Button */}
        <button className="bg-white text-blue-900 text-xl lg:text-2xl font-semibold px-8 py-3 rounded-full hover:bg-gray-100 transition-colors">
          Nhận tư vấn
        </button>


      </div>
    </section>
  );
}

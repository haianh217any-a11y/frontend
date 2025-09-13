import React from "react";

export default function CallToAction() {
  return (
<section className="relative py-10 mt-20">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://api.builder.io/api/v1/image/assets/TEMP/5ce9a94a2ce7814eca87e4d23ad0d2d9184da6a6?width=2742"
          alt="CTA Background"
          className="w-full h-full object-cover mx-0 sm:mx-8"
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center">
        <h2 className="text-3xl lg:text-5xl xl:text-6xl font-black text-white mb-6 leading-tight">
          <span className="text-shadow-lg">
            THÀNH CÔNG CỦA BẠN LÀ SỨ MỆNH CỦA CHÚNG TÔI
          </span>
        </h2>

        <p className="text-lg lg:text-xl text-white mb-8 max-w-3xl mx-auto">
          Hãy để NECIMATECH GROUP đồng hành và tư vấn giải pháp tối ưu cho bạn.
        </p>

        <button className="bg-blue-500 hover:bg-blue-600 text-white text-xl font-bold px-8 py-4 rounded-full transition-colors flex items-center gap-3 mx-auto">
          <span>LIÊN HỆ NGAY</span>
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/5f9550a7a33870a465431a3315f37bcce2396672?width=60"
            alt="Contact Icon"
            className="w-7 h-7"
          />
        </button>
      </div>
    </section>
  );
}

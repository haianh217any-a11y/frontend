import React from "react";

export default function AboutHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://cdn.builder.io/api/v1/image/assets%2F64148ec4deeb42e1aa5252728ca558c9%2F1814c7c6b0c54f899cefa0f20267eebc?format=webp&width=800')`,
        }}
      />
      
      {/* Blue Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/80 to-blue-900/90" />
      
      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-8">
          GIẢI PHÁP TOÀN DIỆN<br />
          NÂNG TẦM{" "}
          <span className="text-blue-200">DOANH NGHIỆP</span>
        </h1>
        
        <p className="text-lg md:text-xl lg:text-2xl font-semibold mb-12 max-w-4xl mx-auto leading-relaxed">
          CÔNG TY CỔ PHẦN NECIMATECH GROUP tiền thân là CÔNG TY CỔ PHẦN PHAN THANH GROUP 
          được thành lập năm 2022, trụ sở chính đặt tại Số 27, Ngõ 4, Cụm 4, Thôn 3, Xã Hòa Lạc, TP Hà Nội.
        </p>
        
        <button className="bg-blue-500 hover:bg-blue-600 text-white text-xl font-bold px-8 py-4 rounded-lg transition-colors duration-300">
          Khám phá thêm
        </button>
      </div>
    </section>
  );
}

import React from "react";

export default function AboutVision() {
  return (
    <section className="py-20 bg-gradient-to-b from-blue-100 to-blue-50">
      <div className="container mx-auto px-4 text-center">
        {/* Vision Title */}
        <div className="mb-12">
          <h2
            className="text-8xl lg:text-9xl font-black lg:font-black font-bold py-5 lg:py-0 text-transparent bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text mb-8"
            style={{
              backgroundImage: 'linear-gradient(45deg, #22D1FF, #0067F3)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            TẦM NHÌN
          </h2>
        </div>

        {/* Vision Content */}
        <div className="max-w-5xl mx-auto">
          <blockquote className="text-3xl lg:text-4xl font-semibold text-black leading-relaxed">
            <span style={{ whiteSpace: 'pre-wrap' }}>
              "Trở thành đơn vị dẫn đầu Việt Nam trong việc cung cấp gi��i pháp công nghệ số toàn diện,
              tạo dựng nền tảng vững chắc cho mọi doanh nghiệp trong kỷ nguyên số."
            </span>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

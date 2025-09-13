import React from "react";
import WorkflowProcess from "./WorkflowProcess";

export default function WorkflowSection() {
  return (
    <section className="py-10 md:py-20 bg-white min-h-screen">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black mb-4 md:mb-6">
            QUY TRÌNH HỢP TÁC CHUYÊN NGHIỆP, TỐI ƯU, HIỆU QUẢ
          </h2>
          <p className="text-base sm:text-lg text-black leading-relaxed max-w-4xl mx-auto px-2">
            Chuyên nghiệp - Tối ưu - Hiệu quả, NECIMATECH đảm bảo mỗi dự án đều
            được triển khai mạch lạc, tiết kiệm thời gian và mang lại giá trị
            tối đa, giúp khách hàng an tâm tập trung vào mục tiêu và đồng hành
            cùng doanh nghiệp bạn trong hành trình phát triển.
          </p>
        </div>

  
        {/* Workflow Process Component */}
        <WorkflowProcess />
      </div>
    </section>
  );
}

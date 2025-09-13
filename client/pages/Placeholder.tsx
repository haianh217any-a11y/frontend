import React from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

interface PlaceholderPageProps {
  title: string;
  description: string;
}

export default function PlaceholderPage({
  title,
  description,
}: PlaceholderPageProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="pt-32 pb-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-gray-800 mb-6">
            {title}
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            {description}
          </p>
          <div className="bg-white rounded-2xl p-12 shadow-lg max-w-2xl mx-auto">
            <div className="text-blue-600 text-6xl mb-6">🚧</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Trang đang được phát triển
            </h2>
            <p className="text-gray-600 mb-6">
              Nội dung cho trang này đang được xây dựng. Vui lòng tiếp tục trò
              chuyện để hoàn thiện thêm các trang này.
            </p>
            <button
              onClick={() => window.history.back()}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Quay lại trang chính
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

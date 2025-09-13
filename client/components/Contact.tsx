import React, { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission here
  };

  return (
    <section className="relative py-20">
      {/* Header Section with Background */}
      <div className="relative">
        <div className="bg-gradient-to-r from-cyan-400 via-blue-600 to-blue-900 py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              NHẬN TƯ VẤN NGAY
            </h2>
            <p className="text-xl lg:text-2xl text-white max-w-3xl mx-auto">
              NECIMATECH GROUP sẵn sàng cung cấp giải pháp phù hợp nhất theo nhu
              cầu của bạn.
            </p>
          </div>
        </div>

        {/* Contact Form Card */}
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl mx-auto p-8 lg:p-12 -mt-16 relative z-10">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Name and Company Row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-2xl font-medium text-black mb-3"
                  >
                    Họ và tên
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Họ và tên của bạn"
                    className="w-full h-12 px-4 text-xl bg-gray-100 border border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent placeholder-gray-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="company"
                    className="block text-2xl font-medium text-black mb-3"
                  >
                    Đơn vị
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="Đơn vị"
                    className="w-full h-12 px-4 text-xl bg-gray-100 border border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent placeholder-gray-500"
                  />
                </div>
              </div>

              {/* Phone and Email Row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-2xl font-medium text-black mb-3"
                  >
                    Số điện thoại
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Số điện thoại của bạn"
                    className="w-full h-12 px-4 text-xl bg-gray-100 border border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent placeholder-gray-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-2xl font-medium text-black mb-3"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Email của bạn"
                    className="w-full h-12 px-4 text-xl bg-gray-100 border border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent placeholder-gray-500"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-2xl font-medium text-black mb-3"
                >
                  Yêu cầu khác
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Yêu cầu"
                  className="w-full px-4 py-3 text-xl bg-gray-100 border border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent placeholder-gray-500 resize-none"
                ></textarea>
              </div>

              {/* Submit Button */}
              <div className="text-center">
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white text-2xl font-bold px-12 py-4 rounded-lg transition-colors"
                >
                  GỬI YÊU CẦU
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="bg-gradient-to-r from-cyan-400 via-blue-600 to-blue-900 py-16 mt-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl lg:text-3xl font-bold text-white leading-tight">
                Đăng ký nhận bản tin của chúng tôi để nhận thông tin cập nhật,
                tin tức, hiểu biết hoặc khuyến mãi.
              </h3>
            </div>
            <div className="space-y-4">
              <input
                type="email"
                placeholder="Email"
                className="w-full h-14 px-4 text-xl bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300 placeholder-gray-500"
              />
              <button className="w-full h-14 bg-blue-800 hover:bg-blue-900 text-white text-xl font-medium rounded-lg transition-colors">
                Sign up
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

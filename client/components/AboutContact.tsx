import React, { useState } from "react";

export default function AboutContact() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    message: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission logic here
  };

  return (
    <section className="py-20 bg-gradient-to-b from-blue-500 to-blue-700">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center text-white mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">
            NHẬN TƯ VẤN NGAY
          </h2>
          <p className="text-xl lg:text-2xl font-medium max-w-4xl mx-auto">
            NECIMATECH GROUP sẵn sàng cung cấp giải pháp phù hợp nhất theo nhu cầu của bạn.
          </p>
        </div>

        {/* Contact Form */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Name and Company Row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <label className="block text-2xl font-medium text-black mb-4">
                    Họ và tên
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Họ và tên của bạn"
                    className="w-full h-14 px-4 text-xl bg-gray-100 border border-gray-400 rounded-lg placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-2xl font-medium text-black mb-4">
                    Đơn vị
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="Đơn vị"
                    className="w-full h-14 px-4 text-xl bg-gray-100 border border-gray-400 rounded-lg placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Phone and Email Row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <label className="block text-2xl font-medium text-black mb-4">
                    Số điện thoại
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Số điện thoại của bạn"
                    className="w-full h-14 px-4 text-xl bg-gray-100 border border-gray-400 rounded-lg placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-2xl font-medium text-black mb-4">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Email của bạn"
                    className="w-full h-14 px-4 text-xl bg-gray-100 border border-gray-400 rounded-lg placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-2xl font-medium text-black mb-4">
                  Yêu cầu khác
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Yêu cầu"
                  rows={6}
                  className="w-full px-4 py-4 text-xl bg-gray-100 border border-gray-400 rounded-lg placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-vertical"
                />
              </div>

              {/* Submit Button */}
              <div className="text-center">
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white text-2xl font-bold px-12 py-4 rounded-lg transition-colors duration-300"
                >
                  GỬI YÊU CẦU
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

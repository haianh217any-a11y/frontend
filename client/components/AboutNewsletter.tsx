import React, { useState } from "react";

export default function AboutNewsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Newsletter signup:", email);
    // Handle newsletter signup logic here
    setEmail("");
  };

  return (
    <section className="bg-gradient-to-r from-blue-400 via-blue-600 to-blue-800 py-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Text Content */}
          <div className="flex-1 text-white">
            <h2 className="text-2xl lg:text-3xl font-bold leading-tight">
              Đăng ký nhận bản tin của chúng tôi để nhận thông tin cập nhật, 
              tin tức, hiểu biết hoặc khuyến mãi.
            </h2>
          </div>

          {/* Newsletter Form */}
          <div className="flex-1 max-w-lg">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  required
                  className="w-full h-14 px-4 text-xl bg-white border-0 lg:border-0 border border-blue-300 text-black lg:text-gray-900 rounded-lg placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-300"
                />
              </div>
              <div>
                <button
                  type="submit"
                  className="w-full h-14 bg-blue-800 hover:bg-blue-900 text-white text-xl font-medium rounded-lg transition-colors duration-300"
                >
                  Sign up
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

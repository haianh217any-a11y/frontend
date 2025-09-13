import React from "react";

export default function Footer() {
  return (
    <footer className="bg-blue-900 py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Logo */}
          <div className="text-center lg:text-left">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/4d201170803c559556de4e661da7f145de11fd2c?width=530"
              alt="NECIMATECH GROUP Logo"
              className="w-48 h-48 lg:w-64 lg:h-64 mx-auto lg:mx-0"
            />
          </div>

          {/* Company Info */}
          <div className="text-white">
            <h3 className="text-2xl lg:text-3xl font-bold mb-6">
              CÔNG TY CỔ PHẦN NECIMATECH GROUP
            </h3>

            <div className="space-y-2 text-lg lg:text-xl leading-relaxed">
              <p>Mã số thuế: 0111047518</p>
              <p>Địa chỉ: Số 27, Ngõ 4, Cụm 4, Thôn 3, Xã Hòa Lạc, TP Hà Nội</p>
              <p>Hotline: 1900 368 628</p>
              <p>
                Email:{" "}
                <a
                  href="mailto:info@necimatechgroup.vn"
                  className="underline hover:text-blue-200"
                >
                  info@necimatechgroup.vn
                </a>
              </p>
              <div className="pt-4">
                <p className="mb-2">Các trang thông tin:</p>
                <p>Fanpage: facebook.com/necimatechgroup</p>
                <p>Zalo Official Account: https://zalo.me/necimatechgroup</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

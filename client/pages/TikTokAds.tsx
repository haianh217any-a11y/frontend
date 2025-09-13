import React, { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

// Hero Section Component
const TikTokHero = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-blue-100 via-blue-50 to-white overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-center opacity-20"
        style={{
          backgroundImage: `url('https://api.builder.io/api/v1/image/assets/TEMP/8bd99282a31825a66d1d8a1bd17e923a23cc990b?width=3604')`,
        }}
      />

      <div className="relative z-10 container mx-auto px-4 py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-gray-900">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight text-blue-900">
              DỊCH VỤ QUẢNG CÁO
              <br />
              <span className="text-blue-900">TIKTOK ADS</span>
            </h1>

            <div className="mb-8">
              <h2 className="text-xl font-bold mb-4 text-blue-900">
                GIẢI PHÁP DOANH SỐ HIỆU QUẢ VỚI TIKTOK ADS
              </h2>

              <p className="text-base font-semibold mb-6 text-blue-900">
                TikTok không chỉ là mạng xã hội giải trí mà còn là nền tảng bán
                hàng tiềm năng, giúp doanh nghiệp tiếp cận hàng tỷ khách hàng
                mục tiêu mỗi ngày và thúc đẩy doanh số vượt trội.
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                    <svg
                      className="w-3 h-3 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <span className="font-semibold">
                    Tiếp cận khách hàng mục tiêu nhanh chóng và chính xác
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                    <svg
                      className="w-3 h-3 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <span className="font-semibold">
                    Tăng tương tác với nội dung sáng tạo và cuốn hút
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                    <svg
                      className="w-3 h-3 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <span className="font-semibold">
                    Đẩy mạnh doanh số bùng nổ
                  </span>
                </div>
              </div>
            </div>

            <button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105">
              Nhận tư vấn
            </button>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-200/50 to-cyan-200/50 backdrop-blur-sm rounded-2xl p-8 border border-blue-200/20">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/b13e494da5b8ba0d83651bccef9c280845aa58a4?width=734"
                alt="TikTok Ads Dashboard"
                className="w-full h-auto rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Contact CTA Section
const ContactCTASection = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url('https://api.builder.io/api/v1/image/assets/TEMP/4fda0ebc450f5d4b40cbb82edd2bd14d01a044ec?width=2742')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="container mx-auto px-4 text-center relative z-10">
        <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 text-shadow-lg">
          <span style={{ whiteSpaceCollapse: "preserve" }}>
            THÀNH CÔNG CỦA BẠNLÀ SỨ MỆNH CỦA CHÚNG TÔI
          </span>
        </h2>
        <p className="text-xl text-white mb-8 max-w-4xl mx-auto">
          Hãy liên hệ ngay để được tư vấn và đồng hành trên TikTok.
        </p>
        <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold px-12 py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-3 mx-auto">
          LIÊN HỆ NGAY
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/474038ab1e12795a3bc31b62aa9ae1c7f5920efd?width=60"
            alt="Contact icon"
            className="w-7 h-7"
          />
        </button>
      </div>
    </section>
  );
};

// Complete Package Services Section
const CompleteServicesSection = () => {
  const services = [
    {
      icon: (
        <svg
          width="55"
          height="55"
          viewBox="0 0 55 55"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M45.604 29.0125C45.2366 28.5943 45.034 28.0566 45.034 27.5C45.034 26.9433 45.2366 26.4057 45.604 25.9875L48.5373 22.6875C48.8605 22.3269 49.0613 21.8733 49.1107 21.3916C49.1601 20.9099 49.0556 20.4249 48.8123 20.0062L44.229 12.0771C43.9881 11.6589 43.6214 11.3274 43.1811 11.1299C42.7408 10.9324 42.2494 10.8789 41.7769 10.9771L37.4686 11.8479C36.9203 11.9612 36.3496 11.8699 35.8641 11.5912C35.3786 11.3126 35.0119 10.8659 34.8331 10.3354L33.4352 6.14165C33.2815 5.68648 32.9886 5.29113 32.5979 5.0115C32.2072 4.73186 31.7386 4.58208 31.2581 4.58332H22.0915C21.5917 4.55723 21.0972 4.69544 20.6834 4.97683C20.2696 5.25822 19.9593 5.66732 19.7998 6.14165L18.5165 10.3354C18.3377 10.8659 17.971 11.3126 17.4855 11.5912C17 11.8699 16.4293 11.9612 15.8811 11.8479L11.4581 10.9771C11.0102 10.9138 10.5536 10.9845 10.1458 11.1802C9.738 11.3759 9.39724 11.688 9.16647 12.0771L4.58314 20.0062C4.33371 20.4202 4.22156 20.9025 4.26272 21.384C4.30388 21.8656 4.49624 22.3218 4.8123 22.6875L7.72272 25.9875C8.09012 26.4057 8.29274 26.9433 8.29274 27.5C8.29274 28.0566 8.09012 28.5943 7.72272 29.0125L4.8123 32.3125C4.49624 32.6781 4.30388 33.1344 4.26272 33.6159C4.22156 34.0975 4.33371 34.5797 4.58314 34.9937L9.16647 42.9229C9.40732 43.3411 9.77403 43.6726 10.2143 43.8701C10.6546 44.0676 11.1461 44.1211 11.6186 44.0229L15.9269 43.1521C16.4751 43.0388 17.0458 43.1301 17.5313 43.4087C18.0168 43.6874 18.3836 44.1341 18.5623 44.6646L19.9602 48.8583C20.1197 49.3326 20.43 49.7417 20.8438 50.0231C21.2576 50.3045 21.7522 50.4427 22.2519 50.4167H31.4186C31.899 50.4179 32.3677 50.2681 32.7583 49.9885C33.149 49.7088 33.4419 49.3135 33.5956 48.8583L34.9936 44.6646C35.1723 44.1341 35.539 43.6874 36.0245 43.4087C36.5101 43.1301 37.0808 43.0388 37.629 43.1521L41.9373 44.0229C42.4098 44.1211 42.9012 44.0676 43.3415 43.8701C43.7818 43.6726 44.1485 43.3411 44.3894 42.9229L48.9727 34.9937C49.216 34.5751 49.3205 34.0901 49.2711 33.6084C49.2217 33.1267 49.021 32.673 48.6977 32.3125L45.604 29.0125ZM42.1894 32.0833L44.0227 34.1458L41.0894 39.2333L38.3852 38.6833C36.7347 38.3459 35.0178 38.6263 33.5603 39.4712C32.1029 40.3161 31.0064 41.6667 30.479 43.2667L29.6081 45.8333H23.7415L22.9165 43.2208C22.3891 41.6209 21.2926 40.2703 19.8351 39.4254C18.3777 38.5805 16.6607 38.3001 15.0102 38.6375L12.3061 39.1875L9.32689 34.1229L11.1602 32.0604C12.2876 30.7999 12.9109 29.1682 12.9109 27.4771C12.9109 25.786 12.2876 24.1542 11.1602 22.8937L9.32689 20.8312L12.2602 15.7896L14.9644 16.3396C16.6149 16.677 18.3318 16.3966 19.7893 15.5517C21.2467 14.7068 22.3432 13.3562 22.8706 11.7562L23.7415 9.16665H29.6081L30.479 11.7792C31.0064 13.3791 32.1029 14.7297 33.5603 15.5746C35.0178 16.4195 36.7347 16.6999 38.3852 16.3625L41.0894 15.8125L44.0227 20.9L42.1894 22.9625C41.0746 24.2201 40.4591 25.8424 40.4591 27.5229C40.4591 29.2034 41.0746 30.8257 42.1894 32.0833ZM26.6748 18.3333C24.8618 18.3333 23.0895 18.8709 21.5821 19.8782C20.0746 20.8854 18.8997 22.3171 18.2059 23.9921C17.5121 25.667 17.3306 27.5102 17.6843 29.2883C18.038 31.0665 18.911 32.6998 20.193 33.9818C21.475 35.2638 23.1083 36.1368 24.8865 36.4905C26.6646 36.8442 28.5077 36.6627 30.1827 35.9689C31.8577 35.2751 33.2894 34.1002 34.2966 32.5927C35.3039 31.0853 35.8415 29.313 35.8415 27.5C35.8415 25.0688 34.8757 22.7373 33.1566 21.0182C31.4375 19.2991 29.106 18.3333 26.6748 18.3333ZM26.6748 32.0833C25.7683 32.0833 24.8822 31.8145 24.1284 31.3109C23.3747 30.8073 22.7873 30.0914 22.4404 29.254C22.0935 28.4165 22.0027 27.4949 22.1795 26.6058C22.3564 25.7167 22.7929 24.9001 23.4339 24.2591C24.0749 23.6181 24.8916 23.1816 25.7806 23.0047C26.6697 22.8279 27.5913 22.9186 28.4288 23.2655C29.2663 23.6124 29.9821 24.1999 30.4857 24.9536C30.9893 25.7073 31.2581 26.5935 31.2581 27.5C31.2581 28.7156 30.7753 29.8813 29.9157 30.7409C29.0562 31.6004 27.8904 32.0833 26.6748 32.0833Z"
            fill="white"
          />
        </svg>
      ),
      title: "XÂY DỰNG KÊNH TIKTOK CHUYÊN NGHIỆP",
      description:
        "Phân tích thị trường & đối thủ để đưa ra chiến lược phù hợp, lên kế hoạch nội dung theo tuần/tháng, đảm bảo bắt trend kịp thời và tối ưu lịch đăng bài để tăng lượt tiếp cận tự nhiên.",
      bgImage:
        "https://api.builder.io/api/v1/image/assets/TEMP/d48cfed0e74b30cdf3a48d74600b96cccbc935db?width=629",
    },
    {
      icon: (
        <svg
          width="55"
          height="55"
          viewBox="0 0 55 55"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M8 13.0716C8 11.4613 8.63969 9.91699 9.77834 8.77834C10.917 7.63969 12.4613 7 14.0716 7H42.4059C44.0162 7 45.5606 7.63969 46.6992 8.77834C47.8379 9.91699 48.4776 11.4613 48.4776 13.0716V37.3582C48.4776 38.9685 47.8379 40.5128 46.6992 41.6515C45.5606 42.7901 44.0162 43.4298 42.4059 43.4298H14.0716C12.4613 43.4298 10.917 42.7901 9.77834 41.6515C8.63969 40.5128 8 38.9685 8 37.3582V13.0716ZM14.0716 11.0478C13.5349 11.0478 13.0201 11.261 12.6405 11.6405C12.261 12.0201 12.0478 12.5349 12.0478 13.0716V37.3582C12.0478 37.8949 12.261 38.4097 12.6405 38.7893C13.0201 39.1688 13.5349 39.382 14.0716 39.382H42.4059C42.9427 39.382 43.4575 39.1688 43.837 38.7893C44.2166 38.4097 44.4298 37.8949 44.4298 37.3582V13.0716C44.4298 12.5349 44.2166 12.0201 43.837 11.6405C43.4575 11.261 42.9427 11.0478 42.4059 11.0478H14.0716ZM36.3343 15.0955C36.3343 14.5587 36.5475 14.044 36.9271 13.6644C37.3066 13.2849 37.8214 13.0716 38.3582 13.0716H40.3821C40.9188 13.0716 41.4336 13.2849 41.8132 13.6644C42.1927 14.044 42.4059 14.5587 42.4059 15.0955C42.4059 15.6323 42.1927 16.1471 41.8132 16.5266C41.4336 16.9062 40.9188 17.1194 40.3821 17.1194H38.3582C37.8214 17.1194 37.3066 16.9062 36.9271 16.5266C36.5475 16.1471 36.3343 15.6323 36.3343 15.0955ZM22.1671 25.2149C22.1671 23.6046 22.8068 22.0603 23.9455 20.9216C25.0841 19.783 26.6285 19.1433 28.2388 19.1433C29.8491 19.1433 31.3934 19.783 32.5321 20.9216C33.6707 22.0603 34.3104 23.6046 34.3104 25.2149C34.3104 26.8252 33.6707 28.3695 32.5321 29.5082C31.3934 30.6469 29.8491 31.2865 28.2388 31.2865C26.6285 31.2865 25.0841 30.6469 23.9455 29.5082C22.8068 28.3695 22.1671 26.8252 22.1671 25.2149ZM28.2388 15.0955C25.555 15.0955 22.981 16.1617 21.0833 18.0594C19.1855 19.9572 18.1194 22.5311 18.1194 25.2149C18.1194 27.8987 19.1855 30.4726 21.0833 32.3704C22.981 34.2681 25.555 35.3343 28.2388 35.3343C30.9226 35.3343 33.4965 34.2681 35.3943 32.3704C37.292 30.4726 38.3582 27.8987 38.3582 25.2149C38.3582 22.5311 37.292 19.9572 35.3943 18.0594C33.4965 16.1617 30.9226 15.0955 28.2388 15.0955Z"
            fill="white"
          />
        </svg>
      ),
      title: "QUAY CHỤP SẢN PHẨM",
      description:
        "Quay video review, video tình huống, video unbox… theo phong cách của doanh nghiệp và chụp ảnh sản phẩm bắt mắt, tạo content sống động và dễ viral.",
      bgImage:
        "https://api.builder.io/api/v1/image/assets/TEMP/2d2b0ddcf1a814b9d74913e0c9582297ba809a41?width=629",
    },
    {
      icon: (
        <svg
          width="48"
          height="47"
          viewBox="0 0 48 47"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M42 11.75V41.125C42 41.9359 41.8438 42.6932 41.5312 43.397C41.2188 44.1007 40.7891 44.7204 40.2422 45.2559C39.6953 45.7913 39.0547 46.2121 38.3203 46.5181C37.5859 46.8241 36.8125 46.9847 36 47H9C8.17188 47 7.39844 46.847 6.67969 46.541C5.96094 46.235 5.32812 45.8143 4.78125 45.2788C4.23438 44.7433 3.80469 44.1237 3.49219 43.4199C3.17969 42.7161 3.01562 41.9512 3 41.125V11.75H9V8.8125C9 7.60384 9.23438 6.46403 9.70312 5.39307C10.1719 4.3221 10.8203 3.38883 11.6484 2.59326C12.4766 1.79769 13.4297 1.17041 14.5078 0.711426C15.5859 0.252441 16.75 0.0152995 18 0C19.625 0 21.1328 0.397786 22.5234 1.19336C23.9141 0.397786 25.4062 0 27 0C28.2344 0 29.3984 0.229492 30.4922 0.688477C31.5859 1.14746 32.5391 1.78239 33.3516 2.59326C34.1641 3.40413 34.8047 4.3374 35.2734 5.39307C35.7422 6.44873 35.9844 7.58854 36 8.8125V11.75H42ZM33 8.8125C33 8.01693 32.8438 7.2596 32.5312 6.54053C32.2188 5.82145 31.7891 5.20182 31.2422 4.68164C30.6953 4.16146 30.0547 3.74072 29.3203 3.41943C28.5859 3.09814 27.8125 2.9375 27 2.9375C26.2969 2.9375 25.6328 3.05225 25.0078 3.28174C25.4609 3.83252 25.8203 4.37565 26.0859 4.91113C26.3516 5.44661 26.5469 5.9821 26.6719 6.51758C26.7969 7.05306 26.8828 7.59619 26.9297 8.14697C26.9766 8.69775 27 9.28678 27 9.91406V11.75H33V8.8125ZM12 11.75H24V8.8125C24 8.01693 23.8438 7.2596 23.5312 6.54053C23.2188 5.82145 22.7891 5.20182 22.2422 4.68164C21.6953 4.16146 21.0547 3.74072 20.3203 3.41943C19.5859 3.09814 18.8125 2.9375 18 2.9375C17.1719 2.9375 16.3984 3.09049 15.6797 3.39648C14.9609 3.70247 14.3281 4.12321 13.7812 4.65869C13.2344 5.19417 12.8047 5.82145 12.4922 6.54053C12.1797 7.2596 12.0156 8.01693 12 8.8125V11.75ZM30.7969 44.0625C30.2656 43.1445 30 42.1654 30 41.125V14.6875H6V41.125C6 41.5381 6.07812 41.9206 6.23438 42.2725C6.39062 42.6243 6.60156 42.9303 6.86719 43.1904C7.13281 43.4505 7.45312 43.6647 7.82812 43.833C8.20312 44.0013 8.59375 44.0778 9 44.0625H30.7969ZM39 14.6875H33V41.125C33 41.5381 33.0781 41.9206 33.2344 42.2725C33.3906 42.6243 33.6016 42.9303 33.8672 43.1904C34.1328 43.4505 34.4531 43.6647 34.8281 43.833C35.2031 44.0013 35.5938 44.0778 36 44.0625C36.4219 44.0625 36.8125 43.986 37.1719 43.833C37.5312 43.68 37.8438 43.4735 38.1094 43.2134C38.375 42.9533 38.5938 42.6396 38.7656 42.2725C38.9375 41.9053 39.0156 41.5228 39 41.125V14.6875Z"
            fill="white"
          />
        </svg>
      ),
      title: "DỊCH VỤ TIKTOK SHOP",
      description:
        "Kết nối gian hàng TikTok Shop với kênh TikTok, tối ưu hình ảnh, mô tả, giá bán, voucher khuyến mãi để tăng tỷ lệ chốt đơn và hỗ trợ quản lý đơn hàng, tích hợp vận chuyển, thanh toán thuận tiện.",
      bgImage:
        "https://api.builder.io/api/v1/image/assets/TEMP/af3ff833d3ab898196b4e36c35d0e9a31ccabb73?width=629",
    },
    {
      icon: (
        <svg
          width="55"
          height="55"
          viewBox="0 0 55 55"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6.875 36.0937V18.9062C6.875 17.6906 7.35789 16.5248 8.21743 15.6653C9.07697 14.8058 10.2428 14.3229 11.4583 14.3229H30.9375C32.1531 14.3229 33.3189 14.8058 34.1784 15.6653C35.0379 16.5248 35.5208 17.6906 35.5208 18.9062V36.0937C35.5208 37.3093 35.0379 38.4751 34.1784 39.3346C33.3189 40.1942 32.1531 40.677 30.9375 40.677H11.4583C10.2428 40.677 9.07697 40.1942 8.21743 39.3346C7.35789 38.4751 6.875 37.3093 6.875 36.0937ZM46.2183 16.021L37.0517 24.1862C36.9309 24.2935 36.8341 24.4251 36.7677 24.5724C36.7014 24.7197 36.6669 24.8794 36.6667 25.041V29.1156C36.6669 29.2772 36.7014 29.4368 36.7677 29.5842C36.8341 29.7315 36.9309 29.8631 37.0517 29.9704L46.2183 38.1356C46.3835 38.2822 46.5875 38.378 46.8058 38.4115C47.0242 38.4449 47.2475 38.4145 47.449 38.3239C47.6504 38.2333 47.8214 38.0865 47.9413 37.901C48.0613 37.7156 48.1251 37.4994 48.125 37.2785V16.8781C48.1251 16.6572 48.0613 16.441 47.9413 16.2556C47.8214 16.0701 47.6504 15.9232 47.449 15.8327C47.2475 15.7421 47.0242 15.7117 46.8058 15.7451C46.5875 15.7785 46.3835 15.8743 46.2183 16.021Z"
            stroke="white"
            strokeWidth="3.4375"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
      title: "LIVESTREAM TIKTOK",
      description:
        "Setup phòng livestream chuyên nghiệp (kịch bản, ánh sáng, thiết bị), đội ngũ livestream giàu kinh nghiệm, tương tác trực tiếp, chốt đơn nhanh chóng và tạo mini game, tặng voucher để giữ chân khách xem.",
      bgImage:
        "https://api.builder.io/api/v1/image/assets/TEMP/dcd9698f7e93b5e810293d6f6eabbdd003e86a54?width=629",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl lg:text-5xl font-bold text-center text-black mb-16">
          DỊCH VỤ TRỌN GÓI
          <br />
          <span className="text-black">TIKTOK</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <div key={index} className="relative group">
              {/* Card Container */}
              <div className="relative bg-white rounded-[41px] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-[428px]">
                {/* Background Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('${service.bgImage}')`,
                  }}
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Content */}
                <div className="relative z-10 p-6 h-full flex flex-col">
                  {/* Icon Badge */}
                  <div className="w-16 h-18 bg-gradient-to-br from-blue-600 to-blue-800 rounded-[23px] flex items-center justify-center mx-auto mb-6">
                    <div className="w-12 h-12">{service.icon}</div>
                  </div>

                  {/* Title */}
                  <h3 className="text-sm font-bold text-black text-center mb-6 leading-tight">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-800 text-center text-sm leading-relaxed flex-grow">
                    {service.description}
                  </p>
                </div>

                {/* White background for text readability */}
                <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm h-2/3 rounded-t-3xl" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Optimal Solutions Section
const OptimalSolutionsSection = () => {
  const solutions = [
    {
      title: "SÁNG TẠO NỘI DUNG HẤP DẪN",
      features: [
        "Kịch bản video cuốn hút, phù hợp hành vi người dùng TikTok",
        "Tối ưu âm thanh, hiệu ứng, trend hiện hành",
        "Nội dung truyền tải đến người xem và lời kêu gọi hành động",
      ],
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/be414f8893f8d5983ec29453caf05bb09295a17e?width=1200",
    },
    {
      title: "ĐỐI TÁC CỦA TIKTOK SHOP",
      features: [
        "Hỗ trợ tận tâm từ đội ngũ chuyên gia được TikTok chứng nhận",
        "Tiếp cận công cụ quảng cáo và định dạng mới nhất",
        "Tối ưu chi phí quảng cáo và tăng ROI",
      ],
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/3a0cee7371b420104110f9688cc73f93e99f24c5?width=1200",
    },
    {
      title: "DẪN ĐẦU VỀ DỊCH VỤ TIKTOK",
      features: [
        "Hơn 1000 dự án triển khai thành công",
        "95% khách hàng hài lòng với hiệu quả nhận được",
        "Trở thành người bạn đồng hành thấu hiểu và sát cánh cùng doanh nghiệp",
      ],
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/bb4e6966621d0408e074d2d434811d153774f607?width=1200",
    },
  ];

  return (
    <section className="py-20 bg-gray-100 relative overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url('https://api.builder.io/api/v1/image/assets/TEMP/2542123adcadda794c1228c64a40fe7c31dbae13?width=5326')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-3xl lg:text-4xl font-bold text-center mb-4 text-white">
          GIẢI PHÁP TỐI ƯU CHO DOANH NGHIỆP AGENCY
        </h2>
        <h3 className="text-3xl lg:text-4xl font-bold text-center mb-16 text-cyan-400">
          QUẢNG CÁO CHUYÊN NGHIỆP
        </h3>

        <div className="space-y-16 max-w-6xl mx-auto">
          {solutions.map((solution, index) => (
            <div
              key={index}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
            >
              {/* Image */}
              <div className={`${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <img
                  src={solution.image}
                  alt={solution.title}
                  className="w-full h-[400px] object-cover rounded-3xl shadow-lg"
                />
              </div>

              {/* Content */}
              <div
                className={`bg-white rounded-3xl p-8 shadow-lg ${index % 2 === 1 ? "lg:order-1" : ""}`}
              >
                <div className="bg-blue-500 text-white text-center py-4 px-6 rounded-2xl mb-6">
                  <h3 className="text-xl lg:text-2xl font-bold">
                    {solution.title}
                  </h3>
                </div>

                <div className="space-y-4">
                  {solution.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-4">
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <svg
                          className="w-5 h-5 text-white"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <p className="text-black font-semibold">{feature}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Process Section
const ProcessSection = () => {
  const [activeStep] = useState(0);

  const steps = [
    "Tiếp nhận và tư vấn",
    "Xử lý brief và xây dựng chiến lược",
    "Thống nhất, ký hợp đồng và triển khai theo kế hoạch",
    "Giám sát và nghiệm thu",
    "Vận hành và hỗ trợ",
  ];

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url('https://api.builder.io/api/v1/image/assets/TEMP/58ccb877d22a9a61742556e3e1f0beea7a1eab02?width=2874')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-2xl lg:text-3xl font-bold text-center text-black mb-4">
          QUY TRÌNH HỢP TÁC CHUYÊN NGHIỆP, TỐI ƯU, HIỆU QUẢ
        </h2>
        <p className="text-center text-black mb-16 max-w-4xl mx-auto">
          Chuyên nghiệp - Tối ưu - Hiệu quả, NECIMATECH đảm bảo mỗi dự án đều
          được triển khai mạch lạc, tiết kiệm thời gian và mang lại giá trị tối
          đa, giúp khách hàng an tâm tập trung vào mục tiêu và đồng hành cùng
          doanh nghiệp bạn trong hành trình phát triển.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Steps Sidebar */}
          <div className="space-y-4">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg cursor-pointer transition-all ${
                  index === activeStep
                    ? "text-black font-semibold border-l-4 border-blue-500 bg-blue-50"
                    : "text-gray-500"
                }`}
              >
                {step}
              </div>
            ))}
          </div>

          {/* Content */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-xl">
            <h3 className="text-3xl font-bold text-black mb-6">
              {steps[activeStep]}
            </h3>
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/ed58fa70abf6732033fd06743e46b051b693043d?width=1193"
              alt="Process illustration"
              className="w-full h-60 object-cover rounded-2xl mb-6"
            />
            <p className="text-xl text-black leading-relaxed">
              Tiếp nhận yêu cầu từ khách hàng đã ký hợp đồng qua các kênh chính
              thức.
              <br />
              Tư vấn giải pháp, định hướng phương án thực hiện phù hợp mục tiêu
              và ngân sách của khách hàng.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

// FAQ Section
const FAQSection = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqs = [
    "Tôi có thể lên lịch để quảng cáo của mình chạy vào một thời điểm cụ thể không?",
    "Làm cách nào để tắt quảng cáo?",
    "Yếu tố cần chuẩn bị trước khi chạy quảng cáo Tiktok Ads là gì?",
    "Có nên chạy quảng cáo TikTok bán hàng không?",
  ];

  return (
    <section className="py-20 bg-blue-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl lg:text-5xl font-bold text-center text-blue-600 mb-16">
          CÂU HỎI THƯỜNG GẶP
        </h2>

        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-3xl shadow-lg">
              <button
                className="w-full p-6 text-left flex items-center justify-between"
                onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
              >
                <span className="text-xl font-medium text-black">{faq}</span>
                <svg
                  className={`w-8 h-8 text-gray-500 transition-transform ${openFAQ === index ? "rotate-180" : ""}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>

              {openFAQ === index && (
                <div className="px-6 pb-6">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-gray-700">
                      Đây là câu trả lời cho câu hỏi "{faq}". Chúng tôi sẽ cung
                      cấp thông tin chi tiết và hữu ích để giải đáp thắc mắc của
                      bạn.
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Contact Form Section
const ContactFormSection = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-cyan-400 via-blue-600 to-blue-900 relative">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            NHẬN TƯ VẤN NGAY
          </h2>
          <p className="text-xl lg:text-2xl text-white max-w-3xl mx-auto">
            NECIMATECH GROUP sẵn sàng cung cấp giải pháp phù hợp nhất theo nhu
            cầu của bạn.
          </p>
        </div>

        {/* Contact Form */}
        <div className="max-w-4xl mx-auto bg-white rounded-2xl p-8 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Name */}
            <div>
              <label className="block text-2xl font-medium text-black mb-2">
                Họ và tên
              </label>
              <input
                type="text"
                placeholder="Họ và tên của bạn"
                className="w-full p-4 border border-gray-300 rounded-lg bg-gray-50 text-black placeholder-gray-500"
              />
            </div>

            {/* Company */}
            <div>
              <label className="block text-2xl font-medium text-black mb-2">
                Đơn vị
              </label>
              <input
                type="text"
                placeholder="Đơn vị"
                className="w-full p-4 border border-gray-300 rounded-lg bg-gray-50 text-black placeholder-gray-500"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-2xl font-medium text-black mb-2">
                Số điện thoại
              </label>
              <input
                type="tel"
                placeholder="Số điện thoại của bạn"
                className="w-full p-4 border border-gray-300 rounded-lg bg-gray-50 text-black placeholder-gray-500"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-2xl font-medium text-black mb-2">
                Email
              </label>
              <input
                type="email"
                placeholder="Email của bạn"
                className="w-full p-4 border border-gray-300 rounded-lg bg-gray-50 text-black placeholder-gray-500"
              />
            </div>
          </div>

          {/* Message */}
          <div className="mb-8">
            <label className="block text-2xl font-medium text-black mb-2">
              Yêu cầu khác
            </label>
            <textarea
              rows={6}
              placeholder="Yêu cầu"
              className="w-full p-4 border border-gray-300 rounded-lg bg-gray-50 text-black placeholder-gray-500 resize-none"
            />
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-12 py-4 rounded-lg text-2xl transition-colors">
              GỬI YÊU CẦU
            </button>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-16 bg-gradient-to-r from-cyan-400 via-blue-600 to-blue-900 py-12 rounded-2xl">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                  Đăng ký nhận bản tin của chúng tôi để nhận thông tin cập nhật,
                  tin tức, hiểu biết hoặc khuyến mãi.
                </h3>
              </div>

              <div className="space-y-4">
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full p-4 rounded-lg text-black placeholder-gray-500"
                />
                <button className="w-full bg-blue-800 hover:bg-blue-900 text-white font-medium py-4 rounded-lg text-xl transition-colors">
                  Sign up
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Main Component
export default function TikTokAds() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <TikTokHero />
      <ContactCTASection />
      <CompleteServicesSection />
      <OptimalSolutionsSection />
      <ProcessSection />
      <FAQSection />
      <ContactFormSection />
      <Footer />
    </div>
  );
}

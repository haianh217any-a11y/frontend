import React, { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

// Hero Section Component
const GoogleAdsHero = () => {
  return (
    <section className="relative w-full lg:h-[808px] h-auto overflow-hidden pb-10">
      {/* Background Image */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: `url('https://api.builder.io/api/v1/image/assets/TEMP/e6c76dfb7f6ec2ce45d08b5af22cf8dd5bcffe43?width=3481')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          transform: "rotate(-0.379deg)",
        }}
      />

      {/* Use the proper Navigation component */}
      <Navigation />

      {/* Main Heading */}
      <div className="lg:absolute lg:left-[65px] lg:top-[195px] w-full lg:w-[723px] z-10 px-4 mt-16">
        <h1 className="text-[#00093F] font-[Open_Sans] text-3xl md:text-5xl lg:text-[64px] font-bold leading-[1.3]">
          DỊCH VỤ QUẢNG CÁO <br />
          GOOGLE ADS
        </h1>
      </div>

      {/* Subtitle */}
      <div className="lg:absolute lg:left-[65px] lg:top-[412px] w-full lg:w-[705px] z-10 px-4 mt-4">
        <p className="text-[#00093F] font-inter text-sm md:text-base lg:text-[16px] font-semibold leading-[141%]">
          BIẾN CLICK THÀNH DOANH SỐ VỚI QUẢNG CÁO GOOGLE
        </p>
      </div>

      {/* Bullet Points with SVG Icons */}
      <div className="lg:absolute lg:left-[67px] lg:top-[521px] z-10 px-6 lg:px-0 mt-4">
        <div className="space-y-1">
          <div className="flex items-center gap-3 mb-1">
            <svg
              className="w-[20px] h-[20px] fill-[#0D99FF] flex-shrink-0"
              viewBox="0 0 20 20"
            >
              <path d="M10 0C4.5 0 0 4.5 0 10C0 15.5 4.5 20 10 20C15.5 20 20 15.5 20 10C20 4.5 15.5 0 10 0ZM10 18C5.59 18 2 14.41 2 10C2 5.59 5.59 2 10 2C14.41 2 18 5.59 18 10C18 14.41 14.41 18 10 18ZM14.59 5.58L8 12.17L5.41 9.59L4 11L8 15L16 7L14.59 5.58Z" />
            </svg>
            <span className="text-[#00093F] font-inter text-[16px] font-semibold leading-[162%]">
              Tiếp cận khách hàng chính xác
            </span>
          </div>
          <div className="flex items-center gap-3 mb-1">
            <svg
              className="w-[20px] h-[20px] fill-[#0D99FF] flex-shrink-0"
              viewBox="0 0 20 20"
            >
              <path d="M10 0C4.5 0 0 4.5 0 10C0 15.5 4.5 20 10 20C15.5 20 20 15.5 20 10C20 4.5 15.5 0 10 0ZM10 18C5.59 18 2 14.41 2 10C2 5.59 5.59 2 10 2C14.41 2 18 5.59 18 10C18 14.41 14.41 18 10 18ZM14.59 5.58L8 12.17L5.41 9.59L4 11L8 15L16 7L14.59 5.58Z" />
            </svg>
            <span className="text-[#00093F] font-inter text-[16px] font-semibold leading-[162%]">
              Tăng truy cập website nhanh chóng
            </span>
          </div>
          <div className="flex items-center gap-3">
            <svg
              className="w-[20px] h-[19px] fill-[#0D99FF] flex-shrink-0"
              viewBox="0 0 20 19"
            >
              <path d="M10 0C4.5 0 0 4.275 0 9.5C0 14.725 4.5 19 10 19C15.5 19 20 14.725 20 9.5C20 4.275 15.5 0 10 0ZM10 17.1C5.59 17.1 2 13.6895 2 9.5C2 5.3105 5.59 1.9 10 1.9C14.41 1.9 18 5.3105 18 9.5C18 13.6895 14.41 17.1 10 17.1ZM14.59 5.301L8 11.5615L5.41 9.1105L4 10.45L8 14.25L16 6.65L14.59 5.301Z" />
            </svg>
            <span className="text-[#00093F] font-inter text-[16px] font-semibold leading-[162%]">
              Thúc đẩy tăng trưởng hiệu quả
            </span>
          </div>
        </div>
      </div>

      {/* CTA Button */}
      <div className="lg:absolute lg:left-[65px] lg:top-[645px] w-[200px] h-[55px] z-10 px-4 mt-6">
        <div className="w-full h-full bg-gradient-to-r from-[#0FA4FF] to-[#517FFA] rounded flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity">
          <span className="text-white font-[Open_Sans] text-[20px] font-bold text-center">
            Nhận tư vấn
          </span>
        </div>
      </div>

      {/* Right Image Container */}
      <div className="lg:absolute lg:left-[876px] lg:top-[180px] w-80 h-96 sm:w-96 sm:h-[420px] lg:w-[447px] lg:h-[553px] z-10 mx-auto mt-10">
        <div className="w-full h-full rounded-[14px] bg-gradient-to-br from-white/53 via-[#78F6FF]/53 to-[#0074D7]/53 flex items-center justify-center">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/12ffd7379f9efd4865fb983cdc2fd2723a7c424d?width=734"
            alt="Google Ads Dashboard"
            className="w-64 h-80 sm:w-80 sm:h-[380px] lg:w-[367px] lg:h-[464px] rounded-[14px] object-cover mt-[45px]"
          />
        </div>
      </div>
    </section>
  );
};

// Partners Section
const PartnersSection = () => {
  return (
    <section className="relative w-full min-h-[1025px] bg-white">
      <div
        className="absolute inset-0 w-full h-full opacity-10"
        style={{
          backgroundImage: `url('https://api.builder.io/api/v1/image/assets/TEMP/c99cce5b92c128d91a0880ae4d82928fa1c82d8e?width=2904')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Title */}
      <div className="lg:absolute lg:left-[173px] lg:top-[34px] w-full lg:w-[1093px] px-4 pt-8">
        <h2 className="text-black text-center font-inter text-2xl sm:text-3xl lg:text-[40px] font-bold leading-[141%]">
          NECIAM LÀ ĐỐI TÁC CAO CẤP ĐƯỢC CHỨNG NHẬN
        </h2>
      </div>

      {/* Google Partner Card */}
      <div className="lg:absolute lg:left-[56px] lg:top-[244px] w-full max-w-[607px] mx-auto px-4 mt-8">
        <div
          className="relative w-full h-[420px] lg:h-[537px] rounded-[37px] overflow-hidden"
          style={{ boxShadow: "0 11px 0 0 #056CD3" }}
        >
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/5caef72d38382ff6656d868cd5010b3c1bf945f5?width=1214"
            alt="Google Partner"
            className="absolute inset-0 w-full h-full rounded-[37px] object-cover"
          />

          {/* Mobile-centered content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center lg:hidden">
            <div className="w-[78px] h-[78px] bg-[#0D99FF] border-4 border-white rounded-full flex items-center justify-center">
              <svg className="w-10 h-10" viewBox="0 0 52 52" fill="none">
                <path
                  d="M6.63883 16.2717C8.44231 12.6827 11.2079 9.66566 14.6269 7.55751C18.0458 5.44936 21.9835 4.3331 26.0002 4.33337C31.8393 4.33337 36.7447 6.48054 40.4952 9.97754L34.2833 16.1915C32.0365 14.0444 29.1808 12.9502 26.0002 12.9502C20.356 12.9502 15.5785 16.7635 13.8777 21.8834C13.4443 23.1834 13.1973 24.57 13.1973 26C13.1973 27.43 13.4443 28.8167 13.8777 30.1167C15.5807 35.2387 20.356 39.0499 26.0002 39.0499C28.9143 39.0499 31.3952 38.2807 33.3365 36.9807C34.4619 36.2397 35.4254 35.2782 36.1688 34.1543C36.9121 33.0304 37.4198 31.7674 37.6612 30.4417H26.0002V22.061H46.4058C46.6615 23.478 46.8002 24.9557 46.8002 26.4919C46.8002 33.0915 44.4385 38.6469 40.3392 42.4169C36.7555 45.7275 31.8502 47.6667 26.0002 47.6667C23.1545 47.6678 20.3366 47.1082 17.7073 46.0198C15.0781 44.9313 12.6891 43.3354 10.677 41.3232C8.66481 39.3111 7.0689 36.9221 5.98045 34.2929C4.89201 31.6636 4.33236 28.8457 4.3335 26C4.3335 22.503 5.16983 19.1967 6.63883 16.2717Z"
                  fill="white"
                />
              </svg>
            </div>
            <h3 className="mt-4 text-black text-3xl font-bold leading-[141%]">
              Google
            </h3>
            <p className="text-black text-xl font-medium leading-[141%]">
              Google Partner
            </p>
          </div>

          {/* Desktop positioned content */}
          <div className="hidden lg:block">
            <div className="absolute left-[254px] top-[217px] w-[98px] h-[98px] bg-[#0D99FF] border-4 border-white rounded-full flex items-center justify-center">
              <svg
                className="w-[52px] h-[52px]"
                viewBox="0 0 52 52"
                fill="none"
              >
                <path
                  d="M6.63883 16.2717C8.44231 12.6827 11.2079 9.66566 14.6269 7.55751C18.0458 5.44936 21.9835 4.3331 26.0002 4.33337C31.8393 4.33337 36.7447 6.48054 40.4952 9.97754L34.2833 16.1915C32.0365 14.0444 29.1808 12.9502 26.0002 12.9502C20.356 12.9502 15.5785 16.7635 13.8777 21.8834C13.4443 23.1834 13.1973 24.57 13.1973 26C13.1973 27.43 13.4443 28.8167 13.8777 30.1167C15.5807 35.2387 20.356 39.0499 26.0002 39.0499C28.9143 39.0499 31.3952 38.2807 33.3365 36.9807C34.4619 36.2397 35.4254 35.2782 36.1688 34.1543C36.9121 33.0304 37.4198 31.7674 37.6612 30.4417H26.0002V22.061H46.4058C46.6615 23.478 46.8002 24.9557 46.8002 26.4919C46.8002 33.0915 44.4385 38.6469 40.3392 42.4169C36.7555 45.7275 31.8502 47.6667 26.0002 47.6667C23.1545 47.6678 20.3366 47.1082 17.7073 46.0198C15.0781 44.9313 12.6891 43.3354 10.677 41.3232C8.66481 39.3111 7.0689 36.9221 5.98045 34.2929C4.89201 31.6636 4.33236 28.8457 4.3335 26C4.3335 22.503 5.16983 19.1967 6.63883 16.2717Z"
                  fill="white"
                />
              </svg>
            </div>
            <div className="absolute left-[80px] top-[329px] w-[447px] h-[51px]">
              <h3 className="text-black text-center font-inter text-[40px] font-bold leading-[141%]">
                Google
              </h3>
            </div>
            <div className="absolute left-[155px] top-[403px] w-[296px] h-[51px]">
              <p className="text-black text-center font-inter text-[32px] font-medium leading-[141%]">
                Google Partner
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Meta Partner Card */}
      <div className="lg:absolute lg:left-[761px] lg:top-[244px] w-full max-w-[607px] mx-auto px-4 mt-8 lg:mt-0">
        <div
          className="relative w-full h-[420px] lg:h-[537px] rounded-[37px] overflow-hidden"
          style={{ boxShadow: "0 11px 0 0 #056CD3" }}
        >
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/19cb7b04b99fe218c0ee9ade9d36a1ea31caef52?width=1214"
            alt="Meta Partner"
            className="absolute inset-0 w-full h-full rounded-[37px] object-cover"
          />

          {/* Mobile-centered content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center lg:hidden">
            <div className="w-[78px] h-[78px] bg-[#0D99FF] border-4 border-white rounded-full flex items-center justify-center">
              <svg className="w-10 h-10" viewBox="0 0 52 52" fill="none">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M34.7165 9.75644C38.6815 9.48344 41.7452 11.7974 43.784 14.4668C45.838 17.1599 47.2528 20.6764 48.0307 24.1344C48.8042 27.5924 49.0122 31.3083 48.3687 34.4759C47.7512 37.5179 46.1023 40.9976 42.3735 42.1134C38.8635 43.1621 35.7868 41.6368 33.5942 39.7908C31.3928 37.9383 29.5295 35.3426 28.0648 32.9094C27.3792 31.7665 26.736 30.5986 26.1365 29.4081C25.5377 30.5978 24.8952 31.765 24.2103 32.9073C22.7457 35.3426 20.8823 37.9383 18.681 39.7908C16.4862 41.6368 13.4117 43.1621 9.90167 42.1134C6.17284 40.9976 4.52401 37.5201 3.90651 34.4759C3.26517 31.3083 3.47317 27.5924 4.24667 24.1344C5.02234 20.6764 6.43717 17.1578 8.49334 14.4668C10.53 11.7974 13.5937 9.48344 17.5587 9.75644C21.2767 10.0164 23.9785 12.5363 25.662 14.6726L26.1387 15.2988L26.6132 14.6704C28.2967 12.5363 30.9985 10.0143 34.7165 9.75644Z"
                  fill="white"
                />
              </svg>
            </div>
            <h3 className="mt-4 text-black text-3xl font-bold leading-[141%]">
              Meta
            </h3>
            <p className="text-black text-xl font-medium leading-[141%]">
              Business Partner
            </p>
          </div>

          {/* Desktop positioned content */}
          <div className="hidden lg:block">
            <div className="absolute left-[254px] top-[217px] w-[98px] h-[98px] bg-[#0D99FF] border-4 border-white rounded-full flex items-center justify-center">
              <svg
                className="w-[52px] h-[52px]"
                viewBox="0 0 52 52"
                fill="none"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M34.7165 9.75644C38.6815 9.48344 41.7452 11.7974 43.784 14.4668C45.838 17.1599 47.2528 20.6764 48.0307 24.1344C48.8042 27.5924 49.0122 31.3083 48.3687 34.4759C47.7512 37.5179 46.1023 40.9976 42.3735 42.1134C38.8635 43.1621 35.7868 41.6368 33.5942 39.7908C31.3928 37.9383 29.5295 35.3426 28.0648 32.9094C27.3792 31.7665 26.736 30.5986 26.1365 29.4081C25.5377 30.5978 24.8952 31.765 24.2103 32.9073C22.7457 35.3426 20.8823 37.9383 18.681 39.7908C16.4862 41.6368 13.4117 43.1621 9.90167 42.1134C6.17284 40.9976 4.52401 37.5201 3.90651 34.4759C3.26517 31.3083 3.47317 27.5924 4.24667 24.1344C5.02234 20.6764 6.43717 17.1578 8.49334 14.4668C10.53 11.7974 13.5937 9.48344 17.5587 9.75644C21.2767 10.0164 23.9785 12.5363 25.662 14.6726L26.1387 15.2988L26.6132 14.6704C28.2967 12.5363 30.9985 10.0143 34.7165 9.75644Z"
                  fill="white"
                />
              </svg>
            </div>
            <div className="absolute left-[80px] top-[329px] w-[447px] h-[51px]">
              <h3 className="text-black text-center font-inter text-[40px] font-bold leading-[141%]">
                Meta
              </h3>
            </div>
            <div className="absolute left-[155px] top-[403px] w-[296px] h-[51px]">
              <p className="text-black text-center font-inter text-[32px] font-medium leading-[141%]">
                Business Partner
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Benefits Section
const BenefitsSection = () => {
  const benefits = [
    {
      icon: (
        <svg className="w-[115px] h-[115px]" viewBox="0 0 115 115" fill="none">
          <path
            d="M57.5 100.625C63.1633 100.625 68.7711 99.5095 74.0032 97.3423C79.2354 95.1751 83.9894 91.9985 87.994 87.994C91.9985 83.9894 95.1751 79.2354 97.3423 74.0032C99.5095 68.7711 100.625 63.1633 100.625 57.5C100.625 51.8367 99.5095 46.2289 97.3423 40.9968C95.1751 35.7646 91.9985 31.0105 87.994 27.006C83.9894 23.0015 79.2354 19.8249 74.0032 17.6577C68.7711 15.4905 63.1633 14.375 57.5 14.375M57.5 100.625C51.8367 100.625 46.2289 99.5095 40.9968 97.3423C35.7646 95.1751 31.0105 91.9985 27.006 87.994C23.0015 83.9894 19.8249 79.2354 17.6577 74.0032C15.4905 68.7711 14.375 63.1633 14.375 57.5C14.375 51.8367 15.4905 46.2289 17.6577 40.9968C19.8249 35.7646 23.0015 31.0105 27.006 27.006C31.0105 23.0015 35.7646 19.8249 40.9968 17.6577C46.2289 15.4905 51.8367 14.375 57.5 14.375M57.5 100.625C70.7298 100.625 76.384 75.8856 76.384 57.5C76.384 39.1144 70.7298 14.375 57.5 14.375M57.5 100.625C44.2702 100.625 38.616 75.8856 38.616 57.5C38.616 39.1144 44.2702 14.375 57.5 14.375M16.7708 43.125H98.2292M16.7708 71.875H98.2292"
            stroke="black"
            strokeWidth="7.1875"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
      title: "Phủ rộng thương hiệu",
      description:
        "Chạy quảng cáo Google đến đúng tệp khách hàng mục tiêu từ đó tạo tiền đề nhận diện thương hiệu",
    },
    {
      icon: (
        <svg className="w-[98px] h-[98px]" viewBox="0 0 98 98" fill="none">
          <path
            d="M89.5067 27.0317C89.0924 26.0339 88.2995 25.241 87.3017 24.8267C86.8108 24.6174 86.2837 24.5065 85.7501 24.5H65.3334C64.2504 24.5 63.2118 24.9302 62.4461 25.696C61.6803 26.4618 61.2501 27.5004 61.2501 28.5833C61.2501 29.6663 61.6803 30.7049 62.4461 31.4707C63.2118 32.2365 64.2504 32.6667 65.3334 32.6667H75.9092L53.0834 55.4925L39.6492 42.0175C39.2696 41.6348 38.818 41.331 38.3204 41.1237C37.8228 40.9164 37.2891 40.8097 36.7501 40.8097C36.211 40.8097 35.6773 40.9164 35.1797 41.1237C34.6821 41.331 34.2305 41.6348 33.8509 42.0175L9.35091 66.5175C8.96819 66.8971 8.66441 67.3487 8.4571 67.8463C8.2498 68.3439 8.14307 68.8776 8.14307 69.4167C8.14307 69.9557 8.2498 70.4894 8.4571 70.987C8.66441 71.4846 8.96819 71.9362 9.35091 72.3158C9.73051 72.6986 10.1821 73.0023 10.6797 73.2096C11.1773 73.417 11.711 73.5237 12.2501 73.5237C12.7891 73.5237 13.3228 73.417 13.8204 73.2096C14.318 73.0023 14.7696 72.6986 15.1492 72.3158L36.7501 50.6742L50.1842 64.1492C50.5638 64.5319 51.0155 64.8357 51.5131 65.043C52.0106 65.2503 52.5444 65.357 53.0834 65.357C53.6225 65.357 54.1562 65.2503 54.6538 65.043C55.1514 64.8357 55.603 64.5319 55.9826 64.1492L81.6667 38.4242V49C81.6667 50.083 82.0969 51.1216 82.8627 51.8874C83.6285 52.6531 84.6671 53.0833 85.7501 53.0833C86.833 53.0833 87.8717 52.6531 88.6374 51.8874C89.4032 51.1216 89.8334 50.083 89.8334 49V28.5833C89.827 28.0497 89.716 27.5226 89.5067 27.0317Z"
            fill="black"
          />
        </svg>
      ),
      title: "Tăng traffic website",
      description:
        "Nhanh chóng đưa khách hàng tiềm năng đến trang web, nâng cao khả năng chuyển đổi",
    },
    {
      icon: (
        <svg className="w-[115px] h-[115px]" viewBox="0 0 115 115" fill="none">
          <path
            d="M57.5002 105.417C50.8717 105.417 44.6425 104.158 38.8127 101.641C32.9828 99.1236 27.9116 95.7104 23.5991 91.4011C19.2866 87.0918 15.8734 82.0206 13.3593 76.1875C10.8453 70.3545 9.5867 64.1253 9.5835 57.5C9.58031 50.8748 10.8389 44.6456 13.3593 38.8125C15.8798 32.9795 19.293 27.9083 23.5991 23.599C27.9052 19.2897 32.9764 15.8764 38.8127 13.3592C44.6489 10.842 50.8781 9.58337 57.5002 9.58337C64.1222 9.58337 70.3514 10.842 76.1877 13.3592C82.0239 15.8764 87.0951 19.2897 91.4012 23.599C95.7073 27.9083 99.1222 32.9795 101.646 38.8125C104.169 44.6456 105.426 50.8748 105.417 57.5C105.407 64.1253 104.149 70.3545 101.641 76.1875C99.1334 82.0206 95.7201 87.0918 91.4012 91.4011C87.0823 95.7104 82.0111 99.1252 76.1877 101.646C70.3642 104.166 64.135 105.423 57.5002 105.417ZM57.5002 95.8334C68.2016 95.8334 77.2658 92.1198 84.6929 84.6927C92.1199 77.2657 95.8335 68.2014 95.8335 57.5C95.8335 46.7986 92.1199 37.7344 84.6929 30.3073C77.2658 22.8802 68.2016 19.1667 57.5002 19.1667C46.7988 19.1667 37.7345 22.8802 30.3075 30.3073C22.8804 37.7344 19.1668 46.7986 19.1668 57.5C19.1668 68.2014 22.8804 77.2657 30.3075 84.6927C37.7345 92.1198 46.7988 95.8334 57.5002 95.8334ZM57.5002 86.25C49.5141 86.25 42.7259 83.4549 37.1356 77.8646C31.5453 72.2743 28.7502 65.4861 28.7502 57.5C28.7502 49.5139 31.5453 42.7257 37.1356 37.1355C42.7259 31.5452 49.5141 28.75 57.5002 28.75C65.4863 28.75 72.2745 31.5452 77.8647 37.1355C83.455 42.7257 86.2502 49.5139 86.2502 57.5C86.2502 65.4861 83.455 72.2743 77.8647 77.8646C72.2745 83.4549 65.4863 86.25 57.5002 86.25ZM57.5002 76.6667C62.771 76.6667 67.2831 74.79 71.0366 71.0365C74.7901 67.283 76.6668 62.7709 76.6668 57.5C76.6668 52.2292 74.7901 47.7171 71.0366 43.9636C67.2831 40.2101 62.771 38.3334 57.5002 38.3334C52.2293 38.3334 47.7172 40.2101 43.9637 43.9636C40.2102 47.7171 38.3335 52.2292 38.3335 57.5C38.3335 62.7709 40.2102 67.283 43.9637 71.0365C47.7172 74.79 52.2293 76.6667 57.5002 76.6667ZM57.5002 67.0834C54.8647 67.0834 52.6095 66.1458 50.7343 64.2707C48.8592 62.3955 47.92 60.1386 47.9168 57.5C47.9136 54.8614 48.8528 52.6062 50.7343 50.7342C52.6159 48.8623 54.8711 47.9231 57.5002 47.9167C60.1292 47.9103 62.3861 48.8495 64.2708 50.7342C66.1555 52.6189 67.0931 54.8742 67.0835 57.5C67.0739 60.1259 66.1363 62.3827 64.2708 64.2707C62.4052 66.1586 60.1484 67.0961 57.5002 67.0834Z"
            fill="black"
          />
        </svg>
      ),
      title: "Nhắm đúng khách hàng",
      description:
        "AI có thể đưa doanh nghiệp tiếp cận đúng khách hàng mục tiêu chính xác người có nhu cầu",
    },
    {
      icon: (
        <svg className="w-[115px] h-[115px]" viewBox="0 0 115 115" fill="none">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M45.4081 32.775C42.2399 35.1497 40.8081 37.996 40.8081 40.6525C40.8081 43.309 42.2399 46.161 45.4081 48.5415C48.5821 50.922 53.2281 52.5665 58.6044 52.5665C60.1294 52.5665 61.5919 53.1723 62.6702 54.2506C63.7486 55.329 64.3544 56.7915 64.3544 58.3165C64.3544 59.8415 63.7486 61.304 62.6702 62.3824C61.5919 63.4607 60.1294 64.0665 58.6044 64.0665C50.9799 64.0665 43.8556 61.755 38.5081 57.7415C33.1606 53.728 29.3081 47.748 29.3081 40.6583C29.3081 33.5685 33.1606 27.5828 38.5081 23.5693C43.8556 19.5615 50.9856 17.25 58.6044 17.25C70.4091 17.25 81.5699 22.9022 86.0089 32.315C86.3309 32.9984 86.5152 33.7385 86.5512 34.4931C86.5872 35.2477 86.4743 36.002 86.2188 36.7129C85.9633 37.4238 85.5703 38.0775 85.0622 38.6365C84.5541 39.1956 83.9408 39.6491 83.2575 39.9711C82.5741 40.2932 81.834 40.4775 81.0794 40.5135C80.3248 40.5495 79.5705 40.4366 78.8596 40.1811C78.1487 39.9256 77.495 39.5326 76.9359 39.0245C76.3769 38.5164 75.9234 37.9031 75.6014 37.2197C73.5889 32.9245 67.3099 28.75 58.6101 28.75C53.2339 28.75 48.5821 30.3945 45.4081 32.775Z"
            fill="black"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M69.9029 83.8522C73.0711 81.4775 74.4971 78.6312 74.4971 75.9748C74.4971 73.3183 73.0711 70.4605 69.8971 68.0857C66.7289 65.7052 62.0771 64.0607 56.7066 64.0607C55.1816 64.0607 53.7191 63.4549 52.6408 62.3766C51.5624 61.2983 50.9566 59.8357 50.9566 58.3107C50.9566 56.7858 51.5624 55.3232 52.6408 54.2449C53.7191 53.1666 55.1816 52.5607 56.7066 52.5607C64.3311 52.5607 71.4554 54.8722 76.8029 58.8857C82.1504 62.8993 85.9971 68.8792 85.9971 75.969C85.9971 83.0587 82.1504 89.0445 76.7971 93.0523C71.4496 97.0658 64.3311 99.3773 56.7066 99.3773C44.9019 99.3773 33.7354 93.725 29.3021 84.3065C28.6517 82.9271 28.5759 81.3459 29.0913 79.9106C29.6068 78.4754 30.6713 77.3037 32.0506 76.6533C33.43 76.0028 35.0112 75.927 36.4465 76.4425C37.8817 76.9579 39.0535 78.0224 39.7039 79.4017C41.7279 83.7028 48.0069 87.8773 56.7066 87.8773C62.0829 87.8773 66.7289 86.2327 69.9029 83.8522ZM57.5001 5.75C59.0251 5.75 60.4876 6.3558 61.566 7.43414C62.6443 8.51247 63.2501 9.97501 63.2501 11.5V17.25C63.2501 18.775 62.6443 20.2375 61.566 21.3159C60.4876 22.3942 59.0251 23 57.5001 23C55.9751 23 54.5126 22.3942 53.4343 21.3159C52.3559 20.2375 51.7501 18.775 51.7501 17.25V11.5C51.7501 9.97501 52.3559 8.51247 53.4343 7.43414C54.5126 6.3558 55.9751 5.75 57.5001 5.75Z"
            fill="black"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M57.5 92C59.025 92 60.4875 92.6058 61.5659 93.6841C62.6442 94.7625 63.25 96.225 63.25 97.75V103.5C63.25 105.025 62.6442 106.488 61.5659 107.566C60.4875 108.644 59.025 109.25 57.5 109.25C55.975 109.25 54.5125 108.644 53.4341 107.566C52.3558 106.488 51.75 105.025 51.75 103.5V97.75C51.75 96.225 52.3558 94.7625 53.4341 93.6841C54.5125 92.6058 55.975 92 57.5 92Z"
            fill="black"
          />
        </svg>
      ),
      title: "Tối ưu chi phí",
      description:
        "Bạn hãy sử dụng gói quảng cáo Google Ads. Google Adwords giúp bạn tối ưu chi phí, đảm bảo ngân sách được sử dụng hiệu quả nhất",
    },
    {
      icon: (
        <svg className="w-[115px] h-[115px]" viewBox="0 0 115 115" fill="none">
          <path
            d="M38.3333 57.5C36.9757 57.5 35.8385 57.96 34.9217 58.88C34.0049 59.8 33.5449 60.9372 33.5417 62.2917V76.6667C33.5417 78.0243 34.0017 79.1631 34.9217 80.0831C35.8417 81.0031 36.9789 81.4615 38.3333 81.4583C39.6878 81.4551 40.8266 80.9951 41.7498 80.0783C42.673 79.1615 43.1314 78.0243 43.125 76.6667V62.2917C43.125 60.934 42.665 59.7968 41.745 58.88C40.825 57.9632 39.6878 57.5032 38.3333 57.5ZM76.6667 33.5417C75.309 33.5417 74.1718 34.0017 73.255 34.9217C72.3382 35.8417 71.8782 36.9789 71.875 38.3333V76.6667C71.875 78.0243 72.335 79.1631 73.255 80.0831C74.175 81.0031 75.3122 81.4615 76.6667 81.4583C78.0211 81.4551 79.1599 80.9951 80.0831 80.0783C81.0063 79.1615 81.4647 78.0243 81.4583 76.6667V38.3333C81.4583 36.9757 80.9983 35.8385 80.0783 34.9217C79.1583 34.0049 78.0211 33.5449 76.6667 33.5417ZM57.5 67.0833C56.1424 67.0833 55.0051 67.5433 54.0883 68.4633C53.1715 69.3833 52.7115 70.5206 52.7083 71.875V76.6667C52.7083 78.0243 53.1683 79.1631 54.0883 80.0831C55.0083 81.0031 56.1456 81.4615 57.5 81.4583C58.8544 81.4551 59.9933 80.9951 60.9165 80.0783C61.8397 79.1615 62.2981 78.0243 62.2917 76.6667V71.875C62.2917 70.5174 61.8317 69.3801 60.9117 68.4633C59.9917 67.5465 58.8544 67.0865 57.5 67.0833ZM23.9583 100.625C21.3229 100.625 19.0676 99.6874 17.1925 97.8123C15.3174 95.9371 14.3782 93.6803 14.375 91.0417V23.9583C14.375 21.3229 15.3142 19.0676 17.1925 17.1925C19.0708 15.3174 21.3261 14.3782 23.9583 14.375H91.0417C93.6771 14.375 95.934 15.3142 97.8123 17.1925C99.6906 19.0708 100.628 21.3261 100.625 23.9583V91.0417C100.625 93.6771 99.6874 95.934 97.8123 97.8123C95.9371 99.6906 93.6803 100.628 91.0417 100.625H23.9583ZM23.9583 91.0417H91.0417V23.9583H23.9583V91.0417ZM57.5 57.5C58.8576 57.5 59.9965 57.04 60.9165 56.12C61.8365 55.2 62.2949 54.0628 62.2917 52.7083C62.2885 51.3539 61.8285 50.2167 60.9117 49.2967C59.9949 48.3767 58.8576 47.9167 57.5 47.9167C56.1424 47.9167 55.0051 48.3767 54.0883 49.2967C53.1715 50.2167 52.7115 51.3539 52.7083 52.7083C52.7051 54.0628 53.1651 55.2016 54.0883 56.1248C55.0115 57.048 56.1488 57.5064 57.5 57.5Z"
            fill="black"
          />
        </svg>
      ),
      title: "Tăng trưởng doanh thu",
      description:
        "Doanh nghiệp tiếp cận khách hàng đúng thời điểm, thúc đẩy doanh thu mạnh mẽ và bền vững theo thời gian",
    },
    {
      icon: (
        <svg className="w-[115px] h-[115px]" viewBox="0 0 115 115" fill="none">
          <path
            d="M57.4998 43.125C61.3123 43.125 64.9687 44.6395 67.6645 47.3353C70.3603 50.0312 71.8748 53.6875 71.8748 57.5C71.8748 61.3125 70.3603 64.9688 67.6645 67.6647C64.9687 70.3605 61.3123 71.875 57.4998 71.875C53.6873 71.875 50.031 70.3605 47.3352 67.6647C44.6393 64.9688 43.1248 61.3125 43.1248 57.5C43.1248 53.6875 44.6393 50.0312 47.3352 47.3353C50.031 44.6395 53.6873 43.125 57.4998 43.125ZM57.4998 21.5625C81.4582 21.5625 101.919 36.4646 110.208 57.5C101.919 78.5354 81.4582 93.4375 57.4998 93.4375C33.5415 93.4375 13.0811 78.5354 4.7915 57.5C13.0811 36.4646 33.5415 21.5625 57.4998 21.5625ZM15.2373 57.5C19.1102 65.4077 25.124 72.0702 32.595 76.7302C40.0661 81.3901 48.6946 83.8605 57.4998 83.8605C66.305 83.8605 74.9336 81.3901 82.4046 76.7302C89.8757 72.0702 95.8895 65.4077 99.7623 57.5C95.8895 49.5923 89.8757 42.9297 82.4046 38.2698C74.9336 33.6099 66.305 31.1395 57.4998 31.1395C48.6946 31.1395 40.0661 33.6099 32.595 38.2698C25.124 42.9297 19.1102 49.5923 15.2373 57.5Z"
            fill="black"
          />
        </svg>
      ),
      title: "Đo lường minh bạch",
      description:
        "D�� dàng đo lường kết quả với báo cáo minh bạch và trực quan giúp người dùng dễ dàng đánh giá hiệu quả",
    },
  ];

  return (
    <section className="relative w-full min-h-[1252px] bg-[#F1FAFF]">
      {/* Title */}
      <div className="w-full max-w-6xl px-6 pt-6 mx-auto text-center lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:top-[18px]">
        <h2 className="text-black text-center font-inter text-2xl sm:text-3xl md:text-4xl lg:text-[48px] font-bold leading-[141%]">
          TIẾP CẬN KHÁCH HÀNG, BỨT PHÁ DOANH THU
          <br />
          VỚI QUẢNG CÁO GOOGLE
        </h2>
      </div>

      {/* Benefits Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl px-6 mx-auto mt-12 lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:top-[331px]">
        {benefits.map((benefit, index) => (
          <div
            key={index}
            className="w-full max-w-[358px] sm:w-[358px] h-auto min-h-[300px] rounded-[28px] bg-gradient-to-br from-[#64C7FF] to-white shadow-[8px_10px_21.5px_1px_rgba(0,0,0,0.25)] flex flex-col items-center justify-center text-center p-6 mx-auto"
          >
            <div className="mb-6">{benefit.icon}</div>
            <h3 className="text-xl font-bold text-black mb-4 leading-tight">
              {benefit.title}
            </h3>
            <p className="text-sm text-black leading-relaxed">
              {benefit.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

// Privileges Section
const PrivilegesSection = () => {
  return (
    <section className="relative w-full min-h-[732px] bg-gradient-to-r from-[#000A3D] via-[#0035B1] via-[#006BDA] to-[#78D2E7] py-10">
      <img
        src="https://api.builder.io/api/v1/image/assets/TEMP/9ce877a046292a2644e331aaf80f1fcfebb219a2?width=1002"
        alt="Background"
        className="absolute left-0 top-0 w-[501px] h-[687px] object-cover pointer-events-none z-0"
      />

      {/* Title */}
      <div className="relative z-10 lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:top-[30px] w-full max-w-4xl px-6 text-center pt-6">
        <h2 className="text-white font-inter text-[36px] font-bold leading-[141%]">
          QUYỀN LỢI HẤP DẪN TOP ĐẦU THỊ TRƯỜNG KHI HỢP TÁC VỚI NECIAM
        </h2>
      </div>

      {/* 0% VAT Card */}
      <div className="relative z-10 lg:absolute lg:left-[537px] lg:top-[216px] w-full max-w-[424px] mx-auto px-4 mt-6">
        <div className="relative w-full h-auto rounded-[30px] bg-gradient-to-br from-[#CFF6FF]/72 to-[#0072FF]/72 shadow-[0_0_36.4px_2px_rgba(0,0,0,0.25)] p-2">
          <div className="w-full rounded-[28px] bg-gradient-to-br from-[#1082ED] to-[#000423] p-8 text-white text-center">
            <div className="w-[99px] h-[99px] bg-white rounded-full flex items-center justify-center mx-auto mb-6">
              <svg
                className="w-[51px] h-[51px]"
                viewBox="0 0 51 51"
                fill="none"
              >
                <path
                  d="M25.5 46.75C37.236 46.75 46.75 37.236 46.75 25.5C46.75 13.7639 37.236 4.25 25.5 4.25C13.7639 4.25 4.25 13.7639 4.25 25.5C4.25 37.236 13.7639 46.75 25.5 46.75Z"
                  stroke="#1E1E1E"
                  strokeWidth="4"
                />
                <path
                  d="M25.5 12.75V38.25M31.875 20.1875C31.875 17.255 29.0211 14.875 25.5 14.875C21.9789 14.875 19.125 17.255 19.125 20.1875C19.125 23.12 21.9789 25.5 25.5 25.5C29.0211 25.5 31.875 27.88 31.875 30.8125C31.875 33.745 29.0211 36.125 25.5 36.125C21.9789 36.125 19.125 33.745 19.125 30.8125"
                  stroke="#1E1E1E"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="bg-white text-black px-6 py-3 rounded-lg mb-6 font-bold text-xl">
              0% THUẾ VAT
            </div>
            <h3 className="text-2xl font-bold mb-4">
              Tiết kiệm tối đa chi phí
            </h3>
            <p className="text-white leading-relaxed">
              Không áp dụng thuế VAT cho dịch vụ quảng cáo, giúp bạn tiết kiệm
              10% ngân sách marketing
            </p>
          </div>
        </div>
      </div>

      {/* Invoice Account Card */}
      <div className="relative z-10 lg:absolute lg:left-[993px] lg:top-[216px] w-full max-w-[424px] mx-auto px-4 mt-6">
        <div className="relative w-full h-auto rounded-[30px] bg-gradient-to-br from-[#BBF0FF]/68 to-[#0258CA]/68 shadow-[0_0_36.4px_2px_rgba(0,0,0,0.25)] p-2">
          <div className="w-full rounded-[28px] bg-gradient-to-br from-[#010423] to-[#0282FF] p-8 text-white text-center">
            <div className="w-[99px] h-[99px] bg-white rounded-full flex items-center justify-center mx-auto mb-6">
              <svg
                className="w-[51px] h-[51px]"
                viewBox="0 0 51 51"
                fill="none"
              >
                <path
                  d="M40.6406 9.5625H10.3594C7.27866 9.5625 4.78125 12.0599 4.78125 15.1406V35.8594C4.78125 38.9401 7.27866 41.4375 10.3594 41.4375H40.6406C43.7213 41.4375 46.2188 38.9401 46.2188 35.8594V15.1406C46.2188 12.0599 43.7213 9.5625 40.6406 9.5625Z"
                  stroke="#1E1E1E"
                  strokeWidth="3.1875"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M4.78125 19.125H46.2188M12.75 29.8828H17.5312V31.875H12.75V29.8828Z"
                  stroke="#1E1E1E"
                  strokeWidth="5.97656"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="bg-white text-black px-6 py-3 rounded-lg mb-6 font-bold text-xl">
              TÀI KHOẢN INVOICE
            </div>
            <h3 className="text-2xl font-bold mb-4">Thanh toán linh hoạt</h3>
            <p className="text-white leading-relaxed">
              Hỗ trợ thanh toán trả sau với hạn mức tín dụng lên đến 50 triệu
              VNĐ, thuận tiện cho doanh nghiệp
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

// Advantages Section
const AdvantagesSection = () => {
  const advantages = [
    {
      number: "1",
      title: "ĐỐI TÁC CHÍNH THỨC CỦA GOOGLE",
      description:
        "NECIAM là đối tác cao cấp được Google chứng nhận, đảm bảo mang đến cho khách hàng giải pháp quảng cáo uy tín, đúng chuẩn quốc tế.",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/922c772475127f22f42cdc224afcfe4a472362ee?width=697",
    },
    {
      number: "2",
      title: "GIÁ HẤP DẪN, CẠNH TRANH",
      description:
        "Giá hấp dẫn, cạnh tranh vượt trội NECIAM mang đến mức giá cạnh tranh hàng đầu, giúp doanh nghiệp tiết kiệm chi phí nhưng vẫn nhận được dịch vụ chất lượng cao.",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/13002015c3a4b4f0debb9f81adb80fe36d475cc7?width=697",
    },
    {
      number: "3",
      title: "TRIỂN KHAI CHI PHÍ TỐI ƯU",
      description:
        "NECIAM luôn phân tích và lên kế hoạch chi tiết để ngân sách quảng cáo được sử dụng hiệu quả, mang lại tỷ lệ chuyển đổi cao nhất cho mỗi chiến dịch.",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/9ddf9a094bc9d1966841d2726b06d0eb952b31c0?width=697",
    },
    {
      number: "4",
      title: "ĐỘI NGŨ NHÂN SỰ GIÀU KINH NGHIỆM",
      description:
        "NECIAM sở hữu đội ngũ chuyên gia với nhiều năm kinh nghiệm trong lĩnh vực digital marketing, sẵn sàng tư vấn và triển khai các chiến dịch quảng cáo phù hợp cho từng ngành hàng.",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/f6c535d0a03aab6ee7119f18c27372366e8e9e36?width=697",
    },
    {
      number: "5",
      title: "CHẤT LƯỢNG DỊCH VỤ HÀNG ĐẦU",
      description:
        "Mỗi chiến dịch đều được theo dõi và tối ưu liên tục, đảm bảo khách hàng luôn đạt hiệu quả tốt nhất. NECIAM đặt sự hài lòng của khách hàng làm tiêu chí hàng đầu.",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/0cb17df928d78dc5272c43acc8ca31b582faf053?width=697",
    },
    {
      number: "6",
      title: "CAM KẾT ĐÚNG TIẾN ĐỘ",
      description:
        "NECIAM luôn tuân thủ cam kết về thời gian triển khai, giúp khách hàng an tâm và chủ động hơn trong kế hoạch kinh doanh.",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/0330bb349f86b54c23251350fc94ec51f45c6530?width=697",
    },
  ];

  return (
    <section className="relative w-full lg:h-[1251px] bg-white py-16">
      <div className="container mx-auto px-4">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-black font-inter text-[48px] font-bold leading-[141%]">
            LỢI THẾ VƯỢT TRỘI CỦA NECIAM
          </h2>
        </div>

        {/* Advantages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {advantages.map((advantage, index) => (
            <div
              key={index}
              className="relative w-full max-w-[348px] h-[428px] mx-auto"
              style={{
                filter: "drop-shadow(0 10px 21.3px rgba(0, 0, 0, 0.25))",
              }}
            >
              <img
                src={advantage.image}
                alt={advantage.title}
                className="w-full h-full rounded-[41px] object-cover"
              />

              {/* Number Badge */}
              <div className="absolute left-[137px] top-[44px] w-[72px] h-[72px]">
                <div className="w-full h-full rounded-[23px] bg-gradient-to-br from-[#1758F2] to-[#1A42C5] flex items-center justify-center">
                  <span className="text-white font-inter text-[36px] font-bold">
                    {advantage.number}
                  </span>
                </div>
              </div>

              {/* Title */}
              <div className="absolute left-[43px] top-[142px] w-[261px] h-[49px]">
                <h3 className="text-black text-center font-inter text-[20px] font-bold leading-[141%]">
                  {advantage.title}
                </h3>
              </div>

              {/* Description */}
              <div className="absolute left-[43px] top-[217px] w-[262px] h-[140px]">
                <p className="text-[#202020] text-center font-inter text-[16px] font-medium leading-[141%]">
                  {advantage.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Strategy Building Section
const StrategySection = () => {
  return (
    <section className="relative w-full lg:h-[1952px] bg-white py-10">
      <img
        src="https://api.builder.io/api/v1/image/assets/TEMP/8f6d46a48a4d31a2f5aa3b029a9876e2f784a5e8?width=3010"
        alt="Background"
        className="absolute -left-[65px] -top-[431px] w-[1505px] h-[2130px] object-cover opacity-20"
      />

      {/* Title */}
      <div className="w-full px-6 pt-6 text-center lg:absolute lg:left-[261px] lg:top-[65px] lg:w-[917px] lg:h-[142px]">
        <h2 className="text-black text-center font-inter text-[48px] font-bold leading-[141%]">
          XÂY DỰNG CHIẾN LƯỢC QUẢNG CÁO GOOGLE CHUYÊN NGHIỆP
        </h2>
      </div>

      {/* Strategy Steps */}
      <div className="lg:absolute lg:left-[-140px] lg:top-[286px] w-full max-w-[1217px] h-auto mx-auto px-6 mt-10">
        <div className="w-full h-full rounded-[165.5px] border-2 border-[#056CD3] bg-white flex items-center">
          <div className="ml-6 lg:ml-[165px] text-[#016FD3] font-judson text-[96px] md:text-[180px] lg:text-[350px] font-normal">
            1
          </div>
          <div className="ml-[59px] flex-1">
            <h3 className="text-black font-inter text-[48px] font-bold mb-4">
              XÂY DỰNG KẾ HOẠCH QUẢNG CÁO TỐI ƯU
            </h3>
            <p className="text-black font-inter text-[16px] font-semibold leading-[134%]">
              Phân tích nhu cầu thực tế của doanh nghiệp để xác định mục tiêu
              phù hợp
              <br />
              Nghiên cứu hành vi khách hàng & đối thủ cạnh tranh, tìm ra lợi thế
              khác biệt
              <br />
              Xây dựng kế hoạch dài hạn, hướng đến tăng trưởng bền vững
            </p>
          </div>
        </div>
      </div>

      <div className="lg:absolute lg:left-[406px] lg:top-[696px] w-full max-w-[1279px] h-auto mx-auto px-6 mt-10">
        <div className="w-full h-full rounded-[165.5px] border-2 border-[#056CD3] bg-white flex items-center justify-between">
          <div className="flex-1 text-right mr-[100px]">
            <h3 className="text-black font-inter text-[40px] font-bold mb-4">
              PHÂN TÍCH CHUYÊN SÂU - NỀN TẢNG CHO CHIẾN DỊCH HIỆU QUẢ
            </h3>
            <p className="text-black font-inter text-[16px] font-semibold leading-[134%]">
              Thu thập & phân tích dữ liệu khách hàng chính xác
              <br />
              Xác định từ khóa tiềm năng, xu hướng tìm kiếm & hành vi online
              <br />
              Đưa ra chiến lược tiếp cận đúng thời điểm, đúng kênh
            </p>
          </div>
          <div className="text-[#016FD3] font-judson text-[96px] md:text-[180px] lg:text-[350px] font-normal mr-6 lg:mr-[100px]">
            2
          </div>
        </div>
      </div>

      <div className="lg:absolute lg:left-[-140px] lg:top-[1106px] w-full max-w-[1217px] h-auto mx-auto px-6 mt-10">
        <div className="w-full h-full rounded-[165.5px] border-2 border-[#056CD3] bg-white flex items-center">
          <div className="ml-6 lg:ml-[165px] text-[#016FD3] font-judson text-[96px] md:text-[180px] lg:text-[350px] font-normal">
            3
          </div>
          <div className="ml-[59px] flex-1">
            <h3 className="text-black font-inter text-[48px] font-bold mb-4">
              TRIỂN KHAI CHIẾN DỊCH MARKETING CHUYÊN NGHIỆP
            </h3>
            <p className="text-black font-inter text-[16px] font-semibold leading-[134%]">
              Xác định chính xác nhóm khách hàng mục tiêu.
              <br />
              Lên kế hoạch ngân sách phù hợp cho từng giai đoạn.
              <br />
              Tối ưu mẫu quảng cáo & nội dung hiển thị để nâng cao tỷ lệ chuyển
              đổi.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

// Diverse Advertising Formats Section
const DiverseFormatsSection = () => {
  const formats = [
    {
      icon: (
        <svg className="w-[54px] h-[54px]" viewBox="0 0 54 54" fill="none">
          <path
            d="M24.2871 29.8759C19.0423 24.6311 19.0423 16.1139 24.2871 10.8467C29.5319 5.60188 38.0491 5.60188 43.3164 10.8467C48.5612 16.0915 48.5612 24.6087 43.3164 29.8759C38.0716 35.1207 29.5543 35.1207 24.2871 29.8759Z"
            stroke="white"
            strokeWidth="4.48274"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M23.7043 30.4585L6.89404 47.2688"
            stroke="white"
            strokeWidth="4.48274"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
      title: "QUẢNG CÁO TÌM KIẾM",
      description: "Quảng cáo hiển thị trên kết quả tìm kiếm của Google",
    },
    {
      icon: (
        <svg className="w-[65px] h-[65px]" viewBox="0 0 65 65" fill="none">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M48.4749 12.1189H16.1583C14.5512 12.1189 13.01 12.7573 11.8737 13.8937C10.7373 15.03 10.0989 16.5713 10.0989 18.1783V34.3366C10.0989 35.9437 10.7373 37.4849 11.8737 38.6212C13.01 39.7576 14.5512 40.396 16.1583 40.396H48.4749C50.082 40.396 51.6232 39.7576 52.7595 38.6212C53.8959 37.4849 54.5343 35.9437 54.5343 34.3366V18.1783C54.5343 16.5713 53.8959 15.03 52.7595 13.8937C51.6232 12.7573 50.082 12.1189 48.4749 12.1189ZM16.1583 6.05957C12.9442 6.05957 9.86175 7.33636 7.58905 9.60907C5.31634 11.8818 4.03955 14.9642 4.03955 18.1783V34.3366C4.03955 37.5507 5.31634 40.6332 7.58905 42.9059C9.86175 45.1786 12.9442 46.4554 16.1583 46.4554H29.2869V52.5147H19.188C18.3844 52.5147 17.6138 52.8339 17.0457 53.4021C16.4775 53.9703 16.1583 54.7409 16.1583 55.5444C16.1583 56.3479 16.4775 57.1185 17.0457 57.6867C17.6138 58.2549 18.3844 58.5741 19.188 58.5741H45.4452C46.2488 58.5741 47.0194 58.2549 47.5875 57.6867C48.1557 57.1185 48.4749 56.3479 48.4749 55.5444C48.4749 54.7409 48.1557 53.9703 47.5875 53.4021C47.0194 52.8339 46.2488 52.5147 45.4452 52.5147H35.3463V46.4554H48.4749C51.689 46.4554 54.7715 45.1786 57.0442 42.9059C59.3169 40.6332 60.5937 37.5507 60.5937 34.3366V18.1783C60.5937 14.9642 59.3169 11.8818 57.0442 9.60907C54.7715 7.33636 51.689 6.05957 48.4749 6.05957H16.1583Z"
            fill="white"
          />
        </svg>
      ),
      title: "QUẢNG CÁO HIỂN THỊ",
      description: "Quảng cáo banner trên hàng triệu website đối tác",
    },
    {
      icon: (
        <svg className="w-[65px] h-[65px]" viewBox="0 0 66 66" fill="none">
          <path
            d="M22.21 16.6431L49.1406 32.8015L22.21 48.9599V16.6431Z"
            stroke="white"
            strokeWidth="5.38613"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
      title: "QUẢNG CÁO VIDEO",
      description: "Quảng cáo video trên nền tảng YouTube",
    },
    {
      icon: (
        <svg className="w-[65px] h-[65px]" viewBox="0 0 65 65" fill="none">
          <path
            d="M47.1287 9.42568C44.986 9.42568 42.931 10.2769 41.4159 11.792C39.9007 13.3072 39.0496 15.3621 39.0496 17.5049C39.0496 19.6476 39.9007 21.7026 41.4159 23.2177C42.931 24.7329 44.986 25.5841 47.1287 25.5841C49.2715 25.5841 51.3265 24.7329 52.8416 23.2177C54.3567 21.7026 55.2079 19.6476 55.2079 17.5049C55.2079 15.3621 54.3567 13.3072 52.8416 11.792C51.3265 10.2769 49.2715 9.42568 47.1287 9.42568Z"
            fill="white"
          />
        </svg>
      ),
      title: "QUẢNG CÁO ỨNG DỤNG",
      description: "Quảng cáo ứng dụng mobile trên Google Play",
    },
    {
      icon: (
        <svg className="w-[65px] h-[65px]" viewBox="0 0 65 65" fill="none">
          <path
            d="M32.317 32.3169C29.3546 32.3169 26.9309 29.8931 26.9309 26.9308C26.9309 23.9684 29.3546 21.5446 32.317 21.5446C35.2794 21.5446 37.7031 23.9684 37.7031 26.9308C37.7031 29.8931 35.2794 32.3169 32.317 32.3169Z"
            fill="white"
          />
        </svg>
      ),
      title: "CHIẾN DỊCH ĐỊA PHƯƠNG",
      description: "Quảng cáo địa phương tăng lượt ghé thăm cửa hàng",
    },
  ];

  return (
    <section
      className="relative w-full min-h-[804px] lg:flex lg:items-center lg:justify-center bg-cover bg-center py-10"
      style={{
        background: `url('https://api.builder.io/api/v1/image/assets/TEMP/9550d3250fa6be86f37cd35a658328b69c6e9146?width=2880') lightgray -11214.396px -114169.725px / 6942.114% 19563.441% no-repeat`,
      }}
    >
      <img
        src="https://api.builder.io/api/v1/image/assets/TEMP/8abbfa353b1e390712f823f0d7156728afbf2964?width=2160"
        alt="Background"
        className="absolute -left-[274px] -top-[32px] w-[1080px] h-[1920px] transform rotate-90 opacity-20"
      />

      {/* Left Side Title */}
      <div className="lg:absolute lg:left-[65px] lg:top-[107px] w-full max-w-[700px] px-6">
        <h2 className="text-white font-inter text-[32px] font-bold leading-[141%]">
          NECIAM TRIỂN KHAI ĐA DẠNG HÌNH THỨC QUẢNG CÁO
        </h2>
      </div>

      {/* Format Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mx-auto px-6 mt-8 lg:absolute lg:right-[54px] lg:top-[152px]">
        {formats.slice(0, 2).map((format, index) => (
          <div
            key={index}
            className="w-full max-w-[424px] h-[252px] rounded-[38px] bg-gradient-to-br from-[#000523] to-[#016FD3] p-8 text-white"
          >
            <div className="mb-6">{format.icon}</div>
            <h3 className="text-2xl font-black mb-4">{format.title}</h3>
            <p className="text-xl font-light">{format.description}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mx-auto px-6 mt-8 lg:absolute lg:left-[54px] lg:top-[454px]">
        {formats.slice(2).map((format, index) => (
          <div
            key={index}
            className="w-full max-w-[424px] h-[252px] rounded-[38px] bg-gradient-to-br from-[#000523] to-[#016FD3] p-8 text-white"
          >
            <div className="mb-6">{format.icon}</div>
            <h3 className="text-2xl font-black mb-4">{format.title}</h3>
            <p className="text-xl font-light">{format.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

// Contact Section
const ContactSection = () => {
  return (
    <section className="relative w-full bg-gradient-to-r from-blue-600 to-blue-800 py-10 lg:h-[419px]">
      <img
        src="https://api.builder.io/api/v1/image/assets/TEMP/4fda0ebc450f5d4b40cbb82edd2bd14d01a044ec?width=2742"
        alt="Background"
        className="absolute inset-x-6 top-[37px] h-[280px] sm:h-[345px] rounded-[45px] object-cover z-0"
      />

      {/* Title */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 text-center lg:absolute lg:left-[311px] lg:top-[76px]">
        <h2
          className="text-white text-center font-inter text-2xl sm:text-3xl md:text-4xl lg:text-[48px] font-black leading-normal"
          style={{ textShadow: "-1px 0 14.1px #11A8FF" }}
        >
          THÀNH CÔNG CỦA BẠN LÀ SỨ MỆNH CỦA CHÚNG TÔI
        </h2>
      </div>

      {/* Subtitle */}
      <div className="relative z-10 w-full max-w-3xl mx-auto px-6 mt-4 text-center lg:absolute lg:left-[354px] lg:top-[226px]">
        <p className="text-white text-center font-inter text-base sm:text-lg lg:text-[20px] font-medium">
          Hãy để NECIMATECH GROUP đồng hành và tư vấn giải pháp tối ưu cho bạn.
        </p>
      </div>

      {/* Contact Button */}
      <div className="relative z-10 w-[214px] h-[49px] mx-auto mt-6 lg:absolute lg:left-[616px] lg:top-[291px]">
        <div className="w-full h-full bg-[#0FA4FF] rounded-[24.5px] flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity">
          <span className="text-white font-inter text-[20px] font-bold mr-2">
            LIÊN HỆ NGAY
          </span>
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/474038ab1e12795a3bc31b62aa9ae1c7f5920efd?width=60"
            alt="Contact Icon"
            className="w-[30px] h-[29px]"
          />
        </div>
      </div>
    </section>
  );
};

// Process Workflow Section
const ProcessSection = () => {
  return (
    <section className="relative w-full h-[1879px] bg-white">
      <img
        src="https://api.builder.io/api/v1/image/assets/TEMP/58ccb877d22a9a61742556e3e1f0beea7a1eab02?width=2874"
        alt="Background"
        className="absolute left-0 right-0 top-[210px] w-full h-[874px] object-cover opacity-10"
      />

      {/* Title */}
      <div className="lg:absolute lg:left-[263px] lg:top-0 w-full max-w-4xl mx-auto px-6">
        <h2 className="text-[#121212] text-center font-inter text-[32px] font-bold">
          QUY TRÌNH HỢP TÁC CHUYÊN NGHIỆP, TỐI ƯU, HIỆU QUẢ
        </h2>
      </div>

      {/* Description */}
      <div className="lg:absolute lg:left-[322px] lg:top-[70px] w-full max-w-3xl mx-auto px-6 mt-6">
        <p className="text-black text-center font-inter text-[16px] font-medium">
          Chuyên nghiệp - Tối - Hiệu quả, NECIMATECH đảm bảo mỗi dự án đều được
          triển khai mạch lạc, tiết kiệm thời gian và mang lại giá trị tối đa,
          giúp khách hàng an tâm tập trung vào mục tiêu và đồng hành cùng doanh
          nghiệp bạn trong hành trình phát triển.
        </p>
      </div>

      {/* Process Steps */}
      <div className="lg:absolute lg:left-[229px] lg:top-[189px] w-[278px] h-[200px] mx-auto px-6 mt-8">
        <div className="space-y-[42px]">
          <div className="text-black font-inter text-[15px] font-medium">
            Tiếp nhận và tư vấn
          </div>
          <div className="text-black/37 font-inter text-[15px] font-medium">
            Xử lý brief và xây dựng chiến lược
          </div>
          <div className="text-black/37 font-inter text-[15px] font-medium">
            Thống nhất, ký h���p đồng và triển khai theo kế hoạch
          </div>
          <div className="text-black/37 font-inter text-[15px] font-medium">
            Giám sát và nghiệm thu
          </div>
          <div className="text-black/37 font-inter text-[15px] font-medium">
            Vận hành và hỗ trợ
          </div>
        </div>

        {/* Active indicator */}
        <div className="absolute -left-[44px] top-[10px] w-[10px] h-[10px] bg-black rounded-full"></div>
      </div>

      {/* Main Content Card */}
      <div className="lg:absolute lg:left-[553px] lg:top-[192px] w-full max-w-[706px] h-[500px] mx-auto px-6 mt-8">
        <div className="w-full h-full rounded-[28px] bg-white shadow-[2px_8px_19px_4px_rgba(0,76,153,0.66)] p-8">
          <h3 className="text-black font-inter text-[32px] font-bold mb-6">
            Ti��p nhận và tư vấn
          </h3>
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/ed58fa70abf6732033fd06743e46b051b693043d?width=1193"
            alt="Process Image"
            className="w-[597px] h-[233px] rounded-[22px] object-cover mb-6"
          />
          <p className="text-black font-inter text-[20px] font-medium leading-normal">
            Tiếp nhận yêu cầu từ khách hàng đã ký hợp đồng qua các kênh chính
            thức.
            <br />
            Tư vấn giải pháp, định hướng phương án thực hiện phù hợp mục tiêu và
            ngân sách của khách hàng.
          </p>
        </div>
      </div>
    </section>
  );
};

// FAQ Section
const FAQSection = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqs = [
    {
      question: "Ngân sách tối thiểu để quảng cáo Google Ads?",
      answer:
        "Ngân sách tối thiểu khuyến nghị cho Google Ads thường từ 5-10 triệu VNĐ/tháng để có thể thu thập đủ dữ liệu và tối ưu hiệu quả.",
    },
    {
      question: "Điều kiện để chạy Google Ads là gì?",
      answer:
        "Bạn cần có website hoạt động tốt, tuân th�� chính sách của Google, và có sản phẩm/dịch vụ hợp pháp.",
    },
    {
      question: "Sản phẩm nào có thể chạy Google Ads?",
      answer:
        "Hầu hết các sản phẩm và dịch vụ hợp pháp đều có thể chạy Google Ads, trừ những ngành bị hạn chế như thuốc lá, rượu bia, cờ bạc.",
    },
  ];

  return (
    <section className="relative w-full min-h-[676px] bg-[rgba(242,242,242,0.70)]">
      <div className="lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:top-[38px] w-full max-w-4xl px-6 text-center">
        <h2 className="text-[#056CD3] text-center font-inter text-[48px] font-bold">
          CÂU HỎI THƯỜNG GẶP
        </h2>
      </div>

      <div className="space-y-8 w-full max-w-3xl px-6 mx-auto mt-8 lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:top-[220px]">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="w-full h-[94px] rounded-[32px] bg-white shadow-[0_4px_7.1px_4px_rgba(0,0,0,0.25)] flex items-center justify-between px-8 cursor-pointer"
            onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
          >
            <span className="text-black font-inter text-[20px] font-medium">
              {faq.question}
            </span>
            <svg
              className={`w-[31px] h-[31px] transition-transform ${openFAQ === index ? "rotate-180" : ""}`}
              viewBox="0 0 31 31"
              fill="none"
            >
              <path
                d="M7.78586 10.8166L14.0469 21.6608C14.8461 23.0461 16.1539 23.0461 16.9531 21.6608L23.2142 10.8156C24.0144 9.43033 23.3595 8.29883 21.761 8.29883H9.23899C7.64055 8.29883 6.98567 9.4313 7.78586 10.8166Z"
                fill="#7E7E7E"
              />
            </svg>
          </div>
        ))}
      </div>
    </section>
  );
};

// Contact Form Section
const ContactFormSection = () => {
  return (
    <section className="relative w-full min-h-[1367px]">
      {/* Top Section */}
      <div className="w-full h-[441px] bg-gradient-to-br from-[#22D1FF] via-[#0067F3] to-[#001846] flex flex-col items-center justify-center text-center text-white">
        <h2 className="font-inter text-[48px] font-bold mb-8">
          NHẬN TƯ VẤN NGAY
        </h2>
        <p className="font-inter text-[24px] font-medium max-w-3xl">
          NECIMATECH GROUP sẵn sàng cung cấp giải pháp phù hợp nhất theo nhu cầu
          của bạn.
        </p>
      </div>

      {/* Form Section */}
      <div className="w-full max-w-[830px] h-auto mx-auto px-6 mt-10 lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:top-[308px] lg:h-[657px]">
        <div className="w-full h-full rounded-[20px] bg-white shadow-[4px_12px_104.8px_50px_rgba(0,0,0,0.09)] p-16">
          <div className="grid grid-cols-2 gap-8 mb-8">
            <div>
              <label className="block text-black font-inter text-[24px] font-medium mb-4">
                Họ v�� tên
              </label>
              <input
                type="text"
                placeholder="Họ và tên của bạn"
                className="w-full h-[50px] rounded-[10px] border border-[#8F8F8F] bg-[#F5F5F5] px-4 text-black/56 font-inter text-[20px]"
              />
            </div>
            <div>
              <label className="block text-black font-inter text-[24px] font-medium mb-4">
                Đơn vị
              </label>
              <input
                type="text"
                placeholder="Đơn vị"
                className="w-full h-[50px] rounded-[10px] border border-[#8F8F8F] bg-[#F5F5F5] px-4 text-black/56 font-inter text-[20px]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 mb-8">
            <div>
              <label className="block text-black font-inter text-[24px] font-medium mb-4">
                Số điện thoại
              </label>
              <input
                type="tel"
                placeholder="Số điện thoại của bạn"
                className="w-full h-[50px] rounded-[10px] border border-[#8F8F8F] bg-[#F5F5F5] px-4 text-black/56 font-inter text-[20px]"
              />
            </div>
            <div>
              <label className="block text-black font-inter text-[24px] font-medium mb-4">
                Email
              </label>
              <input
                type="email"
                placeholder="Email của bạn"
                className="w-full h-[50px] rounded-[10px] border border-[#8F8F8F] bg-[#F5F5F5] px-4 text-black/56 font-inter text-[20px]"
              />
            </div>
          </div>

          <div className="mb-8">
            <label className="block text-black font-inter text-[24px] font-medium mb-4">
              Yêu cầu khác
            </label>
            <textarea
              placeholder="Yêu cầu"
              rows={6}
              className="w-full rounded-[10px] border border-[#8F8F8F] bg-[#F5F5F5] p-4 text-black/56 font-inter text-[20px] resize-none"
            />
          </div>

          <div className="flex justify-center">
            <button className="w-[218px] h-[70px] rounded-[10px] bg-[#056CD3] text-white font-inter text-[24px] font-bold hover:opacity-90 transition-opacity">
              GỬI YÊU CẦU
            </button>
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="w-full h-auto py-6 bg-gradient-to-r from-[#22D1FF] via-[#0067F3] to-[#001846] flex flex-col md:flex-row items-center justify-between gap-4 px-6 md:px-16 lg:absolute lg:left-0 lg:right-0 lg:top-[1164px] lg:h-[191px]">
        <div className="text-white font-inter text-[32px] font-bold max-w-2xl">
          Đăng ký nhận bản tin của chúng tôi để nhận thông tin cập nh���t, tin
          tức, hiểu biết hoặc khuyến mãi.
        </div>
        <div className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-[476px] h-[54px] rounded-[10px] bg-white px-4 text-black/56 font-inter text-[20px]"
          />
          <button className="w-[476px] h-[54px] rounded-[10px] bg-[#013D94] text-white font-inter text-[20px] font-medium hover:opacity-90 transition-opacity">
            Sign up
          </button>
        </div>
      </div>
    </section>
  );
};

// Main Component
export default function GoogleAds() {
  return (
    <div className="min-h-screen">
      <GoogleAdsHero />
      <PartnersSection />
      <BenefitsSection />
      <PrivilegesSection />
      <AdvantagesSection />
      <StrategySection />
      <DiverseFormatsSection />
      <ContactSection />
      <ProcessSection />
      <FAQSection />
      <ContactFormSection />
      <Footer />
    </div>
  );
}

import React from "react";

const partners = [
  {
    id: 1,
    image:
      "https://api.builder.io/api/v1/image/assets/TEMP/b05ec2e4a96451c56878457530a5bcfb35eba359?width=278",
  },
  {
    id: 2,
    image:
      "https://api.builder.io/api/v1/image/assets/TEMP/ccd8912b26c3c4d873db5bae2f1e7396d826aed3?width=219",
  },
  {
    id: 3,
    image:
      "https://api.builder.io/api/v1/image/assets/TEMP/77f65b2e6d8e918413fd1ff7d5241be624f7abe4?width=309",
  },
  {
    id: 4,
    image:
      "https://api.builder.io/api/v1/image/assets/TEMP/b5243288bdd9d44c2927209ce2a7e0e35c9d8b51?width=449",
  },
  {
    id: 5,
    image:
      "https://api.builder.io/api/v1/image/assets/TEMP/0bacec0f84e77b3aace30b97f923f18e1128444b?width=449",
  },
  {
    id: 6,
    image:
      "https://api.builder.io/api/v1/image/assets/TEMP/0163f7644c088c3d68111933bec5fea9e72b7d35?width=237",
  },
];

export default function Partners() {
  return (
<section className="py-10 mt-10 mb-10 bg-gray-100">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-black mb-6">
            ĐỐI TÁC CHIẾN LƯỢC
          </h2>
          <p className="text-lg lg:text-xl text-black leading-relaxed max-w-4xl mx-auto mb-8">
            Là đối tác chiến lược của nhiều doanh nghiệp và đơn vị truyền thông
            hàng đầu, NECIMATECH GROUP luôn sẵn sàng đồng hành, mang đến giải
            pháp toàn diện và hỗ trợ khách hàng tối đa để cùng kiến tạo thành
            công bền vững
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-12">
          {partners.map((partner) => (
            <div
              key={partner.id}
              className="bg-white rounded-lg p-4 h-16 lg:h-20 flex items-center justify-center shadow-sm hover:shadow-md transition-shadow"
            >
              <img
                src={partner.image}
                alt={`Partner ${partner.id}`}
className="max-w-full max-h-full object-contain transition-all"
              />
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <button className="bg-blue-600 text-white text-lg font-semibold px-8 py-3 rounded-2xl hover:bg-blue-700 transition-colors">
            TÌM HIỂU THÊM
          </button>
        </div>
      </div>
    </section>
  );
}

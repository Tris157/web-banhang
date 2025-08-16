import React from 'react';
import { Check, Star, Zap } from 'lucide-react';

const Pricing = () => {
  const pricingData = [
    {
      category: 'Bánh Chưng Truyền Thống',
      popular: true,
      items: [
        { size: 'Nhỏ (400g)', price: '45,000', originalPrice: '50,000', description: '1-2 người ăn' },
        { size: 'Vừa (600g)', price: '65,000', originalPrice: '75,000', description: '3-4 người ăn' },
        { size: 'Lớn (800g)', price: '85,000', originalPrice: '95,000', description: '5-6 người ăn' },
      ],
      features: ['Gạo tẻ hạt dài cao cấp', 'Đậu xanh cát Hưng Yên', 'Thịt ba chỉ tươi ngon', 'Lá dong tự nhiên'],
      image: 'https://images.pexels.com/photos/5745879/pexels-photo-5745879.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      category: 'Bánh Tét Miền Tây',
      popular: false,
      items: [
        { size: 'Nhỏ (300g)', price: '35,000', originalPrice: '40,000', description: '1-2 người ăn' },
        { size: 'Vừa (500g)', price: '55,000', originalPrice: '65,000', description: '3-4 người ăn' },
        { size: 'Lớn (700g)', price: '75,000', originalPrice: '85,000', description: '4-5 người ăn' },
      ],
      features: ['Gạo tẻ Jasmine thơm dẻo', 'Đậu xanh nguyên chất', 'Thịt heo sạch', 'Lá chuối tươi xanh'],
      image: 'https://images.pexels.com/photos/7625056/pexels-photo-7625056.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      category: 'Củ Kiệu Chua Ngọt',
      popular: false,
      items: [
        { size: 'Hộp 200g', price: '25,000', originalPrice: '30,000', description: 'Dùng thử' },
        { size: 'Hộp 500g', price: '55,000', originalPrice: '65,000', description: 'Gia đình nhỏ' },
        { size: 'Hộp 1kg', price: '95,000', originalPrice: '110,000', description: 'Gia đình lớn' },
      ],
      features: ['Củ kiệu tươi ngon', 'Không chất bảo quản', 'Công thức gia truyền', 'Đóng hộp tiện lợi'],
      image: 'https://images.pexels.com/photos/4110251/pexels-photo-4110251.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  const contactZalo = () => {
    window.open('https://zalo.me/your-zalo-id', '_blank');
  };

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-medium mb-4">
            <Star className="w-4 h-4 mr-2" />
            Bảng giá ưu đãi
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Giá cả
            <span className="text-orange-500 block">hợp lý</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Giá cả minh bạch, chất lượng đảm bảo. Đặt hàng ngay để nhận ưu đãi đặc biệt!
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8">
          {pricingData.map((category, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-2xl shadow-xl border transition-all duration-300 hover:shadow-2xl ${
                category.popular ? 'border-orange-300 scale-105' : 'border-gray-200'
              }`}
            >
              {category.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-orange-500 text-white px-6 py-2 rounded-full text-sm font-medium flex items-center space-x-1">
                    <Zap className="w-4 h-4" />
                    <span>Bán chạy nhất</span>
                  </div>
                </div>
              )}

              <div className="p-8">
                {/* Category Header */}
                <div className="text-center mb-6">
                  <img
                    src={category.image}
                    alt={category.category}
                    className="w-20 h-20 object-cover rounded-full mx-auto mb-4 shadow-lg"
                  />
                  <h3 className="text-2xl font-bold text-gray-900">{category.category}</h3>
                </div>

                {/* Pricing Items */}
                <div className="space-y-4 mb-6">
                  {category.items.map((item, itemIndex) => (
                    <div
                      key={itemIndex}
                      className={`p-4 rounded-lg border-2 ${
                        itemIndex === 1 ? 'border-green-300 bg-green-50' : 'border-gray-200'
                      }`}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <div>
                          <h4 className="font-semibold text-gray-900">{item.size}</h4>
                          <p className="text-sm text-gray-600">{item.description}</p>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center space-x-2">
                            <span className="text-sm text-gray-400 line-through">
                              {item.originalPrice}đ
                            </span>
                            <span className="text-xl font-bold text-green-600">
                              {item.price}đ
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Features */}
                <div className="space-y-3 mb-8">
                  <h4 className="font-semibold text-gray-900">Đặc điểm:</h4>
                  {category.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2">
                      <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <span className="text-gray-600 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <button
                  onClick={contactZalo}
                  className={`w-full py-3 rounded-xl font-semibold transition-colors ${
                    category.popular
                      ? 'bg-orange-500 hover:bg-orange-600 text-white'
                      : 'bg-green-600 hover:bg-green-700 text-white'
                  }`}
                >
                  Đặt hàng ngay
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-green-50 to-orange-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ưu đãi đặc biệt cho đơn hàng lớn
            </h3>
            <p className="text-gray-600 mb-6">
              Giảm 10% cho đơn hàng từ 500,000đ • Giảm 15% cho đơn hàng từ 1,000,000đ
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={contactZalo}
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl font-semibold transition-colors"
              >
                Liên hệ để được tư vấn
              </button>
              <a
                href="tel:0123456789"
                className="border-2 border-green-600 text-green-600 hover:bg-green-50 px-8 py-3 rounded-xl font-semibold transition-colors"
              >
                Gọi ngay: 0123.456.789
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
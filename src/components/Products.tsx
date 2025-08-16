import React, { useState } from 'react';
import { Star, Heart, ShoppingCart } from 'lucide-react';

const Products = () => {
  const [selectedProduct, setSelectedProduct] = useState(0);

  const products = [
    {
      id: 1,
      name: 'Bánh Chưng Truyền Thống',
      description: 'Bánh chưng được gói từ lá dong tươi, nhân đậu xanh, thịt ba chỉ thơm ngon, nấu trong 12-15 tiếng.',
      features: [
        'Gạo tẻ hạt dài cao cấp',
        'Đậu xanh cát Hưng Yên',
        'Thịt ba chỉ tươi ngon',
        'Lá dong tự nhiên'
      ],
      image: 'https://images.pexels.com/photos/5745879/pexels-photo-5745879.jpeg?auto=compress&cs=tinysrgb&w=600',
      rating: 4.9,
      reviews: 156,
      sizes: ['Nhỏ (400g)', 'Vừa (600g)', 'Lớn (800g)']
    },
    {
      id: 2,
      name: 'Bánh Tét Miền Tây',
      description: 'Bánh tét cuộn tròn đặc trưng miền Tây, nhân đậu xanh và thịt ba chỉ, gói trong lá chuối.',
      features: [
        'Gạo tẻ Jasmine thơm dẻo',
        'Đậu xanh nguyên chất',
        'Thịt heo sạch',
        'Lá chuối tươi xanh'
      ],
      image: 'https://images.pexels.com/photos/7625056/pexels-photo-7625056.jpeg?auto=compress&cs=tinysrgb&w=600',
      rating: 4.8,
      reviews: 124,
      sizes: ['Nhỏ (300g)', 'Vừa (500g)', 'Lớn (700g)']
    },
    {
      id: 3,
      name: 'Củ Kiệu Chua Ngọt',
      description: 'Củ kiệu ngâm chua ngọt theo công thức truyền thống, giòn tan, vị chua ngọt hài hòa.',
      features: [
        'Củ kiệu tươi ngon',
        'Không chất bảo quản',
        'Công thức gia truyền',
        'Đóng hộp tiện lợi'
      ],
      image: 'https://images.pexels.com/photos/4110251/pexels-photo-4110251.jpeg?auto=compress&cs=tinysrgb&w=600',
      rating: 4.7,
      reviews: 89,
      sizes: ['Hộp 200g', 'Hộp 500g', 'Hộp 1kg']
    }
  ];

  const contactZalo = () => {
    window.open('https://zalo.me/your-zalo-id', '_blank');
  };

  return (
    <section id="products" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-4">
            Sản phẩm đặc sản
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Khám phá hương vị
            <span className="text-green-600 block">truyền thống</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Những sản phẩm đặc sản được chế biến tỉ mỉ, giữ nguyên hương vị truyền thống của ẩm thực Việt Nam
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {products.map((product, index) => (
            <div
              key={product.id}
              className={`bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 transform hover:scale-105 cursor-pointer ${
                selectedProduct === index ? 'ring-4 ring-green-300' : ''
              }`}
              onClick={() => setSelectedProduct(index)}
            >
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg">
                  <Heart className="w-5 h-5 text-gray-400 hover:text-red-500 transition-colors cursor-pointer" />
                </div>
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-medium">{product.rating}</span>
                  <span className="text-sm text-gray-600">({product.reviews})</span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{product.name}</h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{product.description}</p>

                <div className="space-y-2 mb-6">
                  <h4 className="font-semibold text-gray-900">Đặc điểm nổi bật:</h4>
                  <ul className="space-y-1">
                    {product.features.slice(0, 2).map((feature, idx) => (
                      <li key={idx} className="text-sm text-gray-600 flex items-center">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600">
                    {product.sizes.length} kích cỡ
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      contactZalo();
                    }}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Đặt hàng</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Selected Product Detail */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src={products[selectedProduct].image}
                alt={products[selectedProduct].name}
                className="w-full h-96 object-cover rounded-xl shadow-lg"
              />
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  {products[selectedProduct].name}
                </h3>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < Math.floor(products[selectedProduct].rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-lg font-medium">{products[selectedProduct].rating}</span>
                  <span className="text-gray-600">({products[selectedProduct].reviews} đánh giá)</span>
                </div>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {products[selectedProduct].description}
                </p>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-gray-900 mb-4">Đặc điểm nổi bật:</h4>
                <div className="grid grid-cols-2 gap-3">
                  {products[selectedProduct].features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-gray-900 mb-4">Kích cỡ có sẵn:</h4>
                <div className="flex flex-wrap gap-3">
                  {products[selectedProduct].sizes.map((size, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-green-100 text-green-700 rounded-lg font-medium"
                    >
                      {size}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex space-x-4 pt-6">
                <button
                  onClick={contactZalo}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-semibold transition-colors flex items-center justify-center space-x-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>Đặt hàng ngay</span>
                </button>
                <button className="px-8 py-4 border-2 border-green-600 text-green-600 hover:bg-green-50 rounded-xl font-semibold transition-colors">
                  Xem bảng giá
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;
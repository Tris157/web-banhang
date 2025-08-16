import React from 'react';
import { ArrowRight, Star, Shield, Truck } from 'lucide-react';

const Hero = () => {
  const scrollToProducts = () => {
    const element = document.getElementById('products');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative pt-32 pb-16 bg-gradient-to-br from-green-50 to-orange-50 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-green-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-orange-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse delay-1000"></div>
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                <Star className="w-4 h-4 mr-2" />
                Thương hiệu uy tín từ 2020
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Hương vị
                <span className="text-green-600 block">truyền thống</span>
                <span className="text-orange-500">Việt Nam</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-lg">
                Bánh chưng, bánh tét, củ kiệu thơm ngon được làm từ nguyên liệu tự nhiên, 
                giữ trọn hương vị đậm đà của quê hương.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={scrollToProducts}
                className="group bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full text-lg font-medium transition-all transform hover:scale-105 flex items-center justify-center"
              >
                Khám phá sản phẩm
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="https://zalo.me/your-zalo-id"
                target="_blank"
                rel="noopener noreferrer"
                className="group border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white px-8 py-4 rounded-full text-lg font-medium transition-all transform hover:scale-105 flex items-center justify-center"
              >
                Liên hệ Zalo
              </a>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <p className="text-sm font-medium text-gray-700">Chất lượng đảm bảo</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Star className="w-6 h-6 text-orange-500" />
                </div>
                <p className="text-sm font-medium text-gray-700">Hương vị truyền thống</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Truck className="w-6 h-6 text-blue-600" />
                </div>
                <p className="text-sm font-medium text-gray-700">Giao hàng toàn quốc</p>
              </div>
            </div>
          </div>

          {/* Right content - Hero image */}
          <div className="relative">
            <div className="relative z-10">
              <img
                src="https://images.pexels.com/photos/5745879/pexels-photo-5745879.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Bánh chưng truyền thống Vinacake"
                className="w-full h-96 lg:h-[500px] object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center space-x-4">
                  <div>
                    <p className="text-2xl font-bold text-gray-900">1000+</p>
                    <p className="text-sm text-gray-600">Khách hàng hài lòng</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Background decoration */}
            <div className="absolute top-8 right-8 w-64 h-64 bg-gradient-to-br from-green-200 to-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-30"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
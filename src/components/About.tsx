import React from 'react';
import { Award, Users, Leaf, Heart } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Award, label: 'Năm kinh nghiệm', value: '5+' },
    { icon: Users, label: 'Khách hàng tin tưởng', value: '1000+' },
    { icon: Leaf, label: 'Nguyên liệu tự nhiên', value: '100%' },
    { icon: Heart, label: 'Đánh giá tích cực', value: '98%' },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content - Images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.pexels.com/photos/4110251/pexels-photo-4110251.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Quy trình làm bánh chưng"
                className="w-full h-48 object-cover rounded-lg shadow-lg"
              />
              <img
                src="https://images.pexels.com/photos/6419712/pexels-photo-6419712.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Nguyên liệu làm bánh"
                className="w-full h-48 object-cover rounded-lg shadow-lg mt-8"
              />
              <img
                src="https://images.pexels.com/photos/7625056/pexels-photo-7625056.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Bánh tét truyền thống"
                className="w-full h-48 object-cover rounded-lg shadow-lg -mt-8"
              />
              <img
                src="https://images.pexels.com/photos/4110266/pexels-photo-4110266.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Đóng gói sản phẩm"
                className="w-full h-48 object-cover rounded-lg shadow-lg"
              />
            </div>
            <div className="absolute -top-4 -left-4 w-72 h-72 bg-green-100 rounded-full mix-blend-multiply filter blur-xl opacity-40"></div>
          </div>

          {/* Right content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                Về Vinacake
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
                Giữ gìn hương vị
                <span className="text-green-600 block">truyền thống</span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Vinacake được thành lập với sứ mệnh bảo tồn và phát triển những món ăn truyền thống 
                của Việt Nam. Chúng tôi tự hào mang đến cho khách hàng những sản phẩm bánh chưng, 
                bánh tét, củ kiệu được chế biến từ nguyên liệu tự nhiên, giữ nguyên hương vị đặc trưng 
                của quê hương.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Leaf className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Nguyên liệu tự nhiên</h3>
                  <p className="text-gray-600">
                    Chọn lựa những nguyên liệu tốt nhất từ các vùng nông nghiệp sạch, đảm bảo an toàn thực phẩm.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Heart className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Làm bằng tình yêu</h3>
                  <p className="text-gray-600">
                    Mỗi sản phẩm được chế biến tỉ mỉ, cẩn thận với tình yêu và sự tận tâm của đội ngũ thợ làm bánh.
                  </p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <stat.icon className="w-6 h-6 text-green-600" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
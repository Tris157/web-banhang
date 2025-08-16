import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, MessageCircle } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Trang chủ', href: '#home' },
    { name: 'Giới thiệu', href: '#about' },
    { name: 'Sản phẩm', href: '#products' },
    { name: 'Bảng giá', href: '#pricing' },
    { name: 'Liên hệ', href: '#contact' }
  ];

  const products = [
    'Bánh Chưng Truyền Thống',
    'Bánh Tét Miền Tây',
    'Củ Kiệu Chua Ngọt',
    'Combo Tết Truyền Thống'
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">V</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold">Vinacake</h3>
                <p className="text-gray-400 text-sm">Truyền thống Việt Nam</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Vinacake tự hào mang đến những sản phẩm bánh chưng, bánh tét, củ kiệu truyền thống 
              với hương vị đậm đà của quê hương Việt Nam.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com/vinacake"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center justify-center transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com/vinacake"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-pink-600 hover:bg-pink-700 rounded-lg flex items-center justify-center transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://zalo.me/your-zalo-id"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-blue-500 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Liên kết nhanh</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Sản phẩm</h4>
            <ul className="space-y-3">
              {products.map((product, index) => (
                <li key={index}>
                  <span className="text-gray-300 hover:text-white transition-colors cursor-pointer">
                    {product}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Thông tin liên hệ</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-gray-300">123 Đường ABC, Quận 1</p>
                  <p className="text-gray-300">TP. Hồ Chí Minh</p>
                </div>
              </div>
              <a
                href="tel:0123456789"
                className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors"
              >
                <Phone className="w-5 h-5 text-green-400 flex-shrink-0" />
                <span>0123.456.789</span>
              </a>
              <a
                href="mailto:info@vinacake.com"
                className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors"
              >
                <Mail className="w-5 h-5 text-green-400 flex-shrink-0" />
                <span>info@vinacake.com</span>
              </a>
            </div>

            {/* CTA */}
            <div className="mt-6 p-4 bg-green-600 rounded-lg">
              <p className="text-sm font-medium mb-2">Đặt hàng ngay!</p>
              <a
                href="https://zalo.me/your-zalo-id"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-green-100 hover:text-white transition-colors"
              >
                Chat với chúng tôi qua Zalo →
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {currentYear} Vinacake. Tất cả quyền được bảo lưu.
            </p>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <span>Chính sách bảo mật</span>
              <span>•</span>
              <span>Điều khoản dịch vụ</span>
              <span>•</span>
              <span>Hỗ trợ khách hàng</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
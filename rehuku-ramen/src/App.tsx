import { motion } from 'motion/react';
import { Phone, MapPin, Clock, Menu as MenuIcon, X, Instagram, Facebook, Twitter } from 'lucide-react';
import { useState } from 'react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const menuItems = [
    { name: '特製醤油ラーメン', price: '¥980', desc: '鶏ガラと魚介のWスープ、秘伝の醤油ダレ。', recommended: true },
    { name: '濃厚味噌ラーメン', price: '¥1,050', desc: '北海道産味噌を3種ブレンドした濃厚な一杯。', recommended: false },
    { name: '塩ラーメン', price: '¥950', desc: '透き通るスープ、沖縄の塩を使用。', recommended: false },
    { name: 'つけ麺', price: '¥1,100', desc: '全粒粉入りの太麺と濃厚魚介豚骨スープ。', recommended: false },
    { name: '手作り餃子 (5個)', price: '¥450', desc: '肉汁たっぷり、皮はパリパリ。', recommended: false },
    { name: 'チャーシュー丼', price: '¥350', desc: '自家製チャーシューを炙って乗せました。', recommended: false },
  ];

  return (
    <div className="min-h-screen bg-stone-50 text-stone-800 font-sans selection:bg-red-700 selection:text-white">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-stone-900/95 text-stone-100 backdrop-blur-sm border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex-shrink-0">
              <span className="font-serif text-3xl font-bold tracking-wider text-red-600">Rehuku</span>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a href="#home" className="hover:text-red-500 transition-colors px-3 py-2 rounded-md text-sm font-medium">ホーム</a>
                <a href="#menu" className="hover:text-red-500 transition-colors px-3 py-2 rounded-md text-sm font-medium">お品書き</a>
                <a href="#about" className="hover:text-red-500 transition-colors px-3 py-2 rounded-md text-sm font-medium">こだわり</a>
                <a href="#access" className="hover:text-red-500 transition-colors px-3 py-2 rounded-md text-sm font-medium">店舗情報</a>
              </div>
            </div>
            <div className="md:hidden">
              <button
                onClick={toggleMenu}
                className="inline-flex items-center justify-center p-2 rounded-md text-stone-400 hover:text-white hover:bg-stone-800 focus:outline-none"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-stone-900 border-b border-stone-800"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <a href="#home" onClick={toggleMenu} className="block hover:bg-stone-800 hover:text-red-500 px-3 py-2 rounded-md text-base font-medium">ホーム</a>
              <a href="#menu" onClick={toggleMenu} className="block hover:bg-stone-800 hover:text-red-500 px-3 py-2 rounded-md text-base font-medium">お品書き</a>
              <a href="#about" onClick={toggleMenu} className="block hover:bg-stone-800 hover:text-red-500 px-3 py-2 rounded-md text-base font-medium">こだわり</a>
              <a href="#access" onClick={toggleMenu} className="block hover:bg-stone-800 hover:text-red-500 px-3 py-2 rounded-md text-base font-medium">店舗情報</a>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/ramen1/1920/1080?blur=2" 
            alt="Ramen Background" 
            className="w-full h-full object-cover brightness-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-stone-900"></div>
        </div>
        
        <div className="relative z-10 text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-xl md:text-2xl text-red-500 font-bold tracking-[0.2em] mb-4">至高の一杯</h2>
            <h1 className="text-6xl md:text-8xl font-serif font-black text-white mb-6 tracking-tight">
              麺屋 <span className="text-red-600">Rehuku</span>
            </h1>
            <p className="text-stone-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
              伝統の技と革新の味。<br/>
              心まで温まる、こだわりのラーメンをお届けします。
            </p>
            <a 
              href="#menu" 
              className="inline-block bg-red-700 hover:bg-red-800 text-white font-bold py-4 px-10 rounded-full transition-all transform hover:scale-105 shadow-lg hover:shadow-red-900/50"
            >
              お品書きを見る
            </a>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img 
                src="https://picsum.photos/seed/ramen_chef/800/1000" 
                alt="Chef making ramen" 
                className="rounded-2xl shadow-2xl w-full h-[600px] object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-red-600 font-bold tracking-widest uppercase mb-2">こだわり</h3>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-8">
                一杯に込めた<br/>職人の魂
              </h2>
              <div className="space-y-6 text-stone-600 text-lg leading-relaxed">
                <p>
                  Rehukuのスープは、厳選された国産鶏ガラと数種類の香味野菜を
                  10時間以上じっくりと煮込んで作られます。
                  化学調味料に頼らず、素材本来の旨味を最大限に引き出しました。
                </p>
                <p>
                  麺は、スープとの絡みを計算し尽くした特注の熟成麺。
                  小麦の香りが鼻に抜け、噛むほどに甘みが広がります。
                </p>
                <p>
                  「ただ美味しいだけでなく、記憶に残る一杯を」
                  そんな想いで、今日も厨房に立ち続けています。
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-24 bg-stone-900 text-stone-100 relative">
        <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-stone-100 to-transparent opacity-10"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">お品書き</h2>
            <div className="w-24 h-1 bg-red-600 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
            {menuItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative group"
              >
                <div className="flex justify-between items-baseline border-b border-stone-700 pb-2 mb-2">
                  <h3 className="text-xl font-bold group-hover:text-red-500 transition-colors">
                    {item.name}
                    {item.recommended && <span className="ml-3 text-xs bg-red-600 text-white px-2 py-1 rounded-full align-middle">おすすめ</span>}
                  </h3>
                  <span className="text-xl font-mono text-stone-400">{item.price}</span>
                </div>
                <p className="text-stone-400 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <p className="text-stone-500 text-sm">※価格は全て税込表示です。季節によりメニューが変更になる場合がございます。</p>
          </div>
        </div>
      </section>

      {/* Info/Access Section */}
      <section id="access" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-stone-50 rounded-3xl shadow-xl overflow-hidden border border-stone-200">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-10 md:p-16 space-y-10">
                <div>
                  <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-8">店舗情報</h2>
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <MapPin className="w-6 h-6 text-red-600 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-bold text-stone-900 mb-1">住所</h4>
                        <p className="text-stone-600">〒960-xxxx<br/>福島県福島市... (架空の住所)</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <Phone className="w-6 h-6 text-red-600 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-bold text-stone-900 mb-1">電話番号</h4>
                        <p className="text-stone-600 text-lg font-mono">024-367-9989</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <Clock className="w-6 h-6 text-red-600 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-bold text-stone-900 mb-1">営業時間</h4>
                        <p className="text-stone-600">
                          昼の部: 11:00 - 15:00 (L.O. 14:30)<br/>
                          夜の部: 17:30 - 22:00 (L.O. 21:30)<br/>
                          <span className="text-red-500 text-sm mt-1 block">定休日: 水曜日</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-stone-200">
                  <h4 className="font-bold text-stone-900 mb-4">SNSで最新情報をチェック</h4>
                  <div className="flex space-x-4">
                    <a href="#" className="w-10 h-10 bg-stone-200 rounded-full flex items-center justify-center text-stone-600 hover:bg-red-600 hover:text-white transition-colors">
                      <Instagram className="w-5 h-5" />
                    </a>
                    <a href="#" className="w-10 h-10 bg-stone-200 rounded-full flex items-center justify-center text-stone-600 hover:bg-blue-600 hover:text-white transition-colors">
                      <Facebook className="w-5 h-5" />
                    </a>
                    <a href="#" className="w-10 h-10 bg-stone-200 rounded-full flex items-center justify-center text-stone-600 hover:bg-sky-500 hover:text-white transition-colors">
                      <Twitter className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="h-full min-h-[400px] bg-stone-200 relative">
                {/* Placeholder for map */}
                <img 
                  src="https://picsum.photos/seed/map/800/800?grayscale" 
                  alt="Map Location" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                  <span className="bg-white/90 backdrop-blur px-6 py-3 rounded-lg shadow-lg font-bold text-stone-800">
                    Google Maps を表示
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-950 text-stone-400 py-12 border-t border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <span className="text-2xl font-serif font-bold text-white">Rehuku</span>
            <p className="text-xs mt-2">© 2024 Rehuku Ramen. All rights reserved.</p>
          </div>
          <div className="flex space-x-8 text-sm">
            <a href="#" className="hover:text-white transition-colors">プライバシーポリシー</a>
            <a href="#" className="hover:text-white transition-colors">特定商取引法に基づく表記</a>
            <a href="#" className="hover:text-white transition-colors">お問い合わせ</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

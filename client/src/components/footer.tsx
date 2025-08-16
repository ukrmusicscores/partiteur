import { Music, Facebook, Youtube, Instagram, Mail } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Footer() {
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement newsletter signup
  };

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="text-2xl font-bold text-purple-400 mb-4">
              <Music className="inline-block mr-2" size={24} />
              UkrChoralScores
            </div>
            <p className="text-gray-400 mb-4">
              Ваше джерело українських хорових партитур та музичних ресурсів.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-purple-400 p-0">
                <Facebook size={20} />
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-purple-400 p-0">
                <Youtube size={20} />
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-purple-400 p-0">
                <Instagram size={20} />
              </Button>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Каталог</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/scores?category=folk" className="hover:text-purple-400 transition-colors">
                  Народні пісні
                </Link>
              </li>
              <li>
                <Link href="/scores?category=composers" className="hover:text-purple-400 transition-colors">
                  Українські композитори
                </Link>
              </li>
              <li>
                <Link href="/scores?category=spiritual" className="hover:text-purple-400 transition-colors">
                  Духовні пісні
                </Link>
              </li>
              <li>
                <Link href="/scores" className="hover:text-purple-400 transition-colors">
                  Новинки
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Ресурси</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/news" className="hover:text-purple-400 transition-colors">
                  Новини
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition-colors">
                  Відео-уроки
                </a>
              </li>
              <li>
                <Link href="/shop" className="hover:text-purple-400 transition-colors">
                  Магазин
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition-colors">
                  Підтримка
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Підписка на новини</h3>
            <p className="text-gray-400 mb-4">Отримуйте останні новини та оновлення</p>
            <form onSubmit={handleNewsletterSubmit} className="flex">
              <Input
                type="email"
                placeholder="Ваш email"
                className="flex-1 bg-gray-800 border-gray-700 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <Button type="submit" className="ml-2 bg-purple-600 hover:bg-purple-700">
                <Mail size={16} />
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 UkrChoralScores. Всі права захищені.</p>
        </div>
      </div>
    </footer>
  );
}

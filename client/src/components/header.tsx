import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Search, Menu, Music, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
// Removed dropdown menu import as we're using custom hover dropdown

interface HeaderProps {
  onSearch?: (query: string) => void;
}

export default function Header({ onSearch }: HeaderProps) {
  const [location] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      if (onSearch) {
        onSearch(searchQuery.trim());
      } else {
        // Якщо onSearch не передано, перенаправляємо на сторінку пошуку
        window.location.href = `/scores?search=${encodeURIComponent(searchQuery.trim())}`;
      }
    }
  };

  const isActive = (path: string) => {
    return location === path || (path !== "/" && location.startsWith(path));
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <div className="text-2xl font-bold text-purple-600 hover:text-purple-700 transition-colors">
              <Music className="inline-block mr-2" size={28} />
              UkrChoralScores
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link 
              href="/" 
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                isActive("/") 
                  ? "text-purple-600" 
                  : "text-gray-700 hover:text-purple-600"
              }`}
            >
              Головна
            </Link>
            
            <div className="relative group">
              <Button 
                variant="ghost" 
                className={`px-3 py-2 text-sm font-medium transition-colors flex items-center ${
                  isActive("/scores") 
                    ? "text-purple-600" 
                    : "text-gray-700 hover:text-purple-600"
                }`}
              >
                Ноти
                <ChevronDown className="ml-1 h-4 w-4 transition-transform group-hover:rotate-180" />
              </Button>
              
              <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="py-2">
                  <Link 
                    href="/scores?category=folk" 
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-colors"
                  >
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                      Народні пісні
                    </div>
                  </Link>
                  <Link 
                    href="/scores?category=composers" 
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-colors"
                  >
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                      Автори
                    </div>
                  </Link>
                  <Link 
                    href="/scores?category=spiritual" 
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-colors"
                  >
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                      Духовні пісні
                    </div>
                  </Link>
                </div>
              </div>
            </div>
            
            <Link 
              href="/news" 
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                isActive("/news") 
                  ? "text-purple-600" 
                  : "text-gray-700 hover:text-purple-600"
              }`}
            >
              Новини
            </Link>
            
            <Link 
              href="/shop" 
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                isActive("/shop") 
                  ? "text-purple-600" 
                  : "text-gray-700 hover:text-purple-600"
              }`}
            >
              Магазин
            </Link>
          </nav>

          {/* Search */}
          <div className="flex items-center space-x-4">
            <form onSubmit={handleSearchSubmit} className="relative hidden md:block">
              <Input
                type="text"
                placeholder="Пошук партитур..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            </form>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm">
              <Menu className="h-5 w-5 text-gray-700" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}

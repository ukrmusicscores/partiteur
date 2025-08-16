import Header from "@/components/header";
import Footer from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, BookOpen, Music, Headphones } from "lucide-react";

export default function Shop() {
  const products = [
    {
      id: 1,
      name: "Збірник українських колядок",
      description: "Повна колекція традиційних українських колядок для хору SATB",
      price: 450,
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      category: "Нотні збірки",
      icon: <BookOpen className="w-6 h-6" />
    },
    {
      id: 2,
      name: "Духовна музика України - том 1",
      description: "Збірка церковних піснеспівів та літургійної музики",
      price: 520,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      category: "Нотні збірки",
      icon: <Music className="w-6 h-6" />
    },
    {
      id: 3,
      name: "Аудіозаписи народних пісень",
      description: "Професійні записи виконання українських народних пісень",
      price: 380,
      image: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      category: "Аудіо",
      icon: <Headphones className="w-6 h-6" />
    },
    {
      id: 4,
      name: "Методика хорового диригування",
      description: "Підручник з основ хорового диригування та інтерпретації",
      price: 680,
      image: "https://images.unsplash.com/photo-1465189684280-6a8fa9b19a7a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      category: "Навчальні матеріали",
      icon: <BookOpen className="w-6 h-6" />
    }
  ];

  const handleAddToCart = (productId: number) => {
    // TODO: Implement cart functionality
    console.log("Add to cart:", productId);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onSearch={(query) => window.location.href = `/scores?search=${encodeURIComponent(query)}`} />

      {/* Header Section */}
      <section className="bg-gradient-to-br from-purple-50 to-indigo-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Магазин нотних матеріалів
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Придбайте професійні нотні збірки, аудіозаписи та навчальні матеріали 
            з української хорової музики
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            <Button variant="default" className="bg-purple-600 hover:bg-purple-700">
              Всі товари
            </Button>
            <Button variant="outline">
              Нотні збірки
            </Button>
            <Button variant="outline">
              Аудіо
            </Button>
            <Button variant="outline">
              Навчальні матеріали
            </Button>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map((product) => (
              <Card key={product.id} className="bg-white rounded-xl shadow-md card-hover border border-gray-200">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-48 object-cover rounded-t-xl"
                  loading="lazy"
                />
                <CardContent className="p-6">
                  <div className="flex items-center mb-2">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-2">
                      <div className="text-purple-600">
                        {product.icon}
                      </div>
                    </div>
                    <span className="text-sm text-purple-600 font-medium">{product.category}</span>
                  </div>
                  
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                    {product.name}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {product.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-gray-900">
                      {product.price} ₴
                    </span>
                    <Button 
                      onClick={() => handleAddToCart(product.id)}
                      size="sm"
                      className="bg-purple-600 hover:bg-purple-700"
                    >
                      <ShoppingCart className="w-4 h-4 mr-1" />
                      Купити
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Чому обирають нас?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Професійна якість</h3>
              <p className="text-gray-600">Всі матеріали підготовлені професійними музикантами та редакторами</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Music className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Унікальний контент</h3>
              <p className="text-gray-600">Ексклюзивні обробки та рідкісні твори української музики</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Headphones className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Підтримка</h3>
              <p className="text-gray-600">Консультації та методичні рекомендації від експертів</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

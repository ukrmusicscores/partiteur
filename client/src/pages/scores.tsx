import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";
import ScoreCard from "@/components/score-card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { Score } from "@shared/schema";

export default function Scores() {
  const [location, setLocation] = useLocation();
  const [searchParams, setSearchParams] = useState<URLSearchParams>(new URLSearchParams());

  useEffect(() => {
    const params = new URLSearchParams(location.split('?')[1] || '');
    setSearchParams(params);
  }, [location]);

  const category = searchParams.get('category') || '';
  const search = searchParams.get('search') || '';

  const { data: scores, isLoading } = useQuery<Score[]>({
    queryKey: ["/api/scores", { category, search }],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (category) params.set('category', category);
      if (search) params.set('search', search);
      
      const response = await fetch(`/api/scores?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch scores');
      return response.json();
    }
  });

  const handleScoreView = (score: Score) => {
    // TODO: Implement score viewer
    console.log("View score:", score.title);
  };

  const handleScoreDownload = (score: Score) => {
    // TODO: Implement score download
    console.log("Download score:", score.title);
  };

  const getCategoryTitle = () => {
    switch (category) {
      case 'folk':
        return 'Народні пісні';
      case 'composers':
        return 'Українські композитори';
      case 'spiritual':
        return 'Духовні пісні';
      default:
        return search ? `Результати пошуку: "${search}"` : 'Всі партитури';
    }
  };

  const getCategoryDescription = () => {
    switch (category) {
      case 'folk':
        return 'Традиційні українські народні пісні, адаптовані для хорового виконання';
      case 'composers':
        return 'Твори видатних українських композиторів хорової музики';
      case 'spiritual':
        return 'Церковна та духовна музика українських традицій';
      default:
        return search 
          ? `Знайдено ${scores?.length || 0} партитур за запитом "${search}"`
          : 'Повна колекція українських хорових партитур';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onSearch={(query) => setLocation(`/scores?search=${encodeURIComponent(query)}`)} />

      {/* Header Section */}
      <section className="bg-gradient-to-br from-purple-50 to-indigo-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {getCategoryTitle()}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {getCategoryDescription()}
          </p>
        </div>
      </section>

      {/* Category Navigation */}
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap gap-2">
            <Button 
              variant={!category ? "default" : "outline"}
              className={!category ? "bg-purple-600 hover:bg-purple-700" : ""}
              onClick={() => window.location.href = '/scores'}
            >
              Всі партитури
            </Button>
            <Button 
              variant={category === 'folk' ? "default" : "outline"}
              className={category === 'folk' ? "bg-purple-600 hover:bg-purple-700" : ""}
              onClick={() => window.location.href = '/scores?category=folk'}
            >
              Народні пісні
            </Button>
            <Button 
              variant={category === 'composers' ? "default" : "outline"}
              className={category === 'composers' ? "bg-purple-600 hover:bg-purple-700" : ""}
              onClick={() => window.location.href = '/scores?category=composers'}
            >
              Композитори
            </Button>
            <Button 
              variant={category === 'spiritual' ? "default" : "outline"}
              className={category === 'spiritual' ? "bg-purple-600 hover:bg-purple-700" : ""}
              onClick={() => window.location.href = '/scores?category=spiritual'}
            >
              Духовні пісні
            </Button>
          </div>
        </div>
      </section>

      {/* Scores Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="space-y-3">
                  <Skeleton className="h-40 w-full rounded-xl" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                  <div className="flex justify-between">
                    <Skeleton className="h-4 w-16" />
                    <Skeleton className="h-4 w-12" />
                  </div>
                  <Skeleton className="h-10 w-full" />
                </div>
              ))}
            </div>
          ) : scores && scores.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {scores.map((score) => (
                <ScoreCard
                  key={score.id}
                  score={score}
                  onView={handleScoreView}
                  onDownload={handleScoreDownload}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">Партитур не знайдено.</p>
              <Button 
                className="mt-4 bg-purple-600 hover:bg-purple-700"
                onClick={() => window.location.href = '/scores'}
              >
                Переглянути всі партитури
              </Button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

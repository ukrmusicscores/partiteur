import { useQuery } from "@tanstack/react-query";
import Header from "@/components/header";
import Footer from "@/components/footer";
import ScoreCard from "@/components/score-card";
import VideoCard from "@/components/video-card";
import HorizontalScroller from "@/components/horizontal-scroller";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, UserCheck, Zap } from "lucide-react";
import { Link, useLocation } from "wouter";
import type { Score, Video, News } from "@shared/schema";

export default function Home() {
  const [, setLocation] = useLocation();

  const { data: scores, isLoading: scoresLoading } = useQuery<Score[]>({
    queryKey: ["/api/scores"],
  });

  const { data: videos, isLoading: videosLoading } = useQuery<Video[]>({
    queryKey: ["/api/videos"],
  });

  const { data: news, isLoading: newsLoading } = useQuery<News[]>({
    queryKey: ["/api/news"],
  });

  const handleScoreView = (score: Score) => {
    // TODO: Implement score viewer
    console.log("View score:", score.title);
  };

  const handleScoreDownload = (score: Score) => {
    // TODO: Implement score download
    console.log("Download score:", score.title);
  };

  const handleVideoPlay = (video: Video) => {
    // TODO: Implement video player
    console.log("Play video:", video.title);
  };

  const handleSearch = (query: string) => {
    setLocation(`/scores?search=${encodeURIComponent(query)}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onSearch={handleSearch} />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-50 to-indigo-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Українські хорові 
              <span className="text-purple-600"> партитури</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Відкрийте для себе багату колекцію українських хорових творів. 
              Від народних пісень до духовної музики - все в одному місці.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-purple-600 text-white px-8 py-3 hover:bg-purple-700">
                <Link href="/scores">Переглянути каталог</Link>
              </Button>
              <Button asChild variant="outline" className="border-purple-600 text-purple-600 px-8 py-3 hover:bg-purple-50">
                <Link href="/news">Дізнатися більше</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Scores Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Популярні партитури</h2>
            <Link href="/scores" className="text-purple-600 hover:text-purple-700 font-medium">
              Всі партитури →
            </Link>
          </div>
          
          {scoresLoading ? (
            <div className="flex space-x-6 overflow-hidden">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="flex-none w-72 bg-gray-200 rounded-xl h-96 animate-pulse" />
              ))}
            </div>
          ) : (
            <HorizontalScroller>
              {scores?.slice(0, 8).map((score) => (
                <ScoreCard
                  key={score.id}
                  score={score}
                  onView={handleScoreView}
                  onDownload={handleScoreDownload}
                />
              ))}
            </HorizontalScroller>
          )}
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Категорії</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-white rounded-xl shadow-md card-hover border border-gray-200">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Народні пісні</h3>
                <p className="text-gray-600 mb-4">Традиційні українські народні пісні, адаптовані для хору</p>
                <span className="text-purple-600 font-medium">
                  {scores?.filter(s => s.category === 'folk').length || 0} партитур
                </span>
              </CardContent>
            </Card>

            <Card className="bg-white rounded-xl shadow-md card-hover border border-gray-200">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <UserCheck className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Українські композитори</h3>
                <p className="text-gray-600 mb-4">Твори видатних українських майстрів хорової музики</p>
                <span className="text-purple-600 font-medium">
                  {scores?.filter(s => s.category === 'composers').length || 0} партитур
                </span>
              </CardContent>
            </Card>

            <Card className="bg-white rounded-xl shadow-md card-hover border border-gray-200">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Духовні пісні</h3>
                <p className="text-gray-600 mb-4">Церковна та духовна музика українських традицій</p>
                <span className="text-purple-600 font-medium">
                  {scores?.filter(s => s.category === 'spiritual').length || 0} партитур
                </span>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Video Demonstrations Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Відео-демонстрації</h2>
            <Link href="/news" className="text-purple-600 hover:text-purple-700 font-medium">
              Всі відео →
            </Link>
          </div>

          {videosLoading ? (
            <div className="flex space-x-6 overflow-hidden">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex-none w-80 bg-gray-200 rounded-xl h-80 animate-pulse" />
              ))}
            </div>
          ) : (
            <HorizontalScroller>
              {videos?.map((video) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  onPlay={handleVideoPlay}
                />
              ))}
            </HorizontalScroller>
          )}
        </div>
      </section>

      {/* News Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Останні новини</h2>
            <Link href="/news" className="text-purple-600 hover:text-purple-700 font-medium">
              Всі новини →
            </Link>
          </div>

          {newsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="bg-gray-200 rounded-xl h-80 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {news?.slice(0, 3).map((item) => (
                <Card key={item.id} className="bg-white rounded-xl shadow-md card-hover border border-gray-200">
                  <img 
                    src={item.imageUrl} 
                    alt={item.title}
                    className="w-full h-48 object-cover rounded-t-xl"
                    loading="lazy"
                  />
                  <CardContent className="p-6">
                    <span className="text-purple-600 text-sm font-medium capitalize">{item.category}</span>
                    <h3 className="font-semibold text-gray-900 mt-2 mb-2 line-clamp-2">{item.title}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">{item.excerpt}</p>
                    <span className="text-xs text-gray-500">
                      {new Date(item.publishedAt || 0).toLocaleDateString('uk-UA')}
                    </span>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HorizontalScrollerProps {
  children: React.ReactNode;
  className?: string;
}

export default function HorizontalScroller({ children, className = "" }: HorizontalScrollerProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollerRef.current) {
      scrollerRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollerRef.current) {
      scrollerRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative group">
      {/* Left arrow */}
      <Button
        onClick={scrollLeft}
        variant="ghost"
        size="sm"
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md hover:bg-gray-50 opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <ChevronLeft className="w-4 h-4 text-gray-600" />
      </Button>

      {/* Scrollable container */}
      <div 
        ref={scrollerRef}
        className={`flex overflow-x-hidden space-x-6 horizontal-scroll ${className}`}
      >
        {children}
      </div>

      {/* Right arrow */}
      <Button
        onClick={scrollRight}
        variant="ghost"
        size="sm"
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md hover:bg-gray-50 opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <ChevronRight className="w-4 h-4 text-gray-600" />
      </Button>
    </div>
  );
}

import { useState } from "react";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { 
  X, 
  ChevronLeft, 
  ChevronRight,
  Maximize2,
  Users,
  Coffee,
  Briefcase,
  Calendar
} from "lucide-react";

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Spaces" },
    { id: "workspace", name: "Workspaces" },
    { id: "meeting", name: "Meeting Rooms" },
    { id: "lounge", name: "Lounge Areas" },
    { id: "amenities", name: "Amenities" }
  ];

  const images = [
    {
      id: 1,
      category: "workspace",
      title: "Open Workspace Area",
      description: "Bright and spacious collaborative workspace with natural lighting",
      icon: Briefcase,
      src: "/Screenshot 2026-02-10 104919.png"
    },
    {
      id: 2,
      category: "meeting",
      title: "Executive Boardroom",
      description: "Professional meeting room with state-of-the-art AV equipment",
      icon: Users,
      src: "/Screenshot 2026-02-10 104927.png"
    },
    {
      id: 3,
      category: "lounge",
      title: "Community Lounge",
      description: "Comfortable lounge area perfect for networking and relaxation",
      icon: Coffee,
      src: "/Screenshot 2026-02-10 104934.png"
    },
    {
      id: 4,
      category: "workspace",
      title: "Private Office Suite",
      description: "Fully furnished private office with premium amenities",
      icon: Briefcase,
      src: "/Screenshot 2026-02-10 104945.png"
    },
    {
      id: 5,
      category: "amenities",
      title: "Coffee Bar",
      description: "Complimentary premium coffee and refreshments",
      icon: Coffee,
      src: "/Screenshot 2026-02-10 104957.png"
    },
    {
      id: 6,
      category: "meeting",
      title: "Collaboration Space",
      description: "Flexible meeting space for brainstorming sessions",
      icon: Users,
      src: "/Screenshot 2026-02-10 105006.png"
    },
    {
      id: 7,
      category: "workspace",
      title: "Dedicated Desks",
      description: "Personal workspace with storage and ergonomic seating",
      icon: Briefcase,
      src: "/Screenshot 2026-02-10 105016.png"
    },
    {
      id: 8,
      category: "lounge",
      title: "Outdoor Terrace",
      description: "Rooftop terrace with stunning city views",
      icon: Coffee,
      src: "/Screenshot 2026-02-10 105025.png"
    },
    {
      id: 9,
      category: "amenities",
      title: "Phone Booths",
      description: "Private soundproof booths for calls and focus work",
      icon: Calendar,
      src: "/Screenshot 2026-02-10 105046.png"
    }
  ];

  const filteredImages = selectedCategory === "all" 
    ? images 
    : images.filter(img => img.category === selectedCategory);

  const openLightbox = (image) => {
    setSelectedImage(image);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction) => {
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage.id);
    const newIndex = direction === "next" 
      ? (currentIndex + 1) % filteredImages.length 
      : (currentIndex - 1 + filteredImages.length) % filteredImages.length;
    setSelectedImage(filteredImages[newIndex]);
  };

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold">
            Explore Our
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              {" "}Spaces
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Take a virtual tour of our beautifully designed Caviza Store
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.name}
            </Button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image) => {
            const Icon = image.icon;
            return (
              <Card 
                key={image.id} 
                className="group cursor-pointer overflow-hidden hover:shadow-xl transition-all duration-300"
                onClick={() => openLightbox(image)}
              >
                <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 relative overflow-hidden">
                  <img 
                    src={image.src} 
                    alt={image.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                    <Maximize2 className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-lg mb-2">{image.title}</h3>
                  <p className="text-sm text-muted-foreground">{image.description}</p>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Lightbox */}
        {selectedImage && (
          <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4">
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <X className="h-6 w-6 text-white" />
            </button>

            <button
              onClick={() => navigateImage("prev")}
              className="absolute left-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <ChevronLeft className="h-6 w-6 text-white" />
            </button>

            <button
              onClick={() => navigateImage("next")}
              className="absolute right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <ChevronRight className="h-6 w-6 text-white" />
            </button>

            <div className="max-w-4xl w-full">
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg mb-4 overflow-hidden">
                <img 
                  src={selectedImage.src} 
                  alt={selectedImage.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center text-white">
                <h2 className="text-2xl font-bold mb-2">{selectedImage.title}</h2>
                <p className="text-white/80">{selectedImage.description}</p>
              </div>
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="mt-16 text-center">
          <Card className="max-w-2xl mx-auto bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
            <div className="p-8">
              <h3 className="text-2xl font-bold mb-4">Ready to Experience It Yourself?</h3>
              <p className="text-muted-foreground mb-6">
                Schedule a tour and see why hundreds of professionals choose our spaces
              </p>
              <Button size="lg">
                <Calendar className="mr-2 h-5 w-5" />
                Book a Tour
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Gallery;

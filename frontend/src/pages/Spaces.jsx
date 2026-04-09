import { useState } from "react";
import { Button } from "../components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/Card";
import { 
  Users, 
  Wifi, 
  Coffee, 
  Monitor, 
  Phone, 
  Calendar,
  CheckCircle,
  ArrowRight,
  Filter,
  Grid,
  List,
  MapPin,
  Clock,
  Star
} from "lucide-react";

const Spaces = () => {
  const [viewMode, setViewMode] = useState("grid");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Spaces" },
    { id: "hot-desk", name: "Hot Desks" },
    { id: "private-office", name: "Private Offices" },
    { id: "meeting-room", name: "Meeting Rooms" },
    { id: "event-space", name: "Event Spaces" }
  ];

  const spaces = [
    {
      id: 1,
      name: "Open Workspace",
      category: "hot-desk",
      price: "₹2,499",
      period: "per day",
      capacity: "1 person",
      size: "Flexible",
      description: "Perfect for freelancers and remote workers who need a productive environment",
      features: ["High-speed WiFi", "Power outlets", "Natural light", "Coffee & tea"],
      amenities: [Wifi, Coffee, Monitor],
      image: "/Screenshot 2026-02-10 110248.png",
      rating: 4.8,
      reviews: 124,
      available: true
    },
    {
      id: 2,
      name: "Dedicated Desk",
      category: "hot-desk",
      price: "₹16,999",
      period: "per month",
      capacity: "1 person",
      size: "120 sq ft",
      description: "Your own dedicated workspace in our collaborative environment",
      features: ["24/7 access", "Storage locker", "Mail handling", "Printing credits"],
      amenities: [Wifi, Coffee, Monitor, Phone],
      image: "/Screenshot 2026-02-10 110257.png",
      rating: 4.9,
      reviews: 89,
      available: true
    },
    {
      id: 3,
      name: "Private Office - Small",
      category: "private-office",
      price: "₹42,999",
      period: "per month",
      capacity: "2-3 people",
      size: "150 sq ft",
      description: "Fully private office space perfect for small teams and startups",
      features: ["Lockable door", "Custom branding", "Dedicated phone line", "Meeting room credits"],
      amenities: [Wifi, Coffee, Monitor, Phone],
      image: "/Screenshot 2026-02-10 110305.png",
      rating: 4.7,
      reviews: 56,
      available: true
    },
    {
      id: 4,
      name: "Private Office - Medium",
      category: "private-office",
      price: "₹76,999",
      period: "per month",
      capacity: "4-6 people",
      size: "300 sq ft",
      description: "Spacious private office for growing teams with premium amenities",
      features: ["Multiple workstations", "Conference table", "Whiteboard", "Storage cabinets"],
      amenities: [Wifi, Coffee, Monitor, Phone],
      image: "/Screenshot 2026-02-10 110312.png",
      rating: 4.9,
      reviews: 34,
      available: true
    },
    {
      id: 5,
      name: "Meeting Room - Boardroom",
      category: "meeting-room",
      price: "₹3,999",
      period: "per hour",
      capacity: "8-12 people",
      size: "250 sq ft",
      description: "Professional boardroom for important meetings and presentations",
      features: ["65\" 4K display", "Video conferencing", "Whiteboard", "Premium seating"],
      amenities: [Wifi, Monitor, Phone],
      image: "/Screenshot 2026-02-10 110317.png",
      rating: 4.8,
      reviews: 78,
      available: true
    },
    {
      id: 6,
      name: "Event Space",
      category: "event-space",
      price: "₹17,999",
      period: "per hour",
      capacity: "50-100 people",
      size: "1200 sq ft",
      description: "Flexible event space perfect for workshops, seminars, and networking events",
      features: ["Modular seating", "A/V equipment", "Catering kitchen", "Parking included"],
      amenities: [Wifi, Monitor, Coffee],
      image: "/Screenshot 2026-02-10 110325.png",
      rating: 4.6,
      reviews: 23,
      available: true
    },
    {
      id: 7,
      name: "Executive Suite",
      category: "private-office",
      price: "₹99,999",
      period: "per month",
      capacity: "8-10 people",
      size: "500 sq ft",
      description: "Premium executive office with luxury amenities and stunning views",
      features: ["Corner office", "Private entrance", "Executive furniture", "Concierge service"],
      amenities: [Wifi, Coffee, Monitor, Phone],
      image: "/Screenshot 2026-02-10 110330.png",
      rating: 5.0,
      reviews: 18,
      available: true
    },
    {
      id: 8,
      name: "Meeting Room - Small",
      category: "meeting-room",
      price: "₹1,999",
      period: "per hour",
      capacity: "4-6 people",
      size: "120 sq ft",
      description: "Intimate meeting space perfect for small team discussions",
      features: ["Smart TV", "Whiteboard", "Video conferencing", "Comfortable seating"],
      amenities: [Wifi, Monitor],
      image: "/Screenshot 2026-02-10 110340.png",
      rating: 4.7,
      reviews: 92,
      available: true
    },
    {
      id: 9,
      name: "Creative Studio",
      category: "hot-desk",
      price: "₹3,999",
      period: "per day",
      capacity: "2-4 people",
      size: "200 sq ft",
      description: "Inspiring creative space with natural light and artistic atmosphere",
      features: ["Standing desks", "Art supplies", "Inspiration board", "Collaboration area"],
      amenities: [Wifi, Coffee, Monitor],
      image: "/Screenshot 2026-02-10 110347.png",
      rating: 4.9,
      reviews: 67,
      available: true
    },
    {
      id: 10,
      name: "Conference Hall",
      category: "event-space",
      price: "₹24,999",
      period: "per hour",
      capacity: "100-150 people",
      size: "2000 sq ft",
      description: "Large conference hall for major events, presentations, and gatherings",
      features: ["Stage setup", "Professional sound system", "Multiple screens", "Green room"],
      amenities: [Wifi, Monitor, Coffee],
      image: "/Screenshot 2026-02-10 110358.png",
      rating: 4.8,
      reviews: 41,
      available: true
    },
    {
      id: 11,
      name: "Private Office - Large",
      category: "private-office",
      price: "₹1,29,999",
      period: "per month",
      capacity: "12-15 people",
      size: "800 sq ft",
      description: "Spacious office suite for established teams with all premium features",
      features: ["Multiple rooms", "Private kitchen", "Conference area", "Custom layout"],
      amenities: [Wifi, Coffee, Monitor, Phone],
      image: "/Screenshot 2026-02-10 110403.png",
      rating: 4.9,
      reviews: 29,
      available: false
    }
  ];

  const filteredSpaces = selectedCategory === "all" 
    ? spaces 
    : spaces.filter(space => space.category === selectedCategory);

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold">
            Find Your Perfect
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              {" "}Workspace
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From hot desks to private offices, we have the perfect space for every work style and budget
          </p>
        </div>

        {/* Filters and View Toggle */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 space-y-4 md:space-y-0">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className="text-sm"
              >
                {category.name}
              </Button>
            ))}
          </div>

          {/* View Toggle */}
          <div className="flex items-center space-x-2">
            <span className="text-sm text-muted-foreground">View:</span>
            <div className="flex border rounded-lg p-1">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className="h-8 w-8 p-0"
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                className="h-8 w-8 p-0"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Spaces Grid/List */}
        <div className={`grid gap-6 ${
          viewMode === "grid" 
            ? "md:grid-cols-2 lg:grid-cols-3" 
            : "grid-cols-1"
        }`}>
          {filteredSpaces.map((space) => (
            <Card key={space.id} className={`overflow-hidden hover:shadow-lg transition-shadow duration-300 ${
              !space.available ? "opacity-75" : ""
            }`}>
              {/* Image */}
              <div className="aspect-video relative overflow-hidden">
                <img 
                  src={space.image} 
                  alt={space.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                {!space.available && (
                  <div className="absolute top-4 right-4 bg-destructive text-destructive-foreground px-2 py-1 rounded text-xs font-medium">
                    Unavailable
                  </div>
                )}
                <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium flex items-center space-x-1">
                  <Star className="h-3 w-3 fill-primary text-primary" />
                  <span>{space.rating}</span>
                  <span className="text-muted-foreground">({space.reviews})</span>
                </div>
              </div>

              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl">{space.name}</CardTitle>
                    <CardDescription className="mt-1">{space.description}</CardDescription>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">{space.price}</div>
                    <div className="text-sm text-muted-foreground">{space.period}</div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Space Details */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span>{space.capacity}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>{space.size}</span>
                  </div>
                </div>

                {/* Amenities */}
                <div className="flex space-x-3">
                  {space.amenities.map((Amenity, index) => (
                    <div key={index} className="p-2 rounded-lg bg-muted">
                      <Amenity className="h-4 w-4 text-muted-foreground" />
                    </div>
                  ))}
                </div>

                {/* Features */}
                <div className="space-y-2">
                  {space.features.slice(0, 3).map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                  {space.features.length > 3 && (
                    <div className="text-sm text-muted-foreground">
                      +{space.features.length - 3} more features
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex space-x-2 pt-2">
                  <Button variant="outline" size="sm">
                    <Calendar className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <Card className="max-w-2xl mx-auto border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5">
            <CardContent className="pt-8 pb-8">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold">Need a Custom Solution?</h3>
                <p className="text-muted-foreground">
                  Looking for something specific? Our team can help you find the perfect workspace solution 
                  tailored to your unique needs.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button size="lg">
                    <Phone className="mr-2 h-4 w-4" />
                    Contact Sales
                  </Button>
                  <Button variant="outline" size="lg">
                    <Calendar className="mr-2 h-4 w-4" />
                    Schedule Tour
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Spaces;
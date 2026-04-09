import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { 
  Wifi, 
  Coffee, 
  Car, 
  Clock, 
  Shield, 
  Printer,
  Phone,
  Monitor,
  Utensils,
  Dumbbell,
  Gamepad2,
  Bike,
  Leaf,
  Zap,
  Wind,
  Lock,
  Camera,
  Headphones,
  Calendar,
  Mail,
  Package
} from "lucide-react";

const Amenities = () => {
  const amenityCategories = [
    {
      title: "Workspace Essentials",
      icon: Monitor,
      color: "from-blue-500 to-cyan-500",
      amenities: [
        {
          icon: Wifi,
          name: "High-Speed Internet",
          description: "1Gbps fiber connection with 99.9% uptime guarantee and backup systems"
        },
        {
          icon: Printer,
          name: "Printing & Scanning",
          description: "Professional-grade printers, scanners, and copiers available 24/7"
        },
        {
          icon: Phone,
          name: "Phone Booths",
          description: "Soundproof private booths for calls and video conferences"
        },
        {
          icon: Monitor,
          name: "Dual Monitors",
          description: "Available for rent to enhance your productivity"
        }
      ]
    },
    {
      title: "Food & Beverage",
      icon: Coffee,
      color: "from-amber-500 to-orange-500",
      amenities: [
        {
          icon: Coffee,
          name: "Premium Coffee Bar",
          description: "Unlimited specialty coffee, espresso, and tea throughout the day"
        },
        {
          icon: Utensils,
          name: "Fully Equipped Kitchen",
          description: "Microwave, refrigerator, dishwasher, and cooking facilities"
        },
        {
          icon: Leaf,
          name: "Healthy Snacks",
          description: "Complimentary fresh fruit, snacks, and refreshments"
        }
      ]
    },
    {
      title: "Convenience",
      icon: Clock,
      color: "from-primary to-secondary",
      amenities: [
        {
          icon: Clock,
          name: "24/7 Access",
          description: "Work on your schedule with round-the-clock building access"
        },
        {
          icon: Car,
          name: "Free Parking",
          description: "Dedicated parking spaces for all members with EV charging stations"
        },
        {
          icon: Bike,
          name: "Bike Storage",
          description: "Secure indoor bike parking with maintenance station"
        },
        {
          icon: Mail,
          name: "Mail Handling",
          description: "Professional mail and package receiving services"
        }
      ]
    },
    {
      title: "Security & Safety",
      icon: Shield,
      color: "from-green-500 to-emerald-500",
      amenities: [
        {
          icon: Shield,
          name: "Advanced Security",
          description: "24/7 security monitoring and keycard access control"
        },
        {
          icon: Camera,
          name: "CCTV Surveillance",
          description: "Complete building coverage for your peace of mind"
        },
        {
          icon: Lock,
          name: "Personal Lockers",
          description: "Secure storage for your valuables and equipment"
        }
      ]
    },
    {
      title: "Wellness & Recreation",
      icon: Dumbbell,
      color: "from-purple-500 to-pink-500",
      amenities: [
        {
          icon: Dumbbell,
          name: "Fitness Center",
          description: "Fully equipped gym with cardio and strength training equipment"
        },
        {
          icon: Gamepad2,
          name: "Game Room",
          description: "Relax and unwind with games, entertainment, and comfortable seating"
        },
        {
          icon: Leaf,
          name: "Outdoor Terrace",
          description: "Rooftop garden with seating areas and city views"
        }
      ]
    },
    {
      title: "Environment",
      icon: Wind,
      color: "from-teal-500 to-cyan-500",
      amenities: [
        {
          icon: Wind,
          name: "Climate Control",
          description: "Individual temperature control in private offices"
        },
        {
          icon: Zap,
          name: "Natural Lighting",
          description: "Floor-to-ceiling windows with abundant natural light"
        },
        {
          icon: Leaf,
          name: "Green Spaces",
          description: "Indoor plants and biophilic design throughout"
        }
      ]
    }
  ];

  const premiumServices = [
    {
      icon: Headphones,
      title: "IT Support",
      description: "On-site technical support for all your technology needs"
    },
    {
      icon: Calendar,
      title: "Event Spaces",
      description: "Host workshops, seminars, and networking events"
    },
    {
      icon: Package,
      title: "Concierge Service",
      description: "Dedicated staff to assist with your daily needs"
    }
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold">
            World-Class
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              {" "}Amenities
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to work productively and comfortably, all included in your membership
          </p>
        </div>

        {/* Amenity Categories */}
        <div className="space-y-16">
          {amenityCategories.map((category, categoryIndex) => {
            const CategoryIcon = category.icon;
            return (
              <div key={categoryIndex}>
                <div className="flex items-center space-x-4 mb-8">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-lg`}>
                    <CategoryIcon className="h-7 w-7 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold">{category.title}</h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.amenities.map((amenity, amenityIndex) => {
                    const AmenityIcon = amenity.icon;
                    return (
                      <Card key={amenityIndex} className="hover:shadow-lg transition-shadow duration-300">
                        <CardHeader>
                          <div className="flex items-start space-x-4">
                            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center flex-shrink-0`}>
                              <AmenityIcon className="h-6 w-6 text-white" />
                            </div>
                            <div>
                              <CardTitle className="text-lg">{amenity.name}</CardTitle>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <CardDescription className="text-base">
                            {amenity.description}
                          </CardDescription>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Premium Services */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Premium
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {" "}Services
              </span>
            </h2>
            <p className="text-muted-foreground">
              Additional services to enhance your workspace experience
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {premiumServices.map((service, index) => {
              const ServiceIcon = service.icon;
              return (
                <Card key={index} className="text-center border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5">
                  <CardHeader>
                    <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 shadow-lg">
                      <ServiceIcon className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {service.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 text-center">
          <Card className="max-w-3xl mx-auto bg-gradient-to-r from-primary to-secondary text-white border-0">
            <CardContent className="pt-12 pb-12">
              <h3 className="text-3xl font-bold mb-4">Experience the Difference</h3>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Visit our space and see how our premium amenities can transform your workday
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" className="text-lg px-8">
                  <Calendar className="mr-2 h-5 w-5" />
                  Schedule a Tour
                </Button>
                <Button size="lg" className="text-lg px-8 bg-white text-primary hover:bg-white/90">
                  View Pricing
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Amenities;

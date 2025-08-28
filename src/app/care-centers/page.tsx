import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Shield,
  Activity,
  Users,
  Heart,
  GraduationCap,
  Droplets,
  Home as HomeIcon,
  Briefcase,
  Scale,
  ArrowRight,
  MapPin,
  AlertTriangle,
  Building2,
  Truck
} from "lucide-react";

export default function CareCentersPage() {
  const careCenterStats = [
    {
      number: "15",
      label: "Active Care Centers",
      description: "Across Madang Province"
    },
    {
      number: "12,500+",
      label: "People Served",
      description: "Displaced Manam families"
    },
    {
      number: "18",
      label: "Host Villages",
      description: "Supporting displaced communities"
    },
    {
      number: "24/7",
      label: "Emergency Response",
      description: "Health and safety monitoring"
    }
  ];

  const manamOperations = [
    {
      title: "Volcano Monitoring",
      icon: AlertTriangle,
      description: "Continuous surveillance of volcanic activity and early warning systems for community safety.",
      services: [
        "24/7 seismic monitoring network",
        "Gas emission level tracking",
        "Community alert systems",
        "Evacuation preparedness planning",
        "Scientific data analysis and reporting"
      ],
      status: "Active",
      color: "red"
    },
    {
      title: "Life on Manam & Boisa",
      icon: Users,
      description: "Supporting remaining residents and managing temporary settlements on nearby islands.",
      services: [
        "Essential health services delivery",
        "Emergency food and water supply",
        "Transportation coordination",
        "Communication infrastructure maintenance",
        "Cultural preservation programs"
      ],
      status: "Ongoing",
      color: "blue"
    },
    {
      title: "MaRA Projects",
      icon: Building2,
      description: "Infrastructure maintenance and development projects on Manam Island.",
      services: [
        "Airstrip maintenance for emergency access",
        "Health post operation and supplies",
        "Water system repairs and upgrades",
        "Radio communication network",
        "Environmental monitoring equipment"
      ],
      status: "Active",
      color: "green"
    }
  ];

  const facilityServices = [
    {
      title: "Health Services",
      icon: Heart,
      description: "Comprehensive medical care and health promotion programs.",
      coverage: "All 15 care centers",
      details: [
        "Primary healthcare clinics",
        "Maternal and child health programs",
        "Mental health and trauma support",
        "Disease prevention and vaccination",
        "Health education and promotion"
      ]
    },
    {
      title: "Education Services",
      icon: GraduationCap,
      description: "Ensuring continued education for displaced children and adults.",
      coverage: "13 centers with schools",
      details: [
        "Elementary and secondary education",
        "Adult literacy programs",
        "Vocational training opportunities",
        "Cultural education and language preservation",
        "Educational materials and supplies"
      ]
    },
    {
      title: "Food Security & Cash Crops",
      icon: Truck,
      description: "Nutrition programs and agricultural development initiatives.",
      coverage: "All care centers",
      details: [
        "Regular food distribution programs",
        "Community gardens and farming projects",
        "Nutrition education and monitoring",
        "Cash crop development (copra, cocoa)",
        "Livestock management and training"
      ]
    },
    {
      title: "Shelter Improvement",
      icon: HomeIcon,
      description: "Housing upgrades and maintenance for displaced families.",
      coverage: "15 centers, 2,300+ homes",
      details: [
        "Emergency shelter repairs and upgrades",
        "Weather-resistant housing materials",
        "Sanitation facility improvements",
        "Privacy and dignity enhancements",
        "Community space development"
      ]
    },
    {
      title: "Water Supply",
      icon: Droplets,
      description: "Clean water access and sanitation infrastructure.",
      coverage: "100% of care centers",
      details: [
        "Borehole drilling and maintenance",
        "Water quality testing and treatment",
        "Rainwater harvesting systems",
        "Sanitation facility construction",
        "Hygiene education programs"
      ]
    },
    {
      title: "Small & Medium Enterprises",
      icon: Briefcase,
      description: "Economic empowerment and livelihood development.",
      coverage: "12 centers with programs",
      details: [
        "Business skills training",
        "Microfinance and savings groups",
        "Market linkage facilitation",
        "Cooperative development",
        "Income-generating project support"
      ]
    },
    {
      title: "Law & Order",
      icon: Scale,
      description: "Community safety and conflict resolution services.",
      coverage: "All care centers",
      details: [
        "Community policing programs",
        "Dispute resolution mechanisms",
        "Youth engagement and sports",
        "Women's safety and protection",
        "Traditional governance support"
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-slate-800 to-blue-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <Shield className="h-12 w-12 text-blue-300" />
              <h1 className="text-4xl lg:text-5xl font-bold">Care Centers Upkeep</h1>
            </div>
            <p className="text-xl text-blue-100 leading-relaxed mb-8">
              Supporting displaced Manam families through comprehensive services while monitoring
              volcanic activity and maintaining essential operations on Manam Island.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
              {careCenterStats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold text-blue-300 mb-1">{stat.number}</div>
                  <div className="text-sm font-medium text-white mb-1">{stat.label}</div>
                  <div className="text-xs text-blue-200">{stat.description}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Manam Island Operations */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Manam Island Operations</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Despite ongoing volcanic activity, MaRA maintains critical operations on Manam Island
              to monitor safety, support remaining residents, and preserve infrastructure.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {manamOperations.map((operation, index) => (
              <Card key={index} className={`border-2 hover:shadow-lg transition-all ${
                operation.color === 'red' ? 'border-red-100 hover:border-red-200' :
                operation.color === 'blue' ? 'border-blue-100 hover:border-blue-200' :
                'border-green-100 hover:border-green-200'
              }`}>
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className={`p-3 rounded-lg ${
                      operation.color === 'red' ? 'bg-red-100' :
                      operation.color === 'blue' ? 'bg-blue-100' :
                      'bg-green-100'
                    }`}>
                      <operation.icon className={`h-8 w-8 ${
                        operation.color === 'red' ? 'text-red-600' :
                        operation.color === 'blue' ? 'text-blue-600' :
                        'text-green-600'
                      }`} />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{operation.title}</CardTitle>
                      <div className="flex items-center space-x-2">
                        <div className={`w-2 h-2 rounded-full ${
                          operation.color === 'red' ? 'bg-red-500' :
                          operation.color === 'blue' ? 'bg-blue-500' :
                          'bg-green-500'
                        }`}></div>
                        <span className="text-sm text-slate-600">{operation.status}</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-slate-700">{operation.description}</p>
                  <div className={`p-4 rounded-lg ${
                    operation.color === 'red' ? 'bg-red-50' :
                    operation.color === 'blue' ? 'bg-blue-50' :
                    'bg-green-50'
                  }`}>
                    <div className="text-sm font-medium mb-2">Key Services:</div>
                    <ul className="text-sm space-y-1">
                      {operation.services.map((service, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <span className={`mt-1 ${
                            operation.color === 'red' ? 'text-red-600' :
                            operation.color === 'blue' ? 'text-blue-600' :
                            'text-green-600'
                          }`}>•</span>
                          <span className="text-slate-700">{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Button asChild variant="outline" className="w-full">
                    <Link href={`/care-centers/manam-island/${operation.title.toLowerCase().replace(/\s+/g, '-').replace('&', '')}`}>
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Care Center & Host Village Services */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Care Center & Host Village Services</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Comprehensive support services ensuring the health, safety, education, and well-being
              of displaced families while building resilience for permanent resettlement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilityServices.map((service, index) => (
              <Card key={index} className="border-2 border-slate-100 hover:border-slate-200 hover:shadow-lg transition-all">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <service.icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{service.title}</CardTitle>
                      <CardDescription className="text-sm text-blue-600">{service.coverage}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-slate-700 text-sm">{service.description}</p>
                  <div className="bg-slate-50 p-3 rounded-lg">
                    <div className="text-xs font-medium text-slate-800 mb-2">Service Components:</div>
                    <ul className="text-xs space-y-1">
                      {service.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <span className="text-blue-600 mt-0.5">•</span>
                          <span className="text-slate-600">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Button asChild variant="outline" size="sm" className="w-full">
                    <Link href={`/care-centers/facilities/${service.title.toLowerCase().replace(/\s+/g, '-').replace('&', '')}`}>
                      View Details
                      <ArrowRight className="ml-2 h-3 w-3" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-16 bg-red-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <AlertTriangle className="h-10 w-10 text-red-300" />
              <h2 className="text-3xl font-bold">Emergency Response</h2>
            </div>
            <p className="text-xl text-red-100 mb-8">
              MaRA maintains 24/7 emergency response capabilities for volcanic activity,
              health emergencies, and urgent humanitarian needs.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 bg-red-800/50 rounded-lg">
                <h3 className="text-lg font-bold mb-2">Volcanic Emergency</h3>
                <p className="text-2xl font-bold text-red-200">+675 [VOLCANO]</p>
                <p className="text-sm text-red-300">Immediate evacuation alerts</p>
              </div>
              <div className="p-6 bg-red-800/50 rounded-lg">
                <h3 className="text-lg font-bold mb-2">Medical Emergency</h3>
                <p className="text-2xl font-bold text-red-200">+675 [MEDICAL]</p>
                <p className="text-sm text-red-300">Health crisis response</p>
              </div>
              <div className="p-6 bg-red-800/50 rounded-lg">
                <h3 className="text-lg font-bold mb-2">General Emergency</h3>
                <p className="text-2xl font-bold text-red-200">+675 [EMERGENCY]</p>
                <p className="text-sm text-red-300">All other urgent matters</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

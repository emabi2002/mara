import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Building2,
  Truck,
  MapPin,
  Building,
  Zap,
  Wheat,
  Users,
  ArrowRight,
  CheckCircle,
  Clock,
  AlertCircle,
  Calendar,
  Target,
  Home as HomeIcon,
  GraduationCap,
  Heart,
  Droplets
} from "lucide-react";

export default function ResettlementPage() {
  const progressStats = [
    {
      number: "2,500",
      label: "Hectares Acquired",
      description: "Total resettlement site area"
    },
    {
      number: "500",
      label: "House Plots",
      description: "Surveyed and allocated"
    },
    {
      number: "K150M",
      label: "Total Investment",
      description: "Government commitment"
    },
    {
      number: "2025",
      label: "Target Move-in",
      description: "Phase 1 completion"
    }
  ];

  const resettlementProjects = [
    {
      title: "Road Works",
      icon: Truck,
      status: "In Progress",
      progress: 65,
      description: "Primary access roads and internal village road network development.",
      details: [
        "Main access road: 15km sealed highway from Bogia junction",
        "Internal road network: 25km of village streets",
        "Bridge construction: 3 major river crossings",
        "Drainage and culvert systems",
        "Road maintenance depot establishment"
      ],
      budget: "K35M",
      timeline: "Completion by Dec 2024",
      contractor: "PNG Roads Corporation",
      color: "orange"
    },
    {
      title: "Lands Work",
      icon: MapPin,
      status: "Active",
      progress: 70,
      description: "Land survey, title processing, and allocation management systems.",
      details: [
        "Cadastral survey completion: 2,500 hectares",
        "Individual title processing: 500 residential plots",
        "Community land allocation: schools, health, markets",
        "Agricultural land distribution: family farming plots",
        "Traditional land boundary demarcation"
      ],
      budget: "K8M",
      timeline: "Phase 1 by March 2025",
      contractor: "Department of Lands & Physical Planning",
      color: "green"
    },
    {
      title: "Government Services Centre",
      icon: Building,
      status: "Design Phase",
      progress: 25,
      description: "Centralized government services complex for administrative functions.",
      details: [
        "District administration office",
        "MaRA field office and service desk",
        "Police station and court facilities",
        "Post office and telecommunications",
        "Vehicle registration and licensing"
      ],
      budget: "K12M",
      timeline: "Construction start Q2 2025",
      contractor: "Department of Implementation & Rural Development",
      color: "blue"
    },
    {
      title: "Resettlement Housing",
      icon: HomeIcon,
      status: "Planning",
      progress: 40,
      description: "Climate-resilient housing construction for displaced families.",
      details: [
        "500 family homes: 3-bedroom standard design",
        "Traditional materials with modern upgrades",
        "Elevated foundations for flood resilience",
        "Solar-ready electrical systems",
        "Rainwater harvesting integration"
      ],
      budget: "K75M",
      timeline: "Construction begins Q3 2025",
      contractor: "National Housing Corporation",
      color: "purple"
    },
    {
      title: "Utilities Infrastructure",
      icon: Zap,
      status: "Design Phase",
      progress: 30,
      description: "Essential utilities including power, water, and telecommunications.",
      details: [
        "Solar mini-grid power system: 2MW capacity",
        "Deep bore water supply: 5 production wells",
        "Sewerage treatment plant: 2,000 person capacity",
        "Fiber optic internet backbone",
        "Mobile phone tower installation"
      ],
      budget: "K45M",
      timeline: "Installation Q1-Q3 2026",
      contractor: "PNG Power & Telikom PNG",
      color: "yellow"
    },
    {
      title: "Food Security & Cash Crops",
      icon: Wheat,
      status: "Trial Phase",
      progress: 55,
      description: "Agricultural development and food production programs.",
      details: [
        "Family food gardens: 500 x 0.25ha plots",
        "Community cash crop farms: copra, cocoa, coffee",
        "Livestock program: cattle, pigs, poultry",
        "Agricultural extension services",
        "Market linkage and cooperative development"
      ],
      budget: "K15M",
      timeline: "Ongoing expansion",
      contractor: "Department of Agriculture & Livestock",
      color: "green"
    },
    {
      title: "Local Landowners Updates",
      icon: Users,
      status: "Ongoing",
      progress: 80,
      description: "Community consultation and benefit-sharing with traditional landowners.",
      details: [
        "Regular clan meetings and consultations",
        "Employment opportunities in construction",
        "Business partnership development",
        "Cultural preservation initiatives",
        "Compensation and royalty payments"
      ],
      budget: "K5M",
      timeline: "Continuous engagement",
      contractor: "MaRA Community Relations",
      color: "blue"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "In Progress": return "text-orange-600 bg-orange-100";
      case "Active": return "text-green-600 bg-green-100";
      case "Design Phase": return "text-blue-600 bg-blue-100";
      case "Planning": return "text-purple-600 bg-purple-100";
      case "Trial Phase": return "text-yellow-600 bg-yellow-100";
      case "Ongoing": return "text-indigo-600 bg-indigo-100";
      default: return "text-gray-600 bg-gray-100";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "In Progress":
      case "Active":
      case "Ongoing": return <CheckCircle className="h-4 w-4" />;
      case "Design Phase":
      case "Planning":
      case "Trial Phase": return <Clock className="h-4 w-4" />;
      default: return <AlertCircle className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-900 via-blue-900 to-slate-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <Building2 className="h-12 w-12 text-green-300" />
              <h1 className="text-4xl lg:text-5xl font-bold">Andarum Resettlement</h1>
            </div>
            <p className="text-xl text-blue-100 leading-relaxed mb-8">
              Building a permanent, sustainable, and thriving new community for Manam Island families
              at Andarum, Bogia District, with comprehensive infrastructure and essential services.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
              {progressStats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold text-green-300 mb-1">{stat.number}</div>
                  <div className="text-sm font-medium text-white mb-1">{stat.label}</div>
                  <div className="text-xs text-blue-200">{stat.description}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Site Overview */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Andarum Site Overview</h2>
              <div className="space-y-4 text-slate-700">
                <p className="text-lg leading-relaxed">
                  The Andarum resettlement site, located in Bogia District approximately 30 kilometers
                  from the district center, represents PNG's largest planned resettlement initiative.
                  The site was selected following extensive consultation with traditional landowners
                  and comprehensive environmental and social impact assessments.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-green-50 rounded-lg">
                    <div className="font-semibold text-green-800 mb-1">Location</div>
                    <div className="text-sm text-green-700">Andarum, Bogia District</div>
                    <div className="text-sm text-green-700">Madang Province</div>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="font-semibold text-blue-800 mb-1">Coordinates</div>
                    <div className="text-sm text-blue-700">5°12'S, 144°58'E</div>
                    <div className="text-sm text-blue-700">Elevation: 180-220m</div>
                  </div>
                  <div className="p-4 bg-orange-50 rounded-lg">
                    <div className="font-semibold text-orange-800 mb-1">Climate</div>
                    <div className="text-sm text-orange-700">Tropical wet season</div>
                    <div className="text-sm text-orange-700">Annual rainfall: 2,500mm</div>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <div className="font-semibold text-purple-800 mb-1">Access</div>
                    <div className="text-sm text-purple-700">Road: 30km from Bogia</div>
                    <div className="text-sm text-purple-700">Airstrip: 1,200m planned</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] bg-slate-200 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                  <p className="text-slate-600 font-medium">Andarum Site Map</p>
                  <p className="text-sm text-slate-500">Detailed mapping in progress</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Development Projects */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Development Progress</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Track the progress of major infrastructure and development projects making
              the Andarum resettlement site ready for permanent settlement.
            </p>
          </div>

          <div className="space-y-8">
            {resettlementProjects.map((project, index) => (
              <Card key={index} className="border-2 hover:shadow-lg transition-all">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 rounded-lg bg-${project.color}-100`}>
                        <project.icon className={`h-8 w-8 text-${project.color}-600`} />
                      </div>
                      <div>
                        <CardTitle className="text-2xl">{project.title}</CardTitle>
                        <CardDescription className="text-lg">{project.description}</CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(project.status)}`}>
                        {getStatusIcon(project.status)}
                        <span>{project.status}</span>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-slate-900">{project.progress}%</div>
                        <div className="text-sm text-slate-600">Complete</div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600">Progress</span>
                      <span className="font-medium">{project.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className={`bg-${project.color}-600 h-3 rounded-full transition-all duration-500`}
                        style={{width: `${project.progress}%`}}
                      ></div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="space-y-1">
                      <div className="text-sm font-medium text-slate-800">Budget</div>
                      <div className="text-lg font-bold text-green-600">{project.budget}</div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-sm font-medium text-slate-800">Timeline</div>
                      <div className="text-sm text-slate-600">{project.timeline}</div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-sm font-medium text-slate-800">Implementing Agency</div>
                      <div className="text-sm text-slate-600">{project.contractor}</div>
                    </div>
                    <div className="space-y-1">
                      <Button asChild variant="outline" className="w-full">
                        <Link href={`/resettlement/${project.title.toLowerCase().replace(/\s+/g, '-').replace('&', '')}`}>
                          View Details
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className={`bg-${project.color}-50 p-4 rounded-lg`}>
                    <div className="text-sm font-medium mb-3">Key Components:</div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {project.details.map((detail, idx) => (
                        <div key={idx} className="flex items-start space-x-2">
                          <span className={`text-${project.color}-600 mt-1`}>•</span>
                          <span className="text-sm text-slate-700">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Community Services Preview */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Essential Services Planning</h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              The Andarum resettlement site will feature comprehensive community services
              to ensure families have access to health, education, and essential amenities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-blue-800/50 rounded-lg">
              <Heart className="h-10 w-10 text-blue-300 mx-auto mb-4" />
              <h3 className="text-lg font-bold mb-2">Health Center</h3>
              <p className="text-sm text-blue-200">24/7 medical care with specialist outreach services</p>
            </div>
            <div className="text-center p-6 bg-blue-800/50 rounded-lg">
              <GraduationCap className="h-10 w-10 text-blue-300 mx-auto mb-4" />
              <h3 className="text-lg font-bold mb-2">Schools</h3>
              <p className="text-sm text-blue-200">Elementary through secondary education facilities</p>
            </div>
            <div className="text-center p-6 bg-blue-800/50 rounded-lg">
              <Droplets className="h-10 w-10 text-blue-300 mx-auto mb-4" />
              <h3 className="text-lg font-bold mb-2">Water & Sanitation</h3>
              <p className="text-sm text-blue-200">Clean water supply and modern sewerage systems</p>
            </div>
            <div className="text-center p-6 bg-blue-800/50 rounded-lg">
              <Building className="h-10 w-10 text-blue-300 mx-auto mb-4" />
              <h3 className="text-lg font-bold mb-2">Community Hub</h3>
              <p className="text-sm text-blue-200">Markets, meeting halls, and recreational facilities</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" className="bg-green-600 hover:bg-green-700">
              <Link href="/database/land-mapping">
                View Land Allocation System
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

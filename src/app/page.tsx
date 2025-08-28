import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  MapPin,
  Users,
  Home as HomeIcon,
  School,
  Heart,
  Truck,
  Droplets,
  FileText,
  TrendingUp,
  Calendar,
  ArrowRight,
  Shield,
  Building2,
  Database,
  Activity
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container mx-auto px-4 py-20 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold bg-blue-100 text-blue-900">
                  Government of Papua New Guinea
                </div>
                <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                  Safe, permanent homes for
                  <span className="text-blue-300"> Manam families</span>
                </h1>
                <p className="text-xl text-blue-100 leading-relaxed">
                  MaRA is delivering the Government's commitment to resettle islanders at Andarum, Bogia,
                  with essential services for health, education, water, roads and livelihoods.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-green-600 hover:bg-green-700 text-white">
                  <Link href="/resettlement">
                    <MapPin className="mr-2 h-5 w-5" />
                    View the Plan
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-900">
                  <Link href="/progress">
                    <TrendingUp className="mr-2 h-5 w-5" />
                    Track Progress
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-900">
                  <Link href="/partners">
                    <Heart className="mr-2 h-5 w-5" />
                    Partner with Us
                  </Link>
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-300">15,000+</div>
                  <div className="text-sm text-blue-200">People displaced</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-300">20</div>
                  <div className="text-sm text-blue-200">Years since 2004</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-300">2016</div>
                  <div className="text-sm text-blue-200">Act established</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-700 shadow-2xl">
                <Image
                  src="https://volcano.si.edu/gallery/photos/GVP-00438.jpg"
                  alt="Manam Island volcano - aerial view showing the active volcanic peak and surrounding vegetation"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white text-slate-900 p-4 rounded-xl shadow-lg">
                <div className="text-sm font-medium">Manam Island</div>
                <div className="text-xs text-slate-600">One of PNG's most active volcanoes</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Services Overview */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">MaRA Operations</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Comprehensive management of displacement response, resettlement development, and citizen services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Care Centers */}
            <Card className="border-2 border-red-100 hover:border-red-200 transition-colors group">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-red-100 rounded-lg group-hover:bg-red-200 transition-colors">
                    <Shield className="h-8 w-8 text-red-600" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">Care Centers Upkeep</CardTitle>
                    <CardDescription>Supporting displaced communities</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-slate-600">
                  Managing 15 care centers, volcano monitoring on Manam Island,
                  and comprehensive services for 12,500+ displaced families.
                </p>
                <div className="space-y-2">
                  <div className="text-sm font-medium text-slate-800">Key Areas:</div>
                  <ul className="text-sm text-slate-600 space-y-1">
                    <li>• Volcano monitoring & safety</li>
                    <li>• Health & education services</li>
                    <li>• Food security & shelter</li>
                    <li>• Water supply & sanitation</li>
                  </ul>
                </div>
                <Button asChild className="w-full bg-red-600 hover:bg-red-700">
                  <Link href="/care-centers">
                    View Care Centers
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Resettlement */}
            <Card className="border-2 border-green-100 hover:border-green-200 transition-colors group">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-green-100 rounded-lg group-hover:bg-green-200 transition-colors">
                    <Building2 className="h-8 w-8 text-green-600" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">Resettlement</CardTitle>
                    <CardDescription>Andarum permanent settlement</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-slate-600">
                  Developing 2,500 hectares at Andarum with K150M investment for
                  roads, housing, utilities, and community services.
                </p>
                <div className="space-y-2">
                  <div className="text-sm font-medium text-slate-800">Development Areas:</div>
                  <ul className="text-sm text-slate-600 space-y-1">
                    <li>• Road works & infrastructure</li>
                    <li>• Land allocation & titles</li>
                    <li>• Housing & utilities</li>
                    <li>• Government services center</li>
                  </ul>
                </div>
                <Button asChild className="w-full bg-green-600 hover:bg-green-700">
                  <Link href="/resettlement">
                    View Resettlement Plan
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Database System */}
            <Card className="border-2 border-blue-100 hover:border-blue-200 transition-colors group">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                    <Database className="h-8 w-8 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">Citizen Database</CardTitle>
                    <CardDescription>Land allocation & tracking</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-slate-600">
                  Advanced system tracking 15,847 registered citizens, land mapping,
                  allocations, and settlement progress monitoring.
                </p>
                <div className="space-y-2">
                  <div className="text-sm font-medium text-slate-800">System Features:</div>
                  <ul className="text-sm text-slate-600 space-y-1">
                    <li>• Land mapping & allocation</li>
                    <li>• Citizen eligibility registry</li>
                    <li>• Allocation records tracking</li>
                    <li>• Settlement progress monitoring</li>
                  </ul>
                </div>
                <Button asChild className="w-full bg-blue-600 hover:bg-blue-700">
                  <Link href="/database">
                    Access Database
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">The Story So Far</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              In 2004, large eruptions displaced thousands from Manam Island to mainland care centres.
              Parliament established MaRA under the 2016 Act to secure land and deliver permanent resettlement.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-blue-200"></div>

            <div className="space-y-12">
              {/* 2004 Eruption */}
              <div className="relative flex items-center">
                <div className="flex-1 pr-8 text-right">
                  <div className="bg-red-50 p-6 rounded-lg border border-red-200">
                    <div className="text-red-800 font-semibold mb-2">December 2004</div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">Major Volcanic Eruption</h3>
                    <p className="text-slate-600">
                      Catastrophic eruptions forced the evacuation of 9,000-15,000 Manam islanders
                      to mainland care centres along the Madang coast.
                    </p>
                  </div>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-red-500 rounded-full border-4 border-white"></div>
                <div className="flex-1 pl-8"></div>
              </div>

              {/* 2016 Act */}
              <div className="relative flex items-center">
                <div className="flex-1 pr-8"></div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-white"></div>
                <div className="flex-1 pl-8">
                  <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                    <div className="text-blue-800 font-semibold mb-2">June 2016</div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">Parliament Establishes MaRA</h3>
                    <p className="text-slate-600">
                      The Manam Resettlement Authority Act 2016 created a statutory body with mandate
                      to acquire land and deliver permanent resettlement services.
                    </p>
                  </div>
                </div>
              </div>

              {/* Present */}
              <div className="relative flex items-center">
                <div className="flex-1 pr-8 text-right">
                  <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                    <div className="text-green-800 font-semibold mb-2">2024-2025</div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">Andarum Development</h3>
                    <p className="text-slate-600">
                      Active development of resettlement infrastructure at Andarum site, with
                      government commitments and community engagement underway.
                    </p>
                  </div>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-green-500 rounded-full border-4 border-white"></div>
                <div className="flex-1 pl-8"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Executive Leadership Preview */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Leadership & Governance</h2>
            <p className="text-xl text-slate-600">
              Experienced executive management and board oversight driving MaRA's mission
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="border-2 border-purple-100 hover:border-purple-200 transition-colors">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-purple-100 rounded-lg">
                    <Users className="h-8 w-8 text-purple-600" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">Executive Management</CardTitle>
                    <CardDescription>CEO and senior leadership team</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-slate-600">
                  Led by experienced CEO and senior directors with expertise in public administration,
                  community development, and humanitarian operations.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/about/executive">
                    Meet Executive Team
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-2 border-indigo-100 hover:border-indigo-200 transition-colors">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-indigo-100 rounded-lg">
                    <Building2 className="h-8 w-8 text-indigo-600" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">Board of Directors</CardTitle>
                    <CardDescription>Strategic oversight and governance</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-slate-600">
                  Board provides strategic direction, ensures accountability, and oversees
                  implementation of resettlement programs in accordance with the Act.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/about/directors">
                    Board Profiles
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-8">
            <h2 className="text-3xl font-bold">Work with MaRA to accelerate dignified resettlement</h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Partner with us to deliver engineering, housing, WASH, education, health, and livelihoods
              solutions for Manam families transitioning to permanent homes.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="text-center">
                <HomeIcon className="h-8 w-8 text-blue-300 mx-auto mb-2" />
                <div className="font-semibold">Housing</div>
              </div>
              <div className="text-center">
                <Droplets className="h-8 w-8 text-blue-300 mx-auto mb-2" />
                <div className="font-semibold">WASH</div>
              </div>
              <div className="text-center">
                <School className="h-8 w-8 text-blue-300 mx-auto mb-2" />
                <div className="font-semibold">Education</div>
              </div>
              <div className="text-center">
                <Heart className="h-8 w-8 text-blue-300 mx-auto mb-2" />
                <div className="font-semibold">Health</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-green-600 hover:bg-green-700">
                <Link href="/partners">
                  Become a Partner
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-900">
                <Link href="/documents">
                  Download Due Diligence Pack
                  <FileText className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Updates */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-slate-900">Recent Updates</h2>
            <Button asChild variant="outline">
              <Link href="/news">
                View All News
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <div className="flex items-center space-x-2 text-sm text-slate-600">
                  <Calendar className="h-4 w-4" />
                  <span>December 2024</span>
                </div>
                <CardTitle className="text-lg">Government Releases K10M for Andarum Development</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Significant funding allocation announced to accelerate infrastructure development
                  and community services at the Andarum resettlement site.
                </CardDescription>
                <Button asChild variant="link" className="p-0 mt-2">
                  <Link href="/news/funding-announcement">Read more</Link>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center space-x-2 text-sm text-slate-600">
                  <Calendar className="h-4 w-4" />
                  <span>November 2024</span>
                </div>
                <CardTitle className="text-lg">Community Consultation at Andarum Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Extensive consultations with landowners and community leaders finalized
                  to ensure culturally appropriate resettlement planning.
                </CardDescription>
                <Button asChild variant="link" className="p-0 mt-2">
                  <Link href="/news/community-consultation">Read more</Link>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center space-x-2 text-sm text-slate-600">
                  <Calendar className="h-4 w-4" />
                  <span>October 2024</span>
                </div>
                <CardTitle className="text-lg">Environmental Impact Assessment Approved</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Comprehensive environmental safeguards approved for sustainable development
                  of the Andarum resettlement site.
                </CardDescription>
                <Button asChild variant="link" className="p-0 mt-2">
                  <Link href="/news/environmental-approval">Read more</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Users,
  Building2,
  FileText,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  Scale,
  Globe,
  Target
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">About Manam Resettlement Authority</h1>
            <p className="text-xl text-blue-100 leading-relaxed mb-8">
              A statutory authority established by the Parliament of Papua New Guinea under the
              Manam Resettlement Authority Act 2016 to facilitate permanent, safe, and dignified
              resettlement for Manam Island communities displaced by volcanic eruptions.
            </p>
            <div className="inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold bg-blue-100 text-blue-900">
              Established June 29, 2016 • Act No. 2 of 2016
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Overview */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Leadership & Governance</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              MaRA is governed by a dedicated Board of Directors and led by experienced
              executive management committed to delivering sustainable resettlement solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="border-2 border-blue-100 hover:border-blue-200 transition-colors">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <Users className="h-8 w-8 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">Executive Management</CardTitle>
                    <CardDescription>Chief Executive Officer and senior leadership team</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-slate-600">
                  Our executive team brings together decades of experience in government
                  administration, community development, and humanitarian operations.
                </p>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="text-sm font-medium text-blue-800 mb-2">Key Leadership Roles:</div>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Chief Executive Officer</li>
                    <li>• Deputy Chief Executive Officer</li>
                    <li>• Director of Operations</li>
                    <li>• Director of Community Services</li>
                    <li>• Director of Infrastructure Development</li>
                  </ul>
                </div>
                <Button asChild className="w-full">
                  <Link href="/about/executive">
                    Meet Executive Team
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-2 border-green-100 hover:border-green-200 transition-colors">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-green-100 rounded-lg">
                    <Building2 className="h-8 w-8 text-green-600" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">Board of Directors</CardTitle>
                    <CardDescription>Strategic oversight and governance body</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-slate-600">
                  The Board provides strategic direction, ensures accountability, and oversees
                  the implementation of resettlement programs in accordance with the Act.
                </p>
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="text-sm font-medium text-green-800 mb-2">Board Composition:</div>
                  <ul className="text-sm text-green-700 space-y-1">
                    <li>• Chairperson (Government Representative)</li>
                    <li>• Deputy Chairperson</li>
                    <li>• Secretary for Provincial Affairs</li>
                    <li>• Manam Community Representatives</li>
                    <li>• Independent Directors</li>
                  </ul>
                </div>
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

      {/* Mandate & Functions */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Mandate & Functions</h2>
            <p className="text-xl text-slate-600">
              As established under the Manam Resettlement Authority Act 2016
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <Target className="h-6 w-6 text-orange-600" />
                  </div>
                  <CardTitle className="text-lg">Primary Objectives</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-slate-600">
                  <li>• Acquire suitable land for permanent resettlement</li>
                  <li>• Develop essential infrastructure and services</li>
                  <li>• Facilitate orderly community relocation</li>
                  <li>• Ensure sustainable livelihoods</li>
                  <li>• Maintain cultural integrity and social cohesion</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Scale className="h-6 w-6 text-blue-600" />
                  </div>
                  <CardTitle className="text-lg">Legal Authority</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-slate-600">
                  <li>• Statutory powers under Act No. 2 of 2016</li>
                  <li>• Land acquisition and development rights</li>
                  <li>• Inter-agency coordination mandate</li>
                  <li>• Budget allocation and financial management</li>
                  <li>• Community consultation and engagement</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Globe className="h-6 w-6 text-green-600" />
                  </div>
                  <CardTitle className="text-lg">Service Delivery</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-slate-600">
                  <li>• Housing and shelter development</li>
                  <li>• Health and education services</li>
                  <li>• Water, sanitation, and utilities</li>
                  <li>• Road and transport infrastructure</li>
                  <li>• Economic development and livelihoods</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg">
              <Link href="/about/mandate">
                Read Full Mandate Document
                <FileText className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Contact MaRA</h2>
            <p className="text-xl text-slate-600">
              Get in touch with our team for inquiries, support, or collaboration opportunities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-blue-600" />
                  <CardTitle className="text-lg">Main Office</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-slate-600">
                  <p className="font-medium">Manam Resettlement Authority</p>
                  <p>P.O. Box [Number]</p>
                  <p>Madang, Papua New Guinea</p>
                  <p className="text-sm text-slate-500 mt-3">
                    Office Hours: Monday - Friday<br />
                    8:00 AM - 4:30 PM (PNG Time)
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-green-600" />
                  <CardTitle className="text-lg">Phone & Emergency</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-slate-600">
                  <div>
                    <p className="font-medium">General Inquiries</p>
                    <p>+675 [Main Number]</p>
                  </div>
                  <div>
                    <p className="font-medium text-red-600">Emergency Hotline</p>
                    <p className="text-red-600 font-bold">+675 [Emergency]</p>
                    <p className="text-xs text-red-500">24/7 for urgent issues</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-purple-600" />
                  <CardTitle className="text-lg">Email & Online</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-slate-600">
                  <div>
                    <p className="font-medium">General Email</p>
                    <p className="text-blue-600">info@mara.gov.pg</p>
                  </div>
                  <div>
                    <p className="font-medium">CEO Office</p>
                    <p className="text-blue-600">ceo@mara.gov.pg</p>
                  </div>
                  <div>
                    <p className="font-medium">Resettlement Desk</p>
                    <p className="text-blue-600">resettlement@mara.gov.pg</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button asChild variant="outline" size="lg">
              <Link href="/about/contact">
                Full Contact Directory
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

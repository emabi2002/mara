"use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Menu, Home, FileText, Users, BarChart3, Library, Newspaper, Heart, HelpCircle, X, ChevronDown, Building, MapPin, Shield, Truck, Droplets } from "lucide-react";

const navigationItems = [
  {
    title: "Home",
    href: "/",
    icon: Home,
  },
  {
    title: "About MaRA",
    href: "/about",
    icon: FileText,
    description: "Leadership, mandate, and governance",
    submenu: [
      { title: "Executive Management", href: "/about/executive" },
      { title: "Board of Directors", href: "/about/directors" },
      { title: "Mandate & Functions", href: "/about/mandate" },
      { title: "Organizational Structure", href: "/about/structure" },
      { title: "Contact Us", href: "/about/contact" },
    ],
  },
  {
    title: "Care Centers Upkeep",
    href: "/care-centers",
    icon: Shield,
    description: "Supporting displaced communities",
    submenu: [
      {
        title: "Manam Island Operations",
        href: "/care-centers/manam-island",
        items: [
          { title: "Volcano Monitoring", href: "/care-centers/manam-island/volcano-monitoring" },
          { title: "Life on Manam & Boisa", href: "/care-centers/manam-island/community-life" },
          { title: "MaRA Projects", href: "/care-centers/manam-island/projects" },
        ]
      },
      {
        title: "Care Centers & Host Villages",
        href: "/care-centers/facilities",
        items: [
          { title: "Health Services", href: "/care-centers/facilities/health" },
          { title: "Education Services", href: "/care-centers/facilities/education" },
          { title: "Food Security & Cash Crops", href: "/care-centers/facilities/food-security" },
          { title: "Shelter Improvement", href: "/care-centers/facilities/shelter" },
          { title: "Water Supply", href: "/care-centers/facilities/water" },
          { title: "Small & Medium Enterprises", href: "/care-centers/facilities/sme" },
          { title: "Law & Order", href: "/care-centers/facilities/law-order" },
        ]
      },
    ],
  },
  {
    title: "Resettlement",
    href: "/resettlement",
    icon: Building,
    description: "Andarum permanent settlement development",
    submenu: [
      { title: "Road Works", href: "/resettlement/roads" },
      { title: "Lands Work", href: "/resettlement/lands" },
      { title: "Government Services Centre", href: "/resettlement/services-centre" },
      { title: "Resettlement Housing", href: "/resettlement/housing" },
      { title: "Utilities Infrastructure", href: "/resettlement/utilities" },
      { title: "Food Security & Cash Crops", href: "/resettlement/agriculture" },
      { title: "Local Landowners Updates", href: "/resettlement/landowners" },
    ],
  },
  {
    title: "Citizen Database",
    href: "/database",
    icon: Users,
    description: "Land allocation and eligibility tracking",
    submenu: [
      { title: "Land Mapping & Allocation", href: "/database/land-mapping" },
      { title: "Eligible Citizens Registry", href: "/database/citizens" },
      { title: "Allocation Records", href: "/database/allocations" },
      { title: "Settlement Tracking", href: "/database/tracking" },
    ],
  },
  {
    title: "Progress Dashboard",
    href: "/progress",
    icon: BarChart3,
    description: "Real-time updates on resettlement milestones",
  },
  {
    title: "Documents & Policies",
    href: "/documents",
    icon: Library,
    description: "Legal framework, regulations, and reports",
  },
  {
    title: "News & Updates",
    href: "/news",
    icon: Newspaper,
    description: "Latest developments and media coverage",
  },
  {
    title: "Partners & Donors",
    href: "/partners",
    icon: Heart,
    description: "How to support our mission",
  },
];

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [activeDropdown, setActiveDropdown] = React.useState<string | null>(null);

  const handleDropdownToggle = (itemTitle: string) => {
    setActiveDropdown(activeDropdown === itemTitle ? null : itemTitle);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo and Title */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-lg bg-blue-600 flex items-center justify-center">
              <span className="text-white font-bold text-lg">M</span>
            </div>
            <div className="hidden md:block">
              <h1 className="text-lg font-semibold text-slate-900">Manam Resettlement Authority</h1>
              <p className="text-xs text-slate-600">Government of Papua New Guinea</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-2">
            <Link href="/" className="px-3 py-2 text-sm font-medium hover:text-blue-600 transition-colors">
              Home
            </Link>

            {navigationItems.slice(1).map((item) => (
              <div key={item.title} className="relative group">
                {item.submenu ? (
                  <>
                    <button className="flex items-center px-3 py-2 text-sm font-medium hover:text-blue-600 transition-colors">
                      {item.title}
                      <ChevronDown className="ml-1 h-3 w-3" />
                    </button>
                    <div className="absolute top-full left-0 w-64 bg-white border border-gray-200 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                      <div className="p-2">
                        {item.submenu.map((subItem) => (
                          <div key={subItem.title}>
                            <Link
                              href={subItem.href}
                              className="block px-3 py-2 text-sm text-slate-700 hover:text-blue-600 hover:bg-slate-50 rounded transition-colors"
                            >
                              {subItem.title}
                            </Link>
                            {'items' in subItem && subItem.items && (
                              <div className="ml-4 border-l border-gray-200 pl-3 mt-1">
                                {subItem.items.map((nestedItem) => (
                                  <Link
                                    key={nestedItem.title}
                                    href={nestedItem.href}
                                    className="block px-2 py-1 text-xs text-slate-600 hover:text-blue-600 hover:bg-slate-50 rounded transition-colors"
                                  >
                                    {nestedItem.title}
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <Link href={item.href} className="px-3 py-2 text-sm font-medium hover:text-blue-600 transition-colors">
                    {item.title}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          {/* Mobile Navigation Toggle */}
          <Button
            variant="outline"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t max-h-96 overflow-y-auto">
              {navigationItems.map((item) => (
                <div key={item.href}>
                  {item.submenu ? (
                    <div>
                      <button
                        onClick={() => handleDropdownToggle(item.title)}
                        className="flex items-center justify-between w-full px-3 py-2 text-base font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50 rounded-md transition-colors"
                      >
                        <div className="flex items-center space-x-3">
                          <item.icon className="h-5 w-5" />
                          <span>{item.title}</span>
                        </div>
                        <ChevronDown className={cn(
                          "h-4 w-4 transition-transform",
                          activeDropdown === item.title ? "rotate-180" : ""
                        )} />
                      </button>
                      {activeDropdown === item.title && (
                        <div className="ml-8 mt-1 space-y-1">
                          {item.submenu.map((subItem) => (
                            <div key={subItem.title}>
                              <Link
                                href={subItem.href}
                                className="block px-3 py-2 text-sm text-slate-600 hover:text-blue-600 hover:bg-slate-50 rounded transition-colors"
                                onClick={() => setMobileMenuOpen(false)}
                              >
                                {subItem.title}
                              </Link>
                              {'items' in subItem && subItem.items && (
                                <div className="ml-4 space-y-1">
                                  {subItem.items.map((nestedItem) => (
                                    <Link
                                      key={nestedItem.title}
                                      href={nestedItem.href}
                                      className="block px-3 py-1 text-xs text-slate-500 hover:text-blue-600 hover:bg-slate-50 rounded transition-colors"
                                      onClick={() => setMobileMenuOpen(false)}
                                    >
                                      {nestedItem.title}
                                    </Link>
                                  ))}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      className="flex items-center space-x-3 px-3 py-2 text-base font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50 rounded-md transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <item.icon className="h-5 w-5" />
                      <span>{item.title}</span>
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

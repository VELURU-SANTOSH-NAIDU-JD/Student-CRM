"use client"

import Link from "next/link"
import { ArrowRight, Plane, Globe2, GraduationCap, Users } from "lucide-react"

export default function Home() {
  return (
    <div className="bg-slate-50 min-h-screen font-sans">
      {/* Navigation */}
      <header className="absolute inset-x-0 top-0 z-50">
        <nav className="flex items-center justify-between p-6 lg:px-8" aria-label="Global">
          <div className="flex lg:flex-1">
            <Link href="/" className="-m-1.5 p-1.5 flex items-center gap-2">
              <span className="sr-only">Roy's Consultants</span>
              <Globe2 className="h-8 w-8 text-blue-600" />
              <span className="font-bold text-xl text-gray-900 tracking-tight">Roy's Consultants</span>
            </Link>
          </div>
          <div className="hidden lg:flex lg:gap-x-12">
            <Link href="#" className="text-sm font-semibold leading-6 text-gray-900">Study Destinations</Link>
            <Link href="#" className="text-sm font-semibold leading-6 text-gray-900">Services</Link>
            <Link href="#" className="text-sm font-semibold leading-6 text-gray-900">Company</Link>
          </div>
          <div className="lg:flex lg:flex-1 lg:justify-end gap-4">
            <Link href="/login" className="text-sm font-semibold leading-6 text-gray-900">Log in</Link>
            <Link href="#" className="text-sm font-semibold leading-6 text-white bg-blue-600 px-4 py-2 rounded-md hover:bg-blue-500 transition-colors">Free Assessment</Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <div className="relative isolate px-6 pt-14 lg:px-8 bg-blue-900 overflow-hidden">
        <div className="absolute inset-y-0 right-1/2 -z-10 -mr-96 w-[200%] origin-top-right skew-x-[-30deg] bg-white shadow-xl shadow-blue-600/10 ring-1 ring-blue-50 sm:-mr-80 lg:-mr-96" aria-hidden="true"></div>
        <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl mb-6">
              Your Journey to a Top Global University Starts Here
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Expert counseling, seamless application management, and high visa success rates. We manage everything while you focus on dreaming big.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link href="#" className="rounded-md bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 flex items-center gap-2 transition-all">
                Book a Consultation <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/login" className="text-sm font-semibold leading-6 text-gray-900 flex items-center gap-2 group">
                Student Portal <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features/Stats Section */}
      <div className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:max-w-none">
            <div className="mt-16 sm:mt-20 lg:mt-24">
              <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                <div className="flex flex-col">
                  <dt className="text-base font-semibold leading-7 text-gray-900 flex items-center gap-3">
                    <div className="bg-blue-100 p-2 rounded-lg"><Plane className="h-5 w-5 text-blue-600" /></div>
                    98% Visa Success Rate
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                    <p className="flex-auto">Our rigorous mock interviews and document checklists ensure you are perfectly prepared for your visa.</p>
                  </dd>
                </div>
                <div className="flex flex-col">
                  <dt className="text-base font-semibold leading-7 text-gray-900 flex items-center gap-3">
                    <div className="bg-blue-100 p-2 rounded-lg"><GraduationCap className="h-5 w-5 text-blue-600" /></div>
                    500+ Partner Universities
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                    <p className="flex-auto">From Ivy League to top destinations in UK, Aus, and Canada, we match you with the best fit for your profile.</p>
                  </dd>
                </div>
                <div className="flex flex-col">
                  <dt className="text-base font-semibold leading-7 text-gray-900 flex items-center gap-3">
                    <div className="bg-blue-100 p-2 rounded-lg"><Users className="h-5 w-5 text-blue-600" /></div>
                    Dedicated Counselors
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                    <p className="flex-auto">Get 1-on-1 personalized guidance from course selection until you land safely in your destination country.</p>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

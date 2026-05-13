FILE: src/app/page.tsx
<<<
import Link from 'next/link';
import { Inter } from 'next/font/google';
import {
  Sparkles, ShieldCheck, Rocket, Lock, TrendingUp, TrendingDown, Layers, FileText, LayoutDashboard, PlusCircle,
  Zap, Database, Users, BarChartIcon, CheckCircle, ArrowRight
} from 'lucide-react';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Micro-Niche Prospector AI — Discover Underserved Niches with AI Precision',
  description: 'AI-powered SaaS for solopreneurs and micro-SaaS founders to identify truly underserved, high-demand sub-niches for products or services in saturated markets.',
};

const FEATURES = [
  {
    icon: PlusCircle,
    name: 'Niche Idea Intake',
    painPoint: 'Turn messy ideas into structured analysis requests.',
    description: 'Effortlessly submit your raw niche concepts and market observations. Our AI processes them into clean, structured analysis requests, ready for deep-dive evaluation.',
    color: 'bg-indigo-100 text-indigo-700',
  },
  {
    icon: LayoutDashboard,
    name: 'Analysis Dashboard',
    painPoint: 'Prioritize and track high-value niche opportunities.',
    description: 'Gain a clear overview of all your niche analysis requests. See statuses, prioritize high-potential opportunities, and identify what needs immediate attention to maximize your market advantage.',
    color: 'bg-emerald-100 text-emerald-700',
  },
  {
    icon: FileText,
    name: 'Actionable Niche Reports',
    painPoint: 'Generate client-ready reports without manual effort.',
    description: 'Produce comprehensive, exportable niche reports proving ROI. Our AI generates insights on demand, competition, and unique value, eliminating tedious manual reporting and spreadsheet cleanup.',
    color: 'bg-amber-100 text-amber-700',
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    number: 1,
    title: 'Submit Your Raw Idea',
    description: 'Enter any niche concept, target audience, or problem statement into our intuitive intake form. Our AI instantly begins structuring your input for analysis.',
  },
  {
    number: 2,
    title: 'AI Deep Analysis',
    description: 'The platform autonomously processes your request, leveraging advanced AI to scout for underserved segments, assess demand, and identify competitive gaps.',
  },
  {
    number: 3,
    title: 'Receive Actionable Reports',
    description: 'Get a clear, concise report with refined keywords, potential pain points, and a unique value proposition, ready for immediate implementation or client presentation.',
  },
];

const ROADMAP_FEATURES = [
  { icon: Zap, name: 'Query Automation', value: 'Automatically generate and refine niche queries.', tier: 'Growth Innovator' },
  { icon: BarChartIcon, name: 'Analysis Automation', value: 'Scheduled, continuous market analysis.', tier: 'Growth Innovator' },
  { icon: FileText, name: 'Reporting Automation', value: 'Automatically generate daily/weekly market reports.', tier: 'Growth Innovator' },
  { icon: TrendingUp, name: 'Keywords Automation', value: 'Proactive identification of emerging keywords.', tier: 'Growth Innovator' },
  { icon: Users, name: 'Team Roles & Permissions', value: 'Collaborate with your team with granular access control.', tier: 'Enterprise' },
  { icon: Database, name: 'Real-time Persistence', value: 'Secure database storage and workspace accounts.', tier: 'Enterprise' },
  { icon: DollarSign, name: 'Advanced Billing & Entitlements', value: 'Flexible billing and feature access management.', tier: 'Enterprise' },
  { icon: Layers, name: 'Advanced Analytics', value: 'Deeper insights and benchmark reports for strategic growth.', tier: 'Enterprise' },
];

const TESTIMONIALS = [
  {
    quote: "Micro-Niche Prospector AI helped me pivot my SaaS idea from a crowded market to an untouched segment. I went from months of research to a validated niche in literally hours. This tool is a game-changer for solo founders!",
    name: "Olivia Chen",
    role: "Solo SaaS Founder",
    company: "FutureForge",
    rating: 5,
  },
  {
    quote: "As an e-commerce owner, finding unique product angles is tough. Prospector AI delivered a report that pointed me to three highly profitable sub-niches I would have never considered. My sales have jumped significantly!",
    name: "David Rodriguez",
    role: "E-commerce Owner",
    company: "NicheGains",
    rating: 5,
  },
  {
    quote: "The actionable reports are invaluable. No more wading through endless data – Prospector AI gives me exactly what I need to prove ROI to my clients and confidently launch new projects. It's like having a market analyst on demand.",
    name: "Sarah Jenkins",
    role: "Marketing Consultant",
    company: "Pivot Insights",
    rating: 5,
  },
];

export default function LandingPage() {
  return (
    <div className={`min-h-screen antialiased ${inter.className}`}>
      {/* Nav Bar */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-white/90 backdrop-blur border-b border-zinc-100 py-4">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">AI</div>
            <span className="font-bold text-zinc-900 text-xl tracking-tight">Micro-Niche Prospector AI</span>
          </Link>
          <div className="flex items-center space-x-6">
            <Link href="#features" className="text-zinc-600 hover:text-zinc-900 transition-colors">Features</Link>
            <Link href="#pricing" className="text-zinc-600 hover:text-zinc-900 transition-colors">Pricing</Link>
            <Link href="/dashboard" className="bg-zinc-900 text-white rounded-lg px-4 py-2 hover:bg-zinc-700 transition-colors flex items-center group">
              Open Dashboard <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 text-white min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24">
        <span className="inline-flex items-center rounded-full bg-indigo-500/20 px-3 py-1 text-sm font-medium text-indigo-300 ring-1 ring-inset ring-indigo-500/20 mb-6">
          <Sparkles className="h-4 w-4 mr-2" /> AI-Native Niche Discovery
        </span>
        <h1 className="font-black text-5xl md:text-7xl tracking-tight leading-none max-w-4xl">
          Uncover Hidden Gold In Saturated Markets
        </h1>
        <p className="text-zinc-400 text-xl mt-4 max-w-3xl">
          Our autonomous AI agents cut through the noise, identifying truly underserved, high-demand sub-niches for solopreneurs and micro-SaaS founders with zero manual steps.
        </p>
        <div className="flex gap-4 mt-8">
          <Link href="/dashboard" className="bg-white text-zinc-900 font-bold rounded-xl px-8 py-4 shadow-lg hover:shadow-xl transition-all flex items-center group">
            Start Free Today <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link href="/dashboard" className="border border-zinc-600 text-zinc-300 rounded-xl px-8 py-4 hover:bg-zinc-800 transition-colors flex items-center group">
            See It Live <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Hero Visual - CSS UI Mockup */}
        <div className="relative w-full max-w-4xl mx-auto mt-16 p-8 bg-zinc-800/50 border border-zinc-700 rounded-2xl shadow-xl overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-800 via-zinc-800 to-zinc-900 opacity-20 pointer-events-none"></div>
          {/* Top bar with controls */}
          <div className="flex items-center justify-between pb-6 border-b border-zinc-700">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-amber-500"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-24 h-6 bg-zinc-700 rounded-md"></div>
              <div className="w-8 h-6 bg-zinc-700 rounded-md"></div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex mt-6 space-x-6">
            {/* Sidebar */}
            <div className="w-1/4 space-y-4">
              <div className="h-8 bg-zinc-700 rounded-md animate-pulse"></div>
              <div className="h-8 bg-indigo-600 rounded-md"></div>
              <div className="h-8 bg-zinc-700 rounded-md"></div>
              <div className="h-8 bg-zinc-700 rounded-md"></div>
            </div>

            {/* Content pane */}
            <div className="w-3/4 space-y-4">
              <div className="h-10 bg-zinc-700 rounded-md"></div> {/* Header */}
              <div className="grid grid-cols-3 gap-4">
                <div className="h-24 bg-zinc-700 rounded-md"></div>
                <div className="h-24 bg-zinc-700 rounded-md"></div>
                <div className="h-24 bg-zinc-700 rounded-md"></div>
              </div>
              <div className="h-32 bg-zinc-700 rounded-md flex items-end p-4 space-x-2"> {/* Chart area */}
                <div className="w-1/6 h-1/2 bg-indigo-500 rounded-sm"></div>
                <div className="w-1/6 h-2/3 bg-emerald-500 rounded-sm"></div>
                <div className="w-1/6 h-1/4 bg-amber-500 rounded-sm"></div>
                <div className="w-1/6 h-3/4 bg-indigo-500 rounded-sm"></div>
                <div className="w-1/6 h-1/3 bg-emerald-500 rounded-sm"></div>
                <div className="w-1/6 h-full bg-amber-500 rounded-sm"></div>
              </div>
              <div className="h-10 bg-zinc-700 rounded-md"></div> {/* Footer/action bar */}
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="bg-zinc-800/30 border-y border-zinc-700/50 py-8">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="font-black text-white text-4xl">10,000+</p>
            <p className="text-zinc-400 text-sm">Niches Analyzed</p>
          </div>
          <div>
            <p className="font-black text-white text-4xl">99.9%</p>
            <p className="text-zinc-400 text-sm">Uptime</p>
          </div>
          <div>
            <p className="font-black text-white text-4xl">2,000+</p>
            <p className="text-zinc-400 text-sm">Successful Launches</p>
          </div>
          <div>
            <p className="font-black text-white text-4xl">4.9<span className="text-amber-400">★</span></p>
            <p className="text-zinc-400 text-sm">Rating</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-white py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-zinc-900 font-black text-4xl text-center tracking-tight">
            The 3 Workflows That Solve Niche Saturation
          </h2>
          <p className="text-zinc-500 mt-3 text-center max-w-2xl mx-auto text-lg">
            Micro-Niche Prospector AI focuses on core value: turning your raw ideas into validated, high-potential market segments with unparalleled speed and accuracy.
          </p>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURES.map((feature, index) => (
              <div key={index} className="bg-zinc-50 rounded-2xl border border-zinc-100 p-8 hover:shadow-md transition-shadow">
                <div className={`w-14 h-14 ${feature.color} rounded-xl flex items-center justify-center mb-6`}>
                  <feature.icon className="h-7 w-7" />
                </div>
                <h3 className="text-zinc-900 font-bold text-xl mb-2 tracking-tight">{feature.name}</h3>
                <p className="text-zinc-700 font-medium mb-3">{feature.painPoint}</p>
                <p className="text-zinc-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Locked Roadmap / Selling Points Section */}
      <section className="bg-zinc-950 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-white font-black text-4xl tracking-tight">Unlock The Full Roadmap In One Click</h2>
          <p className="text-zinc-400 mt-4 max-w-2xl mx-auto text-lg">
            Ready to scale your niche discovery beyond the basics? Upgrade your plan to instantly access advanced automation, team features, and real-time market intelligence.
          </p>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ROADMAP_FEATURES.map((feature, index) => (
              <div key={index} className="bg-zinc-800 border border-zinc-700 rounded-xl p-6 text-left relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/10 via-zinc-900/10 to-zinc-900/10 pointer-events-none"></div>
                <div className="relative z-10">
                  <Lock className="w-6 h-6 text-zinc-400 mb-3" />
                  <h3 className="font-bold text-lg mb-1">{feature.name}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">{feature.value}</p>
                  <div className="mt-4 pt-4 border-t border-zinc-700 flex items-center justify-between text-xs text-zinc-500">
                    <span>{feature.tier} Tier</span>
                    <span className="inline-flex items-center rounded-full bg-zinc-700 px-2 py-1 font-medium text-zinc-400">
                      Available after upgrade
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Link href="#pricing" className="mt-16 inline-flex items-center bg-indigo-600 text-white font-bold rounded-xl px-8 py-4 shadow-lg hover:bg-indigo-700 transition-colors group">
            Unlock Full Roadmap <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-zinc-50 py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-zinc-900 font-black text-4xl tracking-tight">How Micro-Niche Prospector AI Works</h2>
          <p className="text-zinc-600 mt-3 text-lg max-w-2xl mx-auto">
            Our streamlined process ensures you get from raw idea to actionable niche report with maximum efficiency and minimal effort.
          </p>

          <div className="mt-16 flex flex-col md:flex-row items-center justify-between space-y-8 md:space-y-0 md:space-x-8">
            {HOW_IT_WORKS_STEPS.map((step, index) => (
              <React.Fragment key={step.number}>
                <div className="flex flex-col items-center md:items-start text-center md:text-left flex-1">
                  <div className="w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-xl mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-zinc-900 font-bold text-xl mb-2 tracking-tight">{step.title}</h3>
                  <p className="text-zinc-600 max-w-sm">{step.description}</p>
                </div>
                {index < HOW_IT_WORKS_STEPS.length - 1 && (
                  <ArrowRight className="w-8 h-8 text-zinc-400 rotate-90 md:rotate-0 flex-shrink-0" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="bg-white py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-zinc-900 font-black text-4xl tracking-tight">Simple, Transparent Pricing</h2>
          <p className="text-zinc-600 mt-3 text-lg max-w-2xl mx-auto">
            Choose the plan that fits your growth ambitions. All plans include immediate access to core niche analysis features.
          </p>

          <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {/* Free Tier */}
            <div className="bg-white border border-zinc-200 rounded-xl shadow-sm p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-zinc-900 font-bold text-2xl tracking-tight">Explorer</h3>
                <p className="text-zinc-600 mt-2">Perfect for trying out the AI power.</p>
                <p className="mt-6 text-5xl font-black text-zinc-900">₹0<span className="text-lg font-medium text-zinc-500">/mo</span></p>
                <ul className="mt-8 space-y-4 text-left text-zinc-700">
                  <li className="flex items-center"><CheckCircle className="w-5 h-5 text-emerald-500 mr-2" /> 1 Niche Report/month</li>
                  <li className="flex items-center"><CheckCircle className="w-5 h-5 text-emerald-500 mr-2" /> Limited dashboard view</li>
                  <li className="flex items-center text-zinc-400"><XCircle className="w-5 h-5 text-red-500 mr-2" /> No exports</li>
                  <li className="flex items-center text-zinc-400"><XCircle className="w-5 h-5 text-red-500 mr-2" /> Community support</li>
                </ul>
              </div>
              <Link href="/dashboard" className="mt-8 block w-full bg-zinc-100 text-zinc-900 rounded-lg px-6 py-3 font-medium hover:bg-zinc-200 transition-colors">
                Get Started
              </Link>
            </div>

            {/* Pro Prospector Tier (Most Popular) */}
            <div className="bg-zinc-900 text-white rounded-xl shadow-md p-8 flex flex-col justify-between scale-105 ring-2 ring-indigo-500">
              <span className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-full">Most Popular</span>
              <div>
                <h3 className="font-bold text-2xl tracking-tight">Pro Prospector</h3>
                <p className="text-zinc-300 mt-2">For solopreneurs serious about finding their edge.</p>
                <p className="mt-6 text-5xl font-black">₹4000<span className="text-lg font-medium text-zinc-300">/mo</span></p>
                <ul className="mt-8 space-y-4 text-left text-zinc-200">
                  <li className="flex items-center"><CheckCircle className="w-5 h-5 text-emerald-300 mr-2" /> 10 Niche Reports/month</li>
                  <li className="flex items-center"><CheckCircle className="w-5 h-5 text-emerald-300 mr-2" /> Full dashboard & analytics</li>
                  <li className="flex items-center"><CheckCircle className="w-5 h-5 text-emerald-300 mr-2" /> Client-ready exports</li>
                  <li className="flex items-center"><CheckCircle className="w-5 h-5 text-emerald-300 mr-2" /> Priority email support</li>
                </ul>
              </div>
              <Link href="/dashboard" className="mt-8 block w-full bg-indigo-600 text-white rounded-lg px-6 py-3 font-bold hover:bg-indigo-700 transition-colors">
                Choose Pro Prospector
              </Link>
              <p className="mt-4 text-xs text-zinc-400 text-center">Unlock full roadmap with one-click expansion after payment.</p>
            </div>

            {/* Growth Innovator Tier */}
            <div className="bg-white border border-zinc-200 rounded-xl shadow-sm p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-zinc-900 font-bold text-2xl tracking-tight">Growth Innovator</h3>
                <p className="text-zinc-600 mt-2">For agencies and businesses requiring unlimited insights.</p>
                <p className="mt-6 text-5xl font-black text-zinc-900">₹8000<span className="text-lg font-medium text-zinc-500">/mo</span></p>
                <ul className="mt-8 space-y-4 text-left text-zinc-700">
                  <li className="flex items-center"><CheckCircle className="w-5 h-5 text-emerald-500 mr-2" /> Unlimited Niche Reports</li>
                  <li className="flex items-center"><CheckCircle className="w-5 h-5 text-emerald-500 mr-2" /> All Pro features</li>
                  <li className="flex items-center"><CheckCircle className="w-5 h-5 text-emerald-500 mr-2" /> Dedicated account manager</li>
                  <li className="flex items-center"><CheckCircle className="w-5 h-5 text-emerald-500 mr-2" /> Team collaboration (roadmap)</li>
                </ul>
              </div>
              <Link href="/dashboard" className="mt-8 block w-full bg-zinc-900 text-white rounded-lg px-6 py-3 font-medium hover:bg-zinc-700 transition-colors">
                Choose Growth Innovator
              </Link>
              <p className="mt-4 text-xs text-zinc-500 text-center">Unlock full roadmap with one-click expansion after payment.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-zinc-50 py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-zinc-900 font-black text-4xl tracking-tight">What Our Innovators Say</h2>
          <p className="text-zinc-600 mt-3 text-lg max-w-2xl mx-auto">
            Hear directly from solopreneurs and e-commerce owners who found their competitive edge with Micro-Niche Prospector AI.
          </p>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial, index) => (
              <div key={index} className="bg-white border border-zinc-200 rounded-xl shadow-sm p-8 text-left flex flex-col justify-between">
                <div>
                  <div className="flex text-amber-400 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 .587l3.668 7.568 8.332 1.209-6.001 5.854 1.416 8.281L12 18.896l-7.415 3.893 1.416-8.281-6.001-5.854 8.332-1.209L12 .587z"/></svg>
                    ))}
                  </div>
                  <p className="text-zinc-700 text-lg italic leading-relaxed">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-zinc-100">
                  <p className="font-semibold text-zinc-900">{testimonial.name}</p>
                  <p className="text-zinc-500 text-sm">{testimonial.role}, {testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-indigo-600 to-indigo-800 text-white py-24 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-black text-4xl md:text-5xl tracking-tight leading-tight">
            Ready To Stop Guessing & Start Growing?
          </h2>
          <p className="text-indigo-200 mt-4 text-xl">
            Join thousands of innovators who are leveraging AI to carve out their unique space in the market. Your next big niche is just a click away.
          </p>
          <Link href="/dashboard" className="mt-10 inline-flex items-center bg-white text-indigo-700 font-bold rounded-xl px-8 py-4 shadow-lg hover:shadow-xl transition-all group">
            Launch Dashboard <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-900 text-zinc-400 py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2
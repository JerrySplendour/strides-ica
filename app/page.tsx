import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <div className="h-full relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute -bottom-8 right-10 w-72 h-72 bg-primary rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-24 sm:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <p className="text-xl text-gray-200 max-w-2xl">
                  Independent Contractor App (ICA)
                </p>
                <h1 className="text-5xl sm:text-6xl font-bold text-balance leading-tight">
                  Professional Contractor <span className="text-primary">Management</span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl">
                  Book Rides for Riders and Drivers, track earnings, and manage your professional services with a modern platform built for contractors.
                </p>
              </div>
              
              <div className="flex gap-4">
                <Link
                  href="/login"
                  className="px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-yellow-500 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  Enter Dashboard
                </Link>
                <Link
                  href="/login"
                  className="px-8 py-3 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary hover:text-primary-foreground transition-all duration-200"
                >
                  Read More
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square bg-card rounded-2xl border border-border overflow-hidden flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="w-24 h-24 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                    <svg className="w-12 h-12 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold">Ready to get started?</h3>
                  <p className="text-muted-foreground">Access your dashboard now</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      {/* <div className="border-t border-border bg-card/30 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">Powerful Features</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Real-time Analytics", desc: "Track your earnings and performance metrics in real-time", icon: "📊" },
              { title: "Service Management", desc: "Book and manage multiple service requests effortlessly", icon: "📋" },
              { title: "Professional Profile", desc: "Build your professional identity and showcase expertise", icon: "👤" },
            ].map((feature, i) => (
              <div key={i} className="bg-background border border-border rounded-xl p-8 hover:border-primary transition-colors duration-300">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div> */}
    </main>
  )
}

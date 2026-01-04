import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { ArrowRight, Zap, Shield, Globe, Users, TrendingUp } from "lucide-react"
import ScrollAnimation from "@/components/ScrollAnimation"

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section - full viewport */}
      <section className="min-h-screen flex items-center justify-center container px-4 py-24 md:py-32">
        <ScrollAnimation direction="right">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Innovative Technology Solutions
              <span className="text-primary"> for Your Business</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
              Empowering businesses with cutting-edge technology solutions that drive
              growth, efficiency, and innovation. Transform your digital presence today.
            </p>
            <div className="mt-10 flex items-center justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/contact">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/services">Learn More</Link>
              </Button>
            </div>
          </div>
        </ScrollAnimation>
      </section>

      {/* Features Section */}
      <section className="container px-4 py-16 md:py-24">
        <ScrollAnimation direction="right">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Why Choose TechNova?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              We deliver exceptional value through innovation, expertise, and dedication
            </p>
          </div>
        </ScrollAnimation>
        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          <ScrollAnimation direction="left" delay={0}>
            <Card>
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Lightning Fast</CardTitle>
                <CardDescription>
                  Optimized solutions that deliver exceptional performance and speed
                </CardDescription>
              </CardHeader>
            </Card>
          </ScrollAnimation>
          <ScrollAnimation direction="right" delay={100}>
            <Card>
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Secure & Reliable</CardTitle>
                <CardDescription>
                  Enterprise-grade security measures to protect your data and operations
                </CardDescription>
              </CardHeader>
            </Card>
          </ScrollAnimation>
          <ScrollAnimation direction="left" delay={200}>
            <Card>
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Globe className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Global Reach</CardTitle>
                <CardDescription>
                  Scalable solutions that work seamlessly across borders and time zones
                </CardDescription>
              </CardHeader>
            </Card>
          </ScrollAnimation>
          <ScrollAnimation direction="right" delay={300}>
            <Card>
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Expert Team</CardTitle>
                <CardDescription>
                  Skilled professionals dedicated to your success and growth
                </CardDescription>
              </CardHeader>
            </Card>
          </ScrollAnimation>
          <ScrollAnimation direction="left" delay={400}>
            <Card>
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Proven Results</CardTitle>
                <CardDescription>
                  Track record of delivering measurable business outcomes
                </CardDescription>
              </CardHeader>
            </Card>
          </ScrollAnimation>
          <ScrollAnimation direction="right" delay={500}>
            <Card>
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>24/7 Support</CardTitle>
                <CardDescription>
                  Round-the-clock assistance to keep your operations running smoothly
                </CardDescription>
              </CardHeader>
            </Card>
          </ScrollAnimation>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container px-4 py-16 md:py-24">
        <ScrollAnimation direction="left">
          <div className="mx-auto max-w-4xl rounded-lg border bg-muted/50 p-8 md:p-12">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to Transform Your Business?
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                Join hundreds of companies that trust TechNova for their technology needs.
                Let's build something amazing together.
              </p>
              <div className="mt-8 flex items-center justify-center gap-4">
                <Button size="lg" asChild>
                  <Link href="/contact">
                    Start Your Journey
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/about">Learn About Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </ScrollAnimation>
      </section>
    </div>
  )
}


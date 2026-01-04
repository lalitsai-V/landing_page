import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import ScrollAnimation from "@/components/ScrollAnimation"
import {
  Code,
  Cloud,
  Database,
  Smartphone,
  Search,
  Shield,
  BarChart3,
  HeadphonesIcon,
} from "lucide-react"

export default function Services() {
  const services = [
    {
      icon: Code,
      title: "Web Development",
      description:
        "Custom web applications built with modern frameworks and best practices. From responsive websites to complex web platforms.",
    },
    {
      icon: Cloud,
      title: "Cloud Solutions",
      description:
        "Migrate to the cloud with confidence. We help you leverage AWS, Azure, and GCP for scalable, cost-effective infrastructure.",
    },
    {
      icon: Database,
      title: "Database Management",
      description:
        "Design, implement, and optimize database solutions that ensure data integrity, performance, and scalability.",
    },
    {
      icon: Smartphone,
      title: "Mobile Development",
      description:
        "Native and cross-platform mobile applications for iOS and Android that deliver exceptional user experiences.",
    },
    {
      icon: Search,
      title: "Digital Strategy",
      description:
        "Comprehensive digital transformation strategies that align technology with your business objectives and goals.",
    },
    {
      icon: Shield,
      title: "Security & Compliance",
      description:
        "Protect your business with robust security measures, compliance frameworks, and risk management solutions.",
    },
    {
      icon: BarChart3,
      title: "Data Analytics",
      description:
        "Turn data into insights with advanced analytics, business intelligence, and data visualization solutions.",
    },
    {
      icon: HeadphonesIcon,
      title: "Support & Maintenance",
      description:
        "Ongoing support, monitoring, and maintenance services to keep your systems running smoothly 24/7.",
    },
  ]

  return (
    <div className="container px-4 py-16 md:py-24">
      {/* Hero Section */}
      <ScrollAnimation direction="right">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Our <span className="text-primary">Services</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            Comprehensive technology solutions tailored to your business needs. From
            development to deployment, we've got you covered.
          </p>
        </div>
      </ScrollAnimation>

      {/* Services Grid */}
      <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => {
          const Icon = service.icon
          const dir = i % 2 === 0 ? "left" : "right"
          return (
            <ScrollAnimation key={service.title} direction={dir} delay={i * 100}>
              <Card className="flex flex-col">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
              </Card>
            </ScrollAnimation>
          )
        })}
      </div>

      {/* Process Section */}
      <ScrollAnimation direction="left">
        <section className="mx-auto mt-24 max-w-4xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Our Process
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              A proven methodology for delivering successful projects
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                1
              </div>
              <h3 className="mt-4 text-xl font-semibold">Discovery</h3>
              <p className="mt-2 text-muted-foreground">
                We start by understanding your business, goals, and challenges through
                detailed consultations and analysis.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                2
              </div>
              <h3 className="mt-4 text-xl font-semibold">Design & Development</h3>
              <p className="mt-2 text-muted-foreground">
                Our team designs and builds your solution using agile methodologies,
                ensuring quality and timely delivery.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                3
              </div>
              <h3 className="mt-4 text-xl font-semibold">Deploy & Support</h3>
              <p className="mt-2 text-muted-foreground">
                We deploy your solution and provide ongoing support, monitoring, and
                optimization to ensure continued success.
              </p>
            </div>
          </div>
        </section>
      </ScrollAnimation>

      {/* CTA Section */}
      <section className="mx-auto mt-24 max-w-4xl">
        <ScrollAnimation direction="right">
          <div className="rounded-lg border bg-muted/50 p-8 md:p-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight">
              Ready to Get Started?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Let's discuss how our services can help transform your business. Schedule a
              consultation today.
            </p>
            <div className="mt-8">
              <Button size="lg" asChild>
                <Link href="/contact">Schedule a Consultation</Link>
              </Button>
            </div>
          </div>
        </ScrollAnimation>
      </section>
    </div>
  )
}


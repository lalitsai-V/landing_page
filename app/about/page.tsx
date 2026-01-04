import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Target, Award, Heart, Lightbulb } from "lucide-react"
import ScrollAnimation from "@/components/ScrollAnimation"

export default function About() {
  return (
    <div className="container px-4 py-16 md:py-24">
      {/* Hero Section */}
      <ScrollAnimation direction="right">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            About <span className="text-primary">TechNova</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            We are a forward-thinking technology company dedicated to helping businesses
            thrive in the digital age through innovative solutions and exceptional service.
          </p>
        </div>
      </ScrollAnimation>

      {/* Story Section */}
      <ScrollAnimation direction="left">
        <section className="mx-auto mt-16 max-w-4xl">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Our Story</h2>
              <div className="mt-6 space-y-4 text-muted-foreground">
                <p>
                  Founded in 2015, TechNova began with a simple mission: to make
                  cutting-edge technology accessible to businesses of all sizes. What started
                  as a small team of passionate developers has grown into a trusted partner
                  for companies worldwide.
                </p>
                <p>
                  Over the years, we've helped hundreds of businesses transform their
                  operations, streamline their processes, and achieve their goals through
                  innovative technology solutions. Our commitment to excellence and
                  customer success has been the driving force behind our growth.
                </p>
                <p>
                  Today, TechNova stands as a leader in the technology consulting space,
                  known for our expertise, reliability, and unwavering dedication to our
                  clients' success. We continue to push the boundaries of what's possible,
                  always staying ahead of the curve in an ever-evolving industry.
                </p>
              </div>
            </div>
          </div>
        </section>
      </ScrollAnimation>

      {/* Values Section */}
      <section className="mx-auto mt-24 max-w-5xl">
        <div className="text-center">
          <ScrollAnimation direction="right">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Our Values</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              The principles that guide everything we do
            </p>
          </ScrollAnimation>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
          <ScrollAnimation direction="left" delay={0}>
            <Card>
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Excellence</CardTitle>
                <CardDescription>
                  We strive for excellence in every project, delivering solutions that exceed
                  expectations and drive real results.
                </CardDescription>
              </CardHeader>
            </Card>
          </ScrollAnimation>
          <ScrollAnimation direction="right" delay={100}>
            <Card>
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Integrity</CardTitle>
                <CardDescription>
                  Honesty, transparency, and ethical practices are at the core of all our
                  business relationships and decisions.
                </CardDescription>
              </CardHeader>
            </Card>
          </ScrollAnimation>
          <ScrollAnimation direction="left" delay={200}>
            <Card>
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Lightbulb className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Innovation</CardTitle>
                <CardDescription>
                  We embrace new technologies and creative thinking to solve complex
                  challenges and unlock new possibilities.
                </CardDescription>
              </CardHeader>
            </Card>
          </ScrollAnimation>
          <ScrollAnimation direction="right" delay={300}>
            <Card>
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Commitment</CardTitle>
                <CardDescription>
                  We are deeply committed to our clients' success, going above and beyond to
                  ensure their satisfaction and growth.
                </CardDescription>
              </CardHeader>
            </Card>
          </ScrollAnimation>
        </div>
      </section>

      {/* Team Section */}
      <section className="mx-auto mt-24 max-w-4xl">
        <div className="text-center">
          <ScrollAnimation direction="right">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Our Team</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Meet the talented individuals behind TechNova
            </p>
          </ScrollAnimation>
        </div>
        <div className="mt-8 space-y-4 text-center text-muted-foreground">
          <ScrollAnimation direction="left">
            <p>
              Our team consists of over 50 skilled professionals, including software
              engineers, cloud architects, UX designers, project managers, and technology
              consultants. Each member brings unique expertise and a shared passion for
              delivering exceptional results.
            </p>
          </ScrollAnimation>
          <ScrollAnimation direction="right">
            <p>
              We believe in continuous learning and professional development, ensuring our
              team stays at the forefront of technology trends and best practices. This
              commitment to growth directly benefits our clients, who receive solutions built
              with the latest tools and methodologies.
            </p>
          </ScrollAnimation>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto mt-24 max-w-4xl">
        <ScrollAnimation direction="left">
          <div className="rounded-lg border bg-muted/50 p-8 md:p-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight">Join Us on Our Journey</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Whether you're looking to transform your business or explore new opportunities,
              we'd love to hear from you.
            </p>
            <div className="mt-8">
              <Button size="lg" asChild>
                <Link href="/contact">Get in Touch</Link>
              </Button>
            </div>
          </div>
        </ScrollAnimation>
      </section>
    </div>
  )
}


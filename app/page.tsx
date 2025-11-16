// app/page.tsx
import { ArrowRight, BriefcaseBusiness, DollarSign, TrendingUp, Users, Quote, Facebook, Twitter, Linkedin } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function Home() {
  // Hero badges
  const badges = [
    "Business Consulting",
    "Start-up & Scale-up",
    "International Community",
    "Finance",
  ]

  // Services data
  const services = [
    {
      icon: BriefcaseBusiness,
      title: "Business Consulting",
      desc:
        "We provide expert business consulting to new entrepreneurs and startups, guiding them towards sustainable success through strategic planning and informed decision-making.",
    },
    {
      icon: TrendingUp,
      title: "Start-up & Scale-up",
      desc:
        "We provide expert business consulting to new entrepreneurs and startups, guiding them towards sustainable success through strategic planning and informed decision-making.",
    },
    {
      icon: Users,
      title: "International Business",
      desc:
        "Our International Business team guides entrepreneurs in exploring export opportunities, providing expert insights and strategic support to expand their reach in global markets.",
    },
    {
      icon: DollarSign,
      title: "Finance",
      desc:
        "We provide expert business consulting to new entrepreneurs and startups, guiding them towards sustainable success through strategic planning and informed decision-making.",
    },
  ]

  // Testimonials data
  const testimonials = [
    {
      name: "Mr. Mohammed Arifuddin",
      quote: "Being a proud member of Rifah Chamber of Commerce & Industry, we at Maisan Soft Technologies Pvt. Ltd. have received great business opportunities, valuable connections, and strong networking support. We got Collaboration Opportunities also. Rifah has truly helped us grow and expand our reach. We are grateful to be part of such a vibrant business community",
      image: "/images/MohammedArifuddin.jpg",
    },
    {
      name: "Mr. M Bilal Amla Rahimi",
      quote: "I am honored to be a member of Rifah Chamber of Commerce and Industry, which provides a valuable platform for ethical business growth, networking, and collaboration",
      image: "/images/MohammedBilal.jpg",
    },
    {
      name: "Mr. Noorahmed Hosamani",
      quote: "Rifah provided me the best collaboration resulting in formation of a new company along with two of Rifah brothers. I have been in Rifah since two years and I am more than happy to say that I have the best experience with the members in exchanging the business.",
      image: "/images/NoorahmedHosamani.jpg",
    },
    {
      name: "Mr. Raashid Sherif",
      quote: "Rifah Chamber of Commerce is one of the most active chambers of commerce that we have been associated with. Rifah is growing rapidly and allows access to a large network of like-minded entrepreneurs who are looking to grow together.",
      image: "/images/RaashidSherif.jpg",
    },
    {
      name: "Mr. Mohammed Valliulla",
      quote: "Four years ago, I had only a blurred vision of how I could showcase my business and my community’s businesses across India. Alhamdulillah, by the grace of Almighty Allah, our dua was suddenly accepted. He sent RCCI as an answer to that dua. Today, I am a proud member of RCCI and serving as the District President of the Mysore Sultan Chapter.",
      image: "/images/MohammedValliulla.jpg",
    },
    {
      name: "Mr. Yasir Kandoi",
      quote: "In Rifah, I learned that true success comes from giving. When we give, Allah blesses us with more. This platform has strengthened both my business and my network.",
      image: "/images/YasirKandoi.jpg",
    },
  ]

  // Why Choose Us data
  const whyChooseUs = [
    {
      title: "Expert Guidance",
      desc: "Our team of seasoned professionals provides tailored advice to help your business thrive in competitive markets.",
    },
    {
      title: "Global Network",
      desc: "Connect with a diverse community of entrepreneurs and industry leaders to unlock new opportunities worldwide.",
    },
    {
      title: "Comprehensive Support",
      desc: "From startups to established businesses, we offer end-to-end solutions to meet your unique needs.",
    },
  ]

  // Membership Plans data
  const membershipPlans = [
    {
      title: "Silver Membership",
      price: "₹3000",
      period: "for 1 year +18% GST",
      desc: "Ideal for new entrepreneurs looking to kickstart their journey with essential resources and support.",
    },
    {
      title: "Gold Membership",
      price: "₹5000",
      period: "for 2 years +18% GST",
      desc: "Perfect for growing businesses seeking enhanced networking and strategic guidance.",
    },
    {
      title: "Platinum Membership",
      price: "₹25000",
      period: "for 10 years +18% GST",
      desc: "Designed for established businesses aiming for long-term growth and global expansion.",
    },
    {
      title: "Diamond Membership",
      price: "₹50000",
      period: "for 25 years +18% GST",
      desc: "The ultimate plan for industry leaders with exclusive access to premium resources and networks.",
    },
  ]

  // Blog data
  const blogs = [
    {
      title: "How RIFAH Makes Business Better for Everyone?",
      image: "/images/blog1.jpg",
    },
    {
      title: "How to Place Your Product in the International Market: A Strategic Guide to Finding Global Buyers",
      image: "/images/blog2.jpg",
    },
    {
      title: "Building Capacity: Real-World Insights for Emerging Entrepreneurs",
      image: "/images/blog3.jpg",
    },
    {
      title: "Reviving economic strength essential for Muslim dignity: Er. Mumtaz of Rifah chamber",
      image: "/images/blog4.jpg",
    },
  ]

  return (
    <main>
      {/* ==================== HERO SECTION ==================== */}
      <section className="bg-white py-16 px-6 md:px-12 lg:py-24">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div className="space-y-6">
            <h1 className="text-6xl md:text-7xl font-bold text-background">Rifa</h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-800">
              Chamber of Commerce &amp; Industry
            </h2>
            <p className="text-muted-foreground leading-relaxed max-w-xl">
              Rifa Chamber of Commerce &amp; Industry is a non-profit organization dedicated to
              empowering businesses through ethical leadership, collaboration, and inclusive
              growth. We provide a platform for entrepreneurs, business leaders, and
              organizations to connect, learn, and grow together.
            </p>

            {/* Badges */}
            <div className="flex flex-wrap gap-3">
              {badges.map((badge) => (
                <span
                  key={badge}
                  className="px-4 py-2 border border-primary text-primary rounded-full text-sm font-medium bg-transparent"
                >
                  {badge}
                </span>
              ))}
            </div>

            {/* Learn More Link */}
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
            >
              Learn more
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Right: Image Placeholder */}
          <div className="hidden md:block bg-gray-200 border-2 border-dashed rounded-xl w-full h-96" />
        </div>
      </section>

      {/* ==================== YOUR BUSINESS OUR COMMUNITY ==================== */}
      <section className="py-20 px-6 md:px-12 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold text-background">
            Your Business Our Community
          </h2>
          <p className="text-lg text-muted-foreground">
            Our mission is to foster a thriving business ecosystem where every organization has
            access to resources, mentorship, and networks needed to succeed in today&apos;s
            competitive landscape.
          </p>
          <Button asChild size="lg">
            <Link href="/contact">Connect with Rifa</Link>
          </Button>
        </div>
      </section>

      {/* ==================== OUR SERVICES ==================== */}
      <section className="py-20 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto text-center space-y-12">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-background">
              Our Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Rifa provides a diverse range of services tailored for businesses of all sizes and
              industries.
            </p>
          </div>

          {/* Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <div
                  key={service.title}
                  className="flex flex-col items-center text-center space-y-4 p-6 rounded-lg border border-border bg-card hover:shadow-lg transition-shadow"
                >
                  <div className="p-3 rounded-full bg-primary/10 text-primary">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{service.title}</h3>
                  <p className="text-sm text-muted-foreground">{service.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ==================== TESTIMONIALS SECTION ==================== */}
      <section className="py-20 px-6 md:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center space-y-12">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-background">
              Stories of Impact
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Our client&apos;s success stories speak for themselves. We take pride in delivering
              exceptional service and solutions that make a difference. Here’s what they have
              to say about their experience with us.
            </p>
          </div>

          {/* Testimonials Slider */}
          <div className="relative overflow-hidden">
            <div className="flex animate-slide">
              {testimonials.concat(testimonials).map((testimonial, index) => (
                <div
                  key={`${testimonial.name}-${index}`}
                  className="flex-none w-full md:w-1/3 px-4"
                >
                  <div className="bg-white border border-white rounded-lg p-6 text-center space-y-4 flex flex-col justify-between min-h-[300px]">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="rounded-full mx-auto object-cover"
                      width={60}
                      height={60}
                    />
                    <h3 className="text-xl font-semibold text-primary">{testimonial.name}</h3>
                    <div className="flex justify-center">
                      <Quote className="w-6 h-6 text-primary" />
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-4">{testimonial.quote}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== WHY CHOOSE US SECTION ==================== */}
      <section className="py-20 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto text-center space-y-12">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-background">
              Why Choose Us?
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              At Rifa Chamber of Commerce & Industry, we are committed to empowering your
              business with unparalleled support and resources.
            </p>
          </div>

          {/* Why Choose Us Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyChooseUs.map((item) => (
              <div
                key={item.title}
                className="flex flex-col items-center text-center space-y-4 p-6 rounded-lg border border-white shadow bg-white hover:shadow-lg transition-shadow"
              >
                <h3 className="text-xl font-semibold text-black">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== MEMBERSHIP PLANS SECTION ==================== */}
      <section className="py-20 px-6 md:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center space-y-12">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-background">
              Membership Plans
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Tailored Solutions for Every Business Need!
            </p>
          </div>

          {/* Membership Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {membershipPlans.map((plan) => (
              <div
                key={plan.title}
                className="flex flex-col items-center text-center space-y-4 p-6 rounded-lg border border-border bg-card hover:shadow-lg transition-shadow"
              >
                <h3 className="text-xl font-semibold text-foreground">{plan.title}</h3>
                <p className="text-3xl font-bold text-primary">{plan.price}</p>
                <p className="text-sm text-muted-foreground">{plan.period}</p>
                <p className="text-sm text-muted-foreground line-clamp-3">{plan.desc}</p>
                <Button asChild>
                  <Link href="/join">Join</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== BLOG SECTION ==================== */}
      <section className="py-20 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto text-center space-y-12">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-background">
              Recent Blogs
            </h2>
          </div>

          {/* Blog Carousel */}
          <div className="relative overflow-hidden">
            <div className="flex animate-slide">
              {blogs.concat(blogs).map((blog, index) => (
                <div
                  key={`${blog.title}-${index}`}
                  className="flex-none w-full md:w-1/3 px-4"
                >
                  <div className="flex flex-col items-center text-center space-y-4">
                    <Link href="/blog">
                      <Image
                        src={blog.image}
                        alt={blog.title}
                        className="rounded-lg object-cover w-full h-48"
                        width={300}
                        height={200}
                      />
                      <h3 className="text-lg font-semibold text-black hover:text-primary transition-colors line-clamp-2">
                        {blog.title}
                      </h3>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FOOTER SECTION ==================== */}
      <footer className="bg-background py-12 px-6 md:px-12 border-t border-border">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-foreground">Rifa</h3>
            <p className="text-sm text-muted-foreground">
              Empowering businesses through ethical leadership, collaboration, and inclusive growth.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-lg font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/join" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Join Now
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-foreground mb-4">Contact Us</h4>
            <ul className="space-y-2">
              <li>
                <a href="mailto:info@rifah.org" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  info@rifah.org
                </a>
              </li>
              <li>
                <a href="tel:+91-123-456-7890" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  +91-123-456-7890
                </a>
              </li>
              <li>
                <p className="text-sm text-muted-foreground">
                  123 Business Hub, Bangalore, Karnataka, India
                </p>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-lg font-semibold text-foreground mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            &copy; 2025 Rifa Chamber of Commerce & Industry. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  )
}
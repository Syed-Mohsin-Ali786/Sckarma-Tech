import React, { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { Menu, X, Monitor, Smartphone, PenTool, Layout, CheckCircle, ArrowRight } from "lucide-react";
import { 
  SiHtml5, SiTailwindcss, SiJavascript, SiReact, SiNextdotjs, 
  SiNodedotjs, SiExpress, SiMongodb, SiPostgresql,
  SiLinkedin, SiGithub, SiInstagram, SiTiktok, SiFacebook, SiWhatsapp
} from "react-icons/si";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const formSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  description: z.string().min(20, "Please provide more details (min 20 characters)"),
});

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      description: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast.success("Request submitted successfully! We'll be in touch soon.");
    form.reset();
  }

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Work", href: "#work" },
    { name: "Team", href: "#team" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <div className="min-h-screen w-full bg-white font-sans text-body">
      {/* 1. Sticky Navigation */}
      <header className="fixed top-0 left-0 right-0 z-[1000] bg-white border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="flex-shrink-0 flex items-center gap-3">
            {/* S-icon: crops just the icon mark from logo-nobg.png using background-image */}
            <div
              aria-hidden="true"
              style={{
                width: "176px",
                height: "48px",
                backgroundImage: "url('/logo-new-nobg.png')",
                backgroundSize: "212px 212px",
                backgroundPosition: "-19px -82px",
                backgroundRepeat: "no-repeat",
                flexShrink: 0,
              }}
            />
          </a>
          
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-[15px] font-medium text-foreground hover:text-primary transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <Button variant="outline" className="border-primary text-primary hover:bg-primary/5 font-semibold" asChild>
              <a href="#contact">Get in Touch</a>
            </Button>
          </div>

          <button 
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-border p-6 flex flex-col gap-4 shadow-lg">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-lg font-medium text-foreground py-2 border-b border-border"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <Button className="w-full mt-4" asChild onClick={() => setIsMenuOpen(false)}>
              <a href="#contact">Get in Touch</a>
            </Button>
          </div>
        )}
      </header>

      {/* 2. Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden min-h-[85vh] flex items-center justify-center">
        {/* Animated Background Mesh */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" className="text-primary"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
          <motion.div 
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
            animate={{ 
              scale: [1, 1.2, 1],
              x: [0, 50, 0],
              y: [0, -50, 0]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          />
          <motion.div 
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl"
            animate={{ 
              scale: [1, 1.3, 1],
              x: [0, -50, 0],
              y: [0, 50, 0]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight mb-6"
          >
            We build the software that scales your business.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-body mb-10 max-w-2xl mx-auto"
          >
            High-performance web apps, mobile experiences, and UI/UX design tailored to your growth.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Button size="lg" className="h-14 px-8 text-lg font-semibold shadow-lg hover:shadow-xl transition-all" asChild>
              <a href="#contact">Book a Consultation</a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* 3. Tech Stack Trust Bar */}
      <section className="bg-secondary py-12 border-y border-border overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-sm font-semibold text-foreground uppercase tracking-wider mb-8">Technologies We Trust</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60">
            {[
              { icon: SiHtml5, name: "HTML5" },
              { icon: SiTailwindcss, name: "Tailwind" },
              { icon: SiJavascript, name: "JavaScript" },
              { icon: SiReact, name: "React" },
              { icon: SiNextdotjs, name: "Next.js" },
              { icon: SiNodedotjs, name: "Node.js" },
              { icon: SiExpress, name: "Express" },
              { icon: SiMongodb, name: "MongoDB" },
              { icon: SiPostgresql, name: "PostgreSQL" },
            ].map((Tech, i) => (
              <div key={i} className="flex flex-col items-center gap-2 group cursor-pointer transition-all duration-300 hover:opacity-100 hover:text-primary">
                <Tech.icon className="w-10 h-10 grayscale group-hover:grayscale-0 transition-all duration-300" />
                <span className="text-xs font-medium">{Tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Core Services Grid */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Core Services</h2>
            <p className="text-body max-w-2xl mx-auto">Expert engineering and design to transform your ideas into reality.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: Monitor,
                title: "Web Development",
                desc: "Scalable, high-performance websites and web apps built with modern frameworks."
              },
              {
                icon: Smartphone,
                title: "Mobile App Development",
                desc: "Cross-platform and native mobile experiences engineered for real-world users."
              },
              {
                icon: Layout,
                title: "UI/UX Design",
                desc: "User-centered interfaces that are both beautiful and conversion-optimized."
              },
              {
                icon: PenTool,
                title: "Graphic Design",
                desc: "Brand visuals, marketing assets, and digital design that make an impact."
              }
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full bg-white border-border hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
                  <CardContent className="p-8">
                    <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      <service.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                    <p className="text-body leading-relaxed">{service.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Featured Case Studies */}
      <section id="work" className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Work</h2>
            <p className="text-body max-w-2xl">Proven results across industries.</p>
          </div>

          <div className="space-y-24">
            {/* Project 1 */}
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
              <motion.div 
                className="w-full lg:w-1/2"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="rounded-2xl overflow-hidden shadow-2xl border border-border bg-white">
                  <img src="/images/project-1.png" alt="RetailFlow Dashboard" className="w-full h-auto object-cover aspect-video" />
                </div>
              </motion.div>
              <motion.div 
                className="w-full lg:w-1/2 space-y-6"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold">
                  E-Commerce Platform
                </div>
                <h3 className="text-3xl font-bold">RetailFlow</h3>
                <div className="flex items-start gap-3 text-lg font-medium text-foreground bg-white p-4 rounded-xl shadow-sm border border-border">
                  <CheckCircle className="w-6 h-6 text-green-500 shrink-0" />
                  <p>Reduced order processing time by 40%</p>
                </div>
                <p className="text-body text-lg leading-relaxed">
                  Built a full-stack e-commerce solution with real-time inventory management and AI-powered recommendations.
                </p>
              </motion.div>
            </div>

            {/* Project 2 */}
            <div className="flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-20">
              <motion.div 
                className="w-full lg:w-1/2"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="rounded-2xl overflow-hidden shadow-2xl border border-border bg-white flex justify-center py-8">
                  <img src="/mobile-app.png" alt="SwiftEats Mobile App" className="h-[500px] w-auto object-cover rounded-xl shadow-md border border-border" />
                </div>
              </motion.div>
              <motion.div 
                className="w-full lg:w-1/2 space-y-6"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold">
                  Mobile App
                </div>
                <h3 className="text-3xl font-bold">SwiftEats</h3>
                <div className="flex items-start gap-3 text-lg font-medium text-foreground bg-white p-4 rounded-xl shadow-sm border border-border">
                  <CheckCircle className="w-6 h-6 text-green-500 shrink-0" />
                  <p>Achieved 4.8★ rating, 50K+ downloads in 3 months</p>
                </div>
                <p className="text-body text-lg leading-relaxed">
                  Engineered a cross-platform food delivery app with live order tracking and seamless payment integration.
                </p>
              </motion.div>
            </div>

            {/* Project 3 — School Portal */}
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
              <motion.div
                className="w-full lg:w-1/2"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="rounded-2xl overflow-hidden shadow-2xl border border-border bg-white">
                  <img src="/school-portal.webp" alt="School Management Portal" className="w-full h-auto object-cover aspect-video" />
                </div>
              </motion.div>
              <motion.div
                className="w-full lg:w-1/2 space-y-6"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold">
                  School Management System
                </div>
                <h3 className="text-3xl font-bold">EduPortal</h3>
                <div className="flex items-start gap-3 text-lg font-medium text-foreground bg-white p-4 rounded-xl shadow-sm border border-border">
                  <CheckCircle className="w-6 h-6 text-green-500 shrink-0" />
                  <p>Deployed for 500+ students — managing academics end-to-end</p>
                </div>
                <p className="text-body text-lg leading-relaxed">
                  Built a fully-featured school management portal with student registration, course management, attendance tracking, grade reporting, fee collection, and a parent communication dashboard — all in one streamlined platform.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Company Photo Grid */}
      <section id="team" className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Our Co-Founders</h2>
            <p className="text-body max-w-2xl mx-auto">The minds behind Sckarma Tech — GenAI specialists and builders at heart.</p>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-8">
            {[
              {
                name: "Musharaf Hussain",
                role: "GenAI Expert & Project Manager",
                photo: "/founder1.jpg",
                portfolio: "#",
              },
              {
                name: "Syed Mohsin Ali",
                role: "GenAI Expert & Full Stack Developer",
                photo: "/founder2.jpg",
                portfolio: "#",
              },
              {
                name: "Qamar Abbas",
                role: "GenAI Expert & Project Manager",
                photo: "/founder3.jpg",
                portfolio: "#",
              },
              {
                name: "Muhammad Asadullah Ghalib",
                role: "GenAI Expert & Full Stack Developer",
                photo: "/founder4.jpg",
                portfolio: "#",
              },
            ].map((founder, i) => (
              <motion.a
                key={i}
                href={founder.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                data-testid={`card-founder-${i}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center group cursor-pointer w-[160px] shrink-0"
              >
                <div className="w-[130px] h-[130px] rounded-full overflow-hidden border-2 border-border shadow-md group-hover:border-primary group-hover:shadow-lg transition-all duration-300 mb-4">
                  <img
                    src={founder.photo}
                    alt={founder.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-400"
                  />
                </div>
                <h3 className="text-[15px] font-bold text-foreground leading-tight mb-1 group-hover:text-primary transition-colors duration-200">
                  {founder.name}
                </h3>
                <p className="text-[12px] text-body leading-snug">{founder.role}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ Section */}
      <section id="faq" className="py-24 bg-secondary">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          </div>

          <Accordion type="single" collapsible className="w-full bg-white rounded-xl shadow-sm border border-border p-2">
            {[
              {
                q: "What services does Sckarma Tech offer?",
                a: "Web development, mobile app development, UI/UX design, and graphic design services."
              },
              {
                q: "How do I start a project with you?",
                a: "Reach out via the contact form below. We'll schedule a free consultation call to discuss your needs, timeline, and budget."
              },
              {
                q: "What is your typical project timeline?",
                a: "Timelines vary by project scope. Most websites take 2-4 weeks; complex web apps take 6-12 weeks. We'll give you a clear estimate upfront."
              },
              {
                q: "Do you work with international clients?",
                a: "Yes! We work with clients globally. Our team communicates via email, video calls, and project management tools across all time zones."
              },
              {
                q: "What technologies do you specialize in?",
                a: "We specialize in React, Next.js, Node.js, Express.js, MongoDB, PostgreSQL for web; React Native and Flutter for mobile."
              },
              {
                q: "How do you handle project communication and updates?",
                a: "You'll have a dedicated project manager and access to our project dashboard with weekly progress updates and milestone tracking."
              }
            ].map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-b border-border last:border-0">
                <AccordionTrigger className="text-left font-semibold text-lg hover:text-primary py-4 px-4">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-body text-base px-4 pb-4 leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* 8. Contact Form + Company Info */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 lg:gap-24">
            
            {/* Left: Info */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Let's build something great together.</h2>
              <p className="text-body text-lg mb-12 max-w-md">
                Ready to transform your business with scalable software solutions? Get in touch today.
              </p>
              
              <div className="space-y-6 mb-12">
                <div>
                  <p className="text-sm font-semibold text-foreground uppercase tracking-wider mb-1">Email</p>
                  <a href="mailto:skarmatech@gmail.com" className="text-lg text-primary hover:underline">skarmatech@gmail.com</a>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground uppercase tracking-wider mb-1">Phone</p>
                  <a href="tel:+923478094332" className="block text-lg hover:text-primary transition-colors">+92-347-8094332</a>
                  <a href="tel:+923183650531" className="block text-lg hover:text-primary transition-colors">+92-318-3650531</a>
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">Follow Us</p>
                <div className="flex gap-3 flex-wrap">
                  {[
                    { Icon: SiGithub,    href: "https://github.com/Syed-Mohsin-Ali786/Sckarma-Tech", label: "GitHub" },
                    { Icon: SiInstagram, href: "https://www.instagram.com/reel/DZNw_-rtODz/?igsh=ejJkZ2FoMTdoOW1s", label: "Instagram" },
                    { Icon: SiTiktok,    href: "https://vm.tiktok.com/ZS92Vkq3eexUT-jkT5p/", label: "TikTok" },
                    { Icon: SiFacebook,  href: "https://www.facebook.com/share/v/1HkGfte3CC/", label: "Facebook" },
                    { Icon: SiWhatsapp,  href: "https://wa.me/923478094332", label: "WhatsApp" },
                  ].map(({ Icon, href, label }) => (
                    <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                      className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-colors">
                      <Icon size={20} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div className="bg-white rounded-2xl shadow-xl border border-border p-8 md:p-10">
              <h3 className="text-2xl font-bold mb-8">Send us a message</h3>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" {...field} className="h-12 bg-secondary/50 border-border" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Business Email</FormLabel>
                          <FormControl>
                            <Input placeholder="john@company.com" {...field} className="h-12 bg-secondary/50 border-border" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number (Optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="+1 (555) 000-0000" {...field} className="h-12 bg-secondary/50 border-border" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Project Description</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Tell us about your project goals, timeline, and requirements..." 
                            className="min-h-[150px] resize-y bg-secondary/50 border-border"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" size="lg" className="w-full h-14 text-lg font-semibold mt-4">
                    Submit Request
                  </Button>
                </form>
              </Form>
            </div>

          </div>
        </div>
      </section>

      {/* 9. Footer */}
      <footer className="bg-[#0A192F] text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mb-16">
            <div>
              <div
                aria-label="Sckarma Tech"
                style={{
                  width: "176px",
                  height: "48px",
                  backgroundImage: "url('/logo-new-nobg.png')",
                  backgroundSize: "212px 212px",
                  backgroundPosition: "-19px -82px",
                  backgroundRepeat: "no-repeat",
                  marginBottom: "24px",
                }}
              />
              <p className="text-slate-400 max-w-xs">
                Building Software That Scales. Precision engineering for ambitious businesses.
              </p>
            </div>
            
            <div className="flex flex-col gap-4">
              <h4 className="font-semibold text-lg mb-2">Quick Links</h4>
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className="text-slate-400 hover:text-white transition-colors w-fit">
                  {link.name}
                </a>
              ))}
              <a href="#contact" className="text-slate-400 hover:text-white transition-colors w-fit">Contact</a>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-6">Connect</h4>
              <div className="flex gap-3 flex-wrap">
                {[
                  { Icon: SiGithub,    href: "https://github.com/Syed-Mohsin-Ali786/Sckarma-Tech", label: "GitHub" },
                  { Icon: SiInstagram, href: "https://www.instagram.com/reel/DZNw_-rtODz/?igsh=ejJkZ2FoMTdoOW1s", label: "Instagram" },
                  { Icon: SiTiktok,    href: "https://vm.tiktok.com/ZS92Vkq3eexUT-jkT5p/", label: "TikTok" },
                  { Icon: SiFacebook,  href: "https://www.facebook.com/share/v/1HkGfte3CC/", label: "Facebook" },
                  { Icon: SiWhatsapp,  href: "https://wa.me/923478094332", label: "WhatsApp" },
                ].map(({ Icon, href, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-sm">
              © 2026 Sckarma Tech. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/923478094332"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        style={{
          position: "fixed",
          bottom: "28px",
          right: "28px",
          zIndex: 9999,
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          backgroundColor: "#25D366",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 4px 20px rgba(37,211,102,0.5)",
          transition: "transform 0.2s, box-shadow 0.2s",
        }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1.1)";
          (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 6px 24px rgba(37,211,102,0.7)";
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1)";
          (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 4px 20px rgba(37,211,102,0.5)";
        }}
      >
        <SiWhatsapp size={30} color="white" />
      </a>
    </div>
  );
}

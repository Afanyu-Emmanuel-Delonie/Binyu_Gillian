import React, { useState, useEffect } from "react";
import {
  Mail,
  Linkedin,
  Calendar,
  FileText,
  BarChart3,
  Search,
  Layout,
  MessageSquare,
  FolderOpen,
  Database,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  Menu,
  X,
  ExternalLink,
  Download,
  Award,
  CheckCircle,
  BookOpen,
  CalendarDays,
  Users, ChevronLeft, ChevronRight
} from "lucide-react";

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = [
        "home",
        "about",
        "skills",
        "experience",
        "services",
        "testimonials",
        "contact",
      ];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  const skills = {
    administrative: [
      { name: "Email Management", icon: Mail },
      { name: "Calendar Scheduling", icon: Calendar },
      { name: "Document Management", icon: FileText },
      { name: "Data Entry", icon: Database },
      { name: "Client Communication", icon: MessageSquare },
      { name: "File Organization", icon: FolderOpen },
    ],
    seo: [
      { name: "Keyword Research", icon: Search },
      { name: "On-Page SEO", icon: Layout },
      { name: "Meta Tag Optimization", icon: FileText },
      { name: "Content Formatting", icon: FileText },
      { name: "Blog Optimization", icon: TrendingUp },
      { name: "Analytics", icon: BarChart3 },
    ],
  };

  const experiences = [
    {
      company: "Zilotech",
      role: "Administrative Assistant",
      period: "2024 - 2025",
      responsibilities: [
        "Website content optimization",
        "On-page SEO improvements",
        "Metadata management",
        "SEO reporting",
        "Administrative support",
      ],
    },
    {
      company: "Afa-Virtuals",
      role: "Operations Specialist",
      period: "2024 - Present",
      responsibilities: [
        "Client communication",
        "Email and calendar management",
        "Document handling",
        "Task coordination",
      ],
    },
  ];

  const services = [
    {
      title: "Administrative Support",
      description:
        "Comprehensive virtual assistance including email management, scheduling, and client communication.",
      icon: MessageSquare,
    },
    {
      title: "Email & Calendar Management",
      description:
        "Professional inbox organization and calendar coordination to keep your business running smoothly.",
      icon: Calendar,
    },
    {
      title: "Document & File Organization",
      description:
        "Systematic document management and file organization for improved workflow efficiency.",
      icon: FolderOpen,
    },
    {
      title: "SEO Content Optimization",
      description:
        "On-page SEO improvements and content optimization to boost your online visibility.",
      icon: Search,
    },
    {
      title: "Website Metadata Management",
      description:
        "Expert meta tag optimization and structured data implementation for better search rankings.",
      icon: Layout,
    },
    {
      title: "Blog Formatting & Optimization",
      description:
        "Professional blog post formatting with SEO best practices and content structure optimization.",
      icon: TrendingUp,
    },
  ];

  const testimonials = [
    {
      text: "Binyu is extremely organized and dependable. Her administrative and SEO support helped streamline our operations.",
      author: "Sarah Mitchell",
      position: "Operations Manager, TechFlow",
    },
    {
      text: "Her attention to detail and understanding of SEO made a big difference in our online visibility.",
      author: "David Chen",
      position: "Marketing Director, GrowthLab",
    },
  ];

  const caseStudies = [
    {
      title: "E-commerce Content Optimization",
      problem:
        "Online store with poor search visibility and unoptimized product descriptions",
      solution:
        "Implemented comprehensive on-page SEO, optimized meta tags, and restructured content hierarchy",
      result: "45% increase in organic traffic within 3 months",
    },
    {
      title: "Blog SEO Enhancement",
      problem: "Company blog with low engagement and minimal search rankings",
      solution:
        "Keyword research, content formatting, internal linking structure, and metadata optimization",
      result: "60% improvement in search rankings for target keywords",
    },
    {
      title: "Administrative Workflow Optimization",
      problem:
        "Disorganized email system and inefficient scheduling causing missed opportunities",
      solution:
        "Implemented email management system, automated calendar scheduling, and standardized documentation",
      result: "30% reduction in response time and zero missed appointments",
    },
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-[#F8FAFC] font-['Outfit',sans-serif] relative overflow-x-hidden">
      {/* Animated gradient orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute w-[500px] h-[500px] rounded-full blur-[120px] opacity-20 animate-float"
          style={{
            background: "radial-gradient(circle, #38BDF8 0%, transparent 70%)",
            top: "10%",
            left: "10%",
            animationDelay: "0s",
          }}
        />
        <div
          className="absolute w-[400px] h-[400px] rounded-full blur-[100px] opacity-15 animate-float"
          style={{
            background: "radial-gradient(circle, #8B5CF6 0%, transparent 70%)",
            top: "60%",
            right: "10%",
            animationDelay: "2s",
          }}
        />
        <div
          className="absolute w-[300px] h-[300px] rounded-full blur-[80px] opacity-10 animate-float"
          style={{
            background: "radial-gradient(circle, #22D3EE 0%, transparent 70%)",
            bottom: "10%",
            left: "50%",
            animationDelay: "4s",
          }}
        />
      </div>

      {/* Custom cursor follower */}
      <div
        className="fixed w-6 h-6 border-2 border-[#38BDF8] rounded-full pointer-events-none z-50 mix-blend-difference transition-transform duration-200"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          transform: "translate(-50%, -50%)",
          opacity: 0.5,
        }}
      />

      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-40 transition-all duration-500 ${scrolled ? "bg-[#0F172A]/80 backdrop-blur-xl shadow-lg shadow-[#38BDF8]/5" : "bg-transparent"}`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold bg-gradient-to-r from-[#38BDF8] via-[#22D3EE] to-[#8B5CF6] bg-clip-text text-transparent animate-gradient">
            Binyu Gillian
          </div>

          {/* Desktop Menu - Centered */}
          <div className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
            {[
              "Home",
              "About",
              "Skills",
              "Services",
              "Testimonials",
              "Contact",
            ].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className={`relative text-sm tracking-wide transition-colors duration-300 group ${
                  activeSection === item.toLowerCase()
                    ? "text-[#38BDF8]"
                    : "text-[#CBD5E1] hover:text-[#F8FAFC]"
                }`}
              >
                {item}
                <span
                  className={`absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] transform origin-left transition-transform duration-300 ${
                    activeSection === item.toLowerCase()
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Get Started Button - Right Side */}
          <button
            onClick={() => scrollToSection("contact")}
            className="hidden md:block relative px-6 py-2.5 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] text-white font-medium text-sm tracking-wide overflow-hidden group"
          >
            <span className="relative z-10">Get Started</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-[#38BDF8] p-2"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-[#0F172A]/95 backdrop-blur-xl border-t border-[#38BDF8]/10 animate-slideDown">
            <div className="px-6 py-4 flex flex-col gap-4">
              {[
                "Home",
                "About",
                "Skills",
                "Experience",
                "Services",
                "Testimonials",
                "Contact",
              ].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-left text-[#CBD5E1] hover:text-[#38BDF8] transition-colors duration-300"
                >
                  {item}
                </button>
              ))}

              {/* Mobile Get Started Button */}
              <button
                onClick={() => scrollToSection("contact")}
                className="mt-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] text-white font-medium text-sm tracking-wide text-center"
              >
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center relative px-6 pt-20"
      >
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              <div
                className="mb-4 lg:mb-6 animate-fadeInUp opacity-0"
                style={{
                  animationDelay: "0.2s",
                  animationFillMode: "forwards",
                }}
              >
                <span className="inline-block px-4 py-2 bg-[#38BDF8]/10 border border-[#38BDF8]/30 rounded-full text-[#38BDF8] text-xs sm:text-sm font-medium">
                  Virtual Assistant & SEO Specialist
                </span>
              </div>

              <h1
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 lg:mb-6 leading-tight animate-fadeInUp opacity-0"
                style={{
                  animationDelay: "0.4s",
                  animationFillMode: "forwards",
                }}
              >
                <span className="bg-gradient-to-r from-[#F8FAFC] via-[#CBD5E1] to-[#F8FAFC] bg-clip-text text-transparent animate-gradient">
                  Helping Businesses
                </span>

                <span className="bg-gradient-to-r from-[#38BDF8] via-[#8B5CF6] to-[#22D3EE] bg-clip-text text-transparent animate-gradient">
                  {" "}
                  Stay Organized
                </span>

                <span className="bg-gradient-to-r from-[#F8FAFC] via-[#CBD5E1] to-[#F8FAFC] bg-clip-text text-transparent animate-gradient">
                  {" "}
                  and Visible Online
                </span>
              </h1>

              <p
                className="text-base sm:text-lg lg:text-xl text-[#CBD5E1] mb-8 lg:mb-12 leading-relaxed max-w-xl mx-auto lg:mx-0 animate-fadeInUp opacity-0"
                style={{
                  animationDelay: "0.6s",
                  animationFillMode: "forwards",
                }}
              >
                Combining administrative excellence with SEO expertise to
                streamline your operations and boost your online presence
              </p>

              <div
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fadeInUp opacity-0"
                style={{
                  animationDelay: "0.8s",
                  animationFillMode: "forwards",
                }}
              >
                <button
                  onClick={() => scrollToSection("contact")}
                  className="group relative px-6 lg:px-8 py-3 lg:py-4 rounded-full font-semibold overflow-hidden transition-all duration-300 hover:scale-105 text-sm lg:text-base"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6]" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="relative z-10 flex items-center justify-center gap-2 text-white">
                    Hire Me
                    <ArrowRight
                      className="group-hover:translate-x-1 transition-transform duration-300"
                      size={18}
                    />
                  </span>
                </button>

                <button
                  onClick={() => scrollToSection("services")}
                  className="group relative px-6 lg:px-8 py-3 lg:py-4 rounded-full font-semibold border-2 border-[#38BDF8] bg-transparent hover:bg-[#38BDF8]/10 transition-all duration-300 hover:scale-105 overflow-hidden text-sm lg:text-base"
                >
                  <span className="relative z-10 text-[#38BDF8] group-hover:text-white transition-colors duration-300">
                    View Services
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </button>
              </div>
            </div>

            {/* Right Content - Image with Irregular Shape */}
            <div
              className="relative mt-12 lg:mt-0 max-w-md lg:max-w-none mx-auto animate-fadeInUp opacity-0"
              style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}
            >
              {/* Animated Background Blob */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#38BDF8]/20 to-[#8B5CF6]/20 rounded-[60%_40%_30%_70%/60%_30%_70%_40%] blur-3xl animate-blob" />

              {/* Image Container with Irregular Shape */}
              <div className="relative">
                <div className="relative overflow-hidden rounded-[60%_40%_30%_70%/60%_30%_70%_40%] border-2 lg:border-4 border-[#38BDF8]/30 shadow-2xl shadow-[#38BDF8]/20">
                  <img
                    src="/assets/bg.jpg"
                    alt="Professional workspace"
                    className="w-full h-full object-cover aspect-square"
                  />
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#38BDF8]/20 to-[#8B5CF6]/20 mix-blend-overlay" />
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-3 lg:-top-4 -right-3 lg:-right-4 w-16 lg:w-24 h-16 lg:h-24 bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] rounded-full blur-xl opacity-60 animate-pulse" />
                <div
                  className="absolute -bottom-3 lg:-bottom-4 -left-3 lg:-left-4 w-20 lg:w-32 h-20 lg:h-32 bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] rounded-full blur-xl opacity-60 animate-pulse"
                  style={{ animationDelay: "1s" }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-[#38BDF8]/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-[#38BDF8] rounded-full animate-scroll" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="mb-16 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] bg-clip-text text-transparent">
              About Me
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] mx-auto rounded-full" />
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left - About Content */}
            <div className="bg-[#0F172A]/50 backdrop-blur-sm border border-[#38BDF8]/10 rounded-2xl p-8 md:p-10 hover:border-[#38BDF8]/30 transition-all duration-500 hover:shadow-xl hover:shadow-[#38BDF8]/10 group">
              <div className="space-y-5 text-[#CBD5E1] leading-relaxed">
                <p className="text-lg group-hover:text-[#F8FAFC] transition-colors duration-300">
                  Hello! I'm{" "}
                  <span className="text-[#38BDF8] font-semibold">
                    Binyu Gillian Renyu
                  </span>
                  , an Administrative Virtual Assistant passionate about helping
                  businesses thrive through exceptional organization and
                  strategic SEO support.
                </p>

                <p className="group-hover:text-[#F8FAFC] transition-colors duration-300">
                  With years of experience blending administrative excellence
                  and digital optimization, I bring a unique skill set that
                  modern businesses need. From streamlining operations to
                  boosting online visibility, I help you focus on what matters
                  most.
                </p>

                <p className="group-hover:text-[#F8FAFC] transition-colors duration-300">
                  What sets me apart? A commitment to understanding your unique
                  needs and delivering solutions that create real impact. I
                  become a trusted extension of your team, handling the details
                  while you grow your business.
                </p>
              </div>

              {/* Download Resume Button */}
              <div className="mt-8">
                <a
                  href="/path-to-your-resume.pdf"
                  download
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#38BDF8]/10 border-2 border-[#38BDF8] rounded-full text-[#38BDF8] font-semibold hover:bg-[#38BDF8] hover:text-white transition-all duration-300 group/btn"
                >
                  <Download
                    size={20}
                    className="group-hover/btn:animate-bounce"
                  />
                  Download Resume
                </a>
              </div>
            </div>

            {/* Right - CTA Card */}
            <div className="space-y-6">
              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-[#38BDF8]/10 to-[#8B5CF6]/10 border border-[#38BDF8]/30 rounded-2xl p-6 text-center hover:scale-105 transition-transform duration-300">
                  <div className="text-4xl font-bold bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] bg-clip-text text-transparent mb-2">
                    5+
                  </div>
                  <div className="text-[#CBD5E1] text-sm">Years Experience</div>
                </div>

                <div className="bg-gradient-to-br from-[#8B5CF6]/10 to-[#22D3EE]/10 border border-[#8B5CF6]/30 rounded-2xl p-6 text-center hover:scale-105 transition-transform duration-300">
                  <div className="text-4xl font-bold bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] bg-clip-text text-transparent mb-2">
                    50+
                  </div>
                  <div className="text-[#CBD5E1] text-sm">Happy Clients</div>
                </div>

                <div className="bg-gradient-to-br from-[#22D3EE]/10 to-[#38BDF8]/10 border border-[#22D3EE]/30 rounded-2xl p-6 text-center hover:scale-105 transition-transform duration-300">
                  <div className="text-4xl font-bold bg-gradient-to-r from-[#22D3EE] to-[#38BDF8] bg-clip-text text-transparent mb-2">
                    100%
                  </div>
                  <div className="text-[#CBD5E1] text-sm">
                    Client Satisfaction
                  </div>
                </div>

                <div className="bg-gradient-to-br from-[#38BDF8]/10 to-[#8B5CF6]/10 border border-[#38BDF8]/30 rounded-2xl p-6 text-center hover:scale-105 transition-transform duration-300">
                  <div className="text-4xl font-bold bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] bg-clip-text text-transparent mb-2">
                    24/7
                  </div>
                  <div className="text-[#CBD5E1] text-sm">
                    Support Available
                  </div>
                </div>
              </div>

              {/* CTA Card */}
              <div className="bg-gradient-to-br from-[#38BDF8]/20 to-[#8B5CF6]/20 border border-[#38BDF8]/30 rounded-2xl p-8 text-center backdrop-blur-sm">
                <h3 className="text-2xl font-bold text-[#F8FAFC] mb-3">
                  Ready to Get Started?
                </h3>
                <p className="text-[#CBD5E1] mb-6">
                  Let's discuss how I can help streamline your business and
                  boost your online presence.
                </p>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="group relative px-8 py-4 rounded-full font-semibold overflow-hidden transition-all duration-300 hover:scale-105 w-full sm:w-auto"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6]" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="relative z-10 flex items-center justify-center gap-2 text-white">
                    Let's Work Together
                    <ArrowRight
                      className="group-hover:translate-x-1 transition-transform duration-300"
                      size={20}
                    />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="certifications" className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto relative z-10">
          {/* Section Header */}
          <div className="mb-16 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] bg-clip-text text-transparent">
              Certifications
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] mx-auto rounded-full" />
          </div>

          {/* Certification Card */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left - Certificate Image */}
            <div className="order-2 lg:order-1">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-500" />
                <div className="relative bg-[#0F172A]/50 backdrop-blur-sm border border-[#38BDF8]/20 rounded-2xl p-4 hover:border-[#38BDF8]/40 transition-all duration-500 hover:shadow-2xl hover:shadow-[#38BDF8]/20">
                  <img
                    src="/assets/va.png"
                    alt="ALX Certificate"
                    className="w-full h-auto rounded-lg"
                  />
                </div>
              </div>
            </div>

            {/* Right - Certificate Description */}
            <div className="order-1 lg:order-2">
              <div className="bg-[#0F172A]/50 backdrop-blur-sm border border-[#38BDF8]/10 rounded-2xl p-8 md:p-10 hover:border-[#38BDF8]/30 transition-all duration-500 hover:shadow-xl hover:shadow-[#38BDF8]/10 group">
                <div className="flex items-center gap-3 mb-6">
                  <Award size={32} className="text-[#38BDF8]" />
                  <h3 className="text-2xl md:text-3xl font-bold text-[#F8FAFC]">
                    ALX Virtual Assistant Program
                  </h3>
                </div>

                <div className="space-y-4 text-[#CBD5E1] leading-relaxed">
                  <div className="flex items-start gap-3">
                    <CheckCircle
                      size={20}
                      className="text-[#38BDF8] mt-1 flex-shrink-0"
                    />
                    <p className="group-hover:text-[#F8FAFC] transition-colors duration-300">
                      <span className="font-semibold text-[#38BDF8]">
                        Issuing Organization:
                      </span>{" "}
                      ALX Africa
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar
                      size={20}
                      className="text-[#38BDF8] mt-1 flex-shrink-0"
                    />
                    <p className="group-hover:text-[#F8FAFC] transition-colors duration-300">
                      <span className="font-semibold text-[#38BDF8]">
                        Date Earned:
                      </span>{" "}
                      2024
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <BookOpen
                      size={20}
                      className="text-[#38BDF8] mt-1 flex-shrink-0"
                    />
                    <div className="group-hover:text-[#F8FAFC] transition-colors duration-300">
                      <p className="font-semibold text-[#38BDF8] mb-2">
                        Skills Acquired:
                      </p>
                      <ul className="space-y-2 ml-4">
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                          Administrative excellence and office management
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                          Professional communication and client relations
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                          Project coordination and time management
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                          Digital tools and workflow optimization
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#38BDF8]/20">
                    <p className="text-sm italic group-hover:text-[#F8FAFC] transition-colors duration-300">
                      This comprehensive program equipped me with the essential
                      skills and knowledge to excel as a virtual assistant,
                      combining technical proficiency with professional best
                      practices.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="mb-16 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] bg-clip-text text-transparent">
              Skills & Expertise
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Administrative Skills */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-[#38BDF8] mb-6 flex items-center gap-2">
                <MessageSquare size={28} />
                Administrative Skills
              </h3>
              <div className="grid gap-4">
                {skills.administrative.map((skill, index) => {
                  const Icon = skill.icon;
                  return (
                    <div
                      key={skill.name}
                      className="bg-[#0F172A]/50 backdrop-blur-sm border border-[#38BDF8]/10 rounded-xl p-4 hover:border-[#38BDF8]/40 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-lg hover:shadow-[#38BDF8]/20 group animate-slideInLeft opacity-0"
                      style={{
                        animationDelay: `${index * 0.1}s`,
                        animationFillMode: "forwards",
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-[#38BDF8]/10 rounded-lg group-hover:bg-[#38BDF8]/20 transition-colors duration-300">
                          <Icon className="text-[#38BDF8]" size={20} />
                        </div>
                        <span className="font-medium text-[#F8FAFC]">
                          {skill.name}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* SEO & Digital Skills */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-[#8B5CF6] mb-6 flex items-center gap-2">
                <Search size={28} />
                SEO & Digital Skills
              </h3>
              <div className="grid gap-4">
                {skills.seo.map((skill, index) => {
                  const Icon = skill.icon;
                  return (
                    <div
                      key={skill.name}
                      className="bg-[#0F172A]/50 backdrop-blur-sm border border-[#8B5CF6]/10 rounded-xl p-4 hover:border-[#8B5CF6]/40 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-lg hover:shadow-[#8B5CF6]/20 group animate-slideInRight opacity-0"
                      style={{
                        animationDelay: `${index * 0.1}s`,
                        animationFillMode: "forwards",
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-[#8B5CF6]/10 rounded-lg group-hover:bg-[#8B5CF6]/20 transition-colors duration-300">
                          <Icon className="text-[#8B5CF6]" size={20} />
                        </div>
                        <span className="font-medium text-[#F8FAFC]">
                          {skill.name}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="mb-16 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] bg-clip-text text-transparent">
              Work Experience
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] mx-auto rounded-full" />
          </div>

          <div className="space-y-8 flex flex-col justify-center lg:flex-row gap-6">
            {experiences.map((exp, index) => (
              <div
                key={exp.company}
                className="bg-[#0F172A]/50 backdrop-blur-sm border border-[#38BDF8]/10 rounded-2xl p-8 hover:border-[#38BDF8]/30 transition-all duration-500 hover:shadow-xl hover:shadow-[#38BDF8]/10 group animate-fadeInUp opacity-0"
                style={{
                  animationDelay: `${index * 0.2}s`,
                  animationFillMode: "forwards",
                }}
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-[#F8FAFC] mb-2 group-hover:text-[#38BDF8] transition-colors duration-300">
                      {exp.role}
                    </h3>
                    <p className="text-[#8B5CF6] font-semibold text-lg">
                      {exp.company}
                    </p>
                  </div>
                  <span className="text-[#CBD5E1] mt-2 md:mt-0 px-4 py-2 bg-[#38BDF8]/10 rounded-full text-sm">
                    {exp.period}
                  </span>
                </div>

                <div className="space-y-3">
                  {exp.responsibilities.map((responsibility, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 group/item"
                    >
                      <CheckCircle2
                        className="text-[#22D3EE] mt-1 flex-shrink-0 group-hover/item:scale-110 transition-transform duration-300"
                        size={20}
                      />
                      <span className="text-[#CBD5E1] group-hover/item:text-[#F8FAFC] transition-colors duration-300">
                        {responsibility}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="mb-16 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] bg-clip-text text-transparent">
              Services
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="bg-[#0F172A]/50 backdrop-blur-sm border border-[#38BDF8]/10 rounded-2xl p-6 hover:border-[#38BDF8]/40 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-xl hover:shadow-[#38BDF8]/20 group animate-fadeInUp opacity-0"
                  style={{
                    animationDelay: `${index * 0.1}s`,
                    animationFillMode: "forwards",
                  }}
                >
                  <div className="mb-4 p-3 bg-gradient-to-br from-[#38BDF8]/20 to-[#8B5CF6]/20 rounded-xl w-fit group-hover:scale-110 transition-transform duration-300">
                    <Icon className="text-[#38BDF8]" size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-[#F8FAFC] mb-3 group-hover:text-[#38BDF8] transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-[#CBD5E1] leading-relaxed group-hover:text-[#F8FAFC] transition-colors duration-300">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="mb-16 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] bg-clip-text text-transparent">
              Case Studies
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {caseStudies.map((study, index) => (
              <div
                key={study.title}
                className="bg-[#0F172A]/50 backdrop-blur-sm border border-[#38BDF8]/10 rounded-2xl p-6 hover:border-[#38BDF8]/40 transition-all duration-500 hover:shadow-xl hover:shadow-[#38BDF8]/20 group animate-fadeInUp opacity-0"
                style={{
                  animationDelay: `${index * 0.15}s`,
                  animationFillMode: "forwards",
                }}
              >
                <h3 className="text-xl font-bold text-[#F8FAFC] mb-4 group-hover:text-[#38BDF8] transition-colors duration-300">
                  {study.title}
                </h3>

                <div className="space-y-4">
                  <div>
                    <p className="text-[#8B5CF6] font-semibold mb-2 text-sm uppercase tracking-wider">
                      Problem
                    </p>
                    <p className="text-[#CBD5E1] text-sm leading-relaxed">
                      {study.problem}
                    </p>
                  </div>

                  <div>
                    <p className="text-[#38BDF8] font-semibold mb-2 text-sm uppercase tracking-wider">
                      Solution
                    </p>
                    <p className="text-[#CBD5E1] text-sm leading-relaxed">
                      {study.solution}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#38BDF8]/20">
                    <p className="text-[#22D3EE] font-semibold mb-2 text-sm uppercase tracking-wider">
                      Result
                    </p>
                    <p className="text-[#F8FAFC] font-bold">{study.result}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

<section id="portfolio" className="py-24 px-6 relative overflow-hidden">
  <div className="max-w-7xl mx-auto relative z-10">
    {/* Section Header */}
    <div className="mb-16 text-center">
      <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] bg-clip-text text-transparent">
        Portfolio
      </h2>
      <div className="w-24 h-1 bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] mx-auto rounded-full" />
      <p className="mt-4 text-[#CBD5E1] max-w-2xl mx-auto">
        Explore my expertise across various administrative and organizational tasks
      </p>
    </div>

    {/* Scrollable Gallery */}
    <div className="relative">
      {/* Gradient Overlays for Scroll Indication */}
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#020617] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#020617] to-transparent z-10 pointer-events-none" />
      
      {/* Scrollable Container */}
      <div className="overflow-x-auto scrollbar-hide pb-4">
        <div className="flex gap-6 min-w-max px-4">
          {/* Email Management */}
          <div className="group relative w-80 h-96 flex-shrink-0">
            <div className="absolute inset-0 bg-gradient-to-br from-[#38BDF8]/20 to-[#8B5CF6]/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative h-full bg-[#0F172A]/50 backdrop-blur-sm border border-[#38BDF8]/20 rounded-2xl overflow-hidden hover:border-[#38BDF8]/50 transition-all duration-500 hover:shadow-2xl hover:shadow-[#38BDF8]/20 hover:scale-105">
              <div className="h-64 bg-gradient-to-br from-[#38BDF8]/30 to-[#8B5CF6]/30 flex items-center justify-center overflow-hidden">
                <Mail size={80} className="text-[#38BDF8] group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#F8FAFC] mb-2 group-hover:text-[#38BDF8] transition-colors duration-300">
                  Email Management
                </h3>
                <p className="text-[#CBD5E1] text-sm">
                  Efficient inbox organization, priority filtering, and timely responses
                </p>
              </div>
            </div>
          </div>

          {/* File Management */}
          <div className="group relative w-80 h-96 flex-shrink-0">
            <div className="absolute inset-0 bg-gradient-to-br from-[#8B5CF6]/20 to-[#22D3EE]/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative h-full bg-[#0F172A]/50 backdrop-blur-sm border border-[#8B5CF6]/20 rounded-2xl overflow-hidden hover:border-[#8B5CF6]/50 transition-all duration-500 hover:shadow-2xl hover:shadow-[#8B5CF6]/20 hover:scale-105">
              <div className="h-64 bg-gradient-to-br from-[#8B5CF6]/30 to-[#22D3EE]/30 flex items-center justify-center overflow-hidden">
                <FolderOpen size={80} className="text-[#8B5CF6] group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#F8FAFC] mb-2 group-hover:text-[#8B5CF6] transition-colors duration-300">
                  File Management & Organisation
                </h3>
                <p className="text-[#CBD5E1] text-sm">
                  Systematic file structuring and easy retrieval systems
                </p>
              </div>
            </div>
          </div>

          {/* Data Entry */}
          <div className="group relative w-80 h-96 flex-shrink-0">
            <div className="absolute inset-0 bg-gradient-to-br from-[#22D3EE]/20 to-[#38BDF8]/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative h-full bg-[#0F172A]/50 backdrop-blur-sm border border-[#22D3EE]/20 rounded-2xl overflow-hidden hover:border-[#22D3EE]/50 transition-all duration-500 hover:shadow-2xl hover:shadow-[#22D3EE]/20 hover:scale-105">
              <div className="h-64 bg-gradient-to-br from-[#22D3EE]/30 to-[#38BDF8]/30 flex items-center justify-center overflow-hidden">
                <Database size={80} className="text-[#22D3EE] group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#F8FAFC] mb-2 group-hover:text-[#22D3EE] transition-colors duration-300">
                  Data Entry
                </h3>
                <p className="text-[#CBD5E1] text-sm">
                  Accurate and efficient data input with quality assurance
                </p>
              </div>
            </div>
          </div>

          {/* Online Research */}
          <div className="group relative w-80 h-96 flex-shrink-0">
            <div className="absolute inset-0 bg-gradient-to-br from-[#38BDF8]/20 to-[#8B5CF6]/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative h-full bg-[#0F172A]/50 backdrop-blur-sm border border-[#38BDF8]/20 rounded-2xl overflow-hidden hover:border-[#38BDF8]/50 transition-all duration-500 hover:shadow-2xl hover:shadow-[#38BDF8]/20 hover:scale-105">
              <div className="h-64 bg-gradient-to-br from-[#38BDF8]/30 to-[#8B5CF6]/30 flex items-center justify-center overflow-hidden">
                <Search size={80} className="text-[#38BDF8] group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#F8FAFC] mb-2 group-hover:text-[#38BDF8] transition-colors duration-300">
                  Online Research
                </h3>
                <p className="text-[#CBD5E1] text-sm">
                  Comprehensive research and data compilation for informed decisions
                </p>
              </div>
            </div>
          </div>

          {/* Calendar Management */}
          <div className="group relative w-80 h-96 flex-shrink-0">
            <div className="absolute inset-0 bg-gradient-to-br from-[#8B5CF6]/20 to-[#22D3EE]/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative h-full bg-[#0F172A]/50 backdrop-blur-sm border border-[#8B5CF6]/20 rounded-2xl overflow-hidden hover:border-[#8B5CF6]/50 transition-all duration-500 hover:shadow-2xl hover:shadow-[#8B5CF6]/20 hover:scale-105">
              <div className="h-64 bg-gradient-to-br from-[#8B5CF6]/30 to-[#22D3EE]/30 flex items-center justify-center overflow-hidden">
                <CalendarDays size={80} className="text-[#8B5CF6] group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#F8FAFC] mb-2 group-hover:text-[#8B5CF6] transition-colors duration-300">
                  Calendar Management
                </h3>
                <p className="text-[#CBD5E1] text-sm">
                  Strategic scheduling and appointment coordination
                </p>
              </div>
            </div>
          </div>

          {/* CRM Organisation */}
          <div className="group relative w-80 h-96 flex-shrink-0">
            <div className="absolute inset-0 bg-gradient-to-br from-[#22D3EE]/20 to-[#38BDF8]/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative h-full bg-[#0F172A]/50 backdrop-blur-sm border border-[#22D3EE]/20 rounded-2xl overflow-hidden hover:border-[#22D3EE]/50 transition-all duration-500 hover:shadow-2xl hover:shadow-[#22D3EE]/20 hover:scale-105">
              <div className="h-64 bg-gradient-to-br from-[#22D3EE]/30 to-[#38BDF8]/30 flex items-center justify-center overflow-hidden">
                <Users size={80} className="text-[#22D3EE] group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#F8FAFC] mb-2 group-hover:text-[#22D3EE] transition-colors duration-300">
                  CRM Organisation
                </h3>
                <p className="text-[#CBD5E1] text-sm">
                  Client relationship management and database optimization
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Hint */}
      <div className="flex justify-center mt-8 gap-2">
        <div className="flex items-center gap-2 text-[#CBD5E1] text-sm">
          <ChevronLeft size={16} className="animate-pulse" />
          <span>Scroll to explore</span>
          <ChevronRight size={16} className="animate-pulse" />
        </div>
      </div>
    </div>
  </div>
</section>


      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 px-6 relative">
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="mb-16 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] bg-clip-text text-transparent">
              Client Testimonials
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.author}
                className="bg-[#0F172A]/50 backdrop-blur-sm border border-[#38BDF8]/10 rounded-2xl p-8 hover:border-[#38BDF8]/30 transition-all duration-500 hover:shadow-xl hover:shadow-[#38BDF8]/10 group animate-fadeInUp opacity-0"
                style={{
                  animationDelay: `${index * 0.2}s`,
                  animationFillMode: "forwards",
                }}
              >
                <div className="mb-6">
                  <svg
                    className="w-12 h-12 text-[#38BDF8]/30 group-hover:text-[#38BDF8]/50 transition-colors duration-300"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>
                <p className="text-[#CBD5E1] text-lg leading-relaxed mb-6 group-hover:text-[#F8FAFC] transition-colors duration-300">
                  "{testimonial.text}"
                </p>
                <div className="border-t border-[#38BDF8]/20 pt-4">
                  <p className="text-[#F8FAFC] font-bold">
                    {testimonial.author}
                  </p>
                  <p className="text-[#8B5CF6] text-sm">
                    {testimonial.position}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 relative">
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="mb-16 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] bg-clip-text text-transparent">
              Get In Touch
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] mx-auto rounded-full" />
            <p className="text-[#CBD5E1] mt-6 text-lg">
              Ready to streamline your operations and boost your online
              presence? Let's connect!
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Form */}
            <div className="bg-[#0F172A]/50 backdrop-blur-sm border border-[#38BDF8]/10 rounded-2xl p-8 hover:border-[#38BDF8]/30 transition-all duration-500">
              <form className="space-y-6">
                <div>
                  <label className="block text-[#CBD5E1] mb-2 text-sm font-semibold">
                    Name
                  </label>
                  <input
                    type="text"
                    className="w-full bg-[#020617] border border-[#38BDF8]/20 rounded-xl px-4 py-3 text-[#F8FAFC] focus:outline-none focus:border-[#38BDF8] transition-colors duration-300"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-[#CBD5E1] mb-2 text-sm font-semibold">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full bg-[#020617] border border-[#38BDF8]/20 rounded-xl px-4 py-3 text-[#F8FAFC] focus:outline-none focus:border-[#38BDF8] transition-colors duration-300"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-[#CBD5E1] mb-2 text-sm font-semibold">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    className="w-full bg-[#020617] border border-[#38BDF8]/20 rounded-xl px-4 py-3 text-[#F8FAFC] focus:outline-none focus:border-[#38BDF8] transition-colors duration-300 resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] rounded-xl font-semibold hover:shadow-lg hover:shadow-[#38BDF8]/50 transition-all duration-300 hover:scale-105"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="bg-[#0F172A]/50 backdrop-blur-sm border border-[#38BDF8]/10 rounded-2xl p-6 hover:border-[#38BDF8]/30 transition-all duration-500 hover:shadow-lg hover:shadow-[#38BDF8]/10 group">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-[#38BDF8]/10 rounded-xl group-hover:bg-[#38BDF8]/20 transition-colors duration-300">
                    <Mail className="text-[#38BDF8]" size={24} />
                  </div>
                  <div>
                    <p className="text-[#CBD5E1] text-sm mb-1">Email</p>
                    <a
                      href="mailto:binyu@example.com"
                      className="text-[#F8FAFC] font-semibold hover:text-[#38BDF8] transition-colors duration-300"
                    >
                      binyu@example.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-[#0F172A]/50 backdrop-blur-sm border border-[#38BDF8]/10 rounded-2xl p-6 hover:border-[#38BDF8]/30 transition-all duration-500 hover:shadow-lg hover:shadow-[#38BDF8]/10 group">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-[#8B5CF6]/10 rounded-xl group-hover:bg-[#8B5CF6]/20 transition-colors duration-300">
                    <Linkedin className="text-[#8B5CF6]" size={24} />
                  </div>
                  <div>
                    <p className="text-[#CBD5E1] text-sm mb-1">LinkedIn</p>
                    <a
                      href="https://linkedin.com/in/binyu"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#F8FAFC] font-semibold hover:text-[#8B5CF6] transition-colors duration-300 flex items-center gap-2"
                    >
                      Connect with me
                      <ExternalLink size={16} />
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#38BDF8]/10 to-[#8B5CF6]/10 backdrop-blur-sm border border-[#38BDF8]/20 rounded-2xl p-8 text-center">
                <h3 className="text-xl font-bold text-[#F8FAFC] mb-3">
                  Let's Work Together
                </h3>
                <p className="text-[#CBD5E1] leading-relaxed">
                  I'm always excited to take on new projects and help businesses
                  achieve their goals. Reach out and let's discuss how I can
                  support your success!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-[#38BDF8]/10 relative">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <div className="text-2xl font-bold bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] bg-clip-text text-transparent mb-2">
                Binyu
              </div>
              <p className="text-[#CBD5E1] text-sm">
                © 2026 Binyu. All rights reserved.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="mailto:binyu@example.com"
                className="p-3 bg-[#0F172A]/50 border border-[#38BDF8]/20 rounded-xl hover:border-[#38BDF8]/50 hover:bg-[#38BDF8]/10 transition-all duration-300 hover:scale-110"
                aria-label="Email"
              >
                <Mail className="text-[#38BDF8]" size={20} />
              </a>
              <a
                href="https://linkedin.com/in/binyu"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-[#0F172A]/50 border border-[#8B5CF6]/20 rounded-xl hover:border-[#8B5CF6]/50 hover:bg-[#8B5CF6]/10 transition-all duration-300 hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin className="text-[#8B5CF6]" size={20} />
              </a>
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(30px, -30px) scale(1.1);
          }
        }
        
        @keyframes gradient {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        
        @keyframes scroll {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(12px);
          }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out;
        }
        
        .animate-slideInLeft {
          animation: slideInLeft 0.6s ease-out;
        }
        
        .animate-slideInRight {
          animation: slideInRight 0.6s ease-out;
        }
        
        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
        
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
        
        .animate-scroll {
          animation: scroll 1.5s ease-in-out infinite;
        }
        
        html {
          scroll-behavior: smooth;
        }
        
        * {
          cursor: none;
        }
        
        a, button, input, textarea {
          cursor: pointer;
        }
          @keyframes blob {
  0%, 100% {
    border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
  }
  50% {
    border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%;
  }
}

.animate-blob {
  animation: blob 7s ease-in-out infinite;
}
   .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
  .scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
      `}</style>
    </div>
  );
};

export default Portfolio;

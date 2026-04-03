"use client";

import { useState } from "react";
import Image from "next/image";

// Simple SVG Icon components
const WalletIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
  </svg>
);

const MenuIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const XIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const ArrowRightIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
  </svg>
);

const CheckIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

const ChevronDownIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

const PlusIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
  </svg>
);

const ZapIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
);

const LineChartIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4v16" />
  </svg>
);

const ShieldIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);

const SmartphoneIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
  </svg>
);

const CreditCardIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
  </svg>
);

export default function Page() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const navLinks = [
    { label: "Home", href: "#" },
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#about" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ];

  const features = [
    {
      icon: ZapIcon,
      title: "Swap in Seconds",
      description:
        "Fast, secure and seamless crypto exchange at your fingertips.",
    },
    {
      icon: LineChartIcon,
      title: "Watch Your Crypto Grow",
      description:
        "From your first swap to your first profit — stay in control of your progress.",
    },
    {
      icon: ShieldIcon,
      title: "Full Control Over Your Assets",
      description:
        "Track, trade and transfer in seconds — no complexity, no compromise.",
    },
  ];

  const pricingPlans = [
    {
      name: "Free Plan",
      price: "$0",
      description: "For daily spending, transfers, and crypto tracking.",
      features: [
        "Secure storage & transfers",
        "Real-time balance in EUR & crypto",
        "Market tracking",
        "Basic AI support",
      ],
    },
    {
      name: "Pro + AI",
      price: "$23",
      description: "For active investors who need advanced tools and insights.",
      features: [
        "Everything in Free",
        "Smart AI assistant",
        "Personalized tips based on your activity",
        "Multi-currency wallet support",
      ],
      popular: true,
    },
    {
      name: "Business Plan",
      price: "$36",
      description: "For teams, advisors, and crypto-focused businesses.",
      features: [
        "Everything in Pro + AI",
        "Multi-user access and roles",
        "Shared wallets",
        "Exportable reports",
      ],
    },
  ];

  const faqs = [
    {
      question: "How can I buy or sell cryptocurrency in the app?",
      answer:
        "Simply tap the 'Invest' or 'Exchange' button right on the home screen. Connect your card or crypto wallet, choose the currency you want to buy or sell, and follow the clear step-by-step instructions. It takes just a few moments to complete your transaction securely.",
    },
    {
      question: "Is my crypto safe in this app?",
      answer:
        "Yes, absolutely. We use bank-grade encryption and multi-layer security protocols to protect your assets. Your funds are stored in secure cold wallets with 24/7 monitoring.",
    },
    {
      question: "What cryptocurrencies are supported?",
      answer:
        "We support all major cryptocurrencies including Bitcoin, Ethereum, USDT, BNB, and many more. We're constantly adding new tokens based on user demand.",
    },
    {
      question: "Are there any fees for transactions?",
      answer:
        "We offer competitive and transparent fees. Basic transfers are free, while trading fees start at just 0.1%. Premium plans include reduced or zero fees on most transactions.",
    },
    {
      question: "Can I send or receive crypto to/from other wallets?",
      answer:
        "Yes! You can easily send crypto to any external wallet address or receive from any wallet. Just use the Send/Receive feature and enter the wallet address.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <WalletIcon className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">Zorvyn</span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Auth Buttons */}
            <div className="hidden md:flex items-center gap-4">
              <button className="text-sm text-foreground hover:text-primary transition-colors">
                Log in
              </button>
              <button className="px-4 py-2 text-sm font-medium text-primary-foreground bg-primary rounded-lg hover:bg-primary/90 transition-colors">
                Sign in
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <XIcon className="w-6 h-6 text-foreground" />
              ) : (
                <MenuIcon className="w-6 h-6 text-foreground" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-background border-t border-border">
            <nav className="flex flex-col p-4 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-foreground hover:text-primary transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div className="flex flex-col gap-2 pt-4 border-t border-border">
                <button className="text-foreground hover:text-primary transition-colors text-left">
                  Log in
                </button>
                <button className="px-4 py-2 text-sm font-medium text-primary-foreground bg-primary rounded-lg hover:bg-primary/90 transition-colors">
                  Sign in
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="pt-24 lg:pt-32 overflow-hidden">
        <div className="flex flex-col lg:flex-row items-center">
          {/* Hero Content */}
          <div className="w-full lg:w-1/2 px-4 sm:px-6 lg:px-8 lg:pl-16 xl:pl-24 py-12 lg:py-20 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent text-accent-foreground text-sm">
              <CreditCardIcon className="w-4 h-4" />
              <span>Secure Financial Systems</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Manage your money freely with a{" "}
              <span className="text-primary">digital card.</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-lg">
              Send, receive, and store crypto and fiat in one simple app — with
              instant transfers, secure storage, and a smooth interface. Build
              secure, compliant, and intelligent financial systems.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="inline-flex items-center justify-center gap-2 px-6 py-3 text-primary-foreground bg-primary rounded-xl hover:bg-primary/90 transition-colors font-medium">
                Start your free trial
                <ArrowRightIcon className="w-4 h-4" />
              </button>
              <button className="inline-flex items-center justify-center gap-2 px-6 py-3 text-foreground border border-border rounded-xl hover:bg-secondary transition-colors font-medium">
                Learn more
              </button>
            </div>
          </div>

          {/* Hero Image - touching right edge with no rounded corners on right */}
          <div className="w-full lg:w-1/2 relative h-[400px] sm:h-[500px] lg:h-[600px]">
            <Image
              src="/hero.png"
              alt="Zorvyn Financial Dashboard"
              fill
              className="object-cover object-left rounded-l-3xl lg:rounded-l-[3rem]"
              style={{ borderTopRightRadius: 0, borderBottomRightRadius: 0 }}
              priority
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent text-accent-foreground text-sm mb-6">
            <span>● About</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6 max-w-3xl mx-auto">
            Send, receive, and store crypto and fiat in one simple app — with
            instant transfers & an intuitive interface.
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Zorvyn helps startups and SMEs build secure, compliant, and
            intelligent financial systems. Custom financial architectures with
            AI-enabled solutions for budgeting, payments, compliance, and
            forecasting.
          </p>
        </div>
      </section>

      {/* Key Advantages Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-center mb-16">
            Key Advantages
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-8 bg-card rounded-2xl border border-border hover:border-primary/50 hover:shadow-xl transition-all"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">{feature.description}</p>
                {index === 1 && (
                  <button className="inline-flex items-center gap-2 mt-6 text-primary text-sm font-medium hover:underline">
                    Learn more
                    <ArrowRightIcon className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="mt-16 p-8 bg-card rounded-2xl border border-border">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              <div>
                <p className="text-4xl font-bold text-primary mb-2">99.9%</p>
                <p className="text-muted-foreground">
                  Loved by users who value speed, simplicity, and control.
                </p>
              </div>
              <div>
                <p className="text-4xl font-bold text-foreground mb-2">$950M+</p>
                <p className="text-muted-foreground">
                  Assets managed securely on our platform.
                </p>
              </div>
              <div>
                <p className="text-4xl font-bold text-foreground mb-2">150+</p>
                <p className="text-muted-foreground">
                  Countries supported worldwide.
                </p>
              </div>
              <div>
                <p className="text-4xl font-bold text-foreground mb-2">24/7</p>
                <p className="text-muted-foreground">
                  Customer support always available.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent text-accent-foreground text-sm mb-6">
              <span>● Pricing</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Flexible Plans for Every Need
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Whether you&apos;re a solo creator or managing a team, Zorvyn offers
              pricing options tailored to your needs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`relative p-8 bg-card rounded-2xl border ${
                  plan.popular
                    ? "border-primary shadow-xl scale-105"
                    : "border-border"
                } hover:shadow-xl transition-all`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                    Most Popular
                  </div>
                )}
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {plan.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-6">
                  {plan.description}
                </p>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-foreground">
                    {plan.price}
                  </span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckIcon className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-3 rounded-xl font-medium transition-colors ${
                    plan.popular
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "bg-secondary text-foreground hover:bg-secondary/80"
                  }`}
                >
                  Get started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Got Questions? <br />
              We&apos;ve got answers!
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-card rounded-xl border border-border overflow-hidden"
              >
                <button
                  className="w-full flex items-center justify-between p-6 text-left"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <span className="font-medium text-foreground">
                    {faq.question}
                  </span>
                  <div className="flex-shrink-0 ml-4">
                    {openFaq === index ? (
                      <ChevronDownIcon className="w-5 h-5 text-muted-foreground rotate-180 transition-transform" />
                    ) : (
                      <PlusIcon className="w-5 h-5 text-muted-foreground" />
                    )}
                  </div>
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-6">
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/10 via-primary/5 to-background p-8 sm:p-12 lg:p-16">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-sm mb-6">
                  <span>● Grow with Us</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
                  Create your own card design in seconds
                </h2>
                <p className="text-muted-foreground mb-8">
                  Choose your colors, fonts, and style. Full control in one app.
                  Download and start today.
                </p>
                <div className="flex flex-wrap gap-4">
                  <button className="inline-flex items-center gap-3 px-6 py-3 bg-foreground text-background rounded-xl hover:bg-foreground/90 transition-colors">
                    <SmartphoneIcon className="w-5 h-5" />
                    <div className="text-left">
                      <p className="text-xs">Download on the</p>
                      <p className="font-semibold">App Store</p>
                    </div>
                  </button>
                  <button className="inline-flex items-center gap-3 px-6 py-3 bg-foreground text-background rounded-xl hover:bg-foreground/90 transition-colors">
                    <SmartphoneIcon className="w-5 h-5" />
                    <div className="text-left">
                      <p className="text-xs">Get it on</p>
                      <p className="font-semibold">Google Play</p>
                    </div>
                  </button>
                </div>
              </div>
              <div className="flex justify-center">
                {/* Card Preview */}
                <div className="relative">
                  <div className="w-80 h-48 bg-gradient-to-br from-primary to-chart-3 rounded-2xl p-6 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform">
                    <div className="flex justify-between items-start mb-12">
                      <div className="w-12 h-8 bg-amber-400 rounded" />
                      <p className="text-primary-foreground/80 text-sm">
                        Custom Card
                      </p>
                    </div>
                    <p className="text-primary-foreground font-mono tracking-wider mb-2">
                      •••• •••• •••• 3949
                    </p>
                    <div className="flex justify-between">
                      <p className="text-primary-foreground/80 text-sm">
                        €345.86
                      </p>
                      <p className="text-primary-foreground/80 text-sm">15/29</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {/* Logo & Description */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <WalletIcon className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold text-foreground">Zorvyn</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Zorvyn simplifies crypto management and gives users control. Build
                secure, compliant, and intelligent financial systems.
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Follow Us</h4>
              <ul className="space-y-2">
                {["Twitter", "LinkedIn", "Discord", "Telegram"].map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Benefits</h4>
              <ul className="space-y-2">
                {["How It Works", "Features", "Pricing", "Support"].map(
                  (link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">
                Download and Simplify!
              </h4>
              <p className="text-sm text-muted-foreground mb-4">
                Download Zorvyn to easily manage, trade, and secure your crypto —
                all in one smart app.
              </p>
              <button className="px-4 py-2 text-sm font-medium text-primary-foreground bg-primary rounded-lg hover:bg-primary/90 transition-colors">
                Download App
              </button>
            </div>
          </div>

          <div className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © 2024 Zorvyn. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

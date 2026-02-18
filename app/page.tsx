"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function LandingPage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const features = [
    { 
      icon: "🛡️", 
      title: "Trust Score", 
      desc: "Real-time AI calculation of notification authenticity with 99% accuracy.",
      gradient: "from-violet-500/20 to-purple-600/20"
    },
    { 
      icon: "⚡", 
      title: "Urgency Rating", 
      desc: "Prioritize critical alerts instantly using advanced pattern recognition.",
      gradient: "from-purple-500/20 to-indigo-600/20"
    },
    { 
      icon: "🧠", 
      title: "Pattern Detection", 
      desc: "Detect repeated and fraudulent notifications with machine learning.",
      gradient: "from-indigo-500/20 to-violet-600/20"
    },
  ];

  const stats = [
    { number: "99.9%", label: "Accuracy Rate" },
    { number: "50K+", label: "Active Users" },
    { number: "1M+", label: "Scans Daily" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1625] via-[#252033] to-[#1a1625] text-white overflow-hidden relative">
      
      {/* Animated Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#2d2d3a_1px,transparent_1px),linear-gradient(to_bottom,#2d2d3a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)] opacity-10" />

      {/* Floating Orbs - Behind Everything */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ background: "radial-gradient(circle, #8b5cf6, #6366f1)" }}
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div
          className="absolute top-1/2 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-15"
          style={{ background: "radial-gradient(circle, #a78bfa, #8b5cf6)" }}
          animate={{
            x: [0, -80, 0],
            y: [0, 80, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <motion.div
          className="absolute bottom-1/4 left-1/2 w-72 h-72 rounded-full blur-3xl opacity-15"
          style={{ background: "radial-gradient(circle, #6366f1, #4f46e5)" }}
          animate={{
            x: [0, 60, 0],
            y: [0, -60, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <motion.div
          className="absolute top-3/4 right-1/3 w-64 h-64 rounded-full blur-3xl opacity-10"
          style={{ background: "radial-gradient(circle, #7c3aed, #6366f1)" }}
          animate={{
            x: [0, -50, 0],
            y: [0, 50, 0],
            scale: [1, 1.25, 1],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Cursor Glow Effect */}
      <motion.div
        className="pointer-events-none fixed w-96 h-96 rounded-full blur-3xl opacity-20 mix-blend-screen z-50"
        style={{
          background: "radial-gradient(circle, #a78bfa 0%, #8b5cf6 50%, transparent 70%)",
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
        }}
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Header */}
      <header className="relative flex justify-between items-center p-6 max-w-7xl mx-auto z-20">
        <motion.h1 
          className="text-3xl font-bold tracking-wide bg-gradient-to-r from-violet-400 via-purple-500 to-violet-600 bg-clip-text text-transparent"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          Notitrust
        </motion.h1>
        <motion.nav 
          className="flex gap-4"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Link
            href="/login"
            className="px-6 py-2.5 border-2 border-violet-500/50 rounded-lg hover:bg-violet-500/10 hover:border-violet-400 transition-all duration-300 backdrop-blur-sm font-medium"
          >
            Login
          </Link>
          <Link
            href="/signup"
            className="px-6 py-2.5 bg-gradient-to-r from-violet-600 to-purple-600 rounded-lg hover:from-violet-700 hover:to-purple-700 transition-all duration-300 shadow-lg shadow-violet-500/30 font-medium"
          >
            Sign Up
          </Link>
        </motion.nav>
      </header>

      {/* Hero Section with Glowing Orb */}
<section className="relative flex flex-col items-center justify-center text-center py-20 px-6 z-20">

        
        {/* Additional Background Orbs - Behind Text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
          <motion.div
            className="absolute w-96 h-96 rounded-full blur-3xl opacity-15"
            style={{ background: "radial-gradient(circle, #a78bfa, #8b5cf6)" }}
            animate={{
              scale: [1, 1.3, 1],
              x: [0, 50, 0],
              y: [0, -30, 0],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          
          <motion.div
            className="absolute w-80 h-80 rounded-full blur-3xl opacity-12"
            style={{ background: "radial-gradient(circle, #8b5cf6, #6366f1)" }}
            animate={{
              scale: [1, 1.2, 1],
              x: [0, -60, 0],
              y: [0, 40, 0],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
          />
          
          <motion.div
            className="absolute w-72 h-72 rounded-full blur-3xl opacity-10"
            style={{ background: "radial-gradient(circle, #7c3aed, #a78bfa)" }}
            animate={{
              scale: [1, 1.4, 1],
              x: [0, 40, 0],
              y: [0, 60, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 4
            }}
          />
        </div>

        {/* Main Glowing Orb */}
        
<div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none">

          <motion.div
            className="w-80 h-80 rounded-full relative"
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            {/* Outer Glow */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-500/30 via-purple-500/30 to-indigo-600/30 blur-3xl" />
            
            {/* Middle Layer */}
            <motion.div
              className="absolute inset-8 rounded-full bg-gradient-to-br from-violet-400/40 via-purple-500/40 to-indigo-500/40 blur-2xl"
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            
            {/* Inner Core */}
            <motion.div
              className="absolute inset-16 rounded-full bg-gradient-to-br from-violet-400 via-purple-500 to-indigo-600 shadow-2xl shadow-purple-500/50"
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />

            {/* Shine Effect */}
            <motion.div
              className="absolute top-20 left-20 w-32 h-32 rounded-full bg-white/30 blur-xl"
              animate={{
                x: [0, 20, 0],
                y: [0, -20, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>

          {/* Rotating Ring */}
          <motion.div
            className="absolute inset-0 border-2 border-violet-500/20 rounded-full"
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            <div className="absolute top-0 left-1/2 w-4 h-4 -ml-2 -mt-2 bg-violet-400 rounded-full shadow-lg shadow-violet-400/50" />
          </motion.div>
        </div>

        <motion.h2
          className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-violet-200 via-purple-300 to-violet-200 bg-clip-text text-transparent relative z-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          Notitrust
          <br />
          <span className="bg-gradient-to-r from-purple-400 via-violet-500 to-purple-400 bg-clip-text text-transparent">
            Ai-Powered Notification Analyzer
          </span>
        </motion.h2>

        <motion.p
          className="text-lg md:text-xl mb-10 max-w-2xl text-black-100 relative z-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          Notitrust analyzes your notifications with AI-driven pattern detection.
          <br />
          Unlock the power of intelligent notification management.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="relative z-20"
        >
          <Link
            href="/signup"
            className="group relative px-10 py-4 text-lg font-semibold rounded-lg overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-purple-600 transition-transform group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="relative flex items-center gap-2">
              Get Started Free
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-3 gap-8 mt-20 max-w-3xl relative z-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
        >
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-violet-400 to-purple-500 bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <div className="text-sm text-gray-500 uppercase tracking-wide">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Features */}
      <section className="py-20 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <motion.h3 
            className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-violet-300 via-purple-400 to-violet-300 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Powerful Features
          </motion.h3>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                className="group relative p-8 rounded-2xl border border-violet-500/20 bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-sm overflow-hidden"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
              >
                {/* Hover Glow */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                {/* Content */}
                <div className="relative">
                  <motion.div
                    className="text-6xl mb-6"
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {feature.icon}
                  </motion.div>
                  <h4 className="text-2xl font-semibold mb-3 bg-gradient-to-r from-violet-400 to-purple-500 bg-clip-text text-transparent">
                    {feature.title}
                  </h4>
                  <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
                </div>

                {/* Corner Accent */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-violet-500/20 to-transparent blur-xl group-hover:w-32 group-hover:h-32 transition-all duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem / Solution */}
      <motion.section
        className="py-20 max-w-6xl mx-auto px-6 relative z-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <div className="grid md:grid-cols-2 gap-12">
          <motion.div 
            className="p-10 rounded-2xl border border-red-500/20 bg-gradient-to-br from-gray-900/80 to-red-900/20 backdrop-blur-sm"
            whileHover={{ scale: 1.02 }}
          >
            <h3 className="text-3xl font-bold mb-6 text-red-400">⚠️ The Problem</h3>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-start gap-3">
                <span className="text-red-400 mt-1">✗</span>
                <span>Overwhelming noise and irrelevant notifications cluttering your feed</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-400 mt-1">✗</span>
                <span>Critical alerts buried under spam and low-priority messages</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-400 mt-1">✗</span>
                <span>Notification fatigue leading to missed opportunities and burnout</span>
              </li>
            </ul>
          </motion.div>
          
          <motion.div 
            className="p-10 rounded-2xl border border-violet-500/20 bg-gradient-to-br from-gray-900/80 to-violet-900/20 backdrop-blur-sm"
            whileHover={{ scale: 1.02 }}
          >
            <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-violet-400 to-purple-500 bg-clip-text text-transparent">
              ✓ The Solution
            </h3>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-start gap-3">
                <span className="text-violet-400 mt-1">✓</span>
                <span>AI-powered smart prioritization filters the noise instantly</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-violet-400 mt-1">✓</span>
                <span>Advanced pattern detection highlights urgent alerts in real-time</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-violet-400 mt-1">✓</span>
                <span>Clear, actionable insights delivered when you need them most</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </motion.section>

      {/* Testimonials */}
      <motion.section
        className="py-20 max-w-6xl mx-auto px-6 text-center relative z-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <h3 className="text-4xl font-bold mb-12 bg-gradient-to-r from-violet-300 to-purple-400 bg-clip-text text-transparent">
          Trusted by Thousands
        </h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { text: "Notitrust saved me hours of wasted time every single week!", author: "Sarah K." },
            { text: "I never miss an important notification anymore. Game changer.", author: "Michael R." },
            { text: "AI-powered insights that actually make sense and work.", author: "Jessica L." }
          ].map((testimonial, i) => (
            <motion.div
              key={i}
              className="p-6 rounded-xl border border-violet-500/20 bg-gray-900/50 backdrop-blur-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5, borderColor: "rgba(139, 92, 246, 0.4)" }}
            >
              <p className="text-gray-300 mb-4 italic">&quot;{testimonial.text}&quot;</p>
              <p className="text-violet-400 font-semibold">— {testimonial.author}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        className="py-20 max-w-4xl mx-auto px-6 text-center relative z-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="relative p-12 rounded-3xl border border-violet-500/30 bg-gradient-to-br from-gray-900/80 to-purple-900/20 backdrop-blur-sm overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-purple-600/10" />
          <div className="relative">
            <h3 className="text-4xl font-bold mb-4 bg-gradient-to-r from-violet-300 to-purple-400 bg-clip-text text-transparent">
              Ready to Transform Your Notifications?
            </h3>
            <p className="text-xl text-gray-300 mb-8">
              Join thousands of users who trust Notitrust every day.
            </p>
            <Link
              href="/signup"
              className="inline-block px-12 py-4 bg-gradient-to-r from-violet-600 to-purple-600 rounded-lg hover:from-violet-700 hover:to-purple-700 transition-all duration-300 shadow-lg shadow-violet-500/30 font-semibold text-lg"
            >
              Start Free Trial
            </Link>
          </div>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="relative py-12 border-t border-gray-800 z-10">
        <div className="max-w-6xl mx-auto px-6 text-center text-gray-500">
          <p>&copy; 2025 Notitrust. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
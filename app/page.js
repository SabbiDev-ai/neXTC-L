"use client"; // ১. স্টেট এবং ইফেক্ট ব্যবহারের জন্য একদম প্রথমে এটি দিতেই হবে

import { useState, useEffect } from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

// ==========================================
// ২. লোডিং স্ক্রিন কম্পোনেন্ট (আলাদা ফাংশন)
// ==========================================
function LoadingScreen() {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      backgroundColor: '#ffffff'
    }}>
      <div style={{ width: '300px', height: '300px' }}>
        <DotLottieReact
          src="/cat-love.lottie" // public ফোল্ডার থেকে ফাইলটি সরাসরি পাবে
          loop
          autoplay
        />
      </div>
    </div>
  );
}

// ==========================================
// ৩. মূল হোম পেজ কম্পোনেন্ট (Default Export)
// ==========================================
export default function Home() {
  // লোডিং স্টেটের ডিফল্ট ভ্যালু true থাকবে
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // ৩ সেকেন্ড (৩০০০ মিলিসেকেন্ড) পর লোডিং স্টেটটি false হয়ে যাবে
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    // মেমোরি লিক এড়াতে টাইমার ক্লিয়ার করা
    return () => clearTimeout(timer);
  }, []);

  // যদি isLoading সত্য (true) হয়, তবে শুধু লোডিং স্ক্রিনটি দেখাবে
  if (isLoading) {
    return <LoadingScreen />;
  }

  // লোডিং শেষ (false) হলে নিচের মূল ওয়েবসাইটটি স্ক্রিনে আসবে
  return (
    <>
      <div>
        <ul className='bg-blue-500 p-4 flex gap-4 items-center justify-center text-white font-bold'>
          <li><a href="/">Home</a></li>
          <li><a href="#contact-section">Contact</a></li>
          <li><a href="/Shop">Shop</a></li>
        </ul>
      </div>

      <div>
        {/* Hero Section */}
        <section style={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '2rem' }}>
          Hero Section
        </section>
        
        {/* Contact Section */}
        <section id="contact-section" style={{ height: '100vh', background: '#f0f0f0', padding: '40px' }}>
          <h2>Contact Us</h2>
          <p>Get in touch with us here.</p>
        </section>
      </div>
    </>
  );
}

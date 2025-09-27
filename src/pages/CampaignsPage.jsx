
import React from "react";
import { motion } from "framer-motion";
import Slider from "react-slick";
import { FaUsers, FaDonate, FaBullhorn } from "react-icons/fa";

// ✅ Slick Carousel styles
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function CampaignsPage() {
  // ✅ Slider settings
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4500,
    arrows: false,
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* ✅ Hero Section */}
      <div className="relative h-[400px] bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center text-white">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            Welcome Back, Admin
          </h1>
          <p className="text-lg opacity-90">
            Here’s a quick summary of your platform’s performance
          </p>
        </div>
      </div>

      {/* ✅ Hero Slider */}
      <div className="max-w-6xl mx-auto -mt-20 relative z-20">
        <Slider {...sliderSettings}>
          <div className="px-4">
            <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col md:flex-row items-center gap-6">
              <img
                src="https://images.pexels.com/photos/699953/pexels-photo-699953.jpeg"
                alt="Campaign 1"
                className="rounded-xl w-full md:w-1/2 h-56 object-cover"
              />
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-2">Feed a Child</h2>
                <p className="text-gray-600 mb-4">
                  Help us provide daily meals for children in underserved
                  communities. Together, we can fight hunger.
                </p>
                <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg shadow hover:bg-indigo-700 transition">
                  View Campaign
                </button>
              </div>
            </div>
          </div>

          <div className="px-4">
            <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col md:flex-row items-center gap-6">
              <img
                src="https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg"
                alt="Campaign 2"
                className="rounded-xl w-full md:w-1/2 h-56 object-cover"
              />
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-2">Build a School</h2>
                <p className="text-gray-600 mb-4">
                  Join us in building schools to ensure education is accessible
                  for every child, no matter where they live.
                </p>
                <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg shadow hover:bg-indigo-700 transition">
                  View Campaign
                </button>
              </div>
            </div>
          </div>
        </Slider>
      </div>

      {/* ✅ Summary Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-6xl mx-auto px-4 mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <div className="p-6 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-80">Total Users</p>
              <h3 className="text-3xl font-bold">1,240</h3>
            </div>
            <FaUsers size={36} />
          </div>
        </div>

        <div className="p-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-80">Total Donations</p>
              <h3 className="text-3xl font-bold">$45,000</h3>
            </div>
            <FaDonate size={36} />
          </div>
        </div>

        <div className="p-6 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-2xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-80">Active Campaigns</p>
              <h3 className="text-3xl font-bold">28</h3>
            </div>
            <FaBullhorn size={36} />
          </div>
        </div>
      </motion.div>

      {/* ✅ Campaigns List */}
      <div className="max-w-6xl mx-auto px-4 mt-16 mb-20">
  <h2 className="text-2xl font-bold mb-6">Ongoing Campaigns</h2>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    {[
      {
        id: 1,
        title: "Clean Water for All",
        desc: "Providing safe and clean water to underserved communities.",
        img: "https://images.pexels.com/photos/7203918/pexels-photo-7203918.jpeg",
      },
      {
        id: 2,
        title: "Education First",
        desc: "Supporting children with access to quality education and resources.",
        img: "https://images.pexels.com/photos/8850750/pexels-photo-8850750.jpeg",
      },
      {
        id: 3,
        title: "Healthcare Access",
        desc: "Ensuring basic healthcare facilities reach rural areas.",
        img: "https://images.pexels.com/photos/3055687/pexels-photo-3055687.jpeg",
      },
    ].map((campaign) => (
      <div
        key={campaign.id}
        className="bg-white rounded-xl shadow-lg p-4 hover:shadow-xl transition"
      >
        <img
          src={campaign.img}
          alt={campaign.title}
          className="rounded-lg mb-4 w-full h-40 object-cover"
        />
        <h3 className="text-lg font-bold mb-2">{campaign.title}</h3>
        <p className="text-gray-600 mb-3">{campaign.desc}</p>
        <button className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition">
          Learn More
        </button>
      </div>
    ))}
  </div>
</div>

    </div>
  );
}

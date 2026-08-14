import React from "react";

import Hero from "../components/Hero";
import Features from "../components/Features";
import Stats from "../components/Stats";
import AnalyticsChart from "../components/AnalyticsChart";
import RecentActivity from "../components/RecentActivity";


function Home() {
return (
    <main className="home-page">

      {/* Hero Section */}
    <Hero />

      {/* Statistics */}
    <Stats />

      {/* Analytics */}
    <AnalyticsChart />

      {/* Recent Activity */}
    <RecentActivity />

      {/* Features */}
    <Features />

    </main>
);
}

export default Home;
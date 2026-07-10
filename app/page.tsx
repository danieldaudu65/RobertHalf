
"use client"
import FeaturedCategories from "@/components/FeaturedCategories";
import FeaturedJobs from "@/components/FeaturedJobs";
import Help from "@/components/Help";
import Hero from "@/components/Hero";
import HiringTrend from "@/components/HiringTrend";
import JobsApplication from "@/components/JobsApplication";
import SalaryGuide from "@/components/SalaryGuide";
import SearchSection from "@/components/SearchSection";
import Testimonials from "@/components/Testimonials";
import WhyRobertHalf from "@/components/WHyRobertHalf";

export default function Home() {
  return (
    <div className="">
      <Hero />
      <HiringTrend />
      <WhyRobertHalf />
      <Help />
      <JobsApplication />
      <Testimonials />
     
    </div>
  );
}

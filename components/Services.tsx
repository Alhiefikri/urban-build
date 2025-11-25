"use client";
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from "next/image";
import Button from "@/components/Button";

import {
  PiWallFill,
  PiPaintRollerFill,
  PiWrenchFill,
  PiUserGearFill,
} from "react-icons/pi";
import Pretitle from "./Pretitle";

const serviceData = [
  {
    name: "construction",
    icon: <PiWallFill className="size-9" />,
    title: "Construction Service",
    description:
      "We build with precision and innovation, ensuring that every structure is strong, reliable, and built to last. Fro fondations to finishing touches, our expertise transforms ideas into reality.",
    serviceList: [
      "Residential Builds",
      "Structural Design",
      "Site Prep",
      "Concrete Work",
      "Framing & Roofing",
      "Interior Finish",
    ],
    thumbs: [
      { url: "/assets/img/services/thumb-1.jpg" },
      { url: "/assets/img/services/thumb-2.jpg" },
    ],
  },
  {
    name: "renovation",
    icon: <PiPaintRollerFill className="size-9" />,
    title: "Removation Service",
    description:
      "Revitalizing spaces with modern designs and high-quality craftsmanship. Whether upgrading a home or remodeling an office, we bring fresh life to every project.",
    serviceList: [
      "Kitchen Remodel",
      "Basement Finish",
      "Flooring",
      "Energy Upgrades",
      "Carpentry",
      "Painting",
    ],
    thumbs: [
      { url: "/assets/img/services/thumb-3.jpg" },
      { url: "/assets/img/services/thumb-4.jpg" },
    ],
  },
  {
    name: "restoration",
    icon: <PiWrenchFill className="size-9" />,
    title: "Restoration Service",
    description:
      "Bringing damaged or aging structure back to life. We specialize in restoring historical landmarks, fire-damaged buildings, and water-damaged properties with meticulous care.",
    serviceList: [
      "Historic Restore",
      "Water Damage",
      "Fire Repair",
      "Structural Fix",
      "Hold Removal",
      "Roof Restore",
    ],
    thumbs: [
      { url: "/assets/img/services/thumb-4.jpg" },
      { url: "/assets/img/services/thumb-5.jpg" },
    ],
  },
  {
    name: "consulting",
    icon: <PiUserGearFill className="size-9" />,
    title: "Consulting Service",
    description:
      "Providing expert guidence for construction and renovation projects. From planing and budgeting to compliance and sustainability, our consulting service ensure project success.",
    serviceList: [
      "Project Plans",
      "Costing",
      "Site Management",
      "Permits",
      "Sustainability",
      "Safety",
    ],
    thumbs: [
      { url: "/assets/img/services/thumb-5.jpg" },
      { url: "/assets/img/services/thumb-6.jpg" },
    ],
  },
];

import { motion } from "framer-motion";
import { fadeIn } from "@/variants";

const fadeInVariant = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.2, delay: 0.1 } },
};

const Services = () => {
  const [activeTab, setActive] = useState("construction");

  return (
    <section className="pt-16 xl:pt-32" id="services">
      <div className="container mx-auto">
        <motion.div
          variants={fadeIn("up", 0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.2 }}
          className="text-center max-w-[540px] mx-auto mb-20"
        >
          <Pretitle text="Our Services" center />
          <h2 className="h2 mb-3">Solutions We Provide</h2>
          <p className="mb-11 max-w-[480px] mx-auto">
            Offering tailored construction solutions, from planning to
            completion, with a focus on quality and innovation
          </p>
        </motion.div>
        {/* tabs */}
        <motion.div
          variants={fadeIn("up", 0.3)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.2 }}
        >
          <Tabs
            defaultValue="construction"
            onValueChange={(value) => setActive(value)}
            className="flex flex-col xl:flex-row"
          >
            <TabsList className="grid grid-cols-1 h-full w-full md:grid-cols-2 xl:grid-cols-1 gap-[30px] rounded-none bg-transparent xl:w-[345px]">
              {serviceData.map((item) => {
                return (
                  <TabsTrigger
                    key={item.name}
                    value={item.name}
                    className="w-full rounded-none h-[100px] flex items-center relative shadow-custom p-0 outline-none"
                  >
                    <div
                      className={`w-[100px] h-[100px] flex items-center justify-center absolute left-0 ${
                        activeTab === item.name
                          ? "bg-primary text-white"
                          : "bg-accent text-primary"
                      } `}
                    >
                      <div className="">{item.icon}</div>
                    </div>
                    <div className="uppercase font-primary text-base font-semibold tracking-[0.6px] w-[100px] ml-16">
                      {item.name}
                    </div>
                  </TabsTrigger>
                );
              })}
            </TabsList>
            {/* tabs content */}
            <div className="flex-1 bg-white shadow-custom h-[490px] p-[30px]">
              {serviceData.map((item) => {
                return (
                  <TabsContent
                    key={item.name}
                    value={item.name}
                    className="m-0"
                  >
                    <motion.div
                      variants={fadeInVariant}
                      initial="hidden"
                      whileInView="show"
                      exit="hidden"
                      className="flex flex-col md:flex-row gap-[30px]"
                    >
                      {/* images */}
                      <div className="flex md:flex-col gap-5 xl:gap-[30px]">
                        {item.thumbs.map((thumb, index) => (
                          <div
                            className="relative w-[140px] xl:w-[200px] h-[140px] xl:h-[200px]"
                            key={index}
                          >
                            <Image src={thumb.url} fill alt="" />
                          </div>
                        ))}
                      </div>
                      {/* text & button */}
                      <div className="">
                        <div className="">
                          <h3 className="h3 mb-6">{item.title}</h3>
                          <p className="mb-10">{item.description}</p>
                          {/* service list */}
                          <ul className="grid grid-cols-2 gap-4 mb-12">
                            {item.serviceList.map((service, index) => {
                              return (
                                <li
                                  key={index}
                                  className="flex items-center gap-4"
                                >
                                  <div className="w-1.5 h-1.5 bg-accent"></div>
                                  <div className="capitalize font-medium text-primary">
                                    {service}
                                  </div>
                                </li>
                              );
                            })}
                          </ul>
                          {/* btn */}
                          <Button text="Read more" />
                        </div>
                      </div>
                    </motion.div>
                  </TabsContent>
                );
              })}
            </div>
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;

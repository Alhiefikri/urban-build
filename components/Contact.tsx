import { RiChat1Line, RiMapPin2Line, RiSmartphoneLine } from "react-icons/ri";
import Socials from "./Socials";
import Form from "./Form";

import { motion } from "framer-motion";
import { fadeIn } from "@/variants";

const Contact = () => {
  return (
    <section className="pt-16 xl:pt-32" id="contact">
      <motion.div
        variants={fadeIn("up", 0.2)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.2 }}
        className="container mx-auto"
      >
        <div className="w-full xl:h-[730px] shadow-custom p-4 xl:p-8 xl:px-[90px] xl:py-9 border-t-4 border-accent">
          <div className="flex flex-col xl:flex-row h-full gap-10 xl:gap-[90px]">
            {/* info */}
            <div className="w-full xl:max-w-[380px] xl:pr-[70px] xl:border-r xl:border-border/40 h-[640px]">
              <h4 className="text-[26px] font-primary font-bold mb-6">
                Contact us
              </h4>
              <p className="mb-9">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae
                perspiciatis ullam odit corrupti repellendus cum labore
                voluptate est et ipsam?
              </p>
              <div className="flex flex-col gap-10 mb-16">
                {/* contact item */}
                <div className="flex items-start gap-5 ">
                  <div>
                    <RiChat1Line className="text-[28px] text-accent" />
                  </div>
                  <div>
                    <h5 className="text-[22px] font-semibold font-primary leading-none mb-2">
                      Chat to us
                    </h5>
                    <p className="mb-4">Our friendly team is here to help.</p>
                    <p className="font-semibold text-primary">
                      hi@urbanbuild.com
                    </p>
                  </div>
                </div>
                {/* contact item */}
                <div className="flex items-start gap-5 ">
                  <div>
                    <RiMapPin2Line className="text-[28px] text-accent" />
                  </div>
                  <div>
                    <h5 className="text-[22px] font-semibold font-primary leading-none mb-2">
                      Office
                    </h5>
                    <p className="mb-4">Come and say hello at our office.</p>
                    <p className="font-semibold text-primary">
                      1250 Brickstone Ave, Dallas, TX 75201, USA
                    </p>
                  </div>
                </div>
                {/* contact item */}
                <div className="flex items-start gap-5 ">
                  <div>
                    <RiSmartphoneLine className="text-[28px] text-accent" />
                  </div>
                  <div>
                    <h5 className="text-[22px] font-semibold font-primary leading-none mb-2">
                      Phone
                    </h5>
                    <p className="mb-4">Mon-Fri from 8am to 5pm.</p>
                    <p className="font-semibold text-primary">
                      +1 (555) 000-0000
                    </p>
                  </div>
                </div>
              </div>
              <Socials
                containerStyles="flex gap-10"
                iconstyles="text-primary text-[20px]"
              />
            </div>
            {/* form */}
            <div className="flex-1 ">
              <h2 className="h2 mb-3">Request A Quote</h2>
              <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                Reprehenderit voluptatibus cum blanditiis expedita, iusto natus?
                Eveniet enim qui maiores unde!
              </p>
              <Form />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;

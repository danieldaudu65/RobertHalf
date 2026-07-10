import Image from "next/image";
import { FaUserCheck, FaCertificate } from "react-icons/fa";
import { HiOutlineLightBulb } from "react-icons/hi";
import { IconType } from "react-icons";
import { FiUserCheck } from "react-icons/fi";
import { TbFileCertificate } from "react-icons/tb";


const features: {
  icon: IconType;
  title: string;
  description: string;
}[] = [
  {
    icon: HiOutlineLightBulb,
    title: "Help you hire, your way",
    description:
      "Start online or with a recruiter. Our team leverages experience and award-winning AI to deliver top available talent, your way.",
  },
  {
    icon: FiUserCheck,
    title: "Skilled talent for the job",
    description:
      "Our experienced, specialized recruiting professionals, assisted by proprietary AI, deliver top available talent. We look beyond the resume to find candidates with the skills to help your business thrive.",
  },
  {
    icon: TbFileCertificate,
    title: "Experience that delivers",
    description:
      "Our specialized recruiters combine deep industry knowledge and local market insights to develop a flexible workforce strategy that matches your business needs.",
  },
];

const Help = () => {
  return (
    <section className="w-full bg-white py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Image */}
          <div>
            <Image
              src="https://s7d9.scene7.com/is/image/roberthalfintl/var1-why-rh-illustration?$Variable1-Large-1x$&fmt=webp-alpha"
              alt="Hiring illustration"
              width={700}
              height={600}
              className="mx-auto h-auto w-full max-w-xl"
            />
          </div>

          {/* Content */}
          <div className="space-y-10">
            {features.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex flex-col items-start gap-5">
                <Icon className="mt-1 text-6xl text-[black] " />

                <div>
                  <h3 className="text-2xl font-semibold text-gray-900">
                    {title}
                  </h3>

                  <p className="mt-3 leading-7 text-gray-600">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Help;
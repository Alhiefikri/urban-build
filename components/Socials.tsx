import Link from "next/link";

import {
  RiFacebookBoxFill,
  RiYoutubeFill,
  RiTwitterXFill,
  RiInstagramFill,
} from "react-icons/ri";

const socials = [
  {
    icon: <RiFacebookBoxFill />,
    path: "",
  },
  {
    icon: <RiYoutubeFill />,
    path: "",
  },
  {
    icon: <RiTwitterXFill />,
    path: "",
  },
  {
    icon: <RiInstagramFill />,
    path: "",
  },
];

const Socials = ({
  containerStyles,
  iconstyles,
}: {
  containerStyles?: any;
  iconstyles?: any;
}) => {
  return (
    <div className={`${containerStyles}`}>
      {socials.map((item, index) => {
        return (
          <Link href={item.path} key={index} className={`${iconstyles}`}>
            {item.icon}
          </Link>
        );
      })}
    </div>
  );
};

export default Socials;

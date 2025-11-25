import Image from "next/image";
import Link from "next/link";

const Logo = () => {
  return (
    <div className="">
      <Link href="">
        <Image src="/assets/logo.svg" width={230} height={48} alt="logo" />
      </Link>
    </div>
  );
};

export default Logo;

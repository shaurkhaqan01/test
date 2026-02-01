import Image from "next/image";
import { ReactNode } from "react";

interface FormWrapperProps {
  heading: string;
  subHeading: string;
  children: ReactNode;
}

const FormWrapper = ({ heading, subHeading, children }: FormWrapperProps) => {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full  gap-4">
      <Image
        src="/clypeus-logo-big.png"
        alt="Clypeus Logo"
        width={510}
        height={150}
        className="object-contain mb-5"
      />

      <div className="text-center">
        <span className="block text-lime-400 text-2xl md:text-4xl font-bold">
          {heading}
        </span>

        <span className="block text-white text-lg md:text-xl font-light mt-2">
          {subHeading}
        </span>
      </div>

      <div className="w-full flex justify-center">{children}</div>
    </div>

    // <div>
    //   <div className="flex justify-center mb-6">
    //     <Image
    //       src="/clypeus-logo-big.png"
    //       alt="Clypeus Logo"
    //       width={500}
    //       height={150}
    //       className="object-contain"
    //     />
    //   </div>
    //   <div className="w-full inline-flex flex-col justify-start items-center gap-1">
    //     <div className="self-stretch text-center">
    //       <span className="text-lime-400 text-2xl font-bold">{heading}</span>
    //     </div>
    //     <div className="self-stretch text-center justify-start text-white text-1xl font-light">
    //       {subHeading}
    //     </div>
    //   </div>
    //   <div className="flex justify-center w-full"> {children}</div>
    // </div>
  );
};

export default FormWrapper;

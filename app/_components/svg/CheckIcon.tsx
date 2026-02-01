import React from "react";

const CheckIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      width={15}
      height={12}
      viewBox="0 0 15 12"
      {...props}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3.5"
        d="m1.75 6.258 3.795 3.795 7.092-8.303"
      />
    </svg>
  );
};
export default CheckIcon;

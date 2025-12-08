import { FC } from 'react';

const Splash: FC<React.SVGProps<SVGSVGElement>> = (props) => {
    const { className, ...rest } = props;

    return (
        <svg
            className={className}
            width="694"
            height="1084"
            viewBox="0 0 694 1084"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            {...rest}
        >
            <path
                d="M174.275 -7H694V1090.96H25.3543C-124.332 119.33 837.136 644.588 449.13 619.26C461.123 593.932 302.208 551.085 315.201 438.611C328.194 326.137 447.131 375.411 470.119 235.087C493.107 94.7621 269.558 72.9814 174.275 -7Z"
                fill="url(#paint0_linear_3318_20)"
            />
            <defs>
                <linearGradient
                    id="paint0_linear_3318_20"
                    x1="347"
                    y1="-7"
                    x2="347"
                    y2="1093"
                    gradientUnits="userSpaceOnUse"
                >
                    <stop stopColor="var(--color-tetherBlue)" />
                    <stop offset="1" stopColor="var(--color-tetherBlue)" />
                </linearGradient>
            </defs>
        </svg>
    );
};

export default Splash;

import { FC, HTMLAttributes } from 'react';

const Logo: FC<HTMLAttributes<HTMLHeadingElement>> = (props) => {
    const { className, ...rest } = props;

    return (
        <h1 className={`font-extrabold text-tetherBlue leading-tight ${className}`} {...rest}>
            tether
        </h1>
    );
};

export default Logo;

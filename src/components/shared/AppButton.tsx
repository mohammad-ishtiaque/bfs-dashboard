import React from 'react';
import { Button, type ButtonProps } from 'antd';
import { twMerge } from "tailwind-merge";

interface AppButtonProps extends Omit<ButtonProps, 'variant'> {
    variant?: 'primary' | 'outline' | 'red' | 'outlineRed';
    className?: string;
}

const AppButton: React.FC<AppButtonProps> = ({
    variant = 'primary',
    className,
    children,
    ...props
}) => {
    const baseStyles = "rounded-lg! font-medium! h-auto! py-2! px-4! flex! items-center! justify-center! gap-2! transition-all! duration-200!";

    const variants = {
        primary: "bg-[#09BDC1]! text-white! border-none! hover:bg-[#09BDC1]/80! shadow-sm! hover:shadow-md! hover:text-white!",
        outline: "bg-transparent! border! border-[#09BDC1]! text-[#09BDC1]! hover:bg-[#09BDC1]/5! hover:text-[#09BDC1]! shadow-none!",
        red: "bg-red-500! text-white! border-none! hover:bg-red-600! shadow-sm! hover:shadow-md! hover:text-white!",
        outlineRed: "bg-transparent! border! border-red-500! text-red-500! hover:bg-red-500/5! hover:text-red-500! shadow-none! hover:border-red-500!",
    };

    return (
        <Button
            className={twMerge(baseStyles, variants[variant], className)}
            {...props}
        >
            {children}
        </Button>
    );
};

export default AppButton;

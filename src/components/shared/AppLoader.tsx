import React from 'react';
import { Spin, type SpinProps } from 'antd';
import { twMerge } from 'tailwind-merge';

interface AppLoaderProps extends SpinProps {
    fullScreen?: boolean;
    className?: string;
}

const AppLoader: React.FC<AppLoaderProps> = ({
    fullScreen = false,
    className,
    ...props
}) => {
    if (fullScreen) {
        return (
            <div className="fixed inset-0 flex items-center justify-center bg-white/80 z-50">
                <Spin size="large" className={twMerge('text-[#C76D46]', className)} {...props} />
            </div>
        );
    }

    return (
        <div className={twMerge('flex justify-center items-center w-full p-4', className)}>
            <Spin className="text-[#C76D46]" {...props} />
        </div>
    );
};

export default AppLoader;

import React from 'react';
import { Input, InputNumber, type InputProps, type InputNumberProps } from 'antd';
import { type TextAreaProps } from 'antd/es/input';
import { twMerge } from 'tailwind-merge';

interface AppInputProps extends InputProps {
    className?: string;
}

const BaseInput: React.FC<AppInputProps> = ({ className, ...props }) => {
    return (
        <Input
            className={twMerge(
                'rounded-lg! border-gray-200! hover:border-[#09BDC1]! focus:border-[#09BDC1]! focus:shadow-none! py-2! px-3!',
                className
            )}
            {...props}
        />
    );
};

interface AppTextAreaProps extends TextAreaProps {
    className?: string;
}

const AppTextArea: React.FC<AppTextAreaProps> = ({ className, ...props }) => {
    return (
        <Input.TextArea
            className={twMerge(
                'rounded-lg! border-gray-200! hover:border-[#09BDC1]! focus:border-[#09BDC1]! focus:shadow-none! py-2! px-3!',
                className
            )}
            {...props}
        />
    );
};

interface AppInputNumberProps extends InputNumberProps {
    className?: string;
}

const AppInputNumber: React.FC<AppInputNumberProps> = ({ className, ...props }) => {
    return (
        <InputNumber
            className={twMerge(
                'rounded-lg! border-gray-200! hover:border-[#09BDC1]! focus:border-[#09BDC1]! focus:shadow-none! py-1! w-full!',
                className
            )}
            {...props}
        />
    );
};

interface AppPasswordProps extends InputProps {
    className?: string;
}

const AppPassword: React.FC<AppPasswordProps> = ({ className, ...props }) => {
    return (
        <Input.Password
            className={twMerge(
                'rounded-lg! border-gray-200! hover:border-[#09BDC1]! focus:border-[#09BDC1]! focus:shadow-none! py-2! px-3!',
                className
            )}
            {...props}
        />
    );
};

interface AppInputOtpProps extends React.ComponentProps<typeof Input.OTP> {
    className?: string;
}

const AppInputOtp: React.FC<AppInputOtpProps> = ({ className, ...props }) => {
    return (
        <Input.OTP
            className={twMerge(
                '',
                className
            )}
            {...props}
        />
    );
};

type AppInputType = typeof BaseInput & {
    TextArea: typeof AppTextArea;
    Number: typeof AppInputNumber;
    Password: typeof AppPassword;
    Otp: typeof AppInputOtp;
};

const AppInput = BaseInput as AppInputType;
AppInput.TextArea = AppTextArea;
AppInput.Number = AppInputNumber;
AppInput.Password = AppPassword;
AppInput.Otp = AppInputOtp;

export default AppInput;

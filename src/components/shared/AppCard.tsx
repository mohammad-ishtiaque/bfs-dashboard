import { type FC, type CSSProperties } from 'react';
import { Card, type CardProps } from 'antd';
import { twMerge } from 'tailwind-merge';

interface AppCardProps extends Omit<CardProps, 'styles'> {
    className?: string;
    noPadding?: boolean;
    bodyStyle?: CSSProperties;
}

const AppCard: FC<AppCardProps> = ({
    className,
    children,
    noPadding = false,
    bodyStyle,
    ...props
}) => {
    const mergedBodyStyle: CSSProperties = {
        ...(noPadding ? { padding: 0 } : {}),
        ...bodyStyle,
    };

    return (
        <Card
            className={twMerge(
                'rounded-2xl shadow-sm border-gray-100 overflow-hidden',
                className
            )}
            styles={{ body: mergedBodyStyle }}
            {...props}
        >
            {children}
        </Card>
    );
};

export default AppCard;

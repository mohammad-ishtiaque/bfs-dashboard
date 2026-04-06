import React from 'react';
import { Popconfirm, type PopconfirmProps } from 'antd';

interface AppPopconfirmProps extends PopconfirmProps { }

const AppPopconfirm: React.FC<AppPopconfirmProps> = ({
    okText = "Yes",
    cancelText = "No",
    children,
    ...props
}) => {
    return (
        <Popconfirm
            okText={okText}
            cancelText={cancelText}
            okButtonProps={{ className: "" }}
            cancelButtonProps={{ className: "" }}
            {...props}
        >
            {children}
        </Popconfirm>
    );
};

export default AppPopconfirm;

import React from 'react';
import { Empty } from 'antd';
import type { EmptyProps } from 'antd';
import { twMerge } from 'tailwind-merge';

interface AppEmptyProps extends EmptyProps {
  className?: string;
}

const AppEmpty: React.FC<AppEmptyProps> = ({ className, description = 'No data found', ...props }) => {
  return (
    <div className={twMerge('flex justify-center items-center py-12', className)}>
      <Empty
        description={<span className="text-gray-400 text-sm">{description}</span>}
        {...props}
      />
    </div>
  );
};

export default AppEmpty;

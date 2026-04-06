import React from 'react';
import { Pagination } from 'antd';
import type { PaginationProps } from 'antd/lib/pagination';

const CustomPagination: React.FC<PaginationProps> = (props) => {
  return (
    <Pagination
      showTotal={(total, range) => `${range[0]}-${range[1]} of ${total} items`}
      {...props}
    />
  );
};

export default CustomPagination;
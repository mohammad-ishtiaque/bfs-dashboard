import React from 'react';
import { Skeleton as AntdSkeleton } from 'antd';
import type { SkeletonProps as AntdSkeletonProps } from 'antd';

type CompoundedComponent = React.FC<AntdSkeletonProps> & {
    Button: typeof AntdSkeleton.Button;
    Avatar: typeof AntdSkeleton.Avatar;
    Input: typeof AntdSkeleton.Input;
    Image: typeof AntdSkeleton.Image;
};

const Skeleton: CompoundedComponent = ((props) => {
  return <AntdSkeleton {...props} />;
}) as CompoundedComponent;

Skeleton.Button = AntdSkeleton.Button;
Skeleton.Avatar = AntdSkeleton.Avatar;
Skeleton.Input = AntdSkeleton.Input;
Skeleton.Image = AntdSkeleton.Image;

export default Skeleton;

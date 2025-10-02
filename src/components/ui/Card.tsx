import React from 'react';
import clsx from 'clsx';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className }) => {
  const classes = clsx(
    'bg-white rounded-lg shadow-sm border border-gray-200',
    className
  );
  return (
    <div className={classes}>{children}</div>
  );
};

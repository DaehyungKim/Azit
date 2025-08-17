import React from 'react';
import { PanelProps } from '../type';



export const Panel = ({ title, children, className }: PanelProps) => {
    return (
        <div className={`bg-gray-300 border-2 border-solid border-t-white border-l-white border-r-gray-500 border-b-gray-500 p-1 ${className}`}>
            <div className="bg-blue-800 text-white  p-1 text-sm flex items-center">
                <h2 className="font-bold">{title}</h2>
            </div>
            <div className="p-2 bg-white mt-1 border border-gray-400">
                {children}
            </div>
        </div>
    );
};


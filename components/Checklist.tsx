
import React, { useState } from 'react';
import { CheckIcon } from './icons/Icons';

interface ChecklistProps {
  items: string[];
}

const Checklist: React.FC<ChecklistProps> = ({ items }) => {
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  const toggleItem = (index: number) => {
    setCheckedItems(prev => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <ul className="space-y-3">
      {items.map((item, index) => (
        <li
          key={index}
          onClick={() => toggleItem(index)}
          className="flex items-center cursor-pointer group"
        >
          <div className={`w-5 h-5 rounded border-2 flex-shrink-0 mr-3 flex items-center justify-center transition-all duration-200 ${checkedItems[index] ? 'bg-cyan-500 border-cyan-500' : 'bg-slate-700 border-slate-600 group-hover:border-cyan-500'}`}>
            {checkedItems[index] && <CheckIcon className="w-4 h-4 text-white" />}
          </div>
          <span className={`transition-colors duration-200 ${checkedItems[index] ? 'text-slate-300 line-through' : 'text-slate-400 group-hover:text-slate-300'}`}>
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
};

export default Checklist;

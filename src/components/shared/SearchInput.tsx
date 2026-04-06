import React from 'react';
import { Input } from 'antd';

const { Search } = Input;

interface SearchInputProps {
  onSearch?: (value: string) => void;
}

const SearchInput: React.FC<SearchInputProps> = ({ onSearch }) => {
  return (
    <Search
      placeholder="Search"
      onSearch={onSearch || ((value) => console.log(value))}
      style={{ width: 300 }}
    />
    
  );
};

export default SearchInput;

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import React from 'react'

const CategoryDropdown = ({category}) => {
    console.log("category=>",category);
    
  return (
   <Select placeholder="Theme">
  <SelectTrigger className="w-[180px]">
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      {category.map((item) => (
        <SelectItem key={item._id} id={item.title} value={item.title}>
          {item.title}
        </SelectItem>
      ))}
    </SelectGroup>
  </SelectContent>
</Select>
  )
}

export default CategoryDropdown
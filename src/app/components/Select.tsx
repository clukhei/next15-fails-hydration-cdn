"use client"

import { React } from "next/dist/server/route-modules/app-page/vendored/rsc/entrypoints";
import { useEffect, useState } from "react";

export const Select = () => {
  // Forcing update of react component to make sure event listeners are attached
  // const [, updateState] = useState<object>();
  // useEffect(() => updateState({}), []);
  
  const menuList = [{ label: "apple", value: "apple" }, { label: "orange", value: "orange" }, { label: "pear", value: "pear" }];
  
  
  return (
    <div>
      <sgds-select
          label="Fruits"
          hintText="single select"
          name="combobox"
          placeholder="ComboBox"
          menulist={JSON.stringify(menuList)} // Problem 1: has to use attribute menulist instead of prop menuList, and array needs to be stringified
          // menuList={menuList}  // does not work
          onsgds-change={(e: CustomEvent) => alert("sgds-change event fired")} // Problem 2: event not working on initial render, but works after a force update via useEffect
        ></sgds-select>
      </div>
    )
}
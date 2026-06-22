import React, { useEffect, useState } from 'react'
import axios from "axios";

const Sidebar = () => {
    let [catdata,setCatdata] = useState([])
    useEffect(()=>{
        axios
        .get("https://dummyjson.com/products/categories")
        .then((response) => {
            console.log(response.data);
            setCatdata(response.data)
        })
        .catch((error) => {
            console.error(error);
        })
        .finally(() => {
            console.log("Request completed");
        });
    },[])
  return (
    <div>
      <div className='position-fixed w-25 list-group rounded-0 sidebar'>
        {
            catdata.map((item,index)=>{
                return <a href={item.url}  key={index} className='list-group-item w-100 cat-item' >{item.name}</a>
            })
        }
      </div>
    </div>
  )
}

export default Sidebar

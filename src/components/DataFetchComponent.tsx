import React, { useState, useEffect } from 'react';




type Student = { Id: number; Name: string; Email: string; Age: number };

const Datafetch = () => {
 const [data, setData] = useState<Student[]>([]);
// const [loading, setLoading] = useState(true);
 const getdata = async () => {
console.log("Getdata called")
 

try {
  const data = await fetch("http://localhost:57684/api/Students");
  const response = await data.json();
  console.log(response, "response");
} catch (error) {
  console.error(error);
}
 
useEffect(() => {
getdata();
  
 }, []);
//  if (loading) return <p>Loading...</p>;
 return (
   <div>
     <h1>Posts</h1>
     <ul>
       {data.map((post) => (
         <li key={post.Id}>
           <h3>{post.Name}</h3>
           <p>{post.Email}</p>
            <p>{post.Age}</p>
         </li>
       ))}
     </ul>
   </div>
 );
};
};
export default Datafetch;
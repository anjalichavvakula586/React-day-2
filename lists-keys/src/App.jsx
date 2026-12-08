import React from "react";
import User from "./components/User"
import Banners from "./components/Banners";
function App(){
  // const users=[

  //   {id:101, name:"Esther Howard", Role:"Software Developer", imgurl:"https://assets.ccbp.in/frontend/react-js/esther-howard-img.png"},
  //   {id:102, name:"Floyd Miles", Role:"ML Engineer"},
  //   {id:103, name:"Jacob Jones", Role:"data Analyst"},
  //   {id:104, name:"Devon Lane", Role:"Devops Engineer"},

  // ];

const banners=[

{id:1, title:"the Season latest", description:"Get the season all latest designs in a flick of your hand", button:"Show More"},
{id:2, title:"Our New Designs", description:"Get the designs developed by our in-house team all for yourself", button:"Show More"},
{id:3, title:"Insiders",description:"Get the top class products for yourself with extra off"}



];



  return(
    <div>
      {/* {users.map((user)=>(
         <User
      key= {user.id}
      name={user.name}
      role={user.Role} 
      imgurl={user.imgurl}
      
      
      />
      
      ))} */}
        {banners.map((banner)=>{
          return(
            <Banners

          key={banner.id}
          title={banner.title}
          description={banner.description}
          button={banner.button} />


        
          );
          })}
          
    
    
    </div>
    
     
  )

}
export default App;
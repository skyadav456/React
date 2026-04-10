import React, { createContext } from 'react'
import User from '../component/User';
import { useState } from 'react';

// context create of user
export const UserContext= createContext();

const Context=(props)=>{

    
 const [users,setUser]= useState([
    {"id":1,"name":"Leanne Graham","username":"Bret","email":"Sincere@april.biz"},
    {"id":2,"name":"Ervin Howell","username":"Antonette","email":"Shanna@melissa.tv"},
    {"id":3,"name":"Clementine Bauch","username":"Samantha","email":"Nathan@yesenia.net"}  
    ]);

    // context provider
    return <>
        <UserContext.Provider value={{ users, setUser }}>
            {props.children}
        </UserContext.Provider>
    </>;
}

export default Context
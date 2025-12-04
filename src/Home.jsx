import React, {useEffect, useState} from "react";
import Colours from "./Colour";
import axios from 'axios';

const Home=()=>{

    useEffect(()=>{
        axios.get('https://regres.in/api/unknown', {headers:{ 'x-api-key':reqres_a03e8a55035b45b68560b0c30a2aa98e


 }})
            .then(res=>{
                console.log(res);
            })
            .catch(err=>{
                console.log(err);
            })
    },[])
    return(
        <>
          
            <Colours/>
        </>
    )
}
export default Home;
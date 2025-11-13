import {useState,useEffect} from 'react';


function useWindowSize(){
    const[windowSize,setWindowSize]=useState({
        width:window.innerWidth,
        height:window.innerHeight,
    })
    useEffect(()=>{
        const handleResize=()=>{
           
        setWindowSize(prev=>({
            ...prev,
            width:window.innerWidth,
            height:window.innerHeight,
        }));
        console.log(windowSize);
    };
    window.addEventListener('resize',handleResize)
    return()=>{
        window.removeEventListener('resize',handleResize)
    };
    },[]);
}
export default useWindowSize;
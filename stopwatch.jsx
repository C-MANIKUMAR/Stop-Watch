import { useRef, useState } from "react"

export function StopWatch(){
    const [hrs,sethrs]=useState(0);
    const [min,setmin]=useState(0);
    const [sec,setsec]=useState(0);
    const [millisec,setmillisec]=useState(0);

    let thread=useRef(null)
        var ms=0;
        var s=0;
        var m=0;
        var h=0;
    function Start(){
        ms++;
        setmillisec(ms)
        if(ms===999){
            s++;
             ms=0;
            setsec(s);
        }
        if(s===60){
            m++;
            s=0;
            setmin(m);
            
        }
        if(m===60){
            h++;
            m=0;
            sethrs(h);
            
        }
        
    }
    function HandleStart(){
        
            thread.current=setInterval(Start,1)
    }
    
    function HandleStopClick(){
        clearInterval(thread.current)
        setmillisec(0);
        setsec(0);
        setmin(0);
        sethrs(0);
    }
    return(
        <div className="container-fluid ">
            <div style={{marginTop:'200px'}}>
                <h1 className="d-flex justify-content-center  ">Stop Watch</h1>

                <div className="d-flex justify-content-center  " >
                    
                    <div className="row w-50 text-center">
                        <div className="col p-4 border border-2 border-dark">
                            <h2>{hrs} h</h2> 
                        </div>
                        <div className="col p-4 border border-2 border-dark">
                            <h2>{min} m</h2>
                        </div>
                        <div className="col p-4 border border-2 border-dark">
                        <h2>{sec} s</h2>
                        </div>
                        <div className="col p-4 border border-2 border-dark">
                            <h2>{millisec} ms</h2>
                        </div>

                    </div>
                    
                </div>
                <div className="mt-3 d-flex justify-content-start" style={{marginLeft:'350px'}}>
                        <button onClick={HandleStart} className="btn btn-primary">Start</button>
                        
                        <button onClick={HandleStopClick} className="btn btn-danger mx-3 ">Clear</button>
                </div>
            
            </div>
        </div>
    )
}
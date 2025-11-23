import { useState } from "react";
import "./App.css"

export default function App(){
    const [num1 , setnum1] = useState(null);
    const [num2 , setnum2] = useState(null);
    const [opp , setopp] = useState(null);
    const [result , setresult] = useState(null);


    function handlenums(value){

        if(num1 == null || opp == null){
            let n1;
            if(num1 == null){
                n1 = value
            }
            else{
                n1 = String(num1) + String(value);
            }
            setnum1(n1)
        }
        else {
            let n2;
            if(num2 == null){
                n2 = value
            }
            else{
                n2 = String(num2) + String(value);
            }
            setnum2(n2)
            
        }
    }

    function handleopp(value){
        if(num1 !== null){  
            setopp(value)
        }
    }

    function calc(){

        if(num1 !== null && num2 !== null && opp !== null){
            let res;
            switch(opp){
                case "+" :
                    res = Number(num1) + Number(num2);
                    break;
                case "-" :
                    res = Number(num1) - Number(num2);
                    break;
                case "x":
                    res = Number(num1) * Number(num2);
                    break;
                case "/":
                    res = Number(num1) / Number(num2);
                    break;
                default:
                    res = 0;
            }
            
            

            setresult(res)

        }
        
    }

    return(
        <div className="calculator-container">
            <div className="calculator-wrapper">
                <h1 className="calculator-title">Calculator</h1>
                <div className="display">
                    <div className="display-value">
                        {result !== null ? result : num2 !== null ? num2 : num1 !== null ? num1 : "0"}
                    </div> 
                    <div className="display-operation">
                        {num1 && opp && <span>{num1} {opp}</span>}
                    </div>
                </div>
                
                <div className="buttons-grid">
                    <button className="btn btn-clear" onClick={() => {setnum1(null); setnum2(null); setopp(null); setresult(null);}}>C</button>
                    <button className="btn btn-operator" onClick={() => handleopp("/")}>/</button>
                    <button className="btn btn-operator" onClick={() => handleopp("x")}>×</button>
                    <button className="btn btn-operator" onClick={() => handleopp("-")}>−</button>
                    
                    <button className="btn btn-number" onClick={() => handlenums(7)}>7</button> 
                    <button className="btn btn-number" onClick={() => handlenums(8)}>8</button>
                    <button className="btn btn-number" onClick={() => handlenums(9)}>9</button>
                    <button className="btn btn-operator" onClick={() => handleopp("+")}>+</button>
                    
                    <button className="btn btn-number" onClick={() => handlenums(4)}>4</button>
                    <button className="btn btn-number" onClick={() => handlenums(5)}>5</button>
                    <button className="btn btn-number" onClick={() => handlenums(6)}>6</button>
                    <button className="btn btn-decimal" onClick={() => {}}>.</button>
                    
                    <button className="btn btn-number" onClick={() => handlenums(1)}>1</button>
                    <button className="btn btn-number" onClick={() => handlenums(2)}>2</button>
                    <button className="btn btn-number" onClick={() => handlenums(3)}>3</button>
                    <button className="btn btn-equals" onClick={() => calc()}>=</button>
                    
                    <button className="btn btn-number btn-zero" onClick={() => handlenums(0)}>0</button>
                </div>
            </div>
        </div>
    )
}
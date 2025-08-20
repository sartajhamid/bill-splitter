import { useState , useEffect} from 'react'
import './App.css'


function App() {
  
  
  const [amount,setAmount]=useState("");
  const [persons,setPersons]=useState("");
  const [tip,setTip]=useState("");
  const [tipPerPerson,setTipPerson]=useState(0);
  const [amountPerPerson, setAmountPerPerson]=useState(0);
  
  useEffect(() => {
  if (amount && persons && tip) {
    calculateTip();
  }
}, [amount, persons, tip]);

  const handleAmountChange=(e)=>{
     setAmount(Number(e.target.value));
  }
  const handleTipChange=(e)=>{
    setTip(Number(e.target.value))
  }
  const handlePersonChange=(e)=>{
    setPersons(Number(e.target.value))
  }

  const calculateTip=()=>{
    const userAmount=Number(amount) ||0;
    const numPersons=Number(persons)||1;
    const tipRate=Number(tip)/100 ||0;
    const tipPerPersonValue=(userAmount*tipRate)/numPersons;
    const amountPerPersonValue=(userAmount/numPersons)+tipPerPersonValue;
    setTipPerson(tipPerPersonValue.toFixed(2));
    setAmountPerPerson(amountPerPersonValue.toFixed(2));
  }
  const handleBtnClick=(percent)=>{
    setTip(percent);
  }
  const handleResetBtn=()=>{
    setAmount("")
    setTip("")
    setAmountPerPerson("")
    setPersons("")
    setTipPerson("")
  }
  return (
    <>
      <div className='outer'>

        <div>
          <h1 className='heading'>Bill Splitter</h1>
        </div>

        <div className='hero' style={{ display: 'flex', gap: '10px' }}>
          <div className='billSection'>
            <div className='InputSection'>
              <p className='bill'>Bill</p>
              <label className='billLabel'>Bill amount: </label>
              <input onChange={handleAmountChange} type="number" className='inputBox' value={amount} />
            </div>

            <br />

            <div className='buttonDiv'>
              <button onClick={()=>handleBtnClick(5)} className='buttons'value={tip}>5%</button>
              <button onClick={()=>handleBtnClick(10)} className='buttons'value={tip}>10%</button>
              <button onClick={()=>handleBtnClick(15)} className='buttons'value={tip}>15%</button>
              <button onClick={()=>handleBtnClick(25)} className='buttons'value={tip}>25%</button>
              <button onClick={()=>handleBtnClick(50)} className='buttons'value={tip}>50%</button>
              <input  onChange={handleTipChange} type="number" placeholder='custom' className='customInput' value={tip}  />
            </div>

            <br />

            <div >
             
              <label className='billLabel'>No of persons: </label>
              <input onChange={handlePersonChange} type="number" placeholder='0' className='inputBox' value={persons} />
            </div>
          </div>

          <div className='outputSection'>
             <p className='finalBill'>Final bill</p>
            <p>Tip Amount:(/person)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; $ {tipPerPerson}</p> <br />
            <p>Total:(/person including tip) &nbsp; &nbsp; &nbsp; &nbsp;&nbsp; &nbsp;  $ {amountPerPerson}</p> <br />

            <button onClick={handleResetBtn} type='reset' className='resetBtn'>Reset</button>
          </div>

        </div>

      </div>
    </>
  )
}
export default App

import React, { useState ,useCallback} from 'react';
import { RefreshCw, CheckCircle, XCircle } from 'lucide-react';
import axios from 'axios';
// The main application component
const API_ENDPOINT = 'https://shiny-sonia-burapat-c9f29e3d.koyeb.app/api/data';

async function api(url, data) {
 
    // Simulate the actual PUT request using fetch
    axios.post(url, data).then(e =>{
      console.log(e)
    })


  }
 


const App = () => {
  // 1. State for the number input


  // 2. State for the toggle button (boolean)
  const [isToggled, setIsToggled] = useState(false);

  // State to manage the status of the API submission
  const [submissionStatus, setSubmissionStatus] = useState({
    status: 'idle', // 'idle', 'loading', 'success', 'error'
    message: ''
  });
    
  const [phoneNumber, setPhoneNumber] = useState('');

  // Function to handle appending a digit (triggered by button click)
  const appendDigit = useCallback((digit) => {
    // Note: digit comes as a number (0-9) from KeypadButton, so we append the string version
    setPhoneNumber(prev => prev + String(digit));
  }, []);

  // Function to handle deleting the last digit (triggered by delete button)
  const deleteDigit = useCallback(() => {
    setPhoneNumber(prev => prev.slice(0, -1));
  }, []);

  // Function to clear all input
  const clearInput = useCallback(() => {
    setPhoneNumber('');
  }, []);
    const displayedNumber = phoneNumber;

  
  // Component for a single keypad button
  const KeypadButton = ({ digit, label, onClick, isControl = false }) => (
    <button
      // The digit prop is passed as the argument to onClick
      onClick={() => onClick(digit)}
      className={`
        w-full aspect-square flex flex-col items-center justify-center p-2 rounded-xl text-2xl font-bold transition duration-150
        shadow-lg hover:shadow-xl active:shadow-md transform active:scale-95
        ${isControl
          ? 'bg-gray-200 text-white-800 hover:bg-gray-300'
          : 'bg-white text-white-900 hover:bg-gray-100'
        }
      `}
      aria-label={label || digit}
    >
      {digit}
      {/* Small label for control buttons */}
      {label && <span className="text-xs font-normal mt-0.5 opacity-70">{label}</span>}
    </button>
  );
const digits = [1, 2, 3, 4, 5, 6, 7, 8, 9];


  /**
   * Handles the submission process, simulating an API call.
   */
  const handleSubmit = async () => {
    if (phoneNumber == ''){
          try{api(API_ENDPOINT, {script_number: 0, title: isToggled}).then(e=>{
      console.log(e)
    })}
     catch(error){
      console.log(error)
     }
    }else {
    try{api(API_ENDPOINT, {script_number: parseInt(phoneNumber), title: isToggled}).then(e=>{
      console.log(e)
    })}
     catch(error){
      console.log(error)
     }}
  };
  const toDefault = async()=>{
    try{api(API_ENDPOINT, {script_number: 0, title: isToggled}).then(e=>{
      console.log(e)
      setSubmissionStatus({status : 'idle', message: 'done'})
    })}
     catch(error){
      console.log(error)
     }
  }
  // Helper function to render the status message with icons

  return (
      <div className="w-full h-full bg-white p-6 md:p-8 rounded-xl shadow-2xl text-black border border-gray-100">
        <div className='flex items-center text-white justify-between mb-5'>
           <button onClick={toDefault}>Default</button>
           <div className='flex text-black'>
           <p className='mr-3'>End? : </p> 
      <div
      className={`relative w-12 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ${
        isToggled ? 'bg-blue-500' : 'bg-gray-300'
      }`}
      onClick={e => {
        if (isToggled) {
          setIsToggled(false)
          console.log(isToggled)
        }else{
          setIsToggled(true)
          console.log(isToggled)
        }
         
      }} >
      <div
        className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform duration-300 ${
          isToggled ? 'translate-x-6' : 'translate-x-0'
        }`}
      ></div>
    </div>
    </div>
        </div>
      
 

        {/* Display Area for the Number */}
        <div className="mb-6 p-4 bg-blue-50 rounded-lg border-2 border-blue-200 text-center shadow-inner">
          <p className="text-3xl md:text-4xl font-mono font-extrabold text-gray-800 tracking-wider min-h-[40px]">
            {displayedNumber || <span className="text-gray-400 font-normal text-xl">Enter Number...</span>}
          </p>
        </div>

        {/* Keypad Grid (3 columns) */}
        <div className="grid grid-cols-3 gap-3 md:gap-4 text-white" >
          {digits.map(d => (
            <KeypadButton
              key={d}
              digit={d}
              onClick={appendDigit}
            />
          ))}

          {/* Delete Button (Icon is an SVG for Backspace/Delete) */}
          <KeypadButton
            digit={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5"/><path d="m12 5-7 7 7 7"/></svg>}
            label="Delete"
            onClick={deleteDigit} 
            isControl={true}
          />
          
          {/* Digit 0 Button */}
          <KeypadButton
            digit={0}
            onClick={appendDigit}
          />
          
          {/* Clear Button (Icon is an SVG for clear/X) */}
          <KeypadButton
            digit={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>}
            label="Clear"
            onClick={clearInput}
            isControl={true}
          />
        </div>

        <button
          className={`mt-6 w-full py-3 rounded-lg text-white font-bold text-lg shadow-lg transition duration-200 ease-in-out transform hover:scale-[1.01]`}
          onClick={handleSubmit}
          >
          Submit
        </button>
      </div>

  );
};

 
export default App;
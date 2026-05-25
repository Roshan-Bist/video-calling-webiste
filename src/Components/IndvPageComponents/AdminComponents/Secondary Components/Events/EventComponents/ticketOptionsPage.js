import { useEffect,useState } from "react";

import "./ticketOptionsPage.css";

const TicketOptionsPage = ({ edit,ticketNumber, setTicketNumber, ticketPrice, setTicketPrice, ticketDescription, setTicketDescription, setShowEditPopUp, numBoxes, setNumBoxes, inputValues, savedNumBoxes, showEditPopUp, setSavedNumBoxes, savedValues, setInputValues, setSavedValues,ticketStartDate, setTicketStartDate,ticketEndDate, setTicketEndDate, ticketStartTime,setTicketStartTime,ticketEndTime,setTicketEndTime}) => {

  const [showLabel,setShowLabel]=useState(false);
  const [labelContent,setLabelContent]=useState("");

  useEffect(() => {
    if (showEditPopUp) {
      setNumBoxes(savedNumBoxes);
      setInputValues([...savedValues]);
    }
  }, [showEditPopUp])

  useEffect(()=>{
    setShowLabel(false);
  },[numBoxes]);

  // Function to handle changes in the number of boxes
  const handleChangeNumBoxes = (event) => {
    const count = parseInt(event.target.value, 10);
    setNumBoxes(count);

    // Preserve existing input values
    setInputValues((prevInputValues) => {
      const newInputValues = [...prevInputValues];
      for (let i = numBoxes; i < count; i++) {
        newInputValues.push('');
      }

      const newNumberArray = ticketNumber.slice(0, count + 1);
      const newPriceArray = ticketPrice.slice(0, count + 1);
      const newDescriptionArray=ticketDescription.slice(0,count+1);
      const newStartDateArray=ticketStartDate.slice(0,count+1);
      const newEndDateArray=ticketEndDate.slice(0,count+1);
      const newStartTimeArray=ticketStartTime.slice(0,count+1);
      const newEndTimeArray=ticketEndTime.slice(0, count+1);

      setTicketNumber(newNumberArray);
      setTicketPrice(newPriceArray);
      setTicketDescription(newDescriptionArray);
      setTicketStartDate(newStartDateArray);
      setTicketStartTime(newStartTimeArray);
      setTicketEndDate(newEndDateArray);
      setTicketEndTime(newEndTimeArray);

      return newInputValues.slice(0, count);
    });
  };

  // Function to handle changes in input values
  const handleChangeInput = (i,event) => {
    const newInputValues = [...inputValues];
    newInputValues[i]=event.target.value;
    setInputValues(newInputValues);
  };

  const handleChangeDescription=(index,event)=>{
    const newInputValues = [...ticketDescription];
    newInputValues[index+1] = event.target.value;
    setTicketDescription(newInputValues);
  }

  const handleSaveValues = () => {
    setSavedValues([...inputValues]);
  };

  useEffect(()=>{
    const newInputValues=[...ticketDescription];
    newInputValues[0]="Normal ticket";
    setTicketDescription(newInputValues);
  },[])

  const renderInputBoxes = () => {
    const inputBoxes = [];
    for (let i = 0; i < numBoxes; i++) {
      inputBoxes.push(
        <div key={i} className="marginTop">
          <h6 className="greyDark boldIt"> {`STEP ${i + 1} TICKET NAME`}</h6>
          <input
            type="text"
            style={{marginBottom:20}}
            value={inputValues[i]}
            onChange={(event) => handleChangeInput(i, event)}
          />
          <h6 className="greyDark boldIt"> {`STEP ${i + 1} TICKET DESCRIPTION`}</h6>
          <textarea style={{ height: 150,marginBottom:20 }} value={ticketDescription[i+1]} onChange={(e)=>handleChangeDescription(i,e)}/>

        </div>
      );
    }
    return inputBoxes;
  };

  console.log(numBoxes);
  return (
    <div className="eventAdditionForm ticketOptionsContainer" style={{ marginTop: 50 }}>
      <h6 className="greyDark boldIt">TICKET CATEGORIES:</h6>
      <input
        type="number"
        value={numBoxes}
        min="0"
        onChange={handleChangeNumBoxes}
      />
      {renderInputBoxes()}
      <h5 className={showLabel?"text-danger":"hideLabel--addEvent"}> {labelContent} </h5>
      <button className="btn btn-success ticketDetailsButton" onClick={() => {
        if(numBoxes>0){
          if(inputValues.includes("") || inputValues.includes(" ")) {
            setLabelContent("You cannot leave your ticket name empty");
            setShowLabel(true);
            return;
          }
          if (!edit) {
            if (ticketDescription.includes("") || ticketDescription.includes(" ") || ticketDescription.length !== inputValues.length) {
              setLabelContent("You cannot leave any description box empty");
              setShowLabel(true);
              return;
            }
          }
          else{
            if(ticketDescription.includes("") || ticketDescription.includes(" ")){
              setLabelContent("You cannot leave any description box empty");
              setShowLabel(true);
              return;
            }
          }
        }

        handleSaveValues();
        setSavedValues([...inputValues]);
        setSavedNumBoxes(numBoxes);
        setShowEditPopUp(false)
      }}> Save ticket details </button>
    </div>
  );
};
export default TicketOptionsPage;
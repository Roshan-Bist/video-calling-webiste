import levenshtein from 'fast-levenshtein';
import parse from "html-react-parser";


export const dateCreator = (date) => {
    const actualDate = new Date(date);
    const year = actualDate.getFullYear();
    let month = actualDate.getMonth() + 1; // Months are 0-based, so add 1
    if(month.toString().length<2) month=`0${month}`;
    let day = actualDate.getDate();
    if(day.toString().length<2) day=`0${day}`;

    const fullDate = `${year}-${month}-${day}`;
    console.log(fullDate);
    return fullDate;
} 

export const timeCreator = (date , noSeconds) => {
    let time;
    const actualDate = new Date(date);
    let hour = actualDate.getHours();
    if(hour.toString().length<2) hour=`0${hour}`;
    
    let minute = actualDate.getMinutes();
    if(minute.toString().length<2) minute=`0${minute}`;
    
    let second = actualDate.getSeconds();
    if(second.toString().length<2) second=`0${second}`;
    
    if(noSeconds) {
        console.log(time);
        time = `${hour}:${minute}`;
    }
    else {
        console.log(time);
        time=`${hour}:${minute}:${second}`;
    }
    return time;
}

// Function to calculate string similarity using Levenshtein distance
export const calculateStringSimilarity = (string1, string2) => {
  const distance = levenshtein.get(string1, string2);
  const maxLength = Math.max(string1.length, string2.length);
  return (1 - distance / maxLength) * 100;
};

export const parsedString =(str,maxLength)=>{
    const parsed=parse(str);
    return parsed;
}


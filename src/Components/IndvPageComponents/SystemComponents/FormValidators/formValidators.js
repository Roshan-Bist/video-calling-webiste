export const formValidators=(number,input)=>{
    const validationChecker=(regEx)=>{
        const isValid=regEx.test(input);
        return isValid;
    }

    //validates name
    if(number === 0){
        const regEx=/^[A-Za-z\s]+$/;
        return validationChecker(regEx);
    }

    //validates email
    else if(number === 1){
        const regEx=/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
        return validationChecker(regEx);
    }

    //validates password
    else if (number === 2){
        const regEx=/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/;
        return validationChecker(regEx);
    }

    //Validates numbers
    else if (number===3){
        const regEx=/^(\s*|\d+)$/;
        return validationChecker(regEx);
    }
    
}
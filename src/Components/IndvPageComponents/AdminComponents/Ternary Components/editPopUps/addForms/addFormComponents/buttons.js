import { addEvents,updateEventMainImage, updateEventBanner, updateEvent } from "../../../../../SystemComponents/ShareableComponents/CrudPerformers/postData";
import { deleteEvent } from "../../../../../SystemComponents/ShareableComponents/CrudPerformers/deleteData";
const Buttons = ({ id, edit, title, ticketNames, eventStartDate, eventEndDate, eventStartTime, eventEndTime, ticketNumber, ticketPrice, ticketStartDate, ticketStartTime, ticketEndDate, ticketEndTime, ticketIds, newImage, selectedOrganizer, country, landmark, countryState, artists, cast, crew, summary, category, bannerFiles, ticketDescription, timeRemaining, setHideLabel, setErrorLabel, bannerNumber, setShowSuccessLabel, setCreatedEvent }) => {

    const scrollWindowToTop = (message) => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
        setErrorLabel(message);
        setHideLabel(false);
    }
    const fieldNotEmpty = (value) => {
        if (value === "" || value === " ") return false;
        else return true;
    }


    return (
        <form className="eventAdditionForm">
            <button className="btn btn-success submitButton" onClick={async (e) => {
                e.preventDefault();

                const secondsAdder = (time) => {
                    return `${time}:00`;
                }

                const dateCreator = (date, time) => {

                    if (time && time.length > 0) {
                        const startDate = `${date}T${secondsAdder(time)}`;
                        console.log(startDate);
                        const timelapse = Date.parse(startDate);
                        console.log(timelapse);
                        return new Date(timelapse);
                    }
                    else return new Date(date);
                }

                //Object


                const formData = new FormData();

                if (fieldNotEmpty(title)) formData.append("title", title);
                else {
                    scrollWindowToTop("The title of the event cannot be left empty");
                    return;
                }


                if (fieldNotEmpty(eventStartDate) && fieldNotEmpty(eventStartTime)) formData.append("startDateOfEvent", dateCreator(eventStartDate, eventStartTime));

                else {
                    scrollWindowToTop("The start date and time of event is not provided");
                    return;
                }

                if (eventEndDate !== "" && eventEndTime === "") formData.append("endDateOfEvent", dateCreator(eventEndDate));
                else if (eventEndDate !== "" && eventEndTime !== "") formData.append("endDateOfEvent", dateCreator(eventEndDate, eventEndTime));

                if (newImage) formData.append("mainImage", newImage);
                else {
                    scrollWindowToTop("Atlease one main image for the event is compulsary");
                    return;
                }

                if (fieldNotEmpty(selectedOrganizer)) formData.append("organizer", selectedOrganizer);
                else {
                    scrollWindowToTop("Please select an organizer while uploading");
                    return;
                }

                if (fieldNotEmpty(country)) formData.append("country", country);
                else {
                    scrollWindowToTop("The country where for the event is compulsary");
                    return;
                }

                if (fieldNotEmpty(landmark)) formData.append("landmark", landmark);
                else {
                    scrollWindowToTop("The landmark is compulsary");
                    return;
                }

                if (fieldNotEmpty(countryState)) formData.append("city", countryState);
                else {
                    scrollWindowToTop("The city is compulsary");
                    return;
                }

                if (fieldNotEmpty(category)) formData.append("eventType", category);
                else {
                    scrollWindowToTop("The category is not provided");
                    return;
                }

                if (bannerNumber > 0) {
                    let bannerPresent = true;
                    console.log(bannerFiles);
                    bannerFiles.map(banner => {
                        if (!edit) {
                            if (banner.name) formData.append("banner", banner)
                            else {
                                scrollWindowToTop("The banners are not provided");
                                bannerPresent = false;
                            }
                        }
                        else{
                            if(banner === " " || banner === "") {
                                scrollWindowToTop("The banners are not provided");
                                bannerPresent=false;
                            }
                        }
                    });

                    if (!bannerPresent) return;
                }

                if (category === "Music") {
                    if (fieldNotEmpty(artists)) formData.append("artists", artists);
                    else {
                        scrollWindowToTop("The artists for the music event is not provided");
                        return;
                    }
                }
                else if (category === "Movie") {
                    if (fieldNotEmpty(artists)) formData.append("artists", artists);
                    else {
                        scrollWindowToTop("The artists for movie is not provided");
                        return;
                    }

                    if (fieldNotEmpty(cast)) formData.append("cast", cast);
                    else {
                        scrollWindowToTop("The cast for the movie is not provided");
                        return;
                    }

                    if (fieldNotEmpty(crew)) formData.append("crew", crew);
                    else {
                        scrollWindowToTop("The crew for the movie is not provided");
                        return;
                    }
                }
                else if (category === "Sports") {
                    if (fieldNotEmpty(timeRemaining)) formData.append("timeRemaining", timeRemaining);
                    else {
                        scrollWindowToTop("The time remaining for sports event is not provided");
                        return;
                    }
                }
                else {
                    if (fieldNotEmpty(artists)) formData.append("artists", artists);
                    else {
                        scrollWindowToTop("The artists for default events in compulsary");
                        return;
                    }

                    if (fieldNotEmpty(cast)) formData.append("cast", cast);
                    else {
                        scrollWindowToTop("The cast for default event is compulsary");
                        return;
                    }

                    if (fieldNotEmpty(crew)) formData.append("crew", crew);
                    else {
                        scrollWindowToTop("The crew for default event is compulsary");
                        return;
                    }
                }
                if (fieldNotEmpty(summary)) formData.append("summary", summary);
                else {
                    scrollWindowToTop("The summary for event is not provided");
                    return;
                }

                //Ticket
                if (ticketNames.length + 1 !== ticketPrice.length) {
                    scrollWindowToTop("One of the price for your ticket has not been added");
                    return;
                }
                if (ticketNames.length + 1 !== ticketNumber.length) {
                    scrollWindowToTop("One of the number for your ticket is not provided");
                    return;
                }

                const ticketObj = {};
                const startDateTime = [];
                const endDateTime = [];

                ticketObj.ticketName = ticketNames;
                ticketObj.description = ticketDescription;
                ticketObj.ticketNumber = ticketNumber;

                let ticketReturn = false;

                ticketNumber.map(number => {
                    if (number === "" || number === " " || number === 0) {
                        ticketReturn = true;
                        scrollWindowToTop("Your tickets misses a total number");
                    }
                })

                if (ticketReturn) return;

                ticketPrice.map(price => {
                    if (price === "" || price === " " || price === 0) {
                        ticketReturn = true;
                        scrollWindowToTop("Your tickets misses a ticket price");
                    }
                })

                if (ticketReturn) return;

                if (ticketStartDate.includes("") || ticketStartDate.includes(" ")) {
                    ticketReturn = true;
                    scrollWindowToTop("One of your ticket date is missing");
                }

                if (ticketReturn) return;

                if (ticketStartTime.includes("") || ticketStartTime.includes(" ")) {
                    ticketReturn = true;
                    scrollWindowToTop("One of your ticket time is missing");
                }

                if (ticketReturn) return;

                if (ticketNames.length > 1) {
                    if (ticketNames.length + 1 !== ticketStartDate.length) {
                        ticketReturn = true;
                        scrollWindowToTop("One of your ticket date is missing");
                    }

                    if (ticketReturn) return;

                    else if (ticketNames.length + 1 !== ticketStartTime.length) {
                        ticketReturn = true;
                        scrollWindowToTop("One of your ticket time is missing");
                    }

                }
                else {
                    if (ticketStartDate.length === 0 || ticketStartTime.length === 0) {
                        ticketReturn = true;
                        scrollWindowToTop("Your ticket date or time is missing");
                    }
                }

                if (ticketReturn) return;

                if (ticketPrice) ticketObj.price = ticketPrice;

                ticketPrice.map((_, i) => {
                    if (ticketStartDate[i] && ticketStartTime[i]) startDateTime.push(dateCreator(ticketStartDate[i], ticketStartTime[i]));
                    else {
                        ticketReturn = true;
                        scrollWindowToTop("Your ticket date and time is missing");
                        return;
                    }

                    if (ticketEndDate[i] !== "" && ticketEndTime[i] !== "") endDateTime.push(dateCreator(ticketEndDate[i], ticketEndTime[i]));
                    else if(ticketEndDate[i] !== "" && ticketEndTime[i]==="") endDateTime.push(dateCreator(ticketEndDate[i]));
                    else if (ticketEndDate[i] === "" && ticketEndTime[i] !== "") {
                        ticketReturn = true;
                        scrollWindowToTop("You cannot provide ticket end time without ticket end date");
                    }
                })

                if (ticketReturn) return;

                ticketObj.ticketStartDate = startDateTime;
                if (ticketEndDate.length > 0) ticketObj.ticketEndDate = endDateTime;


                formData.append("ticketDetails", JSON.stringify(ticketObj));
                
                if (edit) {
                    formData.append("ticketIds",ticketIds)
                    if(typeof newImage === 'object' & newImage!==null){
                        const imageFormData=new FormData();
                        imageFormData.append("mainImage",newImage);
                        await updateEventMainImage(id,imageFormData); //mainImage.updatedImage
                    }
                    let bannerChangeIndexes=[];
                    let bannerUpdateFiles=[];
                    let arrayIndx=0;
                    bannerFiles.map((indx,i)=>{
                        if(typeof indx === "object") {
                            bannerChangeIndexes[arrayIndx]=i;
                            bannerUpdateFiles[arrayIndx]=indx;
                            arrayIndx++;
                        }
                    })

                    if(bannerChangeIndexes.length !== 0){
                        const bannerChangeFormData=new FormData();
                        bannerChangeFormData.append("bannerChangeIndex",bannerChangeIndexes);
                        
                        bannerUpdateFiles.map(index=>bannerChangeFormData.append("banner",index));

                        console.log("Banner change form data is ");
                        await updateEventBanner(id,bannerChangeFormData);
                    }

                    const formDataToJSON = (formData, keysToIgnore) => {
                        const jsonObject = {};ticketIds={ticketIds}
                        formData.forEach((value, key) => {
                            if (!keysToIgnore.includes(key)) {
                                jsonObject[key] = value;
                            }
                        });
                        return jsonObject;
                    }

                    const updateEventData=formDataToJSON(formData,["mainImage","banners"]);
                    const updateData=await updateEvent(id,updateEventData); 
                    setCreatedEvent(updateData);
                    setShowSuccessLabel(true);
                
                }
                else{
                    const createdEvent = await addEvents(formData);
                    setCreatedEvent(createdEvent);
                    setShowSuccessLabel(true);
                }

            }}> {edit ? 'Update Event' : 'Add Event'} </button>

            <button className="btn btn-danger marginBottom discardButton" onClick={async(e)=>{
                e.preventDefault();
                if(edit){
                    const deletedEvent=await deleteEvent(id);
                    console.log(deletedEvent);
                }
            }}> {edit? 'Delete Event' : 'Discard'} </button>
        </form>

    )
}
export default Buttons;
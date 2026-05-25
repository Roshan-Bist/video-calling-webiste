const CompletedEvents = ({ events }) => {
    const completedEvents = events.filter(event => event.status === "completed");
    return (

        <div className="container-fluid">
            {(completedEvents.length > 0) ? completedEvents.map(index => (
                <div key={index.id} className="row eventFlexbox">
                    <div className="col-6 nonAlignDiv">
                        <img src={index.mainImage} className="img-fluid" />
                    </div>
                    <div className="col-6 nonAlignDiv">
                        <h5> {index.title} </h5>
                        <h6> {index.country} </h6>
                    </div>
                </div>
            )) : <h5> No events </h5>}
        </div>

    )
}

export default CompletedEvents;
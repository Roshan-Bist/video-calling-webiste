import React from 'react';
import { fetchLastSix } from '../../../../../SystemComponents/ShareableComponents/CrudPerformers/fetchData';
import QueryStateTwo from '../../../../Ternary Components/queryStateTwo';
import "./barChartAndGraph.css";

const BarChartAndGraph = () => {


    return (
        <div className="row">
            <div className="col-lg-5 col-md-5 col-12">
                <div className="barChartParent bg-light">
                    <div className="barChartContainer">
                        <QueryStateTwo name="lastSixCustomers" func={()=>fetchLastSix(false)} dispNumber={0}/>
                    </div>
                    <div className="infoContainer">
                        <h5> Active Users </h5>
                        <p className="greyLight"> than last week <span className="text-success"> +30% </span></p>
                        <p className="greyLight"> A total of 300 new users have established for the application in the last week time span </p>
                        <div className="statsFlexBox">
                            <div className="stat">
                                <h4> 3.6K </h4> 
                                <h6 className="greyDark"> Users </h6>
                            </div>
                            <div className="stat">
                                <h4> 1M </h4>
                                <h6 className="greyDark"> Clicks </h6>
                            </div>
                            <div className="stat">
                                <h4> 2K </h4>
                                <h6 className="greyDark"> Talks </h6>
                            </div>
                            <div className="stat">
                                <h4> 5.5K </h4>
                                <h6 className="greyDark"> Premiums </h6>
                            </div>
                        </div> 
                    </div>
                </div> 
            </div>
            <div className="col-lg-7 col-md-7 col-12">
                <div className="lineChartParent bg-light">
                    <div className="lineChartContainer">
                        <QueryStateTwo name="lastSixEvents" func={()=>fetchLastSix(true)} dispNumber={1}/>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BarChartAndGraph;

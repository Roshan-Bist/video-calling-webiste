import { restrictors } from "./DropdownData/restrictors";
import { categoryContent } from "./DropdownData/ternaryDropdownContent";
import { AiFillPrinter, AiFillFileExcel, AiFillFilePdf, AiOutlineLeft, AiOutlineRight } from "react-icons/ai";
import { FaFileCsv } from "react-icons/fa";
import { useQuery } from "react-query";
import { useEffect, useState } from "react";

import jsPDF from 'jspdf';
import html2canvas from "html2canvas";
import * as XLSX from 'xlsx/xlsx.mjs';

import "./tabularParts.css";

const TabularParts = ({ customKey, dispNumber, name, fetchNumberFunction, fetchDataFunction, stateData, setStateData,searchValue,setSearchValue, selectedValue, setSelectedValue,originalValue,isCategory,setSelectedCategory,selectedCategory,setPageNumber}) => {

    const [dataKeys, setDataKeys] = useState([]);
    const [indx, setIndx] = useState(1);

    const { data, status } = useQuery(name, fetchNumberFunction);

    useEffect(() => {
        if (stateData) {
            const dataArray = stateData[customKey];
            if (dataArray[0]) {
                const firstElement = dataArray[0];
                const objectKeys = Object.keys(firstElement);
                setDataKeys(objectKeys);
            }
        }
    }, [stateData, customKey])

    useEffect(() => {
        if (stateData && selectedValue !== " ") {
            const dataArray = stateData[customKey];
            const someArray = [...dataArray];

            someArray.sort((a, b) => {
                const valueA = String(a[selectedValue]);
                const valueB = String(b[selectedValue]);
                return valueA.localeCompare(valueB);
            });

            const someObj = {};
            someObj[customKey] = someArray;
            setStateData(someObj);
        }
    }, [selectedValue])

    useEffect(()=>{
        const fetchData=async ()=>{
            const data=await fetchDataFunction(indx,searchValue,selectedValue);
            setStateData(data);
        }
        fetchData();
    },[selectedCategory])


    if (dispNumber === 0) {
        const exportToExcel = () => {
            const table = document.querySelector(".showingTable");
            const workbook = XLSX.utils.table_to_book(table);
            XLSX.writeFileXLSX(workbook, 'table.xlsx');
        }

        const exportToCSV = () => {
            const table = document.querySelector(".showingTable");
            const workbook = XLSX.utils.table_to_book(table);
            XLSX.writeFile(workbook, 'table.csv');
        }

        const exportToPDF = async () => {
            const pdf = new jsPDF();
            const table = document.querySelector(".showingTable");

            try {
                const canvas = await html2canvas(table);
                const imgData = canvas.toDataURL('image/png');
                pdf.addImage(imgData, 'PNG', 10, 10, 190, 0);
                pdf.save('table.pdf');
            } catch (error) {
                console.error('Error generating PDF:', error);
            }
        };

        const printTable = async () => {
            window.print();
        }

        const showSearches = async (e) => {
            setTimeout(async () => {
                setSearchValue(e.target.value);
                if (e.target.value.length >= 3) {
                    const data = await fetchDataFunction(1, e.target.value, selectedValue);
                    setStateData(data);
                }
                else {
                    const value = originalValue;
                    setStateData(value);
                }
            }, 300)
        }

        return (
            <div className="optionsAndSearchContainer">
                <div>
                    <label> Search : </label><input type="search" onChange={(e) => showSearches(e)} style={{padding:10}}/>
                    <select style={{ marginLeft: 10 }} onChange={(e) => setSelectedValue(e.target.value)}>
                        {dataKeys.map(kk => (
                            !restrictors.includes(kk) &&
                            (<>
                                <option value={kk}> {kk} </option>
                            </>)
                        ))}
                    </select>
                    {
                        isCategory && (
                            <select style={{ marginLeft: 10 }} onChange={(e) => setSelectedCategory(e.target.value)}>
                                {categoryContent.map(kk => (
                                    <>
                                        <option value={kk}> {kk} </option>
                                    </>
                                ))}
                            </select>
                        )
                    }
                </div>
                <div className="buttonsContainer">
                    <button className="btn btn-success text-light" onClick={() => printTable()}><AiFillPrinter /> Print </button>
                    <button className="btn btn-success text-light" onClick={() => exportToExcel()}><AiFillFileExcel /> Excel </button>
                    <button className="btn btn-success text-light" onClick={() => exportToCSV()}><FaFileCsv /> CSV </button>
                    <button className="btn btn-success text-light" onClick={() => exportToPDF()}><AiFillFilePdf /> PDF </button>
                </div>
            </div>
        )
    }
    else if (dispNumber === 1) {
        if (status === "loading") return <h5> Loading </h5>
        else if (status === "error") return <h5> Error </h5>
        else if (status === "success") {

            const totalPagenumbers = Math.ceil(data.number / 10);

            return (
                <div className="pageNumberFlexBox">
                    
                    <AiOutlineLeft className="arrowIcon" onClick={async () => {
                        const number = indx;
                        if (number - 1 >= 1) {
                            if (searchValue && selectedValue && searchValue.length >= 3) {
                                const data = await fetchDataFunction(number - 1, searchValue, selectedValue);
                                await setStateData(data);
                                if(setPageNumber) setPageNumber(number-1);
                            }
                            else {
                                const data = await fetchDataFunction(number - 1);
                                await setStateData(data);
                                if(setPageNumber) setPageNumber(number-1);
                            }
                            await setIndx(number - 1);
                        }
                    }} />
                    <button className="btn btn-success"> {indx} </button>
                    <AiOutlineRight className="arrowIcon" onClick={async () => {
                        const number = indx;
                        if (number + 1 <= totalPagenumbers) {
                            if (searchValue && selectedValue && searchValue.length>=3) {
                                const data = await fetchDataFunction(number+1,searchValue, selectedValue);
                                await setStateData(data);
                                if(setPageNumber) setPageNumber(number+1);
                            }
                            else{
                                const data=await fetchDataFunction(number+1);
                                await setStateData(data);
                                if(setPageNumber) setPageNumber(number+1);
                            }
                            await setIndx(number + 1);   
                        }
                    }} />
                    
                </div>
            )
        }
    }
}
export default TabularParts;
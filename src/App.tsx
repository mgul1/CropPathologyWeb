import "./App.css";
import { useEffect, useState } from "react";
import type { Crop, PathogenType, Location, Main } from "./DataTypes";
import { fetchCrops, fetchPathogenTypes, fetchLocations } from "./FetchDataHelpers";
import { filterByAll, filterByCropAndPathogenType } from "./FetchDataHelpers";
import { filterByCropAndLocation, filterByPathogenTypeAndLocation } from "./FetchDataHelpers";
import { filterByCrop, filterByPathogenType, filterByLocation } from "./FetchDataHelpers";

function App() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState({ status: false, message: ""});
    const [crops, setCrops] = useState<Crop[]>();
    const [pathogenTypes, setPathogenTypes] = useState<PathogenType[]>();
    const [locations, setLocations] = useState<Location[]>();
    const [data, setData] = useState<Main[] | undefined>(undefined);

    const submitForm = async (e: any) => {
        e.preventDefault();
        setLoading(true);

        try {
            const formData = new FormData(e.target);
            const formJson = Object.fromEntries(formData.entries());

            // get all the ids to filter data
            const cropId = String(formJson["crop"]);
            const pathogenTypeId = String(formJson["pathogenType"]);
            const locationId = String(formJson["location"]);

            if (cropId != "None" && pathogenTypeId !== "None" && locationId !== "None") {
                filterByAll(setLoading, setError, cropId, pathogenTypeId, locationId, setData);
            } else if (cropId != "None" && pathogenTypeId !== "None") {
                filterByCropAndPathogenType(setLoading, setError, cropId, pathogenTypeId, setData);
            } else if (cropId != "None" && locationId !== "None") {
                filterByCropAndLocation(setLoading, setError, cropId, locationId, setData);
            } else if (pathogenTypeId !== "None" && locationId !== "None") {
                filterByPathogenTypeAndLocation(setLoading, setError, pathogenTypeId, locationId, setData);
            } else if (cropId !== "None") {
                filterByCrop(setLoading, setError, cropId, setData);
            } else if (pathogenTypeId !== "None") {
                filterByPathogenType(setLoading, setError, pathogenTypeId, setData);
            } else if (locationId !== "None") {
                filterByLocation(setLoading, setError, locationId, setData);
            }

        } catch (error: any) {
            setError({ status: true, message: error.message });

        } finally {
            setLoading(false);
        }
    };

    function clearData() {
        setData(undefined);
    }

    useEffect(() => {
        fetchCrops(setLoading, setError, setCrops);
        fetchPathogenTypes(setLoading, setError, setPathogenTypes);
        fetchLocations(setLoading, setError, setLocations);
    }, []);

    return (
        <>
            <h1>Crop Pathology Database</h1>
            { (loading) ?
                <div className={"db-message"}>
                    Loading request...
                </div>
            :
                (error.status) ?
                    <div className={"db-message"}>{error.message}</div>
                :
                    <></>
            }
            <div className="main-container">
                <form onSubmit={submitForm}>
                    <label>
                        <span>Crop</span>
                        <select name="crop">
                            <option value={undefined}>None</option>
                            { crops?.map((crop) =>
                                <option value={crop.id}>{crop.name}</option>
                            )}
                        </select>
                    </label>
                    <label>
                        <span>Pathogen Type</span>
                        <select name="pathogenType">
                            <option value={undefined}>None</option>
                            { pathogenTypes?.map((pathogenType) => 
                                <option value={pathogenType.id}>{pathogenType.type}</option>
                            )}
                        </select>
                    </label>
                    <label>
                        <span>Location</span>
                        <select name="location">
                            <option value={undefined}>None</option>
                            { locations?.map((location) =>
                                <option value={location.id}>{location.state}</option>
                            )}
                        </select>
                    </label>
                    <div className="search-btns">
                        <button type="submit">Submit</button>
                        <button type="reset" onClick={clearData}>Reset</button>
                    </div>
                </form>
                <div className="search-result">
                    <span
                        className="initial-message"
                        style={{ display: (!data) ? "flex" : "none" }}
                    >
                        Filter for crops...
                    </span>
                    { (data && data.length === 0) ?
                        <span>No crops found...</span> 
                    :
                        data?.map((row) =>
                            <div key={row.id}>
                                <p><span>Crop Name: </span>{row.crop?.name}</p>
                                <p><span>Crop Variety: </span>{row.crop_variety?.name}</p>
                                <p><span>Pathogen Type: </span>{row.pathogen_type?.type}</p>
                                <p><span>Pathogen Name: </span>{row.pathogen?.name}</p>
                                <p><span>Disease Name: </span>{row.disease}</p>
                                <p><span>Symptoms: </span>{row.symptoms}</p>
                                <p><span>Location (State): </span>{row.location?.state}</p>
                                <p><span>Year of Report: </span>{row.year_of_report}</p>
                                <p><span>Journal Reference: </span>{row.reference}</p>
                            </div>
                        )
                    }
                </div>
            </div>
        </>
    );
}

export default App;
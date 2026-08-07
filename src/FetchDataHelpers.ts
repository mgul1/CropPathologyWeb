export const fetchCrops = async (setLoading: any, setError: any, setCrops: any) => {
    setLoading(true);

    try {
        const response = await fetch(`${import.meta.env.VITE_CROP_PATHOLOGY_API}/api/select/crops`);
        const data = await response.json();
        if (!response.ok) throw new Error(data.message);
        setCrops(data);

    } catch (error: any) {
        setError({ status: true, message: error.message });

    } finally {
        setLoading(false);
    }
};

export const fetchPathogenTypes = async (setLoading: any, setError: any, setPathogenTypes: any) => {
    setLoading(true);

    try {
        const response = await fetch(`${import.meta.env.VITE_CROP_PATHOLOGY_API}/api/select/pathogenTypes`);
        const data = await response.json();
        if (!response.ok) throw new Error(data.message);
        setPathogenTypes(data);

    } catch (error: any) {
        setError({ status: true, message: error.message });

    } finally {
        setLoading(false);
    }
};

export const fetchLocations = async (setLoading: any, setError: any, setLocations: any) => {
    setLoading(true);

    try {
        const response = await fetch(`${import.meta.env.VITE_CROP_PATHOLOGY_API}/api/select/locations`);
        const data = await response.json();
        if (!response.ok) throw new Error(data.message);
        setLocations(data);

    } catch (error: any) {
        setError({ status: true, message: error.message });

    } finally {
        setLoading(false);
    }
};

export const filterByAll = async (setLoading: any, setError: any, cropId: string, pathogenTypeId: string, locationId: string, setData: any) => {
    setLoading(true);

    try {
        const response = await fetch(`${import.meta.env.VITE_CROP_PATHOLOGY_API}/api/filter/crop/${cropId}/pathogenType/${pathogenTypeId}/location/${locationId}`);
        const data = await response.json();
        if (!response.ok) throw new Error(data.message);
        setData(data);

    } catch (error: any) {
        setError({ status: true, message: error.message });

    } finally {
        setLoading(false);
    }
};

export const filterByCropAndPathogenType = async (setLoading: any, setError: any, cropId: string, pathogenTypeId: string, setData: any) => {
    setLoading(true);

    try {
        const response = await fetch(`${import.meta.env.VITE_CROP_PATHOLOGY_API}/api/filter/crop/${cropId}/pathogenType/${pathogenTypeId}`);
        const data = await response.json();
        if (!response.ok) throw new Error(data.message);
        setData(data);

    } catch (error: any) {
        setError({ status: true, message: error.message });

    } finally {
        setLoading(false);
    }
};

export const filterByCropAndLocation = async (setLoading: any, setError: any, cropId: string, locationId: string, setData: any) => {
    setLoading(true);

    try {
        const response = await fetch(`${import.meta.env.VITE_CROP_PATHOLOGY_API}/api/filter/crop/${cropId}/location/${locationId}`);
        const data = await response.json();
        if (!response.ok) throw new Error(data.message);
        setData(data);

    } catch (error: any) {
        setError({ status: true, message: error.message });

    } finally {
        setLoading(false);
    }
};

export const filterByPathogenTypeAndLocation = async (setLoading: any, setError: any, pathogenTypeId: string, locationId: string, setData: any) => {
    setLoading(true);

    try {
        const response = await fetch(`${import.meta.env.VITE_CROP_PATHOLOGY_API}/api/filter/pathogenType/${pathogenTypeId}/location/${locationId}`);
        const data = await response.json();
        if (!response.ok) throw new Error(data.message);
        setData(data);

    } catch (error: any) {
        setError({ status: true, message: error.message });

    } finally {
        setLoading(false);
    }
};

export const filterByCrop = async (setLoading: any, setError: any, cropId: string, setData: any) => {
    setLoading(true);

    try {
        const response = await fetch(`${import.meta.env.VITE_CROP_PATHOLOGY_API}/api/filter/crop/${cropId}`);
        const data = await response.json();
        if (!response.ok) throw new Error(data.message);
        setData(data);

    } catch (error: any) {
        setError({ status: true, message: error.message });

    } finally {
        setLoading(false);
    }
};

export const filterByPathogenType = async (setLoading: any, setError: any, pathogenTypeId: string, setData: any) => {
    setLoading(true);

    try {
        const response = await fetch(`${import.meta.env.VITE_CROP_PATHOLOGY_API}/api/filter/pathogenType/${pathogenTypeId}`);
        const data = await response.json();
        if (!response.ok) throw new Error(data.message);
        setData(data);

    } catch (error: any) {
        setError({ status: true, message: error.message });

    } finally {
        setLoading(false);
    }
};

export const filterByLocation = async (setLoading: any, setError: any, locationId: string, setData: any) => {
    setLoading(true);

    try {
        const response = await fetch(`${import.meta.env.VITE_CROP_PATHOLOGY_API}/api/filter/location/${locationId}`);
        const data = await response.json();
        if (!response.ok) throw new Error(data.message);
        setData(data);

    } catch (error: any) {
        setError({ status: true, message: error.message });

    } finally {
        setLoading(false);
    }
};
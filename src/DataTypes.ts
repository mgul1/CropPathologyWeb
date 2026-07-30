export type Crop = {
    id: number;
    name: string;
};

export type CropVariety = {
    id: number;
    name: string;
};

export type PathogenType = {
    id: number;
    type: string;
};

export type Pathogen = {
    id: number;
    name: string;
};

export type Location = {
    id: number;
    state: string;
};

export type Main = {
    id: number;
    crop: Crop,
    crop_variety: CropVariety,
    pathogen_type: PathogenType,
    pathogen: Pathogen,
    disease: string,
    symptoms: string,
    location: Location,
    year_of_report: number,
    reference: string
};
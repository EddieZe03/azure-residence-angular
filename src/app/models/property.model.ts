export interface ProjectDetails {
  name: string;
  imageUrl: string;
  description: string;
}

export interface UnitDetail {
  name: string;
  imageUrl: string;
}

export interface FloorPlanAttachment {
  value: string;
  fileName: string;
}

export interface LayoutDataAttachment {
  value: string;
  fileName: string;
}

export interface Layout {
  name: string;
  buildUpArea: string;
  landArea: string;
  layoutData: {
    description?: { value: string[] };
    layoutSpecification?: UnitDetail[];
    floorPlan?: { attachments: LayoutDataAttachment[] };
    document?: { attachments: LayoutDataAttachment[] };
    gallery?: { attachments: LayoutDataAttachment[] };
    interior?: { value: string[] };
    exterior?: { value: string[] };
  };
}

export interface DocumentInfo {
  fileType: string;
  value: string;
  url: string;
}

export interface PropertyData {
  projectName: string;
  tenure: string;
  city: string;
  state: string;
  descriptionTitle: string;
  descriptionSubTitle: string;
  descriptionOverview: string;
  totalUnit: number;
  imageList: string[];
  projectDetails: ProjectDetails[];
  additionalFee?: ProjectDetails[];
  layouts: Layout[];
  documents?: DocumentInfo[];
  map?: DocumentInfo[];
  sitePlan?: string;
  logo?: string;
  video?: string;
  countryCode?: string;
  phoneNo?: string;
  latitude?: string;
  longitude?: string;
  companyInfo?: {
    name: string;
    registrationNo: string;
    newRegistrationNo: string;
    developerCode?: string;
    address1: string;
    address2?: string;
    address3?: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
    countryCode: string;
    phoneNo: string;
    email: string;
  };
}

export interface ApiResponse {
  response: string;
  content: PropertyData;
}

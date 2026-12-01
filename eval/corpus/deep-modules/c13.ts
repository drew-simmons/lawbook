export interface Address {
  line1: string;
  line2?: string;
  city: string;
  postcode: string;
  country: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  billing: Address;
  shipping?: Address;
}

export type CustomerTier = "basic" | "pro" | "enterprise";

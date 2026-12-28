export type UserInfo = UserInfoSPID | UserInfoCIE;

export type UserInfoSPID = {
  "https://attributes.spid.gov.it/name"?: string;
  "https://attributes.spid.gov.it/familyName"?: string;
  "https://attributes.spid.gov.it/placeOfBirth"?: string;
  "https://attributes.spid.gov.it/countyOfBirth"?: string;
  "https://attributes.spid.gov.it/dateOfBirth"?: string;
  "https://attributes.spid.gov.it/gender"?: string;
  "https://attributes.spid.gov.it/companyName"?: string;
  "https://attributes.spid.gov.it/registeredOffice"?: string;
  "https://attributes.spid.gov.it/fiscalNumber"?: string;
  "https://attributes.spid.gov.it/ivaCode"?: string;
  "https://attributes.spid.gov.it/idCard"?: string;
  "https://attributes.spid.gov.it/mobilePhone"?: string;
  "https://attributes.spid.gov.it/email"?: string;
  "https://attributes.spid.gov.it/address"?: string;
  "https://attributes.spid.gov.it/expirationDate"?: string;
  "https://attributes.spid.gov.it/digitalAddress"?: string;
};

export type UserInfoCIE = {
  sub?: string;
  given_name?: string;
  family_name?: string;
  email?: string;
  email_verified?: string | boolean;
  gender?: string;
  birthdate?: string;
  phone_number?: string;
  phone_number_verified?: string | boolean;
  address?:
    | string
    | {
        street_address?: string;
        locality?: string;
        region?: string;
        postal_code?: string;
        country_code?: string;
      };
  place_of_birth?: string | { region?: string; locality?: string };
  document_details?:
    | string
    | {
        type?: string;
        document_number?: string;
        issuer?: { name?: string };
        date_of_issuance?: string;
        date_of_expiry?: string;
      };
  e_delivery_service?: string;
  fiscal_number?: string;
  physical_phone_number?: string;
};

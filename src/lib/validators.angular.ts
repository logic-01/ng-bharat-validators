import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { MESSAGES } from './constants';
import {
  isValidPAN,
  isValidAadhaar,
  isValidGSTIN,
  isValidIFSC,
  isValidPincode,
  isValidIndianMobile,
  isValidVehicleNumber,
  isValidVoterID,
  isValidPassport,
  isValidUPI,
  isValidDrivingLicense,
} from './validators.raw';
import {ValidationFn, ValidatorName} from "./types";

function makeValidator(
  key: ValidatorName,
  fn: ValidationFn
): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;
    // NOTE: we deliberately do NOT echo the raw control value
    // back in the error object. These fields hold sensitive PII
    // (PAN, Aadhaar, etc.) and validator errors often get
    // serialised into logs / error trackers (Sentry, LogRocket).
    // The raw value is still available on the control itself if
    // you genuinely need it. Errors carry only a safe message.
    return fn(control.value)
      ? null
      : { [key]: { message: MESSAGES[key] } };
  };
}

export const panValidator         = (customValidationFn?:ValidationFn): ValidatorFn => makeValidator('pan', customValidationFn ?? isValidPAN);
export const aadhaarValidator     = (customValidationFn?: ValidationFn): ValidatorFn => makeValidator('aadhaar', customValidationFn ?? isValidAadhaar);
export const gstinValidator       = (customValidationFn?: ValidationFn): ValidatorFn => makeValidator('gstin', customValidationFn ?? isValidGSTIN);
export const ifscValidator        = (customValidationFn?: ValidationFn): ValidatorFn => makeValidator('ifsc', customValidationFn ?? isValidIFSC);
export const pincodeValidator     = (customValidationFn?: ValidationFn): ValidatorFn => makeValidator('pincode', customValidationFn ?? isValidPincode);
export const mobileValidator      = (customValidationFn?: ValidationFn): ValidatorFn => makeValidator('mobile', customValidationFn ?? isValidIndianMobile);
export const vehicleNumberValidator= (customValidationFn?: ValidationFn): ValidatorFn => makeValidator('vehicleNumber', customValidationFn ?? isValidVehicleNumber);
export const voterIdValidator     = (customValidationFn?: ValidationFn): ValidatorFn => makeValidator('voterId', customValidationFn ?? isValidVoterID);
export const passportValidator    = (customValidationFn?: ValidationFn): ValidatorFn => makeValidator('passport', customValidationFn ?? isValidPassport);
export const upiValidator         = (customValidationFn?: ValidationFn): ValidatorFn => makeValidator('upi', customValidationFn ?? isValidUPI);
export const drivingLicenseValidator= (customValidationFn?: ValidationFn): ValidatorFn => makeValidator('drivingLicense', customValidationFn ?? isValidDrivingLicense);

export const BharatValidators = {
  pan:            panValidator,
  aadhaar:        aadhaarValidator,
  gstin:          gstinValidator,
  ifsc:           ifscValidator,
  pincode:        pincodeValidator,
  mobile:         mobileValidator,
  vehicleNumber:  vehicleNumberValidator,
  voterId:        voterIdValidator,
  passport:       passportValidator,
  upi:            upiValidator,
  drivingLicense: drivingLicenseValidator,
} as const;

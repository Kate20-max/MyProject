function validateForm() {
    if (validateEmail() &&
        validateCarSelection() &&
        validateStartCity() &&
        validateDestinationCity() &&
        validatePickupDay() &&
        validatePickupMonth() &&
        validatePickupYear() &&
        validateReturnDay() &&
        validateReturnMonth() &&
        validateReturnYear() &&
        validateReturnTime() &&
        validateRadioButtons() &&
        validateFirstName() &&
        validateInitialMiddleName() &&
        validateLastName() &&
        validateAddress() &&
        validateCity() &&
        validateZipCode() &&
        validateTelephone() &&
        validateCardNumber() &&
        validateExpiryMonth() &&
        validateExpiryYear() &&
        validateCardBrand() ) {return true;} else {return false;}
   
}// validateForm function
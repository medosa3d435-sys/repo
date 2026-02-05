import validtions from "./validations";

export default class SignupValidation {
  constructor(email, password) {
    this.email = email;
    this.password = password;
  }
  checkvalidations() {
    let errors = [];
    //email validtion
    if (!validtions.checkemail(this.email)) {
      errors['email'] = "Invalid Email";
    }
    //password validtion
    if (!validtions.minlength(this.password, 6)) {
      errors['password'] = "password should be of 6 characters ";

    }
    return errors
  }
  static getErrorMessageFromCode(errorCode) {
    switch (errorCode) {
      case 'EMAIL_EXISTS':
        return 'Email already exists';
      case 'EMAIL_NOT_FOUND':
        return 'Email not found';
      case 'INVALID_PASSWORD':
        return 'Invalid password';
      case 'USER_DISABLED':
        return 'User account is disabled';
      case 'TOO_MANY_ATTEMPTS_TRY_LATER':
        return 'Too many attempts. Try again later';
      default:
        return 'An unexpected error occurred. Please try again';
    }
  }
}

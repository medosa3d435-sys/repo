export default class validtions {
  static checkemail(email) {

    if (/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/.test(email)) {
      return (true)
    } return (false)
  }
  static minlength(name, minlength) {
    if (name.length < minlength) {
      return false
    }
    return true

  }
}

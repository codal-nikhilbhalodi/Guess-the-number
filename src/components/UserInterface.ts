export interface Geo {
  lat: string
  lng: string
}

export interface Address {
  street: string
  suite: string
  city: string
  zipcode: string
  geo: Geo
}

export interface Company {
  name: string
  catchPhrase: string
  bs: string
}

export interface UserInterface {
  id: number
  name: string
  email: string
  age?: number
  dob?: Date
  address?: Address
  company?: Company
}

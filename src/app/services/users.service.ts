import { Injectable } from '@angular/core';
import { Iusers } from '../model/user';
import { Observable, of } from 'rxjs';
import { Ires } from '../model/product';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
usersArr: Array<Iusers> = [
   {
  userName: 'Aditya Rao',
  userId: 'EMP304',
  userRole: 'Admin',
  profileDescription: '5 years of experience building scalable Angular applications.',
  profileImage: 'data:image/jpeg;base64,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',
  skills: ['Angular', 'RxJS', 'Jasmine', 'Karma'],
  experienceYears: '3 to 5 years',
  isActive: true,
  address: {
    current: {
      city: 'Hyderabad',
      state: 'Telangana',
      country: 'India',
      zipcode: '500001'
    },
    permanent: {
      city: 'Warangal',
      state: 'Telangana',
      country: 'India',
      zipcode: '506002'
    }
  },
  isAddSame: false
},
{
  userName: 'Pooja Nair',
  userId: 'EMP305',
  userRole: 'Candidate',
  profileDescription: '4 years of experience in Angular UI development and API integration.',
  profileImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdcJshUPauPljM7bPmuK2q2GEPumXV7G6NWB-A_YevVQ&s=10',
  skills: ['Angular', 'JavaScript', 'SCSS', 'REST API'],
  experienceYears: '3 to 5 years',
  isActive: true,
  address: {
    current: {
      city: 'Kochi',
      state: 'Kerala',
      country: 'India',
      zipcode: '682001'
    },
    permanent: {
      city: 'Thrissur',
      state: 'Kerala',
      country: 'India',
      zipcode: '680001'
    }
  },
  isAddSame: false
}
  ];
  constructor() { }

  fetchUsers() : Observable<Array<Iusers>> {
    return of(this.usersArr)
  }

  fetchUserByid(id:string) : Observable<Iusers> {
    let userObj = this.usersArr.find(u => u.userId === id)!
    return of(userObj)

  }

  addUser(user : Iusers) : Observable<Ires<Iusers>>{
    this.usersArr.unshift(user)
    return of ({
      msg : `The user with id ${user.userId} is added successfully !!!`,
      data : user
    })
  }

  updateUser(user : Iusers){
    let getIndex = this.usersArr.findIndex(u => u.userId===user.userId)
    this.usersArr[getIndex] = user;
    return of({
      msg :`The user with ${user.userId} is updated successfully!!!`,
      data : user
    })
  }

  removeUser(id:string): Observable<Ires<Iusers>>{
    let getIndex = this.usersArr.findIndex(u=> u.userId === id)
    let user = this.usersArr.splice(getIndex, 1)
    return of ({
      msg : `The user with id ${user[0].userId} is removed successfully !!!`,
      data : user[0]
    })

  }
}

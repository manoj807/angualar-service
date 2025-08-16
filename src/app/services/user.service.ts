import { User } from '../models/user.model';
import { LoginService } from './login.service';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  users: User[];
  constructor(private loginService: LoginService) {
    //console.log('creating object : user service');
    // fake data
    this.users = [
      new User('Durgesh', 'durgesh@gmail.com', 'I am professional Programmer'),
      new User('Ankit', 'ankit@gmail.com', 'I am professional Cricketer'),
      new User('Ramu', 'ramu@gmail.com', 'I am professional Runner'),
    ];
  }
  getUsers(): User[] {
    // returns the user list
    this.loginService.login();
    console.log('getting user from service');

    return this.users;
  }

  //logic in side methods
}

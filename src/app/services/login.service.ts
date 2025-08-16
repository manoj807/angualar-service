import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  constructor() {
    console.log('object create: login service');
  }
  login() {
    console.log('logging user');
  }
}

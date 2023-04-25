import { Component } from '@angular/core';
import { User } from 'src/app/models/user.model';
import { LoginService } from 'src/app/services/login.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.css'],
  // providers: [UserService],
})
export class UserDetailsComponent {
  users: User[] | undefined;

  constructor(
    private userService: UserService,
    private loginService: LoginService
  ) {
    // this.userService = new UserService();
  }

  getUsers() {
    this.loginService.login();
    this.users = this.userService.getUsers();
  }
}

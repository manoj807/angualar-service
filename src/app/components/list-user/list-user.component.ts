import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { User } from 'src/app/models/user.model';
import { RandomService } from 'src/app/services/random.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-list-user',
  templateUrl: './list-user.component.html',
  styleUrls: ['./list-user.component.css'],
  // providers: [UserService],
  providers: [RandomService],
})
export class ListUserComponent {
  users: User[] | undefined;
  constructor(private userService: UserService, private http: HttpClient) {
    // this.userService = new UserService();
  }

  getUsers() {
    this.users = this.userService.getUsers();
  }
}

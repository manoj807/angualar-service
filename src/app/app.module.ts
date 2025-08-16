import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { ListUserComponent } from './components/list-user/list-user.component';
import { UserDetailsComponent } from './components/user-details/user-details.component';
import { UserService } from './services/user.service';
import { LoginService } from './services/login.service';
import { RandomComponent } from './components/random/random.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { PostComponent } from './components/post/post.component';
import { OneInterceptor } from './interceptors/one.interceptor';

@NgModule({
  declarations: [
    AppComponent,
    ListUserComponent,
    UserDetailsComponent,
    RandomComponent,
    PostComponent,
  ],
  imports: [BrowserModule, HttpClientModule],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: OneInterceptor,
      multi: true,
    },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}

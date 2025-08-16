import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpResponse,
} from '@angular/common/http';
import { EmailValidator } from '@angular/forms';
import { Observable, map, EMPTY } from 'rxjs';

export class OneInterceptor implements HttpInterceptor {
  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    //do anything we want with httprequest

    //authentication implement
    // const notLoggedIn = true;
    // if (notLoggedIn) {
    //   return EMPTY;
    // }
    console.log('before sending the request');
    //request : modify
    //req: immutable
    //console.log(req);
    const token = '255qrqrqrqwr';

    req = req.clone({
      headers: req.headers.set('Content-Type', 'application/json'),
    });

    req = req.clone({
      headers: req.headers.set('Authorization', `Bearer ${token}`),
    });

    // modifying url
    // req = req.clone({
    //   url: 'new url',
    // });
    console.log(req);

    return next.handle(req).pipe(
      map((data) => {
        console.log('data from map operator ');
        console.log(data);

        if (data instanceof HttpResponse) {
          console.log('response received');
          // const ob = data.clone<any>({
          //   body: {},
          // });
          // return ob;
        }

        return data;
      })
    );
  }
}

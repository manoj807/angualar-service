import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Component } from '@angular/core';
import { Post } from 'src/app/models/post.model';

@Component({
  selector: 'app-post',
  templateUrl: './post.component.html',
  styleUrls: ['./post.component.css'],
})
export class PostComponent {
  allPostUrl = `https://jsonplaceholder.typicode.com/posts`;
  singlePostUrl = `https://jsonplaceholder.typicode.com/posts/1`;
  posts: Post[] = [];
  post: Post | undefined;
  constructor(private http: HttpClient) {}

  getSinglePost() {
    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json');
    const params = new HttpParams();
    params.append('title', 'this is my title');
    params.append('sortBy', 'title');

    this.http
      .get<Post>(this.singlePostUrl, {
        headers: headers,
        params: params,
      })
      .subscribe({
        next: (data) => {
          console.log(data);
          this.post = data;
        },
        error: (error) => {
          console.log(error);
        },
        complete: () => {
          console.log('complete single request');
        },
      });
  }

  getAllPosts() {
    console.log('going for get request');
    //get request to server
    this.http.get<Post[]>(this.allPostUrl).subscribe({
      next: (response) => {
        console.log(response);
        this.posts = response;
      },
      error: (error) => {
        console.log(error);
      },
      complete: () => {
        console.log('Request completed with response');
      },
    });
  }
}

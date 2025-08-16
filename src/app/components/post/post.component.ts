import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Component } from '@angular/core';
import { Post } from 'src/app/models/post.model';
import { PostApiService } from 'src/app/services/post-api.service';

@Component({
  selector: 'app-post',
  templateUrl: './post.component.html',
  styleUrls: ['./post.component.css'],
})
export class PostComponent {
  posts: Post[] = [];
  post: Post | undefined;
  loading = false;
  constructor(private postApi: PostApiService) {}

  getAllPostLocal() {
    this.loading = true;
    this.postApi.getAllPosts().subscribe({
      next: (response) => {
        console.log(response);
        this.posts = response;
      },
      error: (error) => {
        console.log(error);
      },
      complete: () => {
        console.log('Request completed with response');
        this.loading = false;
      },
    });
  }

  getSinlgePostLocal() {
    this.loading = true;
    this.postApi.getSinglePost(1).subscribe({
      next: (data) => {
        console.log(data);
        this.post = data;
      },
      error: (error) => {
        console.log(error);
        this.loading = false;
      },
      complete: () => {
        console.log('complete single request');
        this.loading = false;
      },
    });
  }

  //create new post
  createPost() {
    let post = new Post(0, 'This is new post', 'this is body of the post', 2);
    console.log(post);
    this.postApi.createPost(post).subscribe({
      next: (data) => {
        console.log(data);
      },
      error: (error) => {
        console.log(error);
      },
      complete: () => {
        console.log('creation completed');
      },
    });
  }
}

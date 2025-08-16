import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Post } from '../models/post.model';
import { Observable, map, catchError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PostApiService {
  baseUrl = `https://jsonplaceholder.typicode.com`;
  constructor(private httpClient: HttpClient) {}

  //get all post

  getAllPosts(): Observable<Post[]> {
    return this.httpClient.get<Post[]>(`${this.baseUrl}/posts`).pipe(
      // map((post) => {
      //   let newPosts = post.map((p) => ({ ...p, content: p.body }));
      //   return newPosts;
      // })
      map((posts) => posts.map((post) => ({ ...post, content: post.body }))),
      catchError((error) => {
        throw error;
      })
    );
  }

  //get single post

  getSinglePost(postId: number): Observable<Post> {
    return this.httpClient.get<Post>(`${this.baseUrl}/posts/${postId}`).pipe(
      map((post) => {
        //changes
        post.content = post.body;
        return post;
      }),
      catchError((error) => {
        //do anything with error
        console.log('error fron catchError operator');
        throw error;
      })
    );
  }

  //all post related api calls
  createPost(post: Post): Observable<Post> {
    let headers = new HttpHeaders();
    headers.set('Content-Type', 'application/text');
    return this.httpClient.post<Post>(`${this.baseUrl}/posts`, post, {
      headers: headers,
    });
  }
}

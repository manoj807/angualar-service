import { Injectable } from '@angular/core';

@Injectable()
export class RandomService {
  getNumber() {
    return Math.random() * 100;
  }
}

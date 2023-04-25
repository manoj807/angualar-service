import { Component, OnInit, Optional, Self, SkipSelf } from '@angular/core';
import { RandomService } from 'src/app/services/random.service';

@Component({
  selector: 'app-random',
  templateUrl: './random.component.html',
  styleUrls: ['./random.component.css'],
  providers: [RandomService],
})
export class RandomComponent implements OnInit {
  random = 0;
  constructor(@SkipSelf() private randomService: RandomService) {}
  ngOnInit(): void {
    if (this.randomService) this.random = this.randomService.getNumber();
  }
}

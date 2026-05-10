import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  SimpleChanges,
  ViewChild,
} from '@angular/core';

import { PracticeDay2Service } from 'src/app/services/practice-day-2.service';

@Component({
  selector: 'app-practice-day-2',
  templateUrl: './practice-day-2.component.html',
  styleUrls: ['./practice-day-2.component.css'],
})
export class PracticeDay2Component
  implements OnInit, OnChanges, AfterViewInit, OnDestroy
{
  @Input() username!: string;

  @ViewChild('inputBox') inputBox!: ElementRef;

  serviceMessage = '';

  constructor(private practiceDay2Service: PracticeDay2Service) {}

  ngOnInit(): void {
    this.serviceMessage = this.practiceDay2Service.getMessage();
    console.log('ngOnInit: Component initialized and service data loaded');
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['username']) {
      console.log(
        `ngOnChanges: Username changed to "${changes['username'].currentValue}"`,
      );
    }
  }

  ngAfterViewInit(): void {
    console.log('ngAfterViewInit: ViewChild is ready to use');
  }

  ngOnDestroy(): void {
    console.log('ngOnDestroy: PracticeDay2Component destroyed');
  }

  focusInput(): void {
    this.inputBox.nativeElement.focus();
  }
}

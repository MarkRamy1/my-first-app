import { Component, input, output, OnInit, OnChanges, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-post',
  imports: [],
  templateUrl: './post.html',
  styleUrl: './post.css',
})
export class Post implements OnInit, OnChanges, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {
  postImage = input.required<string>();
  imageSelected = output<string>();
  constructor(){
    console.log("constructor called");
  }
  ngOnInit(){
    console.log("ngOnInit called", this.postImage());
  }
  ngOnChanges (){
    console.log("ngOnChanges called");
  }
  ngDoCheck(){
    console.log("ngDoCheck called");
  }
  ngAfterContentInit(){
    console.log("ngAfterContentInit called");
  }  
  ngAfterContentChecked(){
    console.log("ngAfterContentChecked called");
  }
    ngAfterViewInit(){
    console.log("ngAfterViewInit called");
  }
    ngAfterViewChecked(){
    console.log("ngAfterViewChecked called");
  }
  ngOnDestroy(){
    console.log("ngOnDestroy called");
  }
}

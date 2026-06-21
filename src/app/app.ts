
import{ Component, signal } from '@angular/core'
import {RomanPipe} from './roman-pipe'
import { Post } from "./post/post";
import { FormsModule } from '@angular/forms';
import {CommonModule} from '@angular/common' 

@Component({
  selector : 'app-root',
  standalone : true,
  imports: [RomanPipe, FormsModule, Post, CommonModule],
  templateUrl : './app.html',
  styleUrls : ['./app.css']
  

})
export class App{
  userInput: number | null = null;
  name = signal ("mark");
  age = signal (17);
  currentYear= signal (2026);
  ImageURL = signal("https://picsum.photos/id/237/500/500");
  images= signal(["https://picsum.photos/id/73/500/500",
    "https://picsum.photos/id/72/500/500",
    "https://picsum.photos/id/27/500/500",
    "https://picsum.photos/id/23/500/500",
    "https://picsum.photos/id/37/500/500"
  ])
  currentDate= signal(new Date());
  cost = signal(2000);
  temperature= signal(25.3);
  pizza= signal({
    toppings: ['peperoni', 'chicken', 'bacon'],
    size: 'large'
  });
  blueClass= signal(false)
  fontSize= signal(16)

  getName(){
    return this.name();
  }
  getAge(){
    return this.age()
  }
  changeImage(e: KeyboardEvent){
    this.ImageURL.set((e.target as HTMLInputElement).value)
  }
  logImage(e: string){
    console.log(e);
  }
}
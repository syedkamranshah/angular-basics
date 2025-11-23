import { Component, Input,OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { InputOutputDecoratorComponent } from './input-output-decorator/input-output-decorator.component';
import { TextableDropdownComponent } from './textable-dropdown/textable-dropdown.component';
import { of } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,InputOutputDecoratorComponent,TextableDropdownComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'basicsssss';
  fakeApiData$ = of(["Kamran","Mohit","Rohit","Abrar"]);
  fakeApiData2$ = of(["Software Engineer","AI/ML Engineer","Rohit","Abrar"]);
  data:string[]
  data2:string[]

  ngOnInit(){
    this.fakeApiData$.subscribe(res=>{
      console.log(res)
      this.data = res
    })

    this.fakeApiData2$.subscribe(res=>{
      console.log(res)
      this.data2 = res
    })
  }

  changeTitle(newTitle){
    this.title = newTitle
  }
}

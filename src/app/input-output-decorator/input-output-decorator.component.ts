import { Component, Input,OnInit, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-input-output-decorator',
  imports: [],
  templateUrl: './input-output-decorator.component.html',
  styleUrl: './input-output-decorator.component.scss'
})
export class InputOutputDecoratorComponent {
  @Input() name:string

   ngOnChanges(changes: SimpleChanges) {
    console.log("Input changed:", changes['name'].currentValue);
  }

}

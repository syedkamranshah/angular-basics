import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import {MatInputModule} from '@angular/material/input';
import { debounceTime, distinctUntilChanged, map, Observable, startWith, tap } from 'rxjs';

@Component({
  selector: 'app-textable-dropdown',
  imports: [MatAutocompleteModule, ReactiveFormsModule, CommonModule,MatInputModule],
  templateUrl: './textable-dropdown.component.html',
  styleUrl: './textable-dropdown.component.scss'
})
export class TextableDropdownComponent {
  @Input() options:string[];
  filteredOptions$: Observable<any>
  myControl = new FormControl();

  ngOnInit() {
    this.filteredOptions$ = this.myControl.valueChanges.pipe(startWith(''),debounceTime(500),distinctUntilChanged(),map(res => {
      return this.options.filter(filterBy => filterBy.toLowerCase().includes(res.toLowerCase()))
    }))
  }

}

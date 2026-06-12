import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'employee-leave-1';
  fromDate : string='';
  toDate : string='';

  @ViewChild('empform') empform!: NgForm
  onsubmit(){

    
    this.empform.reset()

    console.log('from submitted');
    

  }

  FormToDate(){
   return this.fromDate && this.toDate? new Date(this.fromDate) > new Date(this.toDate) : false 
  }
}

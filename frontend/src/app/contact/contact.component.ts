import { Component } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms'
import { ApiService } from '../services/api.service';
import { FooterComponent } from '../footer/footer.component';

@Component({
  selector: 'app-contact',
  imports: [HeaderComponent,ReactiveFormsModule,FooterComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {

  demoMail:string="tatstytrial@gmail.com"

  testimonyForm:FormGroup

  constructor(private fb:FormBuilder,private api:ApiService){
    this.testimonyForm=this.fb.group({
      name:[' '],
      email:[' '],
      message:[' ']
    })
  }

  submitTestimony(){
    const name=this.testimonyForm.value.name
    const email=this.testimonyForm.value.email
    const message=this.testimonyForm.value.message

    if(name&&email&&message){
      this.api.saveTestiMonialsAPI({name,email,message}).subscribe((res:any)=>{
        alert("Testimonials submitted")
        this.testimonyForm.reset()
      })
    }else{
      alert("Please fill the form")
    }
  }

}

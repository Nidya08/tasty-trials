import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-users',
  standalone: false,
  
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent {

  allUsers:any=[]
  
  constructor(private api:ApiService,private router:Router){}

  ngOnInit(){
    this.getAllUsers()
  }

  getAllUsers(){
    this.api.getAllUserAPI().subscribe((res:any)=>{
      this.allUsers=res
      console.log(this.allUsers);
    })
  }

  logout(){
    sessionStorage.clear()
    this.router.navigateByUrl('/')
  }

}

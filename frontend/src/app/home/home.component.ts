import { Component } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../services/api.service';
import { FooterComponent } from '../footer/footer.component';

@Component({
  selector: 'app-home',
  imports: [HeaderComponent,RouterLink,FooterComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  homeRecipe:any=[]
  allTestimony:any=[]

  constructor(private api:ApiService, private router:Router){}

  ngOnInit(){
    this.getAllHomeRecipes()
    this.getAllTestimony()
  }

  getAllHomeRecipes(){
    this.api.getAllRecipeAPI().subscribe((res:any)=>{
      this.homeRecipe=res.slice(0,6)
      console.log(this.homeRecipe); 
    })
  }

  viewRecipe(recipeId:string){
    if(sessionStorage.getItem("token")){
      this.router.navigateByUrl(`recipes/${recipeId}/view`)
    }else{
      alert("please login to view recipe")
    }
  }

  getAllTestimony(){
    this.api.getAllTestimonyAPI().subscribe((res:any)=>{
      this.allTestimony=res.filter((item:any)=>item.status=='Approved')
      console.log(this.allTestimony);
      
    })
  }
}


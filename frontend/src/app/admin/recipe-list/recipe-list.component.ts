import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-recipe-list',
  standalone: false,
  
  templateUrl: './recipe-list.component.html',
  styleUrl: './recipe-list.component.css'
})
export class RecipeListComponent {

  allRecipes:any=[]
  searchKey:string=""

  constructor(private api:ApiService,private router:Router){}

  ngOnInit(){
    this.getAllRecipes()
  }

  getAllRecipes(){
    this.api.getAllRecipeAPI().subscribe((res:any)=>{
      this.allRecipes=res
      console.log(this.allRecipes);
    })
  }

  logout(){
    sessionStorage.clear()
    this.router.navigateByUrl('/')
  }

  deleteRecipe = (id: any) => {
    const confirmed = window.confirm("Are you sure you want to delete this recipe?");
    if(confirmed)
    this.api.deleteRecipeAPI(id).subscribe({
      next: (res:any) => {
        alert(res)
        this.getAllRecipes();
      },
      error: (err: any) => {
        alert(err)
      }
    })
  }

}

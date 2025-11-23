import { Component } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../services/api.service';
import { SearchPipe } from '../pipe/search.pipe';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { FooterComponent } from '../footer/footer.component';

@Component({
  selector: 'app-recipes',
  imports: [HeaderComponent,RouterLink,SearchPipe,FormsModule,NgxPaginationModule,FooterComponent],
  templateUrl: './recipes.component.html',
  styleUrl: './recipes.component.css'
})
export class RecipesComponent {

  allRecipes:any=[]
  allDummyRecipes:any=[]
  searchKey:string=""
  p:number=1;

  constructor(private api:ApiService,private router:Router){}

  ngOnInit(){
    this.getAllRecipes()
  }

  getAllRecipes(){
    this.api.getAllRecipeAPI().subscribe((res:any)=>{
      this.allRecipes=res
      this.allDummyRecipes=this.allRecipes
      console.log(this.allRecipes);
    })
  }

  filterRecipes(recipeType:string,recipeName:string){
    this.allRecipes=this.allDummyRecipes.filter((item:any)=>item[recipeType].includes(recipeName))
  }

  viewRecipe(recipeId:string){
    if(sessionStorage.getItem("token")){
      this.router.navigateByUrl(`recipes/${recipeId}/view`)
    }else{
      alert("please login to view recipe")
    }
  }

}

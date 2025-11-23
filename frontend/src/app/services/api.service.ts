import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  server_url='http://localhost:3000'

  constructor(private http:HttpClient) { }

  getAllRecipeAPI(){
    return this.http.get(`${this.server_url}/all-recipes`)
  }

  saveTestiMonialsAPI(reqBody:any){
    return this.http.post(`${this.server_url}/add-testimony`,reqBody)
  }

  registerAPI(reqBody:any){
    return this.http.post(`${this.server_url}/register`,reqBody)
  }

  loginAPI(reqBody:any){
    return this.http.post(`${this.server_url}/login`,reqBody)
  }

  // append token to header
  appendToken(){
    const token=sessionStorage.getItem('token')
    let headers=new HttpHeaders()
    if(token){
     headers=headers.append('authorization',`Bearer ${token}`)
    }
    return {headers}
  }  
  

  getARecipeAPI(id:string){
    return this.http.get(`${this.server_url}/recipe/${id}/view`,this.appendToken())
  }

  getRelatedRecipeAPI(cuisine:string){
    return this.http.get(`${this.server_url}/related-recipe?cuisine=${cuisine}`,this.appendToken())
  }

  downloadRecipe(id:string,recipeDetails:any){
    return this.http.post(`${this.server_url}/recipe/${id}/downloads`,recipeDetails,this.appendToken())
  }

  saveRecipeAPI(recipeDetails:any){
    return this.http.post(`${this.server_url}/recipe/save`,recipeDetails,this.appendToken())
  }

  getSavedRecipeAPI(){
    return this.http.get(`${this.server_url}/saved-recipes`,this.appendToken())
  }

  removeRecipeAPI(id:any){
    return this.http.delete(`${this.server_url}/saved-recipes/${id}/remove`,this.appendToken())
  }

  getAllUserAPI(){
    return this.http.get(`${this.server_url}/all-users`,this.appendToken())
  }

  getAllDownloadAPI(){
    return this.http.get(`${this.server_url}/all-downloads`,this.appendToken())
  }

  getAllTestimonyAPI(){
    return this.http.get(`${this.server_url}/all-testimonys`,this.appendToken())
  }

  getUpdateTestimonyAPI(id:string,status:string){
    return this.http.get(`${this.server_url}/testimonys/${id}?status=${status}`,this.appendToken())
  }

  deleteTestimonyAPI(id:string){
    return this.http.delete(`${this.server_url}/all-testimonys/${id}/delete`,this.appendToken())
  }

  addRecipeAPI(recipeDetails:any){
    return this.http.post(`${this.server_url}/add-recipe`,recipeDetails,this.appendToken())
  }

  deleteRecipeAPI(id:any){
    return this.http.delete(`${this.server_url}/all-recipes/${id}/delete`,this.appendToken())
  }

  getProfileAPI(){
    return this.http.get(`${this.server_url}/my-profile`,this.appendToken());
  } 

  updateProfileAPI(formValues: any, file?: File){
    const formData = new FormData();
    // Append text fields
    for (const key in formValues) {
      formData.append(key, formValues[key]);
    }
    // Append file if provided
    if (file) {
      formData.append('profilePic', file); //
    }
    return this.http.put(`${this.server_url}/my-profile/update-profile`, formData, this.appendToken());
  }

}

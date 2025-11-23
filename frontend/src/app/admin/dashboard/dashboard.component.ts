import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';
import * as Highcharts from 'highcharts';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {

  isSideBarOpen:boolean=true

  userCount:number=0
  recipeCount:number=0
  downloadCount:number=0
  requestCount:number=0

  selected=new Date()

  Highcharts:typeof Highcharts=Highcharts;
  chartOptions={}

    constructor(private api:ApiService, private router:Router){}
    
  //   this.chartOptions={
  //     Chart:{
  //       type:'bar'
  //     },
  //     title:{
  //       text:"Analysis of Download Recipes Based on Cuisine",
  //       align:'left'
  //     },
  //     xAxis:{
  //       type:'category'
  //     },
  //     yAxis:{
  //       title:{
  //         text:"Total Download Recipe Count"
  //       }
  //     },
  //     legend:{
  //       enabled:false
  //     },
  //     credits:{
  //       enabled:false
  //     },
  //     series:[{
  //       name:'Cuisine',
  //       colorByPoint:true,
  //       type:'bar',
  //       data:[
  //         {
  //           name:'Italian',
  //           y:4
  //         },
  //         {
  //           name:'Asian',
  //           y:3
  //         },
  //         {
  //           name:'American',
  //           y:1
  //         },
  //         {
  //           name:'Mexican',
  //           y:2
  //         },
  //       ]
  //     }]
  //   }
  // }

  ngOnInit(){
    this.usersCount()
    this.recipesCount()
    this.downloadsCount()
    this.requestsCount()
  }

  menuBtnClicked(){
    this.isSideBarOpen=!this.isSideBarOpen
  }

  usersCount(){
    this.api.getAllUserAPI().subscribe((res:any)=>{
      this.userCount=res.length
    })
  }

  recipesCount(){
    this.api.getAllRecipeAPI().subscribe((res:any)=>{
      this.recipeCount=res.length
    })
  }

  downloadsCount(){
    this.api.getAllDownloadAPI().subscribe((res:any)=>{
      this.downloadCount=res.map((item:any)=>item.count).reduce(((a:any,b:any)=>a+b))
    })
  }

  requestsCount(){
    this.api.getAllTestimonyAPI().subscribe((res:any)=>{
      this.requestCount=res.filter((item:any)=>item.status=='Pending').length
    })
  }

  logout(){
    sessionStorage.clear()
    this.router.navigateByUrl('/')
  }

}

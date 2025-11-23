import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-download',
  standalone: false,

  templateUrl: './download.component.html',
  styleUrl: './download.component.css'
})
export class DownloadComponent {

  allDownloads:any=[]
  
  constructor(private api:ApiService,private router:Router){}

  ngOnInit(){
    this.getAllDownloads()
  }

  getAllDownloads(){
    this.api.getAllDownloadAPI().subscribe((res:any)=>{
      this.allDownloads=res
      console.log(this.allDownloads); 
    })
  }

  logout(){
    sessionStorage.clear()
    this.router.navigateByUrl('/')
  }

}

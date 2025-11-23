import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-request',
  standalone: false,

  templateUrl: './request.component.html',
  styleUrl: './request.component.css'
})
export class RequestComponent {

  allTestimonys: any = []

  constructor(private api: ApiService, private router: Router) { }

  ngOnInit() {
    this.getAllTestimonials()
  }

  getAllTestimonials() {
    this.api.getAllTestimonyAPI().subscribe((res: any) => {
      this.allTestimonys = res
      console.log(this.allTestimonys);
    })
  }

  updateTestimonyStatus(id: string, status: string) {
    this.api.getUpdateTestimonyAPI(id, status).subscribe((res: any) => {
      this.getAllTestimonials()
    })
  }

  deleteTestimony(id: string) {
    const confirmed = window.confirm("Are you sure you want to delete this testimony?");
    if (confirmed)
      this.api.deleteTestimonyAPI(id).subscribe({
        next: (res: any) => {
          alert(res)
          this.getAllTestimonials();
        },
        error: (err: any) => {
          alert(err)
        }
      })
  }

  logout() {
    sessionStorage.clear()
    this.router.navigateByUrl('/')
  }

}
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api.service';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../header/header.component';

@Component({
  selector: 'app-profile',
  imports: [FormsModule, CommonModule, HeaderComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {
  username: string = '';
  email: string = '';
  phone: string = '';
  userData: any = {};
  isEdit = false;
  profilePic: File | null = null;
  profilePicPreview: string | null = null;
  defaultImage: string = 'https://i.pinimg.com/736x/9e/83/75/9e837528f01cf3f42119c5aeeed1b336.jpg'
  photoRemoved: boolean = false;

  constructor(private api: ApiService) { }

  ngOnInit() {
    this.loadProfile();
  }

  loadProfile() {
    this.api.getProfileAPI().subscribe({
      next: (res: any) => {
        this.username = res.userData.username;
        this.email = res.userData.email;
        this.phone = res.userData.phone;
        this.profilePicPreview = res.userData.profilePic;
      },
      error: (err: any) => {
        console.error(err);
      }
    });
  }

  toggleEdit() {
    this.isEdit = !this.isEdit;
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.profilePic = file;  // Send this to backend
      this.profilePicPreview = URL.createObjectURL(file);  // Show preview
    }
  }

  removePhoto() {
    this.profilePicPreview = null;
    this.profilePic = null;
    this.photoRemoved = true;
  }

  updateProfile() {
    if (!this.username) {
      alert("Username cannot be empty");
      return;
    }

    const formValues: any = {
      username: this.username,
      phone: this.phone,
      removePhoto: this.photoRemoved
    };

    this.api.updateProfileAPI(formValues, this.profilePic || undefined)
      .subscribe({
        next: (res: any) => {
          alert(res.message);
          this.isEdit = false;
          this.photoRemoved = false;
          this.loadProfile();
        },
        error: (err: any) => {
          alert(err);
        }
      });
  }

}
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule, RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {

  loggedIn: boolean = false;
  constructor(private authService: Auth, private router: Router) {}

  ngOnInit() {
    this.authService.isLoggedIn().subscribe((status) => {
      this.loggedIn = status;
    });
  }
  
  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

}

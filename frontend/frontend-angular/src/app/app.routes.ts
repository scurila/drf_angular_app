import { Routes } from '@angular/router';

import { BooksList } from './pages/books-list/books-list';
import { NewBook } from './pages/new-book/new-book';
import { Login } from './pages/login/login';
import { Signup } from './pages/signup/signup';

export const routes: Routes = [
    { path: '', component: BooksList },
    { path: 'new-book', component: NewBook },
    { path: 'new-book/:id', component: NewBook },
    { path: 'login', component: Login },
    { path: 'register', component: Signup },
];

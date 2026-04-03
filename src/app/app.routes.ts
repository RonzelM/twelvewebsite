import { Routes } from '@angular/router';
import { RouterModule, ExtraOptions } from '@angular/router';
import { NgModule } from '@angular/core';

// Components
import { Login } from './login/login';
import { Home } from './home/home';
import { LandingPage } from './landing-page/landing-page';
import { About } from './about/about';
import { Nav } from './nav/nav';
import { Footer } from './footer/footer';

// Disciples
import { Peter } from './disciples/peter/peter';
import { Andrew } from './disciples/andrew/andrew';
import { James } from './disciples/james/james';
import { John } from './disciples/john/john';
import { Philip } from './disciples/philip/philip';
import { Bartholomew } from './disciples/bartholomew/bartholomew';
import { Matthew } from './disciples/matthew/matthew';
import { Thomas } from './disciples/thomas/thomas';
import { Jamesless } from './disciples/jamesless/jamesless';
import { Thaddeus } from './disciples/thaddeus/thaddeus';
import { Simon } from './disciples/simon/simon';
import { Judas } from './disciples/judas/judas';
import { Matthias } from './disciples/matthias/matthias';

// Events
import { Lastsupper } from './Events/lastsupper/lastsupper';
import { Crucifixion } from './Events/crucifixion/crucifixion';
import { Resurrection } from './Events/resurrection/resurrection';
import { Davidstory } from './Events/davidstory/davidstory';
import { Burningbush } from './Events/burningbush/burningbush';
import { Exodus } from './Events/exodus/exodus';
import { Creation } from './Events/creation/creation';
import { Noahsark } from './Events/noahsark/noahsark';
import { Lionsden } from './Events/lionsden/lionsden';

import { Developer } from './developer/developer';
import { Videorecom } from './videorecom/videorecom';

// Guard
import { authGuard } from './guards/auth-guard';


export const routes: Routes = [

  // ✅ Default route → LOGIN FIRST
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // ✅ Public route (no guard)
  { path: 'login', component: Login },

  // 🔒 Protected routes
  {
    path: '',
    canActivate: [authGuard],
    children: [
      { path: 'home', component: Home },
      { path: 'landing-page', component: LandingPage, canActivate: [authGuard] },
      { path: 'about', component: About },
      { path: 'nav', component: Nav },
      { path: 'footer', component: Footer },

      // Disciples
      { path: 'peter', component: Peter },
      { path: 'andrew', component: Andrew },
      { path: 'james', component: James },
      { path: 'john', component: John },
      { path: 'philip', component: Philip },
      { path: 'bartholomew', component: Bartholomew },
      { path: 'matthew', component: Matthew },
      { path: 'thomas', component: Thomas },
      { path: 'Jamesless', component: Jamesless },
      { path: 'thaddeus', component: Thaddeus },
      { path: 'simon', component: Simon },
      { path: 'judas', component: Judas },
      { path: 'matthias', component: Matthias },

      // Events
      { path: 'lastsupper', component: Lastsupper },
      { path: 'crucifixion', component: Crucifixion },
      { path: 'resurrection', component: Resurrection },
      { path: 'davidstory', component: Davidstory },
      { path: 'burningbush', component: Burningbush },
      { path: 'exodus', component: Exodus },
      { path: 'creation', component: Creation },
      { path: 'noahsark', component: Noahsark },
      { path: 'lionsden', component: Lionsden },

      // Others
      { path: 'developer', component: Developer },
      { path: 'Videorecom', component: Videorecom }
    ]
  }
];

// Router settings
const routerOptions: ExtraOptions = {
  scrollPositionRestoration: 'top',
  anchorScrolling: 'enabled',
};

@NgModule({
  imports: [RouterModule.forRoot(routes, routerOptions)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
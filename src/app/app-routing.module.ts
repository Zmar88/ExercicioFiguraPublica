import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: '/folder/Home',
    pathMatch: 'full',
  },
  {
    path: 'folder/:id',
    loadChildren: () =>
      import('./folder/folder.module').then((m) => m.FolderPageModule),
  },
  {
    path: 'feitos',
    loadChildren: () =>
      import('./feitos/feitos.module').then((m) => m.FeitosPageModule),
  },
  {
    path: 'carreira',
    loadChildren: () =>
      import('./carreira/carreira.module').then((m) => m.CarreiraPageModule),
  },
  {
    path: 'curiosidades',
    loadChildren: () =>
      import('./curiosidades/curiosidades.module').then(
        (m) => m.CuriosidadesPageModule
      ),
  },
  {
    path: 'queme',
    loadChildren: () =>
      import('./queme/queme.module').then((m) => m.QuemePageModule),
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}

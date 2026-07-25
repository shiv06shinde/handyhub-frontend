import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DashboardMain } from './dashboard-main';

const routes: any = [
  {
    path: '',
    component: DashboardMain
  }
];

@NgModule({
  declarations: [DashboardMain],
  imports: [
    CommonModule,
    RouterModule.forChild(routes)
  ]
})
export class DashboardMainModule { }

import { Component, OnInit } from '@angular/core';
import { LoadingController, ToastController } from '@ionic/angular';
import { AuthService } from 'src/app/services/auth';
import { Router } from '@angular/router';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

@Component({
  standalone: true,
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [CommonModule, FormsModule, IonicModule]
})
export class LoginPage implements OnInit {

  email = ''
  password = ''

  constructor(private authService: AuthService, private router: Router, private toastController: ToastController) { }

  async login() {
    try {
      await this.authService.login(this.email, this.password)
      this.router.navigateByUrl('/home')
    } catch (error: unknown) {
      if (error instanceof Error) {
        this.presentToast('Erro ao logar:' + error.message, 'danger')
      } else {
        this.presentToast('Erro desconhecido ao logar', 'danger')
      }
    }
  }

  async loginGoogle() {
    try {
      await this.authService.loginWithGoogle()
      this.router.navigateByUrl('/home')
    } catch (error) {
      if (error instanceof Error) {
        this.presentToast('Erro ao logar com Google:' + error.message, 'danger')
      } else {
        this.presentToast('Erro desconhecido ao logar com Google', 'danger')
      }
    }
  }

  async presentToast(message: string, color: string) {
    const toast = await this.toastController.create({
      message: message,
      color: color,
      duration: 2000
    })
    toast.present()
  }

  ngOnInit() {
  }

}

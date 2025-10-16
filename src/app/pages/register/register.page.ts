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
  templateUrl: './register.page.html', 
  styleUrls: ['./register.page.scss'],
  imports: [CommonModule, FormsModule, IonicModule]
})
export class RegisterPage implements OnInit {

  email = ''
  password = ''

  constructor(private authService: AuthService, private router: Router, private toastController: ToastController, private loadingController: LoadingController) { }

  async register() {
    const loading = await this.loadingController.create({ message: 'Loading...' })
    await loading.present()

    try {
      await this.authService.register(this.email, this.password)
      await loading.dismiss()
      this.presentToast('Cadastro realizado com sucesso!', 'success')
      this.router.navigateByUrl('/login')
    } catch (error: any) {
      this.presentToast('Erro ao cadastrar:' + error.message, 'danger')
    }
  }

  async presentToast(message: string, color: string = 'primary') {
    const toast = await this.toastController.create({
      message,
      color,
      duration: 2000
    })
    toast.present()
  }

  ngOnInit() {
  }

}

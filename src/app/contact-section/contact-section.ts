// contact-section.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import emailjs from '@emailjs/browser';
import { environment } from '../../environments/environment';
import {
  trigger,
  transition,
  style,
  animate,
  query,
  stagger,
  animateChild,
} from '@angular/animations';

@Component({
  selector: 'app-contact-section',
  standalone: true,
  imports: [CommonModule, FormsModule],
  styleUrl: './contact-section.css',
  template: `
   <section id="contact" class="contact-section">
  <div class="contact-container">


<header class="contact-header" @fadeInUp>

<h2>Let's build something <span>meaningful.</span></h2>
<p>
Have an idea, an opportunity, or just want to talk tech?
I'd like to hear from you.
</p>
</header>

<div class="contact-layout">

<!-- Contact information -->
<div class="contact-info" @fadeInUp>
<div class="info-heading">
<span class="info-index">01 / CONTACT</span>
<h3>Let's start a conversation.</h3>
<p>
I'm always open to discussing software engineering,
interesting projects and opportunities to collaborate.
</p>
</div>

<a href="mailto:wangageremi725@gmail.com" class="contact-method">
<span class="method-icon">✉</span>
<span class="method-content">
<small>EMAIL ME</small>
<strong>wangageremi725@gmail.com</strong>
</span>
</a>

<div class="contact-method location-method">
<span class="method-icon">⌖</span>
<span class="method-content">
<small>LOCATION</small>
<strong>Kisumu, Kenya</strong>
</span>
</div>


<div class="social-area">
<span class="social-label">FIND ME ELSEWHERE</span>
<div class="social-links">
<a
*ngFor="let social of socialLinks"
[href]="social.link"
target="_blank"
rel="noopener noreferrer"
[attr.aria-label]="social.name"
[title]="social.name"
>
<i [class]="social.icon"></i>
</a>
</div>
</div>
</div>

<!-- Message form -->
<div class="contact-form-panel" @fadeInUp>
<div class="form-heading">
<div>
<span class="info-index">02 / YOUR MESSAGE</span>
<h3>Send me a <span>message.</span></h3>
</div>
<span class="form-indicator"></span>
</div>

<div *ngIf="formStatus === 'success'" class="form-status success">
<span>✓</span>
Message sent successfully!
</div>

<div *ngIf="formStatus === 'error'" class="form-status error">
Something went wrong. Please check your details and try again.
</div>

<form (ngSubmit)="submitForm()" class="contact-form">
<div class="form-row">
<div class="form-field">
<label for="contact-name">Your name</label>
<input
id="contact-name"
type="text"
[(ngModel)]="formData.name"
name="name"
placeholder="John Doe"
/>
<small *ngIf="formErrors.name">{{ formErrors.name }}</small>
</div>

<div class="form-field">
<label for="contact-email">Email address</label>
<input
id="contact-email"
type="email"
[(ngModel)]="formData.email"
name="email"
placeholder="john@example.com"
/>
<small *ngIf="formErrors.email">{{ formErrors.email }}</small>
</div>
</div>

<div class="form-field">
<label for="contact-subject">Subject</label>
<input
id="contact-subject"
type="text"
[(ngModel)]="formData.subject"
name="subject"
placeholder="What would you like to discuss?"
/>
<small *ngIf="formErrors.subject">{{ formErrors.subject }}</small>
</div>

<div class="form-field">
<label for="contact-message">Message</label>
<textarea
id="contact-message"
[(ngModel)]="formData.message"
name="message"
rows="5"
placeholder="Tell me a little about it..."
></textarea>
<small *ngIf="formErrors.message">{{ formErrors.message }}</small>
</div>


<!-- From Uiverse.io by mahiatlinux - https://uiverse.io/mahiatlinux/pretty-fox-61 -->
<!-- MIT License, Copyright (c) marcelodolza (Marcelo Dolza), mahiatlinux (Maheswar Kumar) -->

<button
  type="submit"
  class="contact-send-button"
  [class.is-sent]="formStatus === 'success'"
  [disabled]="isSubmitting"
  [attr.aria-label]="
    isSubmitting ? 'Sending message' :
    formStatus === 'success' ? 'Message sent' :
    'Send message'
  "
>
  <div class="contact-send-outline"></div>

  <div class="contact-send-state contact-send-default">
    <div class="contact-send-icon">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        height="1em"
        width="1em"
      >
        <path
          fill="currentColor"
          d="M14.2199 21.63C13.0399 21.63 11.3699 20.8 10.0499 16.83L9.32988 14.67L7.16988 13.95C3.20988 12.63 2.37988 10.96 2.37988 9.78001C2.37988 8.61001 3.20988 6.93001 7.16988 5.60001L15.6599 2.77001C17.7799 2.06001 19.5499 2.27001 20.6399 3.35001C21.7299 4.43001 21.9399 6.21001 21.2299 8.33001L18.3999 16.82C17.0699 20.8 15.3999 21.63 14.2199 21.63ZM7.63988 7.03001C4.85988 7.96001 3.86988 9.06001 3.86988 9.78001C3.86988 10.5 4.85988 11.6 7.63988 12.52L10.1599 13.36C10.3799 13.43 10.5599 13.61 10.6299 13.83L11.4699 16.35C12.3899 19.13 13.4999 20.12 14.2199 20.12C14.9399 20.12 16.0399 19.13 16.9699 16.35L19.7999 7.86001C20.3099 6.32001 20.2199 5.06001 19.5699 4.41001C18.9199 3.76001 17.6599 3.68001 16.1299 4.19001L7.63988 7.03001Z"
        />
        <path
          fill="currentColor"
          d="M10.11 14.4C9.92005 14.4 9.73005 14.33 9.58005 14.18C9.29005 13.89 9.29005 13.41 9.58005 13.12L13.16 9.53C13.45 9.24 13.93 9.24 14.22 9.53C14.51 9.82 14.51 10.3 14.22 10.59L10.64 14.18C10.5 14.33 10.3 14.4 10.11 14.4Z"
        />
      </svg>
    </div>

    <p>
      <span style="--i:0">S</span>
      <span style="--i:1">e</span>
      <span style="--i:2">n</span>
      <span style="--i:3">d</span>
      <span style="--i:4"> </span>
      <span style="--i:5">M</span>
      <span style="--i:6">e</span>
      <span style="--i:7">s</span>
      <span style="--i:8">s</span>
      <span style="--i:9">a</span>
      <span style="--i:10">g</span>
      <span style="--i:11">e</span>
    </p>
  </div>

  <div class="contact-send-state contact-send-sent">
    <div class="contact-send-icon">
      <svg
        stroke="currentColor"
        stroke-width="0.5px"
        width="1em"
        height="1em"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 22.75C6.07 22.75 1.25 17.93 1.25 12C1.25 6.07 6.07 1.25 12 1.25C17.93 1.25 22.75 6.07 22.75 12C22.75 17.93 17.93 22.75 12 22.75ZM12 2.75C6.9 2.75 2.75 6.9 2.75 12C2.75 17.1 6.9 21.25 12 21.25C17.1 21.25 21.25 17.1 21.25 12C21.25 6.9 17.1 2.75 12 2.75Z"
          fill="currentColor"
        />
        <path
          d="M10.5795 15.5801C10.3795 15.5801 10.1895 15.5001 10.0495 15.3601L7.21945 12.5301C6.92945 12.2401 6.92945 11.7601 7.21945 11.4701C7.50945 11.1801 7.98945 11.1801 8.27945 11.4701L10.5795 13.7701L15.7195 8.6301C16.0095 8.3401 16.4895 8.3401 16.7795 8.6301L16.7795 8.6301C17.0695 8.9201 17.0695 9.4001 16.7795 9.6901L11.1095 15.3601C10.9695 15.5001 10.7795 15.5801 10.5795 15.5801Z"
          fill="currentColor"
        />
      </svg>
    </div>

    <p>
      <span style="--i:5">S</span>
      <span style="--i:6">e</span>
      <span style="--i:7">n</span>
      <span style="--i:8">t</span>
    </p>
  </div>
</button>




</form>

<p class="form-footnote">
<span>↳</span> Your message goes directly to my inbox.
</p>
</div>
</div>

<footer class="contact-footer">
<span>GEREMI WANGA</span>
<span>LET'S MAKE SOMETHING GREAT.</span>
</footer>

  </div>
</section>
  `,
  styles: [
    `
      :host {
        display: block;
      }
    `,
  ],
 animations: [
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('0.6s ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
      ]),
    ]),
  ],
})
export class ContactSectionComponent implements OnInit {
  formData = {
    name: '',
    email: '',
    subject: '',
    message: '',
  };

  formErrors = {
    name: '',
    email: '',
    subject: '',
    message: '',
  };

  formStatus: 'idle' | 'success' | 'error' | 'submitting' = 'idle';
  isSubmitting = false;

  socialLinks = [
    { name: 'GitHub', link: 'https://github.com/Geremi57', icon: 'fab fa-github' },
    {
      name: 'LinkedIn',
      link: 'https://www.linkedin.com/in/geremi-wanga-g2018wtk/',
      icon: 'fab fa-linkedin-in',
    },
    { name: 'Twitter', link: 'https://x.com/GrizzyK89124', icon: 'fab fa-twitter' },
  ];

  ngOnInit() {}

  validateForm(): boolean {
    this.formErrors = { name: '', email: '', subject: '', message: '' };
    let isValid = true;

    if (!this.formData.name.trim()) {
      this.formErrors.name = 'Name required';
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!this.formData.email.trim()) {
      this.formErrors.email = 'Email required';
      isValid = false;
    } else if (!emailRegex.test(this.formData.email)) {
      this.formErrors.email = 'Invalid email';
      isValid = false;
    }

    if (!this.formData.subject.trim()) {
      this.formErrors.subject = 'Subject required';
      isValid = false;
    }

    if (!this.formData.message.trim()) {
      this.formErrors.message = 'Message required';
      isValid = false;
    } else if (this.formData.message.trim().length < 10) {
      this.formErrors.message = 'Too short';
      isValid = false;
    }

    return isValid;
  }



async submitForm(): Promise<void> {
  if (this.isSubmitting) return;

  this.formStatus = 'idle';

  if (!this.validateForm()) return;

  const { serviceId, templateId, publicKey, toEmail } = environment.emailjs;

  if (!serviceId?.trim() || !templateId?.trim() || !publicKey?.trim()) {
    console.error('EmailJS is not configured. Check your environment settings.');
    this.formStatus = 'error';
    return;
  }

  this.isSubmitting = true;
  this.formStatus = 'submitting';

  try {
    const templateParams = {
      from_name: this.formData.name.trim(),
      from_email: this.formData.email.trim(),
      subject: this.formData.subject.trim(),
      message: this.formData.message.trim(),
      to_email: toEmail,
    };

    await emailjs.send(
      serviceId,
      templateId,
      templateParams,
      publicKey
    );

    this.formStatus = 'success';
    this.formData = {
      name: '',
      email: '',
      subject: '',
      message: '',
    };
  } catch (error) {
    console.error('Error sending email:', error);
    this.formStatus = 'error';
  } finally {
    this.isSubmitting = false;
  }
}

}

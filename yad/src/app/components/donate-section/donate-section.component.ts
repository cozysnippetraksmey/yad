import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-donate-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './donate-section.component.html',
  styleUrl: './donate-section.component.scss'
})
export class DonateSectionComponent {
  selectedAmount: number = 100;
  customAmount: number | null = null;
  selectedCategory: string | null = null;
  Math = Math;

  selectAmount(amount: number) {
    this.selectedAmount = amount;
    this.customAmount = null;
  }

  selectCategory(category: string) {
    this.selectedCategory = this.selectedCategory === category ? null : category;
  }

  onCustomAmountChange(event: Event) {
    const input = event.target as HTMLInputElement;
    this.customAmount = input.value ? parseInt(input.value) : null;
    this.selectedAmount = 0;
  }

  onCustomAmountFocus() {
    this.selectedAmount = 0;
  }

  getDonationAmount(): number {
    return this.customAmount || this.selectedAmount;
  }

  processDonation() {
    const amount = this.getDonationAmount();
    const category = this.selectedCategory || 'general';

    // Here you would typically integrate with your payment processor
    console.log(`Processing donation: $${amount} for ${category}`);

    // Redirect to payment page or show payment modal
    alert(`Thank you for your donation of $${amount}! Redirecting to secure payment...`);
  }
}

import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertController, LoadingController, ToastController } from '@ionic/angular';
import { InventoryService } from '../../services/inventory.service';
import { InventoryItem, Category, StockStatus } from '../../models/inventory.model';

@Component({
  selector: 'app-add-featured',
  templateUrl: './add-featured.page.html',
  styleUrls: ['./add-featured.page.scss']
})
export class AddFeaturedPage implements OnInit {
  addForm: FormGroup;
  categories = Object.values(Category);
  stockStatuses = [StockStatus.InStock, StockStatus.LowStock, StockStatus.OutOfStock];
  featuredItems: InventoryItem[] = [];
  allItems: InventoryItem[] = [];
  isLoading: boolean = false;

  constructor(
    private fb: FormBuilder,
    private inventoryService: InventoryService,
    private alertController: AlertController,
    private loadingController: LoadingController,
    private toastController: ToastController
  ) {
    this.addForm = this.fb.group({
      item_name: ['', [Validators.required, Validators.minLength(1)]],
      category: ['', Validators.required],
      quantity: [0, [Validators.required, Validators.min(0)]],
      price: [0, [Validators.required, Validators.min(0)]],
      supplier_name: ['', Validators.required],
      stock_status: [StockStatus.InStock, Validators.required],
      featured_item: [0],
      special_note: ['']
    });
  }

  ngOnInit(): void {
    this.loadAllItems();
  }

  async loadAllItems(): Promise<void> {
    this.isLoading = true;
    const loading = await this.loadingController.create({
      message: 'Loading items...',
      spinner: 'crescent'
    });
    await loading.present();

    this.inventoryService.getAllItems().subscribe({
      next: async (data) => {
        this.allItems = data;
        this.featuredItems = data.filter(item => item.featured_item === 1);
        this.isLoading = false;
        await loading.dismiss();
      },
      error: async (error) => {
        this.isLoading = false;
        await loading.dismiss();
        this.showToast(`Error loading items: ${error.message}`, 'danger');
      }
    });
  }

  async onSubmit(): Promise<void> {
    if (this.addForm.invalid) {
      this.showToast('Please fill in all required fields correctly.', 'warning');
      return;
    }

    const itemName = this.addForm.get('item_name')?.value?.trim();
    if (this.inventoryService.checkItemNameExists(itemName, this.allItems)) {
      this.showToast('An item with this name already exists.', 'warning');
      return;
    }

    const item: InventoryItem = this.addForm.value;

    const loading = await this.loadingController.create({
      message: 'Adding item...',
      spinner: 'crescent'
    });
    await loading.present();

    this.inventoryService.addItem(item).subscribe({
      next: async (response) => {
        await loading.dismiss();
        this.showToast('Item added successfully!', 'success');
        this.addForm.reset({
          item_name: '',
          category: '',
          quantity: 0,
          price: 0,
          supplier_name: '',
          stock_status: StockStatus.InStock,
          featured_item: 0,
          special_note: ''
        });
        await this.loadAllItems();
      },
      error: async (error) => {
        await loading.dismiss();
        this.showToast(`Error adding item: ${error.message}`, 'danger');
      }
    });
  }

  async showHelp(): Promise<void> {
    const alert = await this.alertController.create({
      header: 'Help - Add & Featured Items',
      message: `<ul style="text-align: left;">
        <li><strong>Add New Item:</strong> Fill in all required fields in the form above and click "Add Item".</li>
        <li><strong>Required Fields:</strong> Item Name, Category, Quantity, Price, and Supplier Name.</li>
        <li><strong>Featured Item:</strong> Check the checkbox to mark an item as featured.</li>
        <li><strong>Featured Items List:</strong> Below the form, you can see all featured items.</li>
        <li><strong>Unique Name:</strong> Item names must be unique - duplicates will be rejected.</li>
        <li><strong>Special Note:</strong> Optional field for additional information about the item.</li>
      </ul>`,
      buttons: ['OK']
    });
    await alert.present();
  }

  private async showToast(message: string, color: string = 'primary'): Promise<void> {
    const toast = await this.toastController.create({
      message,
      duration: 2500,
      position: 'top',
      color
    });
    await toast.present();
  }

  getStockStatusColor(status: string): string {
    switch (status) {
      case 'In stock':
        return 'success';
      case 'Low stock':
        return 'warning';
      case 'Out of stock':
        return 'danger';
      default:
        return 'medium';
    }
  }
}

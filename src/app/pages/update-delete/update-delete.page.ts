import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertController, LoadingController, ToastController } from '@ionic/angular';
import { InventoryService } from '../../services/inventory.service';
import { InventoryItem, Category, StockStatus } from '../../models/inventory.model';

@Component({
  selector: 'app-update-delete',
  templateUrl: './update-delete.page.html',
  styleUrls: ['./update-delete.page.scss']
})
export class UpdateDeletePage implements OnInit {
  searchForm: FormGroup;
  updateForm: FormGroup;
  categories = Object.values(Category);
  stockStatuses = [StockStatus.InStock, StockStatus.LowStock, StockStatus.OutOfStock];
  searchResults: InventoryItem[] = [];
  selectedItem: InventoryItem | null = null;
  isLoading: boolean = false;
  isSearching: boolean = false;
  isUpdateMode: boolean = false;

  constructor(
    private fb: FormBuilder,
    private inventoryService: InventoryService,
    private alertController: AlertController,
    private loadingController: LoadingController,
    private toastController: ToastController
  ) {
    this.searchForm = this.fb.group({
      search_name: ['', Validators.required]
    });

    this.updateForm = this.fb.group({
      item_name: [{ value: '', disabled: true }],
      category: ['', Validators.required],
      quantity: [0, [Validators.required, Validators.min(0)]],
      price: [0, [Validators.required, Validators.min(0)]],
      supplier_name: ['', Validators.required],
      stock_status: [StockStatus.InStock, Validators.required],
      featured_item: [0],
      special_note: ['']
    });
  }

  ngOnInit(): void {}

  async onSearch(): Promise<void> {
    if (this.searchForm.invalid) {
      this.showToast('Please enter an item name to search.', 'warning');
      return;
    }

    const searchName = this.searchForm.get('search_name')?.value?.trim();
    if (!searchName) {
      this.showToast('Please enter an item name to search.', 'warning');
      return;
    }

    this.isSearching = true;
    const loading = await this.loadingController.create({
      message: 'Searching...',
      spinner: 'crescent'
    });
    await loading.present();

    this.inventoryService.searchItemsByName(searchName).subscribe({
      next: async (data) => {
        this.isSearching = false;
        await loading.dismiss();
        this.searchResults = data;
        if (data.length === 0) {
          this.showToast('No item found with that name.', 'medium');
          this.clearForm();
        } else {
          this.selectedItem = data[0];
          this.populateForm(data[0]);
          this.isUpdateMode = true;
        }
      },
      error: async (error) => {
        this.isSearching = false;
        await loading.dismiss();
        this.showToast(`Search error: ${error.message}`, 'danger');
      }
    });
  }

  populateForm(item: InventoryItem): void {
    this.updateForm.patchValue({
      item_name: item.item_name,
      category: item.category,
      quantity: item.quantity,
      price: item.price,
      supplier_name: item.supplier_name,
      stock_status: item.stock_status,
      featured_item: item.featured_item,
      special_note: item.special_note || ''
    });
  }

  clearForm(): void {
    this.selectedItem = null;
    this.isUpdateMode = false;
    this.updateForm.reset({
      item_name: '',
      category: '',
      quantity: 0,
      price: 0,
      supplier_name: '',
      stock_status: StockStatus.InStock,
      featured_item: 0,
      special_note: ''
    });
  }

  async onUpdate(): Promise<void> {
    if (!this.selectedItem) {
      this.showToast('No item selected for update.', 'warning');
      return;
    }

    if (this.updateForm.invalid) {
      this.showToast('Please fill in all required fields correctly.', 'warning');
      return;
    }

    const alert = await this.alertController.create({
      header: 'Confirm Update',
      message: `Are you sure you want to update "${this.selectedItem.item_name}"?`,
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Update',
          handler: async () => {
            await this.performUpdate();
          }
        }
      ]
    });
    await alert.present();
  }

  private async performUpdate(): Promise<void> {
    if (!this.selectedItem || !this.selectedItem.item_id) {
      return;
    }

    const updatedItem: InventoryItem = {
      item_id: this.selectedItem.item_id,
      ...this.updateForm.value
    };

    const loading = await this.loadingController.create({
      message: 'Updating item...',
      spinner: 'crescent'
    });
    await loading.present();

    this.inventoryService.updateItem(updatedItem).subscribe({
      next: async (response) => {
        await loading.dismiss();
        this.showToast('Item updated successfully!', 'success');
        this.searchForm.reset();
        this.clearForm();
      },
      error: async (error) => {
        await loading.dismiss();
        this.showToast(`Error updating item: ${error.message}`, 'danger');
      }
    });
  }

  async onDelete(): Promise<void> {
    if (!this.selectedItem) {
      this.showToast('No item selected for deletion.', 'warning');
      return;
    }

    if (this.selectedItem.item_name.toLowerCase() === 'laptop') {
      this.showToast('Laptop cannot be deleted!', 'danger');
      return;
    }

    const alert = await this.alertController.create({
      header: 'Confirm Delete',
      message: `Are you sure you want to delete "${this.selectedItem.item_name}"? This action cannot be undone.`,
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Delete',
          cssClass: 'delete-button',
          handler: async () => {
            await this.performDelete();
          }
        }
      ]
    });
    await alert.present();
  }

  private async performDelete(): Promise<void> {
    if (!this.selectedItem || !this.selectedItem.item_id) {
      return;
    }

    const loading = await this.loadingController.create({
      message: 'Deleting item...',
      spinner: 'crescent'
    });
    await loading.present();

    this.inventoryService.deleteItem(this.selectedItem.item_id).subscribe({
      next: async () => {
        await loading.dismiss();
        this.showToast('Item deleted successfully!', 'success');
        this.searchForm.reset();
        this.clearForm();
      },
      error: async (error) => {
        await loading.dismiss();
        if (error.message.includes('Laptop') || error.message.includes('cannot be deleted')) {
          this.showToast('Laptop cannot be deleted!', 'danger');
        } else {
          this.showToast(`Error deleting item: ${error.message}`, 'danger');
        }
      }
    });
  }

  async showHelp(): Promise<void> {
    const alert = await this.alertController.create({
      header: 'Help - Update & Delete',
      message: `<ul style="text-align: left;">
        <li><strong>Search:</strong> Enter an item name and click Search to find an item.</li>
        <li><strong>Update:</strong> After finding an item, modify the fields and click "Update Item".</li>
        <li><strong>Delete:</strong> Click "Delete Item" to remove an item permanently.</li>
        <li><strong>Special Rule:</strong> "Laptop" items cannot be deleted (backend restriction).</li>
        <li><strong>Confirmation:</strong> Both update and delete require confirmation.</li>
        <li><strong>New Search:</strong> Click "New Search" to find another item.</li>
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

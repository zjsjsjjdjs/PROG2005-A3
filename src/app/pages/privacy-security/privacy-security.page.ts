import { Component } from '@angular/core';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-privacy-security',
  templateUrl: './privacy-security.page.html',
  styleUrls: ['./privacy-security.page.scss']
})
export class PrivacySecurityPage {

  constructor(private alertController: AlertController) {}

  async showHelp(): Promise<void> {
    const alert = await this.alertController.create({
      header: 'Help - Privacy & Security',
      message: `<ul style="text-align: left;">
        <li><strong>HTTPS Encryption:</strong> All data is transmitted over HTTPS.</li>
        <li><strong>Input Validation:</strong> All user inputs are validated both client and server side.</li>
        <li><strong>No Local Storage:</strong> Sensitive data is not stored locally.</li>
        <li><strong>Error Handling:</strong> Errors are handled gracefully without exposing internals.</li>
        <li><strong>Privacy Policy:</strong> Data is only used for inventory management purposes.</li>
        <li><strong>Access Control:</strong> API endpoints control access to data.</li>
      </ul>`,
      buttons: ['OK']
    });
    await alert.present();
  }

  async showSecurityMeasureDetails(measure: string): Promise<void> {
    let content = '';

    switch (measure) {
      case 'https':
        content = `<p><strong>HTTPS (SSL/TLS) Encryption</strong></p>
        <p>All communication between the app and the backend API uses HTTPS protocol with TLS 1.2 or higher encryption. This ensures:</p>
        <ul>
          <li>Data cannot be intercepted or eavesdropped during transmission</li>
          <li>Man-in-the-middle attacks are prevented</li>
          <li>Data integrity is maintained during transfer</li>
          <li>Server authenticity is verified through certificates</li>
        </ul>`;
        break;
      case 'validation':
        content = `<p><strong>Input Validation</strong></p>
        <p>Both client-side and server-side validation protect the application:</p>
        <ul>
          <li>Client-side: Real-time validation provides immediate feedback</li>
          <li>Server-side: Additional validation ensures data integrity</li>
          <li>Type checking prevents invalid data types</li>
          <li>Length limits prevent buffer overflow and injection attacks</li>
        </ul>`;
        break;
      case 'localstorage':
        content = `<p><strong>No Local Storage of Sensitive Data</strong></p>
        <p>The application does not store sensitive information locally:</p>
        <ul>
          <li>No credentials stored in localStorage or sessionStorage</li>
          <li>No personal or financial data cached on device</li>
          <li>Session data is kept in memory only</li>
          <li>Cache is cleared when session ends</li>
        </ul>`;
        break;
      case 'errors':
        content = `<p><strong>Error Message Sanitization</strong></p>
        <p>Error handling is designed to protect sensitive information:</p>
        <ul>
          <li>Internal error details are not exposed to users</li>
          <li>Generic error messages prevent information leakage</li>
          <li>Detailed logs are kept server-side only</li>
          <li>User-friendly messages guide correct usage</li>
        </ul>`;
        break;
      case 'privacy':
        content = `<p><strong>Privacy by Design</strong></p>
        <p>Privacy principles are built into the application:</p>
        <ul>
          <li>Data minimization - only necessary data is collected</li>
          <li>Purpose limitation - data used only for stated purpose</li>
          <li>Transparency - users can understand data usage</li>
          <li>Data retention - unnecessary data is not kept</li>
        </ul>`;
        break;
      case 'access':
        content = `<p><strong>API Access Control</strong></p>
        <p>Backend API implements proper access controls:</p>
        <ul>
          <li>Proper authentication mechanisms</li>
          <li>Authorization checks before data access</li>
          <li>Rate limiting prevents abuse</li>
          <li>Input sanitization prevents injection attacks</li>
        </ul>`;
        break;
    }

    const alert = await this.alertController.create({
      header: 'Security Details',
      message: content,
      buttons: ['Close']
    });
    await alert.present();
  }
}

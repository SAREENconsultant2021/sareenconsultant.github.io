# Sareen Consultant Desktop Application

Professional Tax & Financial Services Desktop Application built with Electron.

## Features

- **ITR Filing Services**: ITR-1, ITR-2, ITR-3, ITR-4 with transparent pricing
- **GST Services**: Registration (₹2,000) and return filing (as per work)
- **Balance Sheet Preparation**: Self (₹800) and CA-assisted (₹1,800)
- **Financial Calculators**: Tax, GST, EMI, and SIP calculators
- **Rules & Codes**: ITR rules, GST compliance, HSN/SAC codes, business codes
- **Expert Help**: Direct contact form with auto-email notifications

## Contact Information

- **Address**: #508 Industrial Area B, Millerganj, Ludhiana
- **Mobile**: +91-8283075973
- **Landline**: 0161-4669406
- **Email**: sareenconsultant@gmail.com

## Installation & Setup

### Prerequisites
- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Version**
   ```bash
   npm start
   ```

3. **Build Windows EXE**
   ```bash
   npm run dist
   ```

### Manual Installation Steps

1. **Download and Install Node.js**
   - Go to https://nodejs.org/
   - Download the LTS version
   - Install following the setup wizard

2. **Open Command Prompt/Terminal**
   - Navigate to the project folder
   - Run the commands above

3. **Build Distribution**
   - The built EXE will be in the `dist` folder
   - Double-click to install the application

## Project Structure

```
SareenConsultantApp/
├── index.html          # Main HTML file
├── style.css           # Stylesheet
├── app.js              # Application JavaScript
├── main.js             # Electron main process
├── package.json        # Project configuration
├── README.md           # This file
└── dist/               # Built application (after npm run dist)
```

## Development

### Scripts

- `npm start` - Run the application in development mode
- `npm run build` - Build the application
- `npm run pack` - Package the application (without installer)
- `npm run dist` - Create distributable installer

### Adding Features

1. Modify `index.html` for UI changes
2. Update `app.js` for functionality
3. Adjust `style.css` for styling
4. Test with `npm start`
5. Build with `npm run dist`

## Building for Distribution

The application uses electron-builder to create Windows installers:

1. **Development Build**
   ```bash
   npm start
   ```

2. **Production Build**
   ```bash
   npm run dist
   ```

3. **Output Location**
   - Windows EXE installer: `dist/Sareen Consultant Setup 1.0.0.exe`
   - Portable version: `dist/win-unpacked/Sareen Consultant.exe`

## Troubleshooting

### Common Issues

1. **"npm not recognized"**
   - Ensure Node.js is properly installed
   - Restart command prompt after installation

2. **Build Fails**
   - Delete `node_modules` folder
   - Run `npm install` again
   - Try `npm run dist` again

3. **Application Won't Start**
   - Check if port 3000 is available
   - Try running as administrator

### Support

For technical support or feature requests:
- Email: sareenconsultant@gmail.com
- Phone: +91-8283075973

## License

MIT License - Feel free to modify and distribute.

## Version History

- **v1.0.0** (2025-01-04)
  - Initial release
  - Complete tax and financial services platform
  - Desktop application with Electron
  - All calculators and forms functional
  - Professional UI/UX design

---

**Sareen Consultant** - Your trusted partner for professional tax and financial services.

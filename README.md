# UiPath PDF Document Reviewer

A professional UiPath Action App for human-in-the-loop PDF document review, enabling users to view files from Storage Buckets and make approval decisions with remarks.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/swati354/uipath-pdf-document-reviewer)

## Overview

The UiPath PDF Document Reviewer is a professional enterprise-grade Action App designed for human-in-the-loop document review processes within UiPath automation workflows. It provides a clean, information-dense interface for users to securely view PDF documents stored in UiPath Storage Buckets and make approval or rejection decisions, along with providing detailed remarks.

## Key Features

- **PDF Viewer Panel**: Displays PDF documents with native browser rendering for security and performance
- **Review & Decision Panel**: Dedicated section for human interaction with remarks input and outcome buttons
- **Document Metadata Display**: Shows key information about the document being reviewed
- **Action Center Integration**: Seamless communication with UiPath Action Center
- **UiPath Storage Bucket Connector**: Secure retrieval of PDF documents from Storage Buckets
- **Professional Enterprise UI**: Corporate aesthetics with information-dense layout
- **Responsive Design**: Works across all device sizes with mobile-first approach

## Technology Stack

- **Frontend**: React 18, TypeScript, Vite
- **UI Framework**: shadcn/ui components with Tailwind CSS
- **UiPath Integration**: uipath-sdk for Action Center communication
- **Icons**: Lucide React
- **State Management**: Zustand
- **Deployment**: Cloudflare Pages

## Prerequisites

- [Bun](https://bun.sh/) runtime
- UiPath Orchestrator access with Storage Buckets
- UiPath Action Center for task management

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd uipath-pdf-document-reviewer
```

2. Install dependencies:
```bash
bun install
```

3. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your UiPath credentials:
```env
VITE_UIPATH_BASE_URL=https://your-orchestrator-url
VITE_UIPATH_ORG_NAME=your-org-name
VITE_UIPATH_TENANT_NAME=your-tenant-name
VITE_UIPATH_ACCESS_TOKEN=your-access-token
```

## Development

Start the development server:
```bash
bun run dev
```

The application will be available at `http://localhost:3000`.

### Action Schema

The application expects the following inputs from UiPath Action Center:

- `bucketId` (number): Storage Bucket ID
- `folderId` (number): Folder ID within the bucket
- `path` (string): Path to the PDF file

Outputs returned to the automation:

- `remarks` (string): Reviewer comments and observations
- `outcome` (string): Decision outcome - "Approve" or "Reject"

## Usage

### In Action Center

1. The automation process assigns a PDF Document Review task to a human user
2. User navigates to Action Center inbox and clicks on the task
3. The PDF Document Reviewer loads with the specified document
4. User reviews the PDF content in the left panel
5. User enters remarks in the right panel
6. User selects "Approve" or "Reject" to complete the task

### Local Development

For local testing, the application uses mock data defined in `ActionPage.tsx`. The preview mode banner indicates when running with test data versus real Action Center data.

## Project Structure

```
src/
├── components/
│   ├── action/          # Pre-built Action Center components
│   ├── ui/              # shadcn/ui components
│   └── layout/          # Layout components
├── hooks/
│   ├── useActionContext.ts    # Action Center integration
│   ├── useBucketFile.ts       # Storage Bucket file access
│   └── ...
├── lib/
│   ├── uipath.ts        # UiPath SDK configuration
│   └── utils.ts         # Utility functions
├── pages/
│   └── ActionPage.tsx   # Main application page
└── types/
    └── action-schema.ts # Type definitions
```

## Building

Build the application for production:
```bash
bun run build
```

The built files will be in the `dist/` directory.

## Deployment

### Cloudflare Pages

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/swati354/uipath-pdf-document-reviewer)

This application is designed to deploy on Cloudflare Pages:

1. **Automatic Deployment**: Use the deploy button above for one-click deployment
2. **Manual Deployment**:
   ```bash
   bun run build
   npx wrangler pages deploy dist
   ```

3. **Environment Variables**: Configure the following in Cloudflare Pages settings:
   - `VITE_UIPATH_BASE_URL`
   - `VITE_UIPATH_ORG_NAME`
   - `VITE_UIPATH_TENANT_NAME`
   - `VITE_UIPATH_ACCESS_TOKEN`

### UiPath Action Center Integration

1. Deploy the application to Cloudflare Pages
2. Register the application URL in UiPath Action Center
3. Configure the action schema with the required inputs and outputs
4. Create automation workflows that assign PDF review tasks

## Configuration

### Action Schema

The `action-schema.json` file defines the data contract:

```json
{
  "inputs": {
    "type": "object",
    "properties": {
      "bucketId": { "type": "number", "required": true },
      "folderId": { "type": "number", "required": true },
      "path": { "type": "string", "required": true }
    }
  },
  "outputs": {
    "type": "object",
    "properties": {
      "remarks": { "type": "string", "required": false }
    }
  },
  "outcomes": {
    "type": "object",
    "properties": {
      "Approve": { "type": "string" },
      "Reject": { "type": "string" }
    }
  }
}
```

### UiPath SDK

The application uses the UiPath TypeScript SDK for:
- Action Center communication via TaskEventsService
- Storage Bucket file access
- Secure authentication and authorization

## Security Considerations

- PDF documents are accessed securely through UiPath Storage Buckets
- Authentication is handled by UiPath Action Center
- No sensitive data is stored locally
- All communication uses HTTPS

## Browser Compatibility

- Modern browsers with native PDF rendering support
- Chrome, Firefox, Safari, Edge (latest versions)
- Mobile browsers with PDF viewing capabilities

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For issues and questions:
- Check the UiPath documentation for Action Apps
- Review the uipath-sdk documentation
- Create an issue in this repository
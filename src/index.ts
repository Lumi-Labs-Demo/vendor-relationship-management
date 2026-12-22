import { Worker } from '@notionhq/workers'
const worker = new Worker()
export default worker
worker.customBlock('vendorPortal', {
  path: './blocks/hello-world', command: 'npx vite build', output: 'dist',
  name: 'Vendor Management Portal', description: 'A vendor operations dashboard for onboarding and invoices.',
  icon: { type: 'emoji', emoji: '📋' }, slashCommand: 'vendor-portal', version: 1, dataSources: {}, grants: [],
})

import { useState } from 'react';
import { Button, Input, Badge, Avatar, Card, Alert, Toggle, Checkbox, Modal, Spinner, ProgressBar, Select, Dropdown, DropdownItem, Toast, ToastContainer, Tab, TabPanel } from './components/ui';

const App = () => {
  const [showModal, setShowModal] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [activeTab, setActiveTab] = useState('tab1');

  const addToast = (type, message) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, type, message }]);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">UI Components Demo</h1>
          <p className="text-gray-500">A collection of beautifully designed components</p>
        </div>

        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Buttons</h2>
          <Card>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
              <Button variant="success">Success</Button>
              <Button loading>Loading</Button>
              <Button size="lg">Large</Button>
              <Button size="sm">Small</Button>
            </div>
          </Card>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Inputs</h2>
          <Card>
            <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              <Input label="Email" placeholder="Enter your email" />
              <Input label="Password" type="password" placeholder="Enter password" />
              <Input label="Success" placeholder="Valid input" success="Looks good!" />
              <Input label="Error" placeholder="Invalid input" error="This field is required" />
            </div>
          </Card>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Badges</h2>
          <Card>
            <div className="flex flex-wrap gap-4 justify-center">
              <Badge>Default</Badge>
              <Badge variant="primary">Primary</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="danger">Danger</Badge>
              <Badge variant="info">Info</Badge>
              <Badge variant="gradient">Gradient</Badge>
              <Badge size="lg" variant="primary">Large Badge</Badge>
              <Badge removable onRemove={() => {}}>Removable</Badge>
            </div>
          </Card>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Avatars</h2>
          <Card>
            <div className="flex flex-wrap gap-6 justify-center items-center">
              <Avatar size="xs" name="John Doe" status="online" />
              <Avatar size="sm" name="Jane Smith" status="offline" />
              <Avatar size="md" name="Alex Johnson" status="busy" />
              <Avatar size="lg" name="Sarah Williams" status="away" />
              <Avatar size="xl" name="Mike Brown" status="online" />
              <Avatar size="2xl" src="https://i.pravatar.cc/150?img=12" alt="User" status="online" />
            </div>
          </Card>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Cards</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card title="Simple Card" subtitle="A basic card component">
              <p className="text-gray-600">This is a simple card with a title and description.</p>
            </Card>
            <Card 
              image="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400"
              title="Card with Image"
              subtitle="Beautiful mountain landscape"
            >
              <p className="text-gray-600">Amazing views from the top of the world.</p>
            </Card>
            <Card 
              title="Card with Footer"
              footer={<Button fullWidth>View Details</Button>}
            >
              <p className="text-gray-600">This card has a footer with actions.</p>
            </Card>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Alerts</h2>
          <div className="space-y-4 max-w-2xl mx-auto">
            <Alert variant="info" title="Information">This is an informational alert message.</Alert>
            <Alert variant="success" title="Success">Your action was completed successfully!</Alert>
            <Alert variant="warning" title="Warning">Please review your input before proceeding.</Alert>
            <Alert variant="error" title="Error" dismissible onDismiss={() => {}}>Something went wrong. Please try again.</Alert>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Toggle & Checkbox</h2>
          <Card>
            <div className="flex flex-wrap gap-8 justify-center">
              <Toggle label="Enable notifications" />
              <Toggle checked label="Dark mode" />
              <Checkbox label="I agree to the terms" />
              <Checkbox checked label="Subscribe to newsletter" />
            </div>
          </Card>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Progress Bar</h2>
          <Card>
            <div className="space-y-6 max-w-2xl mx-auto">
              <ProgressBar value={75} showLabel color="primary" />
              <ProgressBar value={45} showLabel color="success" animated />
              <ProgressBar value={85} showLabel color="warning" size="lg" />
              <ProgressBar value={30} showLabel color="gradient" size="xl" />
            </div>
          </Card>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Select</h2>
          <Card>
            <div className="max-w-md mx-auto space-y-4">
              <Select 
                label="Country" 
                placeholder="Select your country"
                options={[
                  { value: 'us', label: 'United States' },
                  { value: 'uk', label: 'United Kingdom' },
                  { value: 'de', label: 'Germany' },
                  { value: 'fr', label: 'France' },
                ]}
              />
            </div>
          </Card>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Tabs</h2>
          <Card padding={false}>
            <div className="p-6">
              <Tab 
                activeTab={activeTab} 
                onChange={setActiveTab}
                tabs={[
                  { id: 'tab1', label: 'Overview' },
                  { id: 'tab2', label: 'Features' },
                  { id: 'tab3', label: 'Pricing' },
                ]}
              />
              <TabPanel activeTab={activeTab} tabId="tab1">
                <p className="text-gray-600">This is the overview tab content. It provides a general summary of the product or feature.</p>
              </TabPanel>
              <TabPanel activeTab={activeTab} tabId="tab2">
                <p className="text-gray-600">Features include modern design, responsive layout, and easy customization options.</p>
              </TabPanel>
              <TabPanel activeTab={activeTab} tabId="tab3">
                <p className="text-gray-600">Flexible pricing plans starting from $9.99/month with a free trial available.</p>
              </TabPanel>
            </div>
          </Card>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Modal</h2>
          <Card className="text-center">
            <Button onClick={() => setShowModal(true)}>Open Modal</Button>
          </Card>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Toast Notifications</h2>
          <Card>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button onClick={() => addToast('success', 'Item added successfully!')}>Success Toast</Button>
              <Button variant="danger" onClick={() => addToast('error', 'Failed to save changes')}>Error Toast</Button>
              <Button variant="secondary" onClick={() => addToast('warning', 'Please review your input')}>Warning Toast</Button>
            </div>
          </Card>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Dropdown</h2>
          <Card>
            <div className="flex gap-4 justify-center">
              <Dropdown 
                trigger={<Button>Menu</Button>}
                align="left"
              >
                <DropdownItem>Profile</DropdownItem>
                <DropdownItem>Settings</DropdownItem>
                <DropdownItem divider />
                <DropdownItem danger>Sign Out</DropdownItem>
              </Dropdown>
            </div>
          </Card>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Loading States</h2>
          <Card>
            <div className="flex flex-wrap gap-8 justify-center items-center">
              <Spinner size="sm" />
              <Spinner size="md" />
              <Spinner size="lg" />
              <Spinner size="xl" color="success" />
            </div>
          </Card>
        </section>

        <Modal 
          isOpen={showModal} 
          onClose={() => setShowModal(false)}
          title="Welcome!"
          footer={
            <>
              <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
              <Button onClick={() => setShowModal(false)}>Get Started</Button>
            </>
          }
        >
          <p className="text-gray-600">
            This is a beautifully designed modal component. You can use it for confirmations, 
            forms, or displaying important information to your users.
          </p>
        </Modal>

        <ToastContainer toasts={toasts} removeToast={removeToast} />
      </div>
    </div>
  );
};

export default App;

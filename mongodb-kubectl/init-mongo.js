// Create a monitoring user with necessary permissions for OpenTelemetry
db = db.getSiblingDB('admin');

db.createUser({
  user: 'monitoring',
  pwd: 'monitoring123',
  roles: [
    { role: 'clusterMonitor', db: 'admin' },
    { role: 'read', db: 'admin' },
    { role: 'read', db: 'local' }
  ]
});

print('Monitoring user created successfully');

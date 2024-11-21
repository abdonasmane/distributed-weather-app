# #!/bin/bash

# Wait for MongoDB to be ready
echo "Waiting for MongoDB to start..."
until mongosh --eval "db.adminCommand('ping')" >/dev/null 2>&1; do
    sleep 1
done
echo "MongoDB started."

echo "Creating root user..."
# Create the root user with full privileges if it doesn't exist
if ! mongosh admin --eval "db.getUser('${MONGO_INITDB_ROOT_USERNAME}')" >/dev/null 2>&1; then
    mongosh admin --eval "
        db.createUser({
            user: '${MONGO_INITDB_ROOT_USERNAME}',
            pwd: '${MONGO_INITDB_ROOT_PASSWORD}',
            roles: [{ role: 'root', db: 'admin' }]
        });
    "
fi

# Create the application user
echo "Creating application user..."
mongosh admin -u ${MONGO_INITDB_ROOT_USERNAME} -p ${MONGO_INITDB_ROOT_PASSWORD} <<EOF
use ${MONGO_INITDB_DATABASE};
db.createUser({
    user: '${MONGO_INITDB_DATABASE_USER}',
    pwd: '${MONGO_INITDB_DATABASE_PASSWORD}',
    roles: [{ role: 'readWrite', db: '${MONGO_INITDB_DATABASE}' }]
});
db.createCollection('dummyCollection');
EOF